(() => {
  // =========================================================================
  // Swinging Bottle Lab — Project-Scoped Frontend Authentication Gate
  // - Zero credentials stored here; all IDs & passwords are verified on Modal.
  // - Memory-only session: nothing saved in localStorage, sessionStorage, or
  //   cookies, and browser password-saving/autofill is disabled.
  // - Demands sign-in again every time the URL is opened, reloaded, or
  //   revisited (including browser bfcache navigation).
  // =========================================================================
  const LEGACY_TOKEN_KEY = "sb_lab_auth_token";
  const LEGACY_USER_KEY = "sb_lab_auth_user";

  const I18N = {
    en: {
      eyebrow: "SB Lab · Project Access",
      title: "Sign in to continue",
      subtitlePrefix: "Enter your ID and password to access",
      subtitleSuffix: ".",
      idLabel: "ID",
      idPlaceholder: "Enter your ID",
      pwLabel: "Password",
      pwPlaceholder: "Enter your password",
      submit: "Sign in",
      signingIn: "Verifying…",
      orDivider: "or",
      requestDemo: "Request demo",
      invalidCreds: "Invalid ID or password for this project. Please try again.",
      sessionExpired: "Your session expired. Please sign in again.",
      networkError: "Unable to reach the authentication server. Please try again.",
      backToLab: "← Back to SB Lab",
      scopeNote: "Project-specific access · Required each visit",
      signOut: "Sign out",
      togglePw: "Show or hide password",
    },
    fr: {
      eyebrow: "SB Lab · Accès projet",
      title: "Connexion requise",
      subtitlePrefix: "Saisissez votre identifiant et mot de passe pour accéder à",
      subtitleSuffix: ".",
      idLabel: "Identifiant",
      idPlaceholder: "Votre identifiant",
      pwLabel: "Mot de passe",
      pwPlaceholder: "Votre mot de passe",
      submit: "Se connecter",
      signingIn: "Vérification…",
      orDivider: "ou",
      requestDemo: "Demander une démo",
      invalidCreds: "Identifiant ou mot de passe incorrect pour ce projet.",
      sessionExpired: "Votre session a expiré. Veuillez vous reconnecter.",
      networkError: "Impossible de joindre le serveur d'authentification.",
      backToLab: "← Retour à SB Lab",
      scopeNote: "Accès dédié au projet · Requis à chaque visite",
      signOut: "Déconnexion",
      togglePw: "Afficher ou masquer le mot de passe",
    },
  };

  const getLang = () => (localStorage.getItem("sb-lang") === "fr" ? "fr" : "en");
  const t = (key) => (I18N[getLang()] && I18N[getLang()][key]) || I18N.en[key] || key;

  const nativeFetch = window.fetch.bind(window);
  const supportsTextSecurity =
    typeof CSS !== "undefined" &&
    typeof CSS.supports === "function" &&
    CSS.supports("-webkit-text-security", "disc");

  let configuredApiBase = "";
  let configuredProjectName = "SB Lab";
  let onAuthCallbacks = [];
  let isAuthenticated = false;
  let activeToken = "";
  let activeUserId = "";
  let pwVisible = false;
  let fetchPatched = false;
  let lifecycleBound = false;
  let domRefs = null;
  let lastErrorKey = null;
  let lastErrorCustom = null;

  function purgeLegacyStorage() {
    try {
      localStorage.removeItem(LEGACY_TOKEN_KEY);
      localStorage.removeItem(LEGACY_USER_KEY);
    } catch {
      // Ignore storage access errors
    }
    try {
      sessionStorage.removeItem(LEGACY_TOKEN_KEY);
      sessionStorage.removeItem(LEGACY_USER_KEY);
    } catch {
      // Ignore storage access errors
    }
  }

  function clearMemorySession() {
    activeToken = "";
    activeUserId = "";
    isAuthenticated = false;
    purgeLegacyStorage();
  }

  function clearInputs() {
    if (!domRefs) return;
    domRefs.idInput.value = "";
    domRefs.pwInput.value = "";
    setPasswordVisibility(false);
  }

  function setPasswordVisibility(visible) {
    pwVisible = Boolean(visible);
    if (!domRefs) return;
    if (supportsTextSecurity) {
      domRefs.pwInput.type = "text";
      domRefs.pwInput.classList.toggle("sbl-auth-input--masked", !pwVisible);
    } else {
      domRefs.pwInput.type = pwVisible ? "text" : "password";
    }
  }

  function isPublicApiPath(urlStr) {
    return (
      urlStr.endsWith("/auth/login") ||
      urlStr.endsWith("/v1/health") ||
      urlStr.endsWith("/api/v1/health")
    );
  }

  function patchFetchForApiBase() {
    if (fetchPatched) return;
    fetchPatched = true;

    window.fetch = async (input, init) => {
      const urlStr = typeof input === "string" ? input : (input && input.url) || "";
      const targetsApi = Boolean(configuredApiBase) && urlStr.startsWith(configuredApiBase);

      if (!targetsApi || isPublicApiPath(urlStr)) {
        return nativeFetch(input, init);
      }

      const nextInit = init ? { ...init } : {};
      const headers = new Headers(
        nextInit.headers || (typeof input !== "string" && input && input.headers ? input.headers : undefined)
      );
      if (activeToken && !headers.has("Authorization")) {
        headers.set("Authorization", `Bearer ${activeToken}`);
      }
      nextInit.headers = headers;

      const resp = await nativeFetch(input, nextInit);
      if (resp.status === 401) {
        clearMemorySession();
        clearInputs();
        showAuthOverlay("sessionExpired");
      }
      return resp;
    };
  }

  function bindPageLifecycleGuards() {
    if (lifecycleBound) return;
    lifecycleBound = true;

    // Clear in-memory credentials whenever the page is left so bfcache or reopen always demands login
    window.addEventListener("pagehide", () => {
      clearMemorySession();
      clearInputs();
      if (domRefs) {
        document.body.classList.add("sbl-auth-locked");
        domRefs.backdrop.hidden = false;
        if (domRefs.userChip) domRefs.userChip.hidden = true;
      }
    });

    window.addEventListener("pageshow", (event) => {
      purgeLegacyStorage();
      if (event.persisted) {
        clearMemorySession();
        clearInputs();
        showAuthOverlay(null);
      }
    });
  }

  function getPrototypeSlug() {
    const normalized = String(configuredProjectName || "").toLowerCase();
    if (normalized.includes("solar")) return "solar-prospector";
    if (normalized.includes("parking")) return "parking-prospector";
    if (normalized.includes("irrigation") || normalized.includes("crop")) return "crop-irrigation";
    return "";
  }

  function getRequestDemoUrl() {
    const slug = getPrototypeSlug();
    const base = window.location.protocol === "file:" ? "../request-demo.html" : "/request-demo";
    return slug ? `${base}?prototype=${encodeURIComponent(slug)}` : base;
  }

  function getBackToLabUrl() {
    return window.location.protocol === "file:" ? "../lab.html" : "/lab";
  }

  function updateModalTranslations() {
    if (!domRefs) return;
    domRefs.eyebrow.textContent = t("eyebrow");
    domRefs.title.textContent = t("title");
    domRefs.subtitle.textContent = `${t("subtitlePrefix")} ${configuredProjectName}${t("subtitleSuffix")}`;
    domRefs.idLabel.textContent = t("idLabel");
    domRefs.idInput.placeholder = t("idPlaceholder");
    domRefs.pwLabel.textContent = t("pwLabel");
    domRefs.pwInput.placeholder = t("pwPlaceholder");
    if (!domRefs.submitBtn.disabled) {
      domRefs.submitBtn.textContent = t("submit");
    }
    if (domRefs.orLabel) domRefs.orLabel.textContent = t("orDivider");
    if (domRefs.requestDemoLabel) domRefs.requestDemoLabel.textContent = t("requestDemo");
    if (domRefs.requestDemoBtn) domRefs.requestDemoBtn.setAttribute("href", getRequestDemoUrl());
    domRefs.backLink.textContent = t("backToLab");
    domRefs.backLink.setAttribute("href", getBackToLabUrl());
    domRefs.scopeNote.textContent = t("scopeNote");
    domRefs.eyeBtn.setAttribute("aria-label", t("togglePw"));
    if (domRefs.logoutBtn) domRefs.logoutBtn.textContent = t("signOut");

    if (!domRefs.errorBox.hidden) {
      domRefs.errorBox.textContent = lastErrorKey ? t(lastErrorKey) : (lastErrorCustom || "");
    }
  }

  function showError(key, customMessage = null) {
    if (!domRefs) return;
    lastErrorKey = key;
    lastErrorCustom = customMessage;
    const msg = key ? t(key) : customMessage;
    if (!msg) {
      domRefs.errorBox.hidden = true;
      domRefs.errorBox.textContent = "";
      return;
    }
    domRefs.errorBox.textContent = msg;
    domRefs.errorBox.hidden = false;
  }

  function showAuthOverlay(errorKey = null) {
    if (!domRefs) return;
    document.body.classList.add("sbl-auth-locked");
    domRefs.backdrop.hidden = false;
    if (domRefs.userChip) domRefs.userChip.hidden = true;
    showError(errorKey);
    updateModalTranslations();
    setTimeout(() => {
      if (domRefs && !domRefs.backdrop.hidden) domRefs.idInput.focus();
    }, 30);
  }

  function hideAuthOverlay(userId) {
    if (!domRefs) return;
    document.body.classList.remove("sbl-auth-locked");
    domRefs.backdrop.hidden = true;
    showError(null);
    if (domRefs.userChip && domRefs.userIdSpan) {
      domRefs.userIdSpan.textContent = userId;
      domRefs.userChip.hidden = false;
    }
  }

  function mountAuthDom() {
    if (domRefs) return;

    const nonce = Math.random().toString(36).slice(2, 10);
    const pwInputType = supportsTextSecurity ? "text" : "password";
    const pwMaskedClass = supportsTextSecurity ? " sbl-auth-input--masked" : "";
    const pwAutocomplete = supportsTextSecurity ? "off" : "new-password";
    const pwReadonlyAttr = supportsTextSecurity ? "" : "readonly";

    const backdrop = document.createElement("div");
    backdrop.className = "sbl-auth-backdrop";
    backdrop.id = "sblAuthBackdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-labelledby", "sblAuthTitle");

    // Deliberately avoid <form>, username/password field names, and password autocomplete
    // tokens so browsers do not offer to save or autofill credentials.
    backdrop.innerHTML = `
      <div class="sbl-auth-card">
        <div class="sbl-auth-card__brand">
          <img src="../assets/favicon.png?v=2" alt="Swinging Bottle" class="sbl-auth-card__logo" />
          <div>
            <span class="sbl-auth-card__eyebrow" id="sblAuthEyebrow"></span>
            <h2 class="sbl-auth-card__title" id="sblAuthTitle"></h2>
          </div>
        </div>
        <p class="sbl-auth-card__subtitle" id="sblAuthSubtitle"></p>

        <div class="sbl-auth-form" id="sblAuthForm" role="group">
          <div class="sbl-auth-field">
            <label for="sblAuthId" id="sblAuthIdLabel"></label>
            <input
              id="sblAuthId"
              name="sbl_entry_id_${nonce}"
              type="text"
              class="sbl-auth-input"
              autocomplete="off"
              autocorrect="off"
              autocapitalize="none"
              spellcheck="false"
              data-lpignore="true"
              data-1p-ignore="true"
              data-bwignore="true"
              data-form-type="other"
              required
            />
          </div>

          <div class="sbl-auth-field">
            <label for="sblAuthPw" id="sblAuthPwLabel"></label>
            <div class="sbl-auth-input-wrap">
              <input
                id="sblAuthPw"
                name="sbl_entry_code_${nonce}"
                type="${pwInputType}"
                class="sbl-auth-input sbl-auth-input--pw${pwMaskedClass}"
                autocomplete="${pwAutocomplete}"
                autocorrect="off"
                autocapitalize="none"
                spellcheck="false"
                data-lpignore="true"
                data-1p-ignore="true"
                data-bwignore="true"
                data-form-type="other"
                ${pwReadonlyAttr}
                required
              />
              <button type="button" class="sbl-auth-eye" id="sblAuthEye">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12Z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </button>
            </div>
          </div>

          <div class="sbl-auth-error" id="sblAuthError" role="alert" hidden></div>

          <button type="button" class="sbl-auth-submit" id="sblAuthSubmit"></button>

          <div class="sbl-auth-divider" aria-hidden="true">
            <span id="sblAuthOr"></span>
          </div>

          <a class="sbl-auth-demo-btn" id="sblAuthRequestDemo" href="/request-demo">
            <span id="sblAuthRequestDemoLabel"></span>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M3.5 8h9M8.5 4l4 4-4 4" />
            </svg>
          </a>
        </div>

        <div class="sbl-auth-footer">
          <a class="sbl-auth-back" id="sblAuthBack" href="/lab"></a>
          <span id="sblAuthScopeNote"></span>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);

    // Inject authenticated user chip into site header
    let userChip = null;
    let userIdSpan = null;
    let logoutBtn = null;
    const headerRight = document.querySelector(".site-header__right");
    if (headerRight) {
      userChip = document.createElement("div");
      userChip.className = "sbl-user-chip";
      userChip.hidden = true;
      userChip.innerHTML = `
        <span class="sbl-user-chip__dot" aria-hidden="true"></span>
        <span class="sbl-user-chip__id"></span>
        <button type="button" class="sbl-user-chip__logout"></button>
      `;
      userIdSpan = userChip.querySelector(".sbl-user-chip__id");
      logoutBtn = userChip.querySelector(".sbl-user-chip__logout");
      const langSwitch = headerRight.querySelector("#langSwitch");
      if (langSwitch) {
        headerRight.insertBefore(userChip, langSwitch);
      } else {
        headerRight.prepend(userChip);
      }
      logoutBtn.addEventListener("click", () => {
        clearMemorySession();
        clearInputs();
        showAuthOverlay(null);
      });
    }

    domRefs = {
      backdrop,
      eyebrow: backdrop.querySelector("#sblAuthEyebrow"),
      title: backdrop.querySelector("#sblAuthTitle"),
      subtitle: backdrop.querySelector("#sblAuthSubtitle"),
      form: backdrop.querySelector("#sblAuthForm"),
      idLabel: backdrop.querySelector("#sblAuthIdLabel"),
      idInput: backdrop.querySelector("#sblAuthId"),
      pwLabel: backdrop.querySelector("#sblAuthPwLabel"),
      pwInput: backdrop.querySelector("#sblAuthPw"),
      eyeBtn: backdrop.querySelector("#sblAuthEye"),
      errorBox: backdrop.querySelector("#sblAuthError"),
      submitBtn: backdrop.querySelector("#sblAuthSubmit"),
      orLabel: backdrop.querySelector("#sblAuthOr"),
      requestDemoBtn: backdrop.querySelector("#sblAuthRequestDemo"),
      requestDemoLabel: backdrop.querySelector("#sblAuthRequestDemoLabel"),
      backLink: backdrop.querySelector("#sblAuthBack"),
      scopeNote: backdrop.querySelector("#sblAuthScopeNote"),
      userChip,
      userIdSpan,
      logoutBtn,
    };

    if (!supportsTextSecurity) {
      const unlockReadonly = () => {
        domRefs.pwInput.removeAttribute("readonly");
      };
      domRefs.pwInput.addEventListener("focus", unlockReadonly);
      domRefs.pwInput.addEventListener("pointerdown", unlockReadonly);
    }

    domRefs.eyeBtn.addEventListener("click", () => {
      setPasswordVisibility(!pwVisible);
    });

    domRefs.submitBtn.addEventListener("click", handleLoginSubmit);
    [domRefs.idInput, domRefs.pwInput].forEach((inp) => {
      inp.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          handleLoginSubmit();
        }
      });
    });

    // Sync translations whenever user changes language in header
    document.querySelectorAll("[data-lang-option]").forEach((opt) => {
      opt.addEventListener("click", () => setTimeout(updateModalTranslations, 10));
    });
  }

  function fireAuthenticatedCallbacks(userId) {
    const cbs = onAuthCallbacks.slice();
    cbs.forEach((fn) => {
      try {
        fn(userId);
      } catch {
        // Keep auth flow resilient
      }
    });
  }

  async function handleLoginSubmit(event) {
    if (event && typeof event.preventDefault === "function") {
      event.preventDefault();
    }
    if (!domRefs || domRefs.submitBtn.disabled) return;

    const id = domRefs.idInput.value.trim();
    const password = domRefs.pwInput.value;
    if (!id || !password) {
      showError("invalidCreds");
      return;
    }

    showError(null);
    domRefs.submitBtn.disabled = true;
    domRefs.submitBtn.textContent = t("signingIn");

    try {
      const resp = await nativeFetch(`${configuredApiBase}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        cache: "no-store",
        body: JSON.stringify({ id, password }),
      });

      if (resp.status === 401) {
        showError("invalidCreds");
        domRefs.pwInput.value = "";
        domRefs.pwInput.focus();
        return;
      }
      if (!resp.ok) {
        let detail = "";
        try {
          const errData = await resp.json();
          detail = errData.detail || "";
        } catch {
          // ignore
        }
        showError(null, detail || `HTTP ${resp.status}`);
        return;
      }

      const data = await resp.json();
      purgeLegacyStorage();
      activeToken = data.access_token || "";
      activeUserId = data.user_id || id;
      isAuthenticated = Boolean(activeToken);
      clearInputs();
      hideAuthOverlay(activeUserId);
      fireAuthenticatedCallbacks(activeUserId);
    } catch {
      showError("networkError");
    } finally {
      domRefs.submitBtn.disabled = false;
      domRefs.submitBtn.textContent = t("submit");
    }
  }

  window.SBLabAuth = {
    init({ apiBase, projectName, onAuthenticated } = {}) {
      configuredApiBase = String(apiBase || "").replace(/\/+$/, "");
      configuredProjectName = projectName || "SB Lab";
      if (typeof onAuthenticated === "function") {
        onAuthCallbacks.push(onAuthenticated);
      }
      clearMemorySession();
      patchFetchForApiBase();
      bindPageLifecycleGuards();
      mountAuthDom();
      clearInputs();
      updateModalTranslations();
      // Always demand credentials on every page open
      showAuthOverlay(null);
    },
    isAuthenticated: () => isAuthenticated,
    getToken: () => activeToken,
    logout() {
      clearMemorySession();
      clearInputs();
      showAuthOverlay(null);
    },
  };
})();
