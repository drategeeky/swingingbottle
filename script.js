(() => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // =========================================================================
  // Language Switcher (EN / FR)
  // Keeps "Swinging Bottle", "Lab", and "Factory" untranslated.
  // =========================================================================
  const TRANSLATIONS = {
    en: {
      navTeam: "Team",
      navAgents: "Agents",
      navContact: "Contact",
      pageTeam: "Team",
      pageAgents: "Agents",
      pageContact: "Contact",
      labText: "Turning applied AI research into proprietary software.",
      factoryText: "Integrating established AI pipelines into your existing workflows.",
      knowMore: "Know more",
      rights: "All rights reserved.",
    },
    fr: {
      navTeam: "Équipe",
      navAgents: "Agents",
      navContact: "Contact",
      pageTeam: "Équipe",
      pageAgents: "Agents",
      pageContact: "Contact",
      labText: "Nous transformons la recherche appliquée en IA en logiciels propriétaires.",
      factoryText: "Nous intégrons des pipelines d'IA éprouvés dans vos workflows existants.",
      knowMore: "En savoir plus",
      rights: "Tous droits réservés.",
    },
  };

  const FLAG_SVGS = {
    en: `<svg viewBox="0 0 60 40" aria-hidden="true"><rect width="60" height="40" fill="#012169"/><path d="M0,0 L60,40 M60,0 L0,40" stroke="#ffffff" stroke-width="7"/><path d="M0,0 L60,40 M60,0 L0,40" stroke="#C8102E" stroke-width="4"/><path d="M30,0 V40 M0,20 H60" stroke="#ffffff" stroke-width="11"/><path d="M30,0 V40 M0,20 H60" stroke="#C8102E" stroke-width="6.5"/></svg>`,
    fr: `<svg viewBox="0 0 60 40" aria-hidden="true"><rect width="20" height="40" fill="#002395"/><rect x="20" width="20" height="40" fill="#ffffff"/><rect x="40" width="20" height="40" fill="#ED2939"/></svg>`,
  };

  const langSwitch = document.getElementById("langSwitch");
  const langBtn = document.getElementById("langBtn");
  const langFlag = document.getElementById("langFlag");
  const langOptions = document.querySelectorAll("[data-lang-option]");
  const menuToggle = document.getElementById("menuToggle");
  const siteNav = document.getElementById("siteNav");

  function getSavedLang() {
    try {
      const saved = localStorage.getItem("sb-lang");
      if (saved === "fr" || saved === "en") return saved;
    } catch (_) {
      // Ignore storage errors on restricted file:// contexts
    }
    return "en";
  }

  function saveLang(lang) {
    try {
      localStorage.setItem("sb-lang", lang);
    } catch (_) {
      // Ignore storage errors
    }
  }

  function applyLanguage(lang) {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    // Update page <title> if it has a translatable suffix
    const titleKey = document.body.getAttribute("data-title-key");
    if (titleKey && dict[titleKey]) {
      document.title = `Swinging Bottle ${dict[titleKey]}`;
    }

    if (langFlag) {
      langFlag.innerHTML = FLAG_SVGS[lang] || FLAG_SVGS.en;
    }

    if (langBtn) {
      langBtn.setAttribute(
        "aria-label",
        lang === "fr" ? "Langue : Français" : "Language: English"
      );
    }

    langOptions.forEach((opt) => {
      const isActive = opt.getAttribute("data-lang-option") === lang;
      opt.classList.toggle("is-active", isActive);
      opt.setAttribute("aria-checked", String(isActive));
    });
  }

  function closeLangMenu() {
    if (!langSwitch || !langBtn) return;
    langSwitch.classList.remove("is-open");
    langBtn.setAttribute("aria-expanded", "false");
  }

  function closeMobileNav() {
    if (!siteNav || !menuToggle) return;
    siteNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      closeLangMenu();
      const willOpen = !siteNav.classList.contains("is-open");
      siteNav.classList.toggle("is-open", willOpen);
      menuToggle.setAttribute("aria-expanded", String(willOpen));
    });

    document.addEventListener("click", (e) => {
      if (!siteNav.contains(e.target) && !menuToggle.contains(e.target)) {
        closeMobileNav();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMobileNav();
    });
  }

  if (langSwitch && langBtn) {
    langBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      closeMobileNav();
      const willOpen = !langSwitch.classList.contains("is-open");
      langSwitch.classList.toggle("is-open", willOpen);
      langBtn.setAttribute("aria-expanded", String(willOpen));
    });

    langOptions.forEach((opt) => {
      opt.addEventListener("click", (e) => {
        e.stopPropagation();
        const chosen = opt.getAttribute("data-lang-option");
        if (chosen === "en" || chosen === "fr") {
          saveLang(chosen);
          applyLanguage(chosen);
        }
        closeLangMenu();
      });
    });

    document.addEventListener("click", (e) => {
      if (!langSwitch.contains(e.target)) closeLangMenu();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLangMenu();
    });
  }

  applyLanguage(getSavedLang());

  // =========================================================================
  // Swinging Bottle Pendulum Physics (homepage only)
  // =========================================================================
  const logoCenter = document.getElementById("logoCenter");
  const bottleRig = document.getElementById("bottleRig");
  const waterRect = document.getElementById("waterRect");
  if (!logoCenter || !bottleRig || !waterRect) return;

  // Exact normalized coordinates of the golden pivot node inside 814x1068 artwork
  const NODE_X_RATIO = 0.0989;
  const NODE_Y_RATIO = 0.0758;

  // Center of symmetry of the bottle interior cavity in 814x1068 SVG space
  const WATER_PIVOT_X = 562;
  const WATER_PIVOT_Y = 793;

  // Resting angle of the bottle in the unrotated artwork (degrees right of straight down)
  const REST_ANGLE_DEG = 34.01;
  const MAX_SWING_DEG = 60;

  // Original desktop spring-pendulum parameters (also used while dragging on touch)
  const STIFFNESS = 34;
  const DAMPING = 6.4;

  // Free pendulum oscillation on mobile touch release
  const FREE_STIFFNESS = 22;
  const FREE_DAMPING = 0.75;

  let currentAngle = 0;
  let targetAngle = 0;
  let velocity = 0;
  let isFreeSwinging = false;
  let isTouchDragging = false;
  let lastTime = 0;
  let rafId = null;

  const sides = Array.from(document.querySelectorAll(".side"));

  function clearActiveSides() {
    sides.forEach((s) => s.classList.remove("is-active"));
  }

  function activateSide(sideEl) {
    sides.forEach((s) => s.classList.toggle("is-active", s === sideEl));
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function applyRotation(angleFromDownDeg) {
    const cssRotateDeg = REST_ANGLE_DEG - angleFromDownDeg;
    bottleRig.style.transform = `rotate(${cssRotateDeg.toFixed(3)}deg)`;
    // Counter-rotate water by exact opposite angle so water surface stays always parallel to the ground
    waterRect.setAttribute(
      "transform",
      `rotate(${(-cssRotateDeg).toFixed(3)} ${WATER_PIVOT_X} ${WATER_PIVOT_Y})`
    );
  }

  function updateTargetFromPointer(clientX, clientY) {
    const rect = logoCenter.getBoundingClientRect();
    const pivotX = rect.left + rect.width * NODE_X_RATIO;
    const pivotY = rect.top + rect.height * NODE_Y_RATIO;

    const dx = clientX - pivotX;
    const dy = Math.max(clientY - pivotY, window.innerHeight * 0.22);

    const angleDeg = Math.atan2(dx, dy) * (180 / Math.PI);
    isFreeSwinging = false;
    targetAngle = clamp(angleDeg, -MAX_SWING_DEG, MAX_SWING_DEG);
    startLoop();
  }

  function returnToZero() {
    isTouchDragging = false;
    isFreeSwinging = false;
    targetAngle = 0;
    startLoop();
  }

  function releaseToEquilibrium() {
    isTouchDragging = false;
    isFreeSwinging = true;
    // If released quickly after a tap before the bottle finished swinging out, give a gentle swing impulse
    if (Math.abs(currentAngle) < 10 && Math.abs(targetAngle) > 6) {
      velocity += Math.sign(targetAngle) * Math.min(Math.abs(targetAngle) * 3.6, 125);
    } else {
      // Cap release velocity so swinging lasts longer without widening the swing range
      velocity = clamp(velocity, -60, 60);
    }
    targetAngle = 0;
    startLoop();
  }

  function step(now) {
    if (!lastTime) lastTime = now;
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    const stiffness = isFreeSwinging ? FREE_STIFFNESS : STIFFNESS;
    const damping = isFreeSwinging ? FREE_DAMPING : DAMPING;

    const force = (targetAngle - currentAngle) * stiffness;
    velocity += (force - velocity * damping) * dt;
    currentAngle += velocity * dt;

    applyRotation(currentAngle);

    if (Math.abs(targetAngle - currentAngle) < 0.03 && Math.abs(velocity) < 0.05) {
      currentAngle = targetAngle;
      velocity = 0;
      applyRotation(currentAngle);
      rafId = null;
      lastTime = 0;
      return;
    }

    rafId = requestAnimationFrame(step);
  }

  function startLoop() {
    if (rafId === null) {
      lastTime = 0;
      rafId = requestAnimationFrame(step);
    }
  }

  function resetState() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    lastTime = 0;
    velocity = 0;
    currentAngle = 0;
    targetAngle = 0;
    isFreeSwinging = false;
    isTouchDragging = false;
    applyRotation(0);
    clearActiveSides();
    closeLangMenu();
    closeMobileNav();
    applyLanguage(getSavedLang());
    if (document.activeElement && typeof document.activeElement.blur === "function") {
      document.activeElement.blur();
    }
  }

  /* Mouse movement (desktop) + touch drag (mobile) */
  window.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "touch") return;
    if (e.target.closest(".site-header")) {
      clearActiveSides();
      return;
    }
    if (e.target.closest(".side__cta")) return;
    const tappedSide = e.target.closest(".side");
    if (tappedSide) {
      activateSide(tappedSide);
    }
    isTouchDragging = true;
    updateTargetFromPointer(e.clientX, e.clientY);
  });

  window.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") {
      if (!isTouchDragging) return;
      const elUnderFinger = document.elementFromPoint(e.clientX, e.clientY);
      const sideUnderFinger = elUnderFinger ? elUnderFinger.closest(".side") : null;
      if (sideUnderFinger) activateSide(sideUnderFinger);
      updateTargetFromPointer(e.clientX, e.clientY);
      return;
    }
    updateTargetFromPointer(e.clientX, e.clientY);
  });

  window.addEventListener("pointerup", (e) => {
    if (e.pointerType === "touch") {
      releaseToEquilibrium();
    }
  });

  window.addEventListener("pointercancel", (e) => {
    if (e.pointerType === "touch") {
      releaseToEquilibrium();
    }
  });

  function handleDesktopLeave() {
    if (isFreeSwinging) return;
    returnToZero();
  }

  document.documentElement.addEventListener("mouseleave", handleDesktopLeave);
  document.documentElement.addEventListener("pointerleave", (e) => {
    if (e.pointerType === "touch") return;
    handleDesktopLeave();
  });
  document.addEventListener("mouseleave", handleDesktopLeave);
  window.addEventListener("mouseout", (e) => {
    if (!e.relatedTarget && !e.toElement) {
      handleDesktopLeave();
    }
  });
  window.addEventListener("pointerout", (e) => {
    if (e.pointerType === "touch") return;
    if (!e.relatedTarget) {
      handleDesktopLeave();
    }
  });
  window.addEventListener("blur", handleDesktopLeave);

  window.addEventListener("pagehide", resetState);
  window.addEventListener("pageshow", resetState);

  applyRotation(currentAngle);
})();
