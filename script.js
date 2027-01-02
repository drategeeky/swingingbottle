(() => {
  // Clean .html extension from URL bar on web hosting; keep local file:// preview working
  function rewriteLocalLinks(root = document) {
    if (window.location.protocol !== "file:") return;
    root.querySelectorAll('a[href^="/"]').forEach((link) => {
      const href = link.getAttribute("href");
      if (href === "/") {
        link.setAttribute("href", "index.html");
      } else {
        const match = href.match(/^\/([a-z0-9-]+)(\?[^#]*)?(#.*)?$/i);
        if (match) {
          link.setAttribute("href", `${match[1]}.html${match[2] || ""}${match[3] || ""}`);
        }
      }
    });
  }

  if (window.location.protocol === "file:") {
    rewriteLocalLinks(document);
  } else if (window.location.pathname.endsWith(".html")) {
    const cleanPath = window.location.pathname
      .replace(/\/index\.html$/, "/")
      .replace(/\.html$/, "");
    history.replaceState(null, "", cleanPath + window.location.search + window.location.hash);
  }

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // =========================================================================
  // Language Switcher (EN / FR)
  // Keeps "Swinging Bottle", "Lab", and "Factory" untranslated.
  // =========================================================================
  const TRANSLATIONS = {
    en: {
      navFounder: "Founder",
      navContact: "Contact",
      navRequestDemo: "Request a demo",
      navBookMeeting: "Book a meeting",
      pageFounder: "Founder",
      pageContact: "Contact",
      pageRequestDemo: "Request Demo",
      pageBookMeeting: "Book Meeting",
      labText: "Turning applied AI into software tools for renewable energy developers.",
      factoryText: "Providing AI-powered services for renewable energy developers.",
      knowMore: "Know more",
      rights: "All rights reserved.",
      /* Lab page */
      labHeading: "Tools",
      labLead: `SB Lab is Swinging Bottle's applied AI software studio for renewable energy developers. We design and build interactive geospatial and AI tools — powering the turnkey services delivered by <a href="/factory">SB Factory</a> — to help renewable energy teams explore high-impact use cases and validate value quickly.`,
      labP1Title: "AI-assisted build-up play in a football match",
      labP1Desc: "Spatio-temporal modeling of player positioning and defensive shapes to identify optimal line-breaking passing lanes in real time.",
      labP3Title: "AI-assisted rooftop prospecting for solar installations",
      labP3Desc: "Identifies and ranks the highest-potential commercial and residential rooftops from aerial imagery, estimating solar energy yield to help solar installers and developers qualify prospects faster.",
      labP4Title: "AI-assisted car park prospecting for solar canopies",
      labP4Desc: "Detects outdoor car parks from aerial imagery, estimates usable canopy area, and scores their solar production potential to help developers prioritize qualified commercial leads.",
      labCtaPrompt: "Interested in testing or co-building an AI tool?",
      demoAvailable: "Demo available",
      demoSoon: "Demo coming soon",
      tryDemo: "Try Demo",
      demoDesktopOnlyTitle: "Available on desktop only",
      demoDesktopOnlyDesc: "This interactive demo is available only on the desktop version of the website.",
      /* Factory page */
      factoryHeading: "Services",
      factoryLead: `SB Factory is Swinging Bottle's service delivery division for renewable energy developers, powered by the AI software developed in <a href="/lab">SB Lab</a>. We turn our in-house geospatial and AI engines into turnkey services — from site prospecting and yield assessment to qualified lead generation — helping renewable energy teams identify high-potential projects faster and make data-driven decisions with confidence.`,
      factoryEmptyLead: `Our AI-powered services are tailored to each renewable energy developer's workflow. <a href="/contact">Contact us</a> to discuss your prospecting or operational needs.`,
      facP1Title: "CanopiaDB — Loi APER Solar Canopy Prospecting",
      facP1Desc: "Powered by Solar Parking Prospector, this service identifies outdoor car parks subject to Loi APER solar canopy obligations, evaluates their photovoltaic production potential, and delivers qualified site prospects ready for canopy installation projects.",
      facP1DescHtml: `Powered by <a href="/lab#solar-parking-prospector">Solar Parking Prospector</a>, this service identifies outdoor car parks subject to Loi APER solar canopy obligations, evaluates their photovoltaic production potential, and delivers qualified site prospects ready for canopy installation projects.`,
      viewService: "View Service",
      facU2Title: "Health Insurance Cost Prediction",
      facU2Desc: "Predictive modeling pipeline integrated into health insurer underwriting and pricing workflows to forecast individual medical costs and support accurate, transparent risk assessment.",
      factoryCtaPrompt: "Interested in our AI-powered services for renewable energy developers?",
      ctaContact: "Get in touch",
      /* Contact page */
      contactHeading: "Contact Us",
      contactTypeLabel: "You are",
      contactCompany: "Company",
      contactPerson: "Person",
      contactCompanyName: "Company name",
      contactCompanyPlaceholder: "Your company name",
      contactFirstName: "First name",
      contactFirstNamePlaceholder: "Your first name",
      contactLastName: "Last name",
      contactLastNamePlaceholder: "Your last name",
      contactEmail: "Email",
      contactEmailPlaceholder: "name@example.com",
      contactPhone: "Phone number",
      contactPhonePlaceholder: "+33 6 00 00 00 00",
      contactMessage: "Message",
      contactMessagePlaceholder: "Tell us about your project or question...",
      contactAttach: "Attach a file",
      contactFileEmpty: "Choose a file (optional)",
      contactSend: "Send",
      contactSending: "Sending...",
      contactSent: "Thank you for your message, a member of the staff will reach out to you very soon.",
      contactError: "Unable to send your message right now. Please try again or email samy@swingingbottle.com directly.",
      contactRequired: "Please fill out this field.",
      contactInvalidEmail: "Please enter a valid email address.",
      /* Request Demo page */
      demoRequestHeading: "Request a Demo",
      demoRequestLead: "Select the tool you would like to explore and share your details — our team will reach out quickly with your access credentials.",
      demoPrototypeLabel: "Tool",
      demoPrototypePlaceholder: "Select a tool",
      demoProtoSolar: "Solar Roof Prospector — AI-assisted rooftop prospecting for solar installations",
      demoProtoParking: "Solar Parking Prospector — AI-assisted car park prospecting for solar canopies",
      demoFullNameLabel: "Full name",
      demoFullNamePlaceholder: "Your full name",
      demoSubmit: "Request demo",
      demoSent: "Thank you for your demo request, a member of our team will reach out to you very soon with your access details.",
      backToLab: "Back to SB Lab",
      /* Book a Meeting page */
      meetingHeading: "Book a Meeting",
      meetingLead: "Choose a day in the calendar and a preferred time slot — our team will send you a calendar invitation promptly.",
      meetingDateLabel: "Preferred date",
      meetingDatePlaceholder: "Select a day in the calendar",
      meetingTimeLabel: "Time slot",
      meetingTimezone: "Paris (CET)",
      meetingMorning: "Morning",
      meetingAfternoon: "Afternoon",
      meetingSubmit: "Book a meeting",
      meetingDateRequired: "Please choose a day in the calendar.",
      meetingTimeRequired: "Please select a time slot.",
      meetingSent: "Thank you for your meeting request, our team will send you a confirmation very soon.",
      backToHome: "Back to home",
      /* Founder profile page */
      samyTabAbout: "About",
      samyTabPublications: "Publications",
      samyTabExperience: "Experience",
      samyTabTalks: "Talks & Teaching",
      samyWebsite: "Website",
      samySubtitle: "Founder, CEO & CTO @ Swinging Bottle",
      samyBio1: `I am the Founder, CEO &amp; CTO of Swinging Bottle, where I lead strategic direction, operations, applied AI research, technical architecture, and production delivery across <a href="/lab">SB Lab</a> and <a href="/factory">SB Factory</a>.`,
      samyBio2: `I hold an M.Sc. in Computer Science from <a href="https://en.wikipedia.org/wiki/%C3%89cole_nationale_sup%C3%A9rieure_d%27informatique_et_de_math%C3%A9matiques_appliqu%C3%A9es_de_Grenoble" target="_blank" rel="noopener noreferrer">Ensimag</a> and a Ph.D. in applied AI for agro-ecology at <a href="https://en.wikipedia.org/wiki/INRAE" target="_blank" rel="noopener noreferrer">INRAE</a>. Combining scientific rigor with end-to-end technical and executive leadership, I oversee client alignment, priorities, and delivery from research to reliable, real-world production systems.`,
      samyInterestsHeading: "Research interests",
      samyInt1: "Applied AI",
      samyInt2: "Autonomous Agents",
      samyInt3: "Sports Analytics",
      samyInt4: "Spatio-Temporal Modeling",
      samyInt5: "Production ML Systems",
      samyPubHeading: "Publications & Research",
      samyPub1Title: "AI-guided line breaking pass in a football match",
      samyPub1Meta: "Samy · SB Lab · Ongoing R&D",
      samyPub1Desc: "Spatio-temporal modeling of player positioning and defensive structures to identify optimal line-breaking passing lanes in real time.",
      samyExpHeading: "Experience",
      samyExp1Title: "Founder, CEO & CTO — Swinging Bottle",
      samyExp1Meta: "Present",
      samyExp1Desc: "Leading Swinging Bottle's strategy, operations, applied AI research, and technical architecture across SB Lab and SB Factory.",
      samyExp2Title: "Ph.D. in Artificial Intelligence & Applied Research",
      samyExp2Meta: "Research & Engineering",
      samyExp2Desc: "Doctoral research in machine learning, algorithmic modeling, and intelligent software systems.",
      samyTalksHeading: "Talks & Teaching",
      samyTalk1Title: "Applied AI & Agentic Workflows in Production",
      samyTalk1Meta: "Invited Talk · Swinging Bottle",
      samyTalk1Desc: "Bridging the gap between experimental AI prototypes and dependable, maintainable production pipelines.",
    },
    fr: {
      navFounder: "Fondateur",
      navContact: "Contact",
      navRequestDemo: "Demander une démo",
      navBookMeeting: "Prendre un RDV",
      pageFounder: "Fondateur",
      pageContact: "Contact",
      pageRequestDemo: "Demander une démo",
      pageBookMeeting: "Prendre un RDV",
      labText: "Nous transformons l'IA appliquée en outils logiciels pour les développeurs EnR.",
      factoryText: "Nous fournissons des services propulsés par l'IA pour les développeurs EnR.",
      knowMore: "En savoir plus",
      rights: "Tous droits réservés.",
      /* Lab page */
      labHeading: "Outils",
      labLead: `SB Lab est le studio logiciel d'IA appliquée de Swinging Bottle dédié aux développeurs EnR. Nous concevons et développons des outils géospatiaux et IA interactifs — qui propulsent les services clé en main de <a href="/factory">SB Factory</a> — pour aider les équipes EnR à explorer des cas d'usage à fort impact et valider rapidement leur valeur.`,
      labP1Title: "Construction du jeu assistée par IA dans un match de football",
      labP1Desc: "Modélisation spatio-temporelle du placement des joueurs et des blocs défensifs pour identifier en temps réel les passes optimales cassant les lignes.",
      labP3Title: "Prospection de toitures photovoltaïques assistée par IA",
      labP3Desc: "Identifie et classe les toitures commerciales et résidentielles les plus prometteuses à partir d'imagerie aérienne, en estimant leur potentiel de production solaire pour aider les installateurs et développeurs à qualifier leurs prospects plus rapidement.",
      labP4Title: "Prospection de parkings pour ombrières photovoltaïques",
      labP4Desc: "Détecte les parkings extérieurs à partir d'imagerie aérienne, estime la surface d'ombrières exploitable et évalue leur potentiel de production solaire pour aider les développeurs à cibler des prospects qualifiés.",
      labCtaPrompt: "Envie de tester ou de co-construire un outil IA ?",
      demoAvailable: "Démo disponible",
      demoSoon: "Démo bientôt disponible",
      tryDemo: "Essayer la démo",
      /* Factory page */
      factoryHeading: "Services",
      factoryLead: `SB Factory est le pôle services de Swinging Bottle dédié aux développeurs EnR, propulsé par les logiciels d'IA développés au sein de <a href="/lab">SB Lab</a>. Nous transformons nos moteurs géospatiaux et IA internes en services clé en main — de la prospection foncière et l'évaluation de potentiel énergétique à la génération de prospects qualifiés — pour aider les équipes EnR à identifier plus vite les projets à fort potentiel et décider sur la base de données fiables.`,
      factoryEmptyLead: `Nos services propulsés par l'IA sont adaptés aux besoins de chaque développeur EnR. <a href="/contact">Contactez-nous</a> pour échanger sur vos enjeux de prospection ou d'exploitation.`,
      facP1Title: "CanopiaDB — Prospection d'Ombrières Photovoltaïques (Loi APER)",
      facP1Desc: "Propulsé par Solar Parking Prospector, ce service identifie les parkings extérieurs soumis aux obligations d'ombrières de la loi APER, évalue leur potentiel de production photovoltaïque et fournit des prospects qualifiés prêts pour vos chantiers d'installation d'ombrières.",
      facP1DescHtml: `Propulsé par <a href="/lab#solar-parking-prospector">Solar Parking Prospector</a>, ce service identifie les parkings extérieurs soumis aux obligations d'ombrières de la loi APER, évalue leur potentiel de production photovoltaïque et fournit des prospects qualifiés prêts pour vos chantiers d'installation d'ombrières.`,
      viewService: "Voir le service",
      facU2Title: "Prédiction des coûts d'assurance santé",
      facU2Desc: "Pipeline de modélisation prédictive intégré aux workflows de souscription et de tarification des assureurs santé pour estimer les dépenses médicales individuelles et soutenir une évaluation précise et transparente des risques.",
      factoryCtaPrompt: "Intéressé par nos services propulsés par l'IA pour les développeurs EnR ?",
      ctaContact: "Nous contacter",
      /* Contact page */
      contactHeading: "Nous contacter",
      contactTypeLabel: "Vous êtes",
      contactCompany: "Entreprise",
      contactPerson: "Particulier",
      contactCompanyName: "Nom de l'entreprise",
      contactCompanyPlaceholder: "Nom de votre entreprise",
      contactFirstName: "Prénom",
      contactFirstNamePlaceholder: "Votre prénom",
      contactLastName: "Nom",
      contactLastNamePlaceholder: "Votre nom",
      contactEmail: "Email",
      contactEmailPlaceholder: "nom@exemple.com",
      contactPhone: "Téléphone",
      contactPhonePlaceholder: "+33 6 00 00 00 00",
      contactMessage: "Message",
      contactMessagePlaceholder: "Parlez-nous de votre projet ou de votre question...",
      contactAttach: "Joindre un fichier",
      contactFileEmpty: "Choisir un fichier (optionnel)",
      contactSend: "Envoyer",
      contactSending: "Envoi en cours...",
      contactSent: "Merci pour votre message, un membre du staff vous contactera très bientôt.",
      contactError: "Impossible d'envoyer votre message pour le moment. Veuillez réessayer ou écrire directement à samy@swingingbottle.com.",
      contactRequired: "Veuillez renseigner ce champ.",
      contactInvalidEmail: "Veuillez saisir une adresse email valide.",
      /* Request Demo page */
      demoRequestHeading: "Demander une démo",
      demoRequestLead: "Sélectionnez l'outil que vous souhaitez découvrir et laissez vos coordonnées — notre équipe vous contactera rapidement avec vos accès.",
      demoPrototypeLabel: "Outil",
      demoPrototypePlaceholder: "Sélectionnez un outil",
      demoProtoSolar: "Solar Roof Prospector — Prospection de toitures photovoltaïques assistée par IA",
      demoProtoParking: "Solar Parking Prospector — Prospection de parkings pour ombrières photovoltaïques",
      demoFullNameLabel: "Nom complet",
      demoFullNamePlaceholder: "Votre nom et prénom",
      demoSubmit: "Demander une démo",
      demoSent: "Merci pour votre demande de démo, un membre de notre équipe vous contactera très bientôt avec vos identifiants d'accès.",
      /* Book a Meeting page */
      meetingHeading: "Prendre un RDV",
      meetingLead: "Choisissez un jour dans le calendrier ainsi qu'un créneau horaire — notre équipe vous enverra rapidement une invitation.",
      meetingDateLabel: "Date souhaitée",
      meetingDatePlaceholder: "Sélectionnez un jour dans le calendrier",
      meetingTimeLabel: "Créneau horaire",
      meetingTimezone: "Paris (CET)",
      meetingMorning: "Matin",
      meetingAfternoon: "Après-midi",
      meetingSubmit: "Confirmer le RDV",
      meetingDateRequired: "Veuillez choisir un jour dans le calendrier.",
      meetingTimeRequired: "Veuillez sélectionner un créneau horaire.",
      meetingSent: "Merci pour votre demande de rendez-vous, notre équipe vous enverra une confirmation très prochainement.",
      backToHome: "Retour à l'accueil",
      /* Founder profile page */
      samyTabAbout: "À propos",
      samyTabPublications: "Publications",
      samyTabExperience: "Parcours",
      samyTabTalks: "Conférences & Enseignement",
      samyWebsite: "Site web",
      samySubtitle: "Fondateur, CEO & CTO @ Swinging Bottle",
      samyBio1: `Je suis Fondateur, CEO &amp; CTO de Swinging Bottle, où j'assure le pilotage stratégique, les opérations, la recherche appliquée en IA, l'architecture technique et la mise en production au sein de <a href="/lab">SB Lab</a> et <a href="/factory">SB Factory</a>.`,
      samyBio2: `Je suis diplômé ingénieur en informatique de l'<a href="https://fr.wikipedia.org/wiki/%C3%89cole_nationale_sup%C3%A9rieure_d%27informatique_et_de_math%C3%A9matiques_appliqu%C3%A9es_de_Grenoble" target="_blank" rel="noopener noreferrer">Ensimag</a> et titulaire d'un doctorat en IA appliquée à l'agro-écologie à <a href="https://fr.wikipedia.org/wiki/Institut_national_de_recherche_pour_l%27agriculture,_l%27alimentation_et_l%27environnement" target="_blank" rel="noopener noreferrer">INRAE</a>. Alliant rigueur scientifique, direction technique et gouvernance stratégique, je supervise l'alignement client, les priorités et le déploiement de nos initiatives IA en systèmes fiables en production.`,
      samyInterestsHeading: "Thèmes de recherche",
      samyInt1: "IA appliquée",
      samyInt2: "Agents autonomes",
      samyInt3: "Analyse sportive",
      samyInt4: "Modélisation spatio-temporelle",
      samyInt5: "Systèmes ML en production",
      samyPubHeading: "Publications & Recherche",
      samyPub1Title: "Passe cassant les lignes guidée par IA dans un match de football",
      samyPub1Meta: "Samy · SB Lab · Projet R&D en cours",
      samyPub1Desc: "Modélisation spatio-temporelle du placement des joueurs et des blocs défensifs pour identifier en temps réel les passes optimales cassant les lignes.",
      samyExpHeading: "Parcours",
      samyExp1Title: "Fondateur, CEO & CTO — Swinging Bottle",
      samyExp1Meta: "Aujourd'hui",
      samyExp1Desc: "Pilote la stratégie, les opérations, la recherche appliquée en IA et l'architecture technique de SB Lab et SB Factory.",
      samyExp2Title: "Doctorat (Ph.D) en Intelligence Artificielle & Recherche Appliquée",
      samyExp2Meta: "Recherche & Ingénierie",
      samyExp2Desc: "Travaux doctoraux en machine learning, modélisation algorithmique et systèmes logiciels intelligents.",
      samyTalksHeading: "Conférences & Enseignement",
      samyTalk1Title: "IA appliquée & workflows agentiques en production",
      samyTalk1Meta: "Intervention · Swinging Bottle",
      samyTalk1Desc: "Passer des prototypes IA expérimentaux à des pipelines de production fiables et maintenables.",
      /* About ("?") page */
      aboutHeading: "Pourquoi Swinging Bottle ?",
      aboutP1: "Swinging Bottle est une entreprise d'IA appliquée qui conçoit des outils logiciels géospatiaux et des services clé en main pour les développeurs EnR, transformant des données complexes en impact métier concret et mesurable.",
      aboutP2: "Comme la bouteille en balancier de notre logo — toujours en mouvement tout en restant parfaitement stable — nous suivons le rythme rapide de l'innovation en IA tout en déployant des outils logiciels et des services fiables, conçus pour performer au cœur de vos opérations.",
      aboutWhoHeading: "Qui sommes-nous ?",
      aboutWhoP1: "Nous sommes un studio d'IA appliquée qui aide les développeurs EnR à avancer plus vite grâce à l'intelligence artificielle — en transformant les données géospatiales et opérationnelles en outils concrets et en services clé en main pour accélérer le déploiement des énergies propres.",
      aboutWhoP2: "De la prospection de toitures photovoltaïques par imagerie aérienne à l'identification de parkings soumis aux obligations d'ombrières de la loi APER, en passant par l'évaluation de potentiel énergétique et la génération de prospects qualifiés, nous livrons des systèmes d'IA et des services pragmatiques et mesurables pour permettre aux entreprises et aux territoires d'avancer avec confiance.",
      aboutFounderCard: "Rencontrez notre fondateur, alliant expertise en IA appliquée et exécution de bout en bout.",
      aboutCtaPrompt: "Envie de découvrir comment Swinging Bottle peut vous accompagner ?",
      /* Project detail pages */
      backToLab: "Retour à SB Lab",
      backToFactory: "Retour à SB Factory",
      projOverview: "Présentation",
      projDemoHeading: "Démo interactive bientôt disponible",
      projDemoSoonDesc: "Une démonstration interactive et une présentation détaillée de ce projet seront publiées ici prochainement.",
      demoDesktopOnlyTitle: "Disponible uniquement sur ordinateur",
      demoDesktopOnlyDesc: "Cette démonstration interactive est disponible uniquement sur la version ordinateur du site.",
      labP1Detail1: "Modélisation spatio-temporelle du placement des joueurs et des blocs défensifs pour identifier en temps réel les passes optimales cassant les lignes.",
      labP1Detail2: "Lors des phases de construction, des décisions en une fraction de seconde déterminent si une équipe brise le pressing adverse ou concède le ballon dans une zone dangereuse. Ce projet de recherche analyse les configurations spatiales en temps réel pour évaluer les options de progression et enrichir l'analyse tactique.",
      labP1Card1Title: "Méthodologie",
      labP1Card1Desc: "Modélisation spatio-temporelle des trajectoires de joueurs, des structures de pressing et de la géométrie des lignes défensives à partir de données de tracking et d'événements.",
      labP1Card2Title: "Résultats",
      labP1Card2Desc: "Évaluation en temps réel des lignes de passe, des probabilités de cassure de ligne et du compromis risque-bénéfice pour les staffs techniques et analystes vidéo.",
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

  function detectBrowserLang() {
    const langs =
      Array.isArray(navigator.languages) && navigator.languages.length
        ? navigator.languages
        : [navigator.language || navigator.userLanguage || ""];

    for (const raw of langs) {
      const code = String(raw || "").toLowerCase();
      if (code === "fr" || code.startsWith("fr-")) return "fr";
      if (code === "en" || code.startsWith("en-")) return "en";
    }
    return "en";
  }

  function getSavedLang() {
    try {
      const saved = localStorage.getItem("sb-lang");
      if (saved === "fr" || saved === "en") return saved;
    } catch (_) {
      // Ignore storage errors on restricted file:// contexts
    }
    return detectBrowserLang();
  }

  function saveLang(lang) {
    try {
      localStorage.setItem("sb-lang", lang);
    } catch (_) {
      // Ignore storage errors
    }
  }

  // Inject mobile "desktop-only" notice into every demo container before i18n snapshots
  document.querySelectorAll(".showcase-demo, .project-demo-box").forEach((demoEl) => {
    if (demoEl.classList.contains("showcase-demo--always-visible")) return;
    if (demoEl.querySelector(".demo-desktop-only")) return;
    const notice = document.createElement("div");
    notice.className = "demo-desktop-only";
    notice.innerHTML = `
      <svg class="project-demo-box__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
      <p class="project-demo-box__title" data-i18n="demoDesktopOnlyTitle">Available on desktop only</p>
      <p class="project-demo-box__desc" data-i18n="demoDesktopOnlyDesc">This interactive demo is available only on the desktop version of the website.</p>
    `;
    demoEl.appendChild(notice);
  });

  // Snapshot original English text/placeholders from the HTML so editing any HTML file directly always works
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.dataset.i18nEn = el.textContent;
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    el.dataset.i18nHtmlEn = el.innerHTML;
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.dataset.i18nPlaceholderEn = el.getAttribute("placeholder") || "";
  });

  let refreshMeetingCalendar = null;

  function applyLanguage(lang) {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      if (lang === "en") {
        if (el.dataset.i18nEn !== undefined) {
          el.textContent = el.dataset.i18nEn;
        }
      } else {
        const key = el.getAttribute("data-i18n");
        if (key && dict[key] !== undefined) {
          el.textContent = dict[key];
        }
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      if (lang === "en") {
        if (el.dataset.i18nHtmlEn !== undefined) {
          el.innerHTML = el.dataset.i18nHtmlEn;
        }
      } else {
        const key = el.getAttribute("data-i18n-html");
        if (key && dict[key] !== undefined) {
          el.innerHTML = dict[key];
        }
      }
      rewriteLocalLinks(el);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      if (lang === "en") {
        if (el.dataset.i18nPlaceholderEn !== undefined) {
          el.setAttribute("placeholder", el.dataset.i18nPlaceholderEn);
        }
      } else {
        const key = el.getAttribute("data-i18n-placeholder");
        if (key && dict[key] !== undefined) {
          el.setAttribute("placeholder", dict[key]);
        }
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

    // Clear any active contact validation tooltips on language switch
    document.querySelectorAll(".contact-tooltip").forEach((tip) => tip.remove());
    document.querySelectorAll(".is-invalid").forEach((el) => el.classList.remove("is-invalid"));

    if (typeof refreshMeetingCalendar === "function") {
      refreshMeetingCalendar();
    }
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

  const helpWidgets = Array.from(document.querySelectorAll(".team-help"));

  function closeHelpWidgets(except = null) {
    helpWidgets.forEach((help) => {
      if (help === except) return;
      help.classList.remove("is-open");
      const trigger = help.querySelector(".team-help__trigger");
      if (trigger) trigger.setAttribute("aria-expanded", "false");
    });
  }

  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      closeLangMenu();
      closeHelpWidgets();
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
      closeHelpWidgets();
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
  // Contact Form Interactions (contact.html only)
  // =========================================================================
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    const typeButtons = contactForm.querySelectorAll("[data-contact-type]");
    const typeInput = document.getElementById("contactType");
    const companyField = document.getElementById("companyField");
    const personFields = document.getElementById("personFields");
    const companyNameInput = document.getElementById("companyName");
    const firstNameInput = document.getElementById("firstName");
    const lastNameInput = document.getElementById("lastName");
    const fileBox = document.getElementById("fileBox");
    const fileInput = document.getElementById("attachment");
    const fileNameEl = document.getElementById("fileName");
    const fileClearBtn = document.getElementById("fileClear");
    const statusEl = document.getElementById("contactStatus");
    const confirmationEl = document.getElementById("contactConfirmation");
    const confirmationMessageEl = document.getElementById("contactConfirmationMessage");
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const validatableFields = Array.from(contactForm.querySelectorAll("input, textarea, select"));

    function clearFieldErrors() {
      contactForm.querySelectorAll(".contact-tooltip").forEach((tip) => tip.remove());
      validatableFields.forEach((f) => f.classList.remove("is-invalid"));
    }

    function showFieldError(field, message) {
      clearFieldErrors();
      field.classList.add("is-invalid");
      const container = field.closest(".contact-field");
      if (container) {
        const tip = document.createElement("div");
        tip.className = "contact-tooltip";
        tip.setAttribute("role", "alert");
        tip.innerHTML = `<span class="contact-tooltip__icon" aria-hidden="true">!</span><span></span>`;
        tip.lastElementChild.textContent = message;
        container.appendChild(tip);
      }
      field.focus();
    }

    validatableFields.forEach((field) => {
      field.addEventListener("input", () => {
        if (field.classList.contains("is-invalid")) {
          clearFieldErrors();
        }
      });
    });

    function setContactType(type) {
      clearFieldErrors();
      const isPerson = type === "person";
      if (typeInput) typeInput.value = type;

      typeButtons.forEach((btn) => {
        const active = btn.getAttribute("data-contact-type") === type;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });

      if (companyField) companyField.classList.toggle("is-hidden", isPerson);
      if (personFields) personFields.classList.toggle("is-hidden", !isPerson);

      if (companyNameInput) {
        companyNameInput.required = !isPerson;
        companyNameInput.disabled = isPerson;
      }
      if (firstNameInput) {
        firstNameInput.required = isPerson;
        firstNameInput.disabled = !isPerson;
      }
      if (lastNameInput) {
        lastNameInput.required = isPerson;
        lastNameInput.disabled = !isPerson;
      }
    }

    typeButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        setContactType(btn.getAttribute("data-contact-type"));
      });
    });

    function updateFileLabel() {
      if (!fileInput || !fileBox || !fileNameEl) return;
      const file = fileInput.files && fileInput.files[0];
      if (file) {
        fileBox.classList.add("has-file");
        fileNameEl.removeAttribute("data-i18n");
        fileNameEl.textContent = file.name;
      } else {
        fileBox.classList.remove("has-file");
        fileNameEl.setAttribute("data-i18n", "contactFileEmpty");
        const lang = document.documentElement.lang === "fr" ? "fr" : "en";
        fileNameEl.textContent = TRANSLATIONS[lang].contactFileEmpty;
      }
    }

    if (fileInput) {
      fileInput.addEventListener("change", updateFileLabel);
    }

    if (fileClearBtn && fileInput) {
      fileClearBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        fileInput.value = "";
        updateFileLabel();
      });
    }

    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const lang = document.documentElement.lang === "fr" ? "fr" : "en";
      const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;

      for (const field of validatableFields) {
        if (field.disabled || field.type === "hidden" || field.type === "file" || field.name === "_honey") continue;
        const val = (field.value || "").trim();
        if (field.required && !val) {
          showFieldError(field, dict.contactRequired);
          return;
        }
        if (field.type === "email" && val && !field.checkValidity()) {
          showFieldError(field, dict.contactInvalidEmail);
          return;
        }
      }

      clearFieldErrors();
      if (statusEl) {
        statusEl.textContent = "";
        statusEl.classList.remove("is-error");
      }

      const senderLabel =
        typeInput && typeInput.value === "person"
          ? `${(firstNameInput && firstNameInput.value.trim()) || ""} ${(lastNameInput && lastNameInput.value.trim()) || ""}`.trim()
          : (companyNameInput && companyNameInput.value.trim()) || "";

      const hasFile = Boolean(fileInput && fileInput.files && fileInput.files.length);
      const formData = new FormData(contactForm);
      formData.set(
        "_subject",
        senderLabel ? `[Swinging Bottle] Contact from ${senderLabel}` : "[Swinging Bottle] New contact message"
      );
      if (!hasFile) {
        formData.delete("attachment");
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = dict.contactSending;
      }

      const endpoint =
        contactForm.getAttribute("action") || "https://formsubmit.co/ajax/4d57bf59d1d86a5f27f255273afc50f5";
      const messageEl = document.getElementById("message");
      const canKeepAlive = !hasFile && (!messageEl || messageEl.value.length < 50000);

      const requestPromise = fetch(endpoint, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
        ...(canKeepAlive ? { keepalive: true } : {}),
      }).then(async (response) => {
        let data = null;
        try {
          data = await response.json();
        } catch {
          data = null;
        }
        const ok = response.ok && (!data || data.success === true || data.success === "true");
        if (!ok) {
          throw new Error((data && data.message) || `HTTP ${response.status}`);
        }
        return true;
      });

      // Keep the request running in the background without unhandled rejections if we release the UI early
      requestPromise.catch(() => {});

      const QUICK_RELEASE_MS = 1500;
      let timerId = null;
      const quickRelease = new Promise((resolve) => {
        timerId = window.setTimeout(() => resolve("background"), QUICK_RELEASE_MS);
      });

      try {
        await Promise.race([requestPromise, quickRelease]);
        if (timerId !== null) window.clearTimeout(timerId);

        if (confirmationEl) {
          if (confirmationMessageEl) {
            confirmationMessageEl.textContent = dict.contactSent;
          }
          contactForm.classList.add("is-hidden");
          confirmationEl.classList.remove("is-hidden");
        } else if (statusEl) {
          statusEl.textContent = dict.contactSent;
          statusEl.classList.remove("is-error");
        }
        contactForm.reset();
        setContactType("company");
        updateFileLabel();
      } catch {
        if (timerId !== null) window.clearTimeout(timerId);
        if (statusEl) {
          statusEl.textContent = dict.contactError;
          statusEl.classList.add("is-error");
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          const activeLang = document.documentElement.lang === "fr" ? "fr" : "en";
          submitBtn.textContent = (TRANSLATIONS[activeLang] || TRANSLATIONS.en).contactSend;
        }
      }
    });

    setContactType("company");
  }

  // =========================================================================
  // Request Demo Form Interactions (request-demo.html only)
  // =========================================================================
  const demoRequestForm = document.getElementById("demoRequestForm");
  if (demoRequestForm) {
    const prototypeSelect = document.getElementById("demoPrototype");
    const fullNameInput = document.getElementById("demoName");
    const companyInput = document.getElementById("demoCompany");
    const statusEl = document.getElementById("demoStatus");
    const confirmationEl = document.getElementById("demoConfirmation");
    const confirmationMessageEl = document.getElementById("demoConfirmationMessage");
    const submitBtn = demoRequestForm.querySelector('button[type="submit"]');
    const validatableFields = Array.from(demoRequestForm.querySelectorAll("input, textarea, select"));

    function syncSelectEmptyState() {
      if (!prototypeSelect) return;
      prototypeSelect.classList.toggle("is-empty", !prototypeSelect.value);
    }

    function clearDemoFieldErrors() {
      demoRequestForm.querySelectorAll(".contact-tooltip").forEach((tip) => tip.remove());
      validatableFields.forEach((f) => f.classList.remove("is-invalid"));
    }

    function showDemoFieldError(field, message) {
      clearDemoFieldErrors();
      field.classList.add("is-invalid");
      const container = field.closest(".contact-field");
      if (container) {
        const tip = document.createElement("div");
        tip.className = "contact-tooltip";
        tip.setAttribute("role", "alert");
        tip.innerHTML = `<span class="contact-tooltip__icon" aria-hidden="true">!</span><span></span>`;
        tip.lastElementChild.textContent = message;
        container.appendChild(tip);
      }
      field.focus();
    }

    // Pre-select tool if passed via ?tool=<slug> (or legacy ?prototype=<slug>)
    if (prototypeSelect) {
      try {
        const params = new URLSearchParams(window.location.search);
        const protoParam = (params.get("tool") || params.get("prototype") || "").trim().toLowerCase();
        if (protoParam) {
          const matchingOption = Array.from(prototypeSelect.options).find(
            (opt) =>
              (opt.getAttribute("data-slug") || "").toLowerCase() === protoParam ||
              opt.value.toLowerCase() === protoParam
          );
          if (matchingOption) {
            prototypeSelect.value = matchingOption.value;
          }
        }
      } catch {
        // Ignore URL parsing issues
      }
      syncSelectEmptyState();
      prototypeSelect.addEventListener("change", () => {
        syncSelectEmptyState();
        if (prototypeSelect.classList.contains("is-invalid")) {
          clearDemoFieldErrors();
        }
      });
    }

    validatableFields.forEach((field) => {
      field.addEventListener("input", () => {
        if (field.classList.contains("is-invalid")) {
          clearDemoFieldErrors();
        }
      });
    });

    demoRequestForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const lang = document.documentElement.lang === "fr" ? "fr" : "en";
      const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;

      for (const field of validatableFields) {
        if (field.disabled || field.type === "hidden" || field.name === "_honey") continue;
        const val = (field.value || "").trim();
        if (field.required && !val) {
          showDemoFieldError(field, dict.contactRequired);
          return;
        }
        if (field.type === "email" && val && !field.checkValidity()) {
          showDemoFieldError(field, dict.contactInvalidEmail);
          return;
        }
      }

      clearDemoFieldErrors();
      if (statusEl) {
        statusEl.textContent = "";
        statusEl.classList.remove("is-error");
      }

      const selectedProto = (prototypeSelect && prototypeSelect.value.trim()) || "SB Lab Tool";
      const companyLabel = (companyInput && companyInput.value.trim()) || "";
      const personLabel = (fullNameInput && fullNameInput.value.trim()) || "";
      const requester = companyLabel || personLabel;

      const formData = new FormData(demoRequestForm);
      formData.set(
        "_subject",
        requester
          ? `[Swinging Bottle] Demo request — ${selectedProto} (${requester})`
          : `[Swinging Bottle] Demo request — ${selectedProto}`
      );

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = dict.contactSending;
      }

      const endpoint =
        demoRequestForm.getAttribute("action") || "https://formsubmit.co/ajax/4d57bf59d1d86a5f27f255273afc50f5";

      const requestPromise = fetch(endpoint, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
        keepalive: true,
      }).then(async (response) => {
        let data = null;
        try {
          data = await response.json();
        } catch {
          data = null;
        }
        const ok = response.ok && (!data || data.success === true || data.success === "true");
        if (!ok) {
          throw new Error((data && data.message) || `HTTP ${response.status}`);
        }
        return true;
      });

      requestPromise.catch(() => {});

      const QUICK_RELEASE_MS = 1500;
      let timerId = null;
      const quickRelease = new Promise((resolve) => {
        timerId = window.setTimeout(() => resolve("background"), QUICK_RELEASE_MS);
      });

      try {
        await Promise.race([requestPromise, quickRelease]);
        if (timerId !== null) window.clearTimeout(timerId);

        if (confirmationEl) {
          if (confirmationMessageEl) {
            confirmationMessageEl.textContent = dict.demoSent;
          }
          demoRequestForm.classList.add("is-hidden");
          confirmationEl.classList.remove("is-hidden");
        } else if (statusEl) {
          statusEl.textContent = dict.demoSent;
          statusEl.classList.remove("is-error");
        }
        demoRequestForm.reset();
        syncSelectEmptyState();
      } catch {
        if (timerId !== null) window.clearTimeout(timerId);
        if (statusEl) {
          statusEl.textContent = dict.contactError;
          statusEl.classList.add("is-error");
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          const activeLang = document.documentElement.lang === "fr" ? "fr" : "en";
          submitBtn.textContent = (TRANSLATIONS[activeLang] || TRANSLATIONS.en).demoSubmit;
        }
      }
    });
  }

  // =========================================================================
  // Book a Meeting Calendar & Form Interactions (book-meeting.html only)
  // =========================================================================
  const meetingForm = document.getElementById("meetingForm");
  if (meetingForm) {
    const dateField = document.getElementById("meetingDateField");
    const dateInput = document.getElementById("meetingDate");
    const dateFormattedInput = document.getElementById("meetingDateFormatted");
    const dateDisplay = document.getElementById("meetingDateDisplay");
    const dateText = document.getElementById("meetingDateText");
    const calContainer = document.getElementById("meetingCalendar");
    const calPrevBtn = document.getElementById("calPrevBtn");
    const calNextBtn = document.getElementById("calNextBtn");
    const calMonthLabel = document.getElementById("calMonthLabel");
    const calWeekdays = document.getElementById("calWeekdays");
    const calGrid = document.getElementById("calGrid");

    const timeField = document.getElementById("meetingTimeField");
    const timeInput = document.getElementById("meetingTime");
    const slotsBox = document.getElementById("meetingSlotsBox");
    const slotButtons = Array.from(meetingForm.querySelectorAll("[data-meeting-slot]"));

    const fullNameInput = document.getElementById("meetingName");
    const companyInput = document.getElementById("meetingCompany");
    const statusEl = document.getElementById("meetingStatus");
    const confirmationEl = document.getElementById("meetingConfirmation");
    const confirmationMessageEl = document.getElementById("meetingConfirmationMessage");
    const submitBtn = meetingForm.querySelector('button[type="submit"]');
    const validatableFields = Array.from(meetingForm.querySelectorAll("input, textarea, select"));

    const now = new Date();
    const todayYear = now.getFullYear();
    const todayMonth = now.getMonth();
    const todayDate = now.getDate();
    const todayMidnight = new Date(todayYear, todayMonth, todayDate).getTime();

    const MAX_MONTHS_AHEAD = 12;
    let viewYear = todayYear;
    let viewMonth = todayMonth;
    let selectedDateObj = null;

    const WEEKDAYS = {
      en: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      fr: ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"],
    };

    function capitalizeFirst(str) {
      return str ? str.charAt(0).toUpperCase() + str.slice(1) : str;
    }

    function toIsoDate(year, month, day) {
      return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    }

    function formatDisplayDate(dateObj, lang) {
      const locale = lang === "fr" ? "fr-FR" : "en-US";
      try {
        const formatted = new Intl.DateTimeFormat(locale, {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
        }).format(dateObj);
        return capitalizeFirst(formatted);
      } catch {
        return toIsoDate(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate());
      }
    }

    function formatMonthTitle(year, month, lang) {
      const locale = lang === "fr" ? "fr-FR" : "en-US";
      try {
        const formatted = new Intl.DateTimeFormat(locale, {
          month: "long",
          year: "numeric",
        }).format(new Date(year, month, 1));
        return capitalizeFirst(formatted);
      } catch {
        return `${year}-${String(month + 1).padStart(2, "0")}`;
      }
    }

    function clearMeetingFieldErrors() {
      meetingForm.querySelectorAll(".contact-tooltip").forEach((tip) => tip.remove());
      meetingForm.querySelectorAll(".is-invalid").forEach((el) => el.classList.remove("is-invalid"));
    }

    function showMeetingFieldError(container, invalidEls, message, focusEl) {
      clearMeetingFieldErrors();
      (Array.isArray(invalidEls) ? invalidEls : [invalidEls]).forEach((el) => {
        if (el) el.classList.add("is-invalid");
      });
      if (container) {
        const tip = document.createElement("div");
        tip.className = "contact-tooltip";
        tip.setAttribute("role", "alert");
        tip.innerHTML = `<span class="contact-tooltip__icon" aria-hidden="true">!</span><span></span>`;
        tip.lastElementChild.textContent = message;
        container.appendChild(tip);
        container.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      if (focusEl && typeof focusEl.focus === "function") {
        focusEl.focus();
      }
    }

    function updateSelectedDateUI() {
      const lang = document.documentElement.lang === "fr" ? "fr" : "en";
      const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;

      if (selectedDateObj) {
        const iso = toIsoDate(
          selectedDateObj.getFullYear(),
          selectedDateObj.getMonth(),
          selectedDateObj.getDate()
        );
        const label = formatDisplayDate(selectedDateObj, lang);
        if (dateInput) dateInput.value = iso;
        if (dateFormattedInput) dateFormattedInput.value = label;
        if (dateText) dateText.textContent = label;
        if (dateDisplay) dateDisplay.classList.remove("is-empty");
      } else {
        if (dateInput) dateInput.value = "";
        if (dateFormattedInput) dateFormattedInput.value = "";
        if (dateText) dateText.textContent = dict.meetingDatePlaceholder;
        if (dateDisplay) dateDisplay.classList.add("is-empty");
      }
    }

    function renderMeetingCalendar() {
      const lang = document.documentElement.lang === "fr" ? "fr" : "en";

      if (calMonthLabel) {
        calMonthLabel.textContent = formatMonthTitle(viewYear, viewMonth, lang);
      }

      if (calWeekdays) {
        calWeekdays.innerHTML = WEEKDAYS[lang]
          .map((wd) => `<span class="meeting-calendar__weekday">${wd}</span>`)
          .join("");
      }

      const monthOffsetFromNow = (viewYear - todayYear) * 12 + (viewMonth - todayMonth);
      if (calPrevBtn) {
        calPrevBtn.disabled = monthOffsetFromNow <= 0;
        calPrevBtn.setAttribute("aria-label", lang === "fr" ? "Mois précédent" : "Previous month");
      }
      if (calNextBtn) {
        calNextBtn.disabled = monthOffsetFromNow >= MAX_MONTHS_AHEAD;
        calNextBtn.setAttribute("aria-label", lang === "fr" ? "Mois suivant" : "Next month");
      }

      if (calGrid) {
        calGrid.innerHTML = "";
        const firstDay = new Date(viewYear, viewMonth, 1);
        const startOffset = (firstDay.getDay() + 6) % 7; // Monday = 0
        const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
        const selectedIso = selectedDateObj
          ? toIsoDate(
              selectedDateObj.getFullYear(),
              selectedDateObj.getMonth(),
              selectedDateObj.getDate()
            )
          : "";

        for (let i = 0; i < startOffset; i++) {
          const spacer = document.createElement("span");
          spacer.className = "meeting-calendar__spacer";
          spacer.setAttribute("aria-hidden", "true");
          calGrid.appendChild(spacer);
        }

        for (let day = 1; day <= daysInMonth; day++) {
          const cellDate = new Date(viewYear, viewMonth, day);
          const cellMs = cellDate.getTime();
          const dayOfWeek = cellDate.getDay();
          const iso = toIsoDate(viewYear, viewMonth, day);
          const isPast = cellMs < todayMidnight;
          const isToday = cellMs === todayMidnight;
          const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
          const isSelected = iso === selectedIso;

          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "meeting-calendar__day";
          btn.textContent = String(day);
          btn.setAttribute("aria-label", formatDisplayDate(cellDate, lang));
          btn.setAttribute("aria-pressed", String(isSelected));

          if (isToday) btn.classList.add("is-today");
          if (isWeekend) btn.classList.add("is-weekend");
          if (isSelected) btn.classList.add("is-selected");
          if (isPast) {
            btn.disabled = true;
          } else {
            btn.addEventListener("click", () => {
              selectedDateObj = cellDate;
              clearMeetingFieldErrors();
              renderMeetingCalendar();
            });
          }

          calGrid.appendChild(btn);
        }
      }

      updateSelectedDateUI();
    }

    refreshMeetingCalendar = renderMeetingCalendar;

    if (calPrevBtn) {
      calPrevBtn.addEventListener("click", () => {
        const monthOffsetFromNow = (viewYear - todayYear) * 12 + (viewMonth - todayMonth);
        if (monthOffsetFromNow <= 0) return;
        viewMonth -= 1;
        if (viewMonth < 0) {
          viewMonth = 11;
          viewYear -= 1;
        }
        renderMeetingCalendar();
      });
    }

    if (calNextBtn) {
      calNextBtn.addEventListener("click", () => {
        const monthOffsetFromNow = (viewYear - todayYear) * 12 + (viewMonth - todayMonth);
        if (monthOffsetFromNow >= MAX_MONTHS_AHEAD) return;
        viewMonth += 1;
        if (viewMonth > 11) {
          viewMonth = 0;
          viewYear += 1;
        }
        renderMeetingCalendar();
      });
    }

    slotButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = btn.getAttribute("data-meeting-slot") || "";
        if (timeInput) timeInput.value = chosen;
        slotButtons.forEach((other) => {
          const active = other === btn;
          other.classList.toggle("is-active", active);
          other.setAttribute("aria-pressed", String(active));
        });
        clearMeetingFieldErrors();
      });
    });

    validatableFields.forEach((field) => {
      field.addEventListener("input", () => {
        if (field.classList.contains("is-invalid")) {
          clearMeetingFieldErrors();
        }
      });
    });

    meetingForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const lang = document.documentElement.lang === "fr" ? "fr" : "en";
      const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;

      if (!dateInput || !dateInput.value.trim()) {
        showMeetingFieldError(dateField, [dateDisplay, calContainer], dict.meetingDateRequired);
        return;
      }

      if (!timeInput || !timeInput.value.trim()) {
        showMeetingFieldError(timeField, slotsBox, dict.meetingTimeRequired);
        return;
      }

      for (const field of validatableFields) {
        if (field.disabled || field.type === "hidden" || field.name === "_honey") continue;
        const val = (field.value || "").trim();
        if (field.required && !val) {
          showMeetingFieldError(field.closest(".contact-field"), field, dict.contactRequired, field);
          return;
        }
        if (field.type === "email" && val && !field.checkValidity()) {
          showMeetingFieldError(field.closest(".contact-field"), field, dict.contactInvalidEmail, field);
          return;
        }
      }

      clearMeetingFieldErrors();
      if (statusEl) {
        statusEl.textContent = "";
        statusEl.classList.remove("is-error");
      }

      const chosenDate = dateInput.value.trim();
      const chosenTime = timeInput.value.trim();
      const companyLabel = (companyInput && companyInput.value.trim()) || "";
      const personLabel = (fullNameInput && fullNameInput.value.trim()) || "";
      const requester = companyLabel || personLabel;

      const formData = new FormData(meetingForm);
      formData.set(
        "_subject",
        requester
          ? `[Swinging Bottle] Meeting request — ${chosenDate} ${chosenTime} (${requester})`
          : `[Swinging Bottle] Meeting request — ${chosenDate} ${chosenTime}`
      );

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = dict.contactSending;
      }

      const endpoint =
        meetingForm.getAttribute("action") || "https://formsubmit.co/ajax/4d57bf59d1d86a5f27f255273afc50f5";

      const requestPromise = fetch(endpoint, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
        keepalive: true,
      }).then(async (response) => {
        let data = null;
        try {
          data = await response.json();
        } catch {
          data = null;
        }
        const ok = response.ok && (!data || data.success === true || data.success === "true");
        if (!ok) {
          throw new Error((data && data.message) || `HTTP ${response.status}`);
        }
        return true;
      });

      requestPromise.catch(() => {});

      const QUICK_RELEASE_MS = 1500;
      let timerId = null;
      const quickRelease = new Promise((resolve) => {
        timerId = window.setTimeout(() => resolve("background"), QUICK_RELEASE_MS);
      });

      try {
        await Promise.race([requestPromise, quickRelease]);
        if (timerId !== null) window.clearTimeout(timerId);

        if (confirmationEl) {
          if (confirmationMessageEl) {
            confirmationMessageEl.textContent = dict.meetingSent;
          }
          meetingForm.classList.add("is-hidden");
          confirmationEl.classList.remove("is-hidden");
        } else if (statusEl) {
          statusEl.textContent = dict.meetingSent;
          statusEl.classList.remove("is-error");
        }

        meetingForm.reset();
        selectedDateObj = null;
        if (timeInput) timeInput.value = "";
        slotButtons.forEach((btn) => {
          btn.classList.remove("is-active");
          btn.setAttribute("aria-pressed", "false");
        });
        renderMeetingCalendar();
      } catch {
        if (timerId !== null) window.clearTimeout(timerId);
        if (statusEl) {
          statusEl.textContent = dict.contactError;
          statusEl.classList.add("is-error");
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          const activeLang = document.documentElement.lang === "fr" ? "fr" : "en";
          submitBtn.textContent = (TRANSLATIONS[activeLang] || TRANSLATIONS.en).meetingSubmit;
        }
      }
    });

    renderMeetingCalendar();
  }

  // =========================================================================
  // Profile Section Switcher (samy.html)
  // =========================================================================
  const profileButtons = document.querySelectorAll("[data-profile-tab]");
  const profilePanels = document.querySelectorAll("[data-profile-panel]");

  if (profileButtons.length && profilePanels.length) {
    function activateProfileTab(tabName, updateHash = true) {
      let matched = false;
      profileButtons.forEach((btn) => {
        const isActive = btn.getAttribute("data-profile-tab") === tabName;
        if (isActive) matched = true;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-selected", String(isActive));
      });

      const resolved = matched ? tabName : "about";
      profileButtons.forEach((btn) => {
        const isActive = btn.getAttribute("data-profile-tab") === resolved;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-selected", String(isActive));
      });

      profilePanels.forEach((panel) => {
        const isActive = panel.getAttribute("data-profile-panel") === resolved;
        panel.classList.toggle("is-active", isActive);
      });

      if (updateHash) {
        history.replaceState(null, "", `#${resolved}`);
      }
    }

    profileButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activateProfileTab(btn.getAttribute("data-profile-tab"));
      });
    });

    const initialHash = window.location.hash.replace("#", "").toLowerCase();
    activateProfileTab(initialHash || "about", false);

    window.addEventListener("hashchange", () => {
      const nextHash = window.location.hash.replace("#", "").toLowerCase();
      activateProfileTab(nextHash || "about", false);
    });
  }

  // =========================================================================
  // Project Showcase Carousel (lab.html, factory.html)
  // =========================================================================
  document.querySelectorAll("[data-showcase]").forEach((showcase) => {
    const track = showcase.querySelector("[data-showcase-track]");
    const allSlides = Array.from(showcase.querySelectorAll("[data-showcase-slide]"));
    const publicSlides = allSlides.filter((s) => !s.hasAttribute("data-slide-hidden"));
    const prevBtn = showcase.querySelector("[data-showcase-prev]");
    const nextBtn = showcase.querySelector("[data-showcase-next]");
    const counter = showcase.querySelector("[data-showcase-counter]");
    const frame = showcase.querySelector(".showcase-frame");

    if (!allSlides.length) return;

    let slides = publicSlides.length ? publicSlides : allSlides;
    let index = 0;

    function resolveHash() {
      const hash = window.location.hash.replace("#", "").toLowerCase();
      if (!hash) {
        return {
          activeSlides: publicSlides.length ? publicSlides : allSlides,
          hashIdx: -1,
        };
      }
      const matched = allSlides.find(
        (s) => (s.getAttribute("data-slide-id") || "").toLowerCase() === hash
      );
      if (matched && matched.hasAttribute("data-slide-hidden")) {
        return { activeSlides: [matched], hashIdx: 0 };
      }
      const activeSlides = publicSlides.length ? publicSlides : allSlides;
      const hashIdx = matched ? activeSlides.indexOf(matched) : -1;
      return { activeSlides, hashIdx };
    }

    function applyVisibleSlides(activeSlides) {
      slides = activeSlides;
      allSlides.forEach((slide) => {
        const visible = slides.includes(slide);
        slide.hidden = !visible;
        if (!visible) {
          slide.classList.remove("is-active");
          slide.setAttribute("aria-hidden", "true");
        }
      });
      showcase.classList.toggle("is-single", slides.length <= 1);
    }

    const initial = resolveHash();
    applyVisibleSlides(initial.activeSlides);
    index =
      initial.hashIdx >= 0
        ? initial.hashIdx
        : Math.max(
            0,
            slides.findIndex((s) => s.classList.contains("is-active"))
          );

    function render(nextIndex, animate = true) {
      index = Math.max(0, Math.min(slides.length - 1, nextIndex));
      if (track) {
        track.style.transition = animate ? "" : "none";
        track.style.transform = `translate3d(${-index * 100}%, 0, 0)`;
        if (!animate) {
          void track.offsetWidth;
          track.style.transition = "";
        }
      }
      slides.forEach((slide, i) => {
        const active = i === index;
        slide.classList.toggle("is-active", active);
        slide.setAttribute("aria-hidden", String(!active));
      });
      if (prevBtn) {
        const hidePrev = index <= 0;
        prevBtn.classList.toggle("is-hidden", hidePrev);
        prevBtn.disabled = hidePrev;
      }
      if (nextBtn) {
        const hideNext = index >= slides.length - 1;
        nextBtn.classList.toggle("is-hidden", hideNext);
        nextBtn.disabled = hideNext;
      }
      if (counter) {
        counter.textContent = `${index + 1} / ${slides.length}`;
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        if (index > 0) render(index - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (index < slides.length - 1) render(index + 1);
      });
    }

    document.addEventListener("keydown", (e) => {
      if (slides.length <= 1) return;
      if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
      if (e.key === "ArrowLeft" && index > 0) render(index - 1);
      if (e.key === "ArrowRight" && index < slides.length - 1) render(index + 1);
    });

    if (frame) {
      let touchStartX = 0;
      frame.addEventListener("touchstart", (e) => {
        if (e.touches.length === 1) touchStartX = e.touches[0].clientX;
      }, { passive: true });
      frame.addEventListener("touchend", (e) => {
        if (slides.length <= 1 || !e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 48) {
          if (dx < 0 && index < slides.length - 1) render(index + 1);
          if (dx > 0 && index > 0) render(index - 1);
        }
      }, { passive: true });
    }

    function centerShowcase(smooth) {
      if (showcase.hasAttribute("data-showcase-no-scroll")) return;
      const rect = showcase.getBoundingClientRect();
      const headerEl = document.querySelector(".site-header");
      const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 68;
      const targetY =
        window.scrollY +
        rect.top -
        Math.max(headerHeight + 20, (window.innerHeight - rect.height) / 2);
      window.scrollTo({
        top: Math.max(0, targetY),
        behavior: smooth ? "smooth" : "auto",
      });
    }

    window.addEventListener("hashchange", () => {
      const next = resolveHash();
      const slidesChanged =
        next.activeSlides.length !== slides.length ||
        next.activeSlides.some((s, i) => s !== slides[i]);
      if (slidesChanged) {
        applyVisibleSlides(next.activeSlides);
        render(next.hashIdx >= 0 ? next.hashIdx : 0, false);
        if (next.hashIdx >= 0) centerShowcase(true);
      } else if (next.hashIdx >= 0) {
        render(next.hashIdx, true);
        centerShowcase(true);
      }
    });

    render(index, false);

    if (initial.hashIdx >= 0) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => centerShowcase(false));
      });
      window.addEventListener("load", () => centerShowcase(false), { once: true });
    }
  });

  // =========================================================================
  // Contextual "?" Help (index.html)
  // Desktop: brief peek on page load + hover/click
  // Mobile/touch: no auto-peek; tap "?" to toggle message, tap message to navigate
  // =========================================================================
  const mobileHelpQuery = window.matchMedia(
    "(max-width: 768px), (hover: none), (pointer: coarse)"
  );

  if (helpWidgets.length) {
    helpWidgets.forEach((help) => {
      const trigger = help.querySelector(".team-help__trigger");
      let showTimer = null;
      let hideTimer = null;

      const clearPeek = () => {
        if (showTimer) clearTimeout(showTimer);
        if (hideTimer) clearTimeout(hideTimer);
        showTimer = null;
        hideTimer = null;
        help.classList.remove("is-peeking");
      };

      if (!mobileHelpQuery.matches) {
        showTimer = window.setTimeout(() => {
          if (mobileHelpQuery.matches) return;
          help.classList.add("is-peeking");
          hideTimer = window.setTimeout(() => {
            help.classList.remove("is-peeking");
          }, 2000);
        }, 300);

        help.addEventListener("mouseenter", clearPeek, { once: true });
        help.addEventListener("focusin", clearPeek, { once: true });
      }

      if (trigger) {
        trigger.addEventListener("click", (e) => {
          if (!mobileHelpQuery.matches) return;
          e.preventDefault();
          e.stopPropagation();
          clearPeek();
          closeLangMenu();
          closeMobileNav();
          const willOpen = !help.classList.contains("is-open");
          closeHelpWidgets(help);
          help.classList.toggle("is-open", willOpen);
          trigger.setAttribute("aria-expanded", String(willOpen));
          if (!willOpen && typeof trigger.blur === "function") {
            trigger.blur();
          }
        });
      }
    });

    document.addEventListener("click", (e) => {
      if (!mobileHelpQuery.matches) return;
      helpWidgets.forEach((help) => {
        if (!help.contains(e.target)) {
          help.classList.remove("is-open");
          const trigger = help.querySelector(".team-help__trigger");
          if (trigger) trigger.setAttribute("aria-expanded", "false");
        }
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeHelpWidgets();
    });

    window.addEventListener("pageshow", () => closeHelpWidgets());

    const handleHelpMediaChange = () => {
      closeHelpWidgets();
      if (mobileHelpQuery.matches) {
        helpWidgets.forEach((help) => help.classList.remove("is-peeking"));
      }
    };
    if (typeof mobileHelpQuery.addEventListener === "function") {
      mobileHelpQuery.addEventListener("change", handleHelpMediaChange);
    } else if (typeof mobileHelpQuery.addListener === "function") {
      mobileHelpQuery.addListener(handleHelpMediaChange);
    }
  }

  // =========================================================================
  // Swinging Bottle Pendulum Physics (homepage only)
  // =========================================================================
  const logoCenter = document.getElementById("logoCenter");
  const bottleRig = document.getElementById("bottleRig");
  const waterRect = document.getElementById("waterRect");
  if (!logoCenter || !bottleRig || !waterRect) return;

  const bottleFrame = bottleRig.querySelector(".bottle-frame");
  if (bottleFrame) {
    const revealBottle = () => bottleRig.classList.add("is-ready");
    if (bottleFrame.complete) {
      revealBottle();
    } else {
      bottleFrame.addEventListener("load", revealBottle, { once: true });
      bottleFrame.addEventListener("error", revealBottle, { once: true });
    }
  } else {
    bottleRig.classList.add("is-ready");
  }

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
    closeHelpWidgets();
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
    if (e.target.closest(".side__cta") || e.target.closest(".team-help")) return;
    closeHelpWidgets();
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
