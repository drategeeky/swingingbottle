(() => {
  // =========================================================================
  // Swinging Bottle Lab — Shared Frontend Authentication Gate (SSO across Lab)
  // Zero credentials stored here; all IDs & passwords are verified on Modal.
  // =========================================================================
  const TOKEN_KEY = "sb_lab_auth_token";
  const USER_KEY = "sb_lab_auth_user";

  const I18N = {
    en: {
      eyebrow: "SB Lab · Protected Access",
      title: "Sign in to continue",
      subtitlePrefix: "Enter your SB Lab ID and password to access",
      subtitleSuffix: "and all SB Lab tools.",
      idLabel: "ID",
      idPlaceholder: "Enter your SB Lab ID",
      pwLabel: "Password",
      pwPlaceholder: "Enter your password",
      submit: "Sign in",
      signingIn: "Verifying…",
      checkingSession: "Checking session…",
      invalidCreds: "Invalid ID or password. Please try again.",
      sessionExpired: "Your session expired. Please sign in again.",
      networkError: "Unable to reach the authentication server. Please try again.",
      backToLab: "← Back to SB Lab",
      ssoNote: "1 login unlocks all SB Lab demos",
      signOut: "Sign out",
      togglePw: "Show or hide password",
    },
    fr: {
      eyebrow: "SB Lab · Accès protégé",
      title: "Connexion requise",
      subtitlePrefix: "Saisissez votre identifiant et mot de passe SB Lab pour accéder à",
      subtitleSuffix: "et à tous les projets SB Lab.",
      idLabel: "Identifiant",
      idPlaceholder: "Votre identifiant SB Lab",
      pwLabel: "Mot de passe",
      pwPlaceholder: "Votre mot de passe",
      submit: "Se connecter",
      signingIn: "Vérification…",
      checkingSession: "Vérification de la session…",
      invalidCreds: "Identifiant ou mot de passe incorrect.",
      sessionExpired: "Votre session a expiré. Veuillez vous reconnecter.",
      networkError: "Impossible de joindre le serveur d'authentification.",
      backToLab: "← Retour à SB Lab",
      ssoNote: "1 connexion débloque tous les projets SB Lab",
      signOut: "Déconnexion",
      togglePw: "Afficher ou masquer le mot de passe",
    },
  };

  const getLang = () => (localStorage.getItem("sb-lang") === "fr" ? "fr" : "en");
  const t = (key) => (I18N[getLang()] && I18N[getLang()][key]) || I18N.en[key] || key;

  const nativeFetch = window.fetch.bind(window);

  let configuredApiBase = "";
  let configuredProjectName = "SB Lab";
  let onAuthCallbacks = [];
  let isAuthenticated = false;
  let fetchPatched = false;
  let domRefs = null;
  let lastErrorKey = null;
  let lastErrorCustom = null;

  function getStoredToken() {
    try {
      return localStorage.getItem(TOKEN_KEY) || "";
    } catch {
      return "";
    }
  }

  function setStoredSession(token, userId) {
    try {
      localStorage.setItem(TOKEN_KEY, token);
      localStorage.setItem(USER_KEY, userId);
    } catch {
      // Ignore storage quota errors
    }
  }

  function clearStoredSession() {
    try {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
    } catch {
      // Ignore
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

      const token = getStoredToken();
      const nextInit = init ? { ...init } : {};
      const headers = new Headers(
        nextInit.headers || (typeof input !== "string" && input && input.headers ? input.headers : undefined)
      );
      if (token && !headers.has("Authorization")) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      nextInit.headers = headers;

      const resp = await nativeFetch(input, nextInit);
      if (resp.status === 401) {
        clearStoredSession();
        isAuthenticated = false;
        showAuthOverlay("sessionExpired");
      }
      return resp;
    };
  }

  function updateModalTranslations() {
    if (!domRefs) return;
    domRefs.eyebrow.textContent = t("eyebrow");
    domRefs.title.textContent = t("title");
    domRefs.subtitle.textContent = `${t("subtitlePrefix")} ${configuredProjectName} ${t("subtitleSuffix")}`;
    domRefs.idLabel.textContent = t("idLabel");
    domRefs.idInput.placeholder = t("idPlaceholder");
    domRefs.pwLabel.textContent = t("pwLabel");
    domRefs.pwInput.placeholder = t("pwPlaceholder");
    if (!domRefs.submitBtn.disabled) {
      domRefs.submitBtn.textContent = t("submit");
    }
    domRefs.backLink.textContent = t("backToLab");
    domRefs.ssoNote.textContent = t("ssoNote");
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

    const backdrop = document.createElement("div");
    backdrop.className = "sbl-auth-backdrop";
    backdrop.id = "sblAuthBackdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-labelledby", "sblAuthTitle");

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

        <form class="sbl-auth-form" id="sblAuthForm" novalidate>
          <div class="sbl-auth-field">
            <label for="sblAuthId" id="sblAuthIdLabel"></label>
            <input
              id="sblAuthId"
              name="username"
              type="text"
              class="sbl-auth-input"
              autocomplete="username"
              required
            />
          </div>

          <div class="sbl-auth-field">
            <label for="sblAuthPw" id="sblAuthPwLabel"></label>
            <div class="sbl-auth-input-wrap">
              <input
                id="sblAuthPw"
                name="password"
                type="password"
                class="sbl-auth-input sbl-auth-input--pw"
                autocomplete="current-password"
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

          <button type="submit" class="sbl-auth-submit" id="sblAuthSubmit"></button>
        </form>

        <div class="sbl-auth-footer">
          <a class="sbl-auth-back" id="sblAuthBack" href="/lab"></a>
          <span id="sblAuthSsoNote"></span>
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
        clearStoredSession();
        isAuthenticated = false;
        domRefs.pwInput.value = "";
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
      backLink: backdrop.querySelector("#sblAuthBack"),
      ssoNote: backdrop.querySelector("#sblAuthSsoNote"),
      userChip,
      userIdSpan,
      logoutBtn,
    };

    domRefs.eyeBtn.addEventListener("click", () => {
      const showing = domRefs.pwInput.type === "text";
      domRefs.pwInput.type = showing ? "password" : "text";
    });

    domRefs.form.addEventListener("submit", handleLoginSubmit);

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
    event.preventDefault();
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
        body: JSON.stringify({ id, password }),
      });

      if (resp.status === 401) {
        showError("invalidCreds");
        domRefs.pwInput.focus();
        domRefs.pwInput.select();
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
      setStoredSession(data.access_token, data.user_id || id);
      isAuthenticated = true;
      domRefs.pwInput.value = "";
      hideAuthOverlay(data.user_id || id);
      fireAuthenticatedCallbacks(data.user_id || id);
    } catch {
      showError("networkError");
    } finally {
      domRefs.submitBtn.disabled = false;
      domRefs.submitBtn.textContent = t("submit");
    }
  }

  async function validateExistingSession() {
    const token = getStoredToken();
    if (!token) {
      showAuthOverlay(null);
      return;
    }

    // Lock UI briefly while verifying token against backend
    document.body.classList.add("sbl-auth-locked");
    domRefs.backdrop.hidden = false;
    domRefs.submitBtn.disabled = true;
    domRefs.submitBtn.textContent = t("checkingSession");

    try {
      const resp = await nativeFetch(`${configuredApiBase}/auth/me`, {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (resp.ok) {
        const data = await resp.json();
        const uid = data.user_id || localStorage.getItem(USER_KEY) || "user";
        isAuthenticated = true;
        hideAuthOverlay(uid);
        fireAuthenticatedCallbacks(uid);
        return;
      }

      clearStoredSession();
      showAuthOverlay(null);
    } catch {
      // Backend cold start / offline: keep login form available
      showAuthOverlay(null);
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
      patchFetchForApiBase();
      mountAuthDom();
      updateModalTranslations();
      validateExistingSession();
    },
    isAuthenticated: () => isAuthenticated,
    getToken: getStoredToken,
    logout() {
      clearStoredSession();
      isAuthenticated = false;
      showAuthOverlay(null);
    },
  };
})();
