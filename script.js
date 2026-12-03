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
      navContact: "Contact",
      pageTeam: "Team",
      pageContact: "Contact",
      labText: "Turning applied AI research into proprietary software.",
      factoryText: "Integrating established AI pipelines into your existing workflows.",
      knowMore: "Know more",
      rights: "All rights reserved.",
      /* Lab page */
      labHeading: "Research projects",
      labP1Title: "Autonomous Agent Orchestration",
      labP1Desc: "Multi-agent planning, reliable tool use, and self-correcting execution loops for complex software tasks.",
      labP1Status: "Active",
      labP2Title: "Domain-Specific Retrieval Systems",
      labP2Desc: "Hybrid semantic-symbolic indexing built for high-precision, grounded technical knowledge bases.",
      labP2Status: "Prototype",
      labP3Title: "Lightweight Edge Inference",
      labP3Desc: "Quantization and distillation pipelines bringing specialized models to local, low-latency environments.",
      labP3Status: "Research",
      labP4Title: "Human-in-the-Loop Evaluation",
      labP4Desc: "Continuous benchmarking harnesses measuring accuracy, reliability, and behavioral drift in production.",
      labP4Status: "Active",
      labCtaPrompt: "Interested in collaborating on applied AI research?",
      /* Factory page */
      factoryHeading: "Deployed Services",
      facU1Title: "Document & Contract Intelligence",
      facU1Desc: "Automated extraction, validation, and routing across invoices, RFPs, and legal documents connected directly to your ERP.",
      facU1Status: "Production",
      facU2Title: "Internal Knowledge Copilot",
      facU2Desc: "Secure search and synthesis over internal wikis, tickets, and technical documentation with strict permission boundaries.",
      facU2Status: "Production",
      facU3Title: "Customer Support Triage & Drafting",
      facU3Desc: "Real-time intent classification, ticket enrichment, and grounded reply drafting integrated into your existing helpdesk.",
      facU3Status: "Production",
      facU4Title: "Automated Reporting & Data Pipelines",
      facU4Desc: "Scheduled synthesis turning raw operational metrics and logs into structured executive summaries and actionable alerts.",
      facU4Status: "Production",
      factoryCtaPrompt: "Have a workflow ready for production AI?",
      ctaContact: "Get in touch",
      /* Team page */
      teamSquad: "Squad",
      teamExternal: "External Collaborators",
      teamM1Role: "Founder and CEO",
      teamM1Desc: "Leading applied AI research and orchestrating AI agents to deliver production-ready intelligent solutions.",
      teamM2Role: "AI Research Engineer",
      teamM2Desc: "Designing evaluation pipelines, retrieval architectures, and proprietary software prototypes.",
      teamE1Role: "ML Research Scientist",
      teamE1Desc: "Collaborating on model optimization, benchmarking, and domain-specific AI workflows.",
      teamE2Role: "Systems & Product Partner",
      teamE2Desc: "Supporting enterprise integrations, cloud infrastructure, and workflow deployment.",
      teamCtaPrompt: "Want to join or collaborate with the squad?",
    },
    fr: {
      navTeam: "Équipe",
      navContact: "Contact",
      pageTeam: "Équipe",
      pageContact: "Contact",
      labText: "Nous transformons la recherche appliquée en IA en logiciels propriétaires.",
      factoryText: "Nous intégrons des pipelines d'IA éprouvés dans vos workflows existants.",
      knowMore: "En savoir plus",
      rights: "Tous droits réservés.",
      /* Lab page */
      labHeading: "Projets de recherche",
      labP1Title: "Orchestration d'agents autonomes",
      labP1Desc: "Planification multi-agents, utilisation fiable d'outils et boucles d'exécution auto-correctives pour des tâches logicielles complexes.",
      labP1Status: "Actif",
      labP2Title: "Systèmes de recherche documentaire spécialisés",
      labP2Desc: "Indexation hybride sémantique et symbolique conçue pour des bases de connaissances techniques ultra-précises.",
      labP2Status: "Prototype",
      labP3Title: "Inférence légère en local",
      labP3Desc: "Pipelines de quantification et distillation déployant des modèles spécialisés dans des environnements locaux à faible latence.",
      labP3Status: "Recherche",
      labP4Title: "Évaluation avec humain dans la boucle",
      labP4Desc: "Bancs d'évaluation continus mesurant précision, fiabilité et dérive des modèles en conditions réelles.",
      labP4Status: "Actif",
      labCtaPrompt: "Envie de collaborer sur un projet de recherche appliquée en IA ?",
      /* Factory page */
      factoryHeading: "Services déployés",
      facU1Title: "Intelligence documentaire & contrats",
      facU1Desc: "Extraction, validation et routage automatisés des factures, appels d'offres et documents juridiques connectés à votre ERP.",
      facU1Status: "Production",
      facU2Title: "Copilote de connaissances interne",
      facU2Desc: "Recherche et synthèse sécurisées sur vos wikis, tickets et documentations techniques avec gestion stricte des droits d'accès.",
      facU2Status: "Production",
      facU3Title: "Tri et rédaction pour le support client",
      facU3Desc: "Classification en temps réel, enrichissement de tickets et rédaction de réponses sourcées directement dans votre helpdesk.",
      facU3Status: "Production",
      facU4Title: "Reporting et pipelines de données automatisés",
      facU4Desc: "Synthèses planifiées transformant vos métriques et logs opérationnels en résumés exécutifs et alertes exploitables.",
      facU4Status: "Production",
      factoryCtaPrompt: "Un workflow prêt à intégrer l'IA en production ?",
      ctaContact: "Nous contacter",
      /* Team page */
      teamSquad: "Squad",
      teamExternal: "Collaborateurs externes",
      teamM1Role: "Fondateur et CEO",
      teamM1Desc: "Dirige la recherche appliquée en IA et orchestre des agents IA pour concevoir des solutions intelligentes prêtes pour la production.",
      teamM2Role: "Ingénieur Recherche IA",
      teamM2Desc: "Conçoit les pipelines d'évaluation, architectures de recherche et prototypes logiciels propriétaires.",
      teamE1Role: "Chercheur en ML",
      teamE1Desc: "Collabore sur l'optimisation de modèles, les benchmarks et les workflows IA spécialisés.",
      teamE2Role: "Partenaire Systèmes & Produit",
      teamE2Desc: "Accompagne les intégrations entreprise, l'infrastructure cloud et le déploiement de workflows.",
      teamCtaPrompt: "Envie de rejoindre ou de collaborer avec la squad ?",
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

  // Original calm spring-pendulum parameters
  const STIFFNESS = 34;
  const DAMPING = 6.4;

  let currentAngle = 0;
  let targetAngle = 0;
  let velocity = 0;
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
    targetAngle = clamp(angleDeg, -MAX_SWING_DEG, MAX_SWING_DEG);
    startLoop();
  }

  function returnToZero() {
    isTouchDragging = false;
    targetAngle = 0;
    startLoop();
  }

  function step(now) {
    if (!lastTime) lastTime = now;
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    const force = (targetAngle - currentAngle) * STIFFNESS;
    velocity += (force - velocity * DAMPING) * dt;
    currentAngle += velocity * dt;

    applyRotation(currentAngle);

    if (Math.abs(targetAngle - currentAngle) < 0.03 && Math.abs(velocity) < 0.03) {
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
      returnToZero();
    }
  });

  window.addEventListener("pointercancel", (e) => {
    if (e.pointerType === "touch") {
      returnToZero();
    }
  });

  document.documentElement.addEventListener("mouseleave", returnToZero);
  document.documentElement.addEventListener("pointerleave", returnToZero);
  document.addEventListener("mouseleave", returnToZero);
  window.addEventListener("mouseout", (e) => {
    if (!e.relatedTarget && !e.toElement) {
      returnToZero();
    }
  });
  window.addEventListener("pointerout", (e) => {
    if (!e.relatedTarget) {
      returnToZero();
    }
  });
  window.addEventListener("blur", returnToZero);

  window.addEventListener("pagehide", resetState);
  window.addEventListener("pageshow", resetState);

  applyRotation(currentAngle);
})();
