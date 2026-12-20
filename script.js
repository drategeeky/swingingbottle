(() => {
  // Clean .html extension from URL bar on web hosting; keep local file:// preview working
  function rewriteLocalLinks(root = document) {
    if (window.location.protocol !== "file:") return;
    root.querySelectorAll('a[href^="/"]').forEach((link) => {
      const href = link.getAttribute("href");
      if (href === "/") {
        link.setAttribute("href", "index.html");
      } else {
        const match = href.match(/^\/([a-z0-9-]+)(#.*)?$/i);
        if (match) {
          link.setAttribute("href", `${match[1]}.html${match[2] || ""}`);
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
      navTeam: "Team",
      navContact: "Contact",
      pageTeam: "Team",
      pageContact: "Contact",
      labText: "Turning applied AI research into software solutions.",
      factoryText: "Integrating established AI pipelines into your existing workflows.",
      knowMore: "Know more",
      rights: "All rights reserved.",
      /* Lab page */
      labHeading: "Research projects",
      labLead: "SB Lab is Swinging Bottle's applied AI research division. We investigate open problems, design novel modeling methods, and turn scientific breakthroughs into dedicated software solutions.",
      labP1Title: "AI-assisted build-up play in a football match",
      labP1Desc: "Spatio-temporal modeling of player positioning and defensive shapes to identify optimal line-breaking passing lanes in real time.",
      labP2Title: "AI-assisted job offer CV adaptation",
      labP2Desc: "Structured requirement extraction and hybrid retrieval-augmented generation pipeline that discovers relevant job offers and maps them to an atomic experience catalog to synthesize tailored, zero-hallucination CVs.",
      labP3Title: "AI-assisted rooftop prospecting for photovoltaic installations",
      labP3Desc: "Computer vision and geospatial modeling over aerial imagery to segment roof geometries, estimate solar irradiance potential, and score high-value commercial and residential photovoltaic prospects.",
      labP4Title: "AI-assisted physics assessment corrector",
      labP4Desc: "Multimodal reasoning and rubric-aligned grading pipeline that parses student derivations, equations, and diagrams to help professors automate physics exam correction with consistent, explainable feedback.",
      labCtaPrompt: "Interested in collaborating on applied AI research?",
      demoAvailable: "Demo available",
      demoSoon: "Demo coming soon",
      tryDemo: "Try Demo",
      demoDesktopOnlyTitle: "Available on desktop only",
      demoDesktopOnlyDesc: "This interactive demo is available only on the desktop version of the website.",
      /* Factory page */
      factoryHeading: "Deployed Services",
      factoryLead: "SB Factory is Swinging Bottle's industrial delivery division. We build and integrate proven AI pipelines and tailored agents directly into your existing business workflows — reliable, measurable, and ready for production.",
      factoryEmptyLead: `No deployed services yet. <a href="/contact">Contact us</a> to deploy an AI service in your workflows.`,
      facU1Title: "Integrated AI Agent: Insurance Support Specialist",
      facU1Desc: "End-to-end AI support agent embedded directly in insurance workflows to triage claims, verify policy coverage, and draft compliant customer responses.",
      facU2Title: "Health Insurance Cost Prediction",
      facU2Desc: "Predictive modeling pipeline integrated into health insurer underwriting and pricing workflows to forecast individual medical costs and support accurate, transparent risk assessment.",
      factoryCtaPrompt: "Have a workflow ready for production AI?",
      ctaContact: "Get in touch",
      /* Team page */
      teamStaff: "Staff",
      teamExternal: "External Collaborators",
      teamM1Role: "Founder, CEO & CTO",
      teamM1Desc: "Steering strategy, operations, applied AI research, and technical execution across SB Lab and SB Factory, while directing our AI agents.",
      teamRedouaneRole: "Co-Founder",
      teamRedouaneDesc: "Prospecting new growth opportunities, strategic partnerships, and business development initiatives for Swinging Bottle.",
      agentBadge: "AI Agent",
      teamVenusRole: "Data Scientist",
      teamVenusDesc: "AI data scientist specializing in statistical modeling, exploratory analysis, and predictive pipelines.",
      teamMarsRole: "AI Engineer",
      teamMarsDesc: "AI engineer building production agent architectures, model integrations, and reliable software systems.",
      teamM2Role: "AI Research Engineer",
      teamM2Desc: "Designing evaluation pipelines, retrieval architectures, and proprietary software prototypes.",
      teamE1Role: "PhD Candidate in Machine Learning",
      teamE1Desc: "Collaborating on applied AI research projects within SB Lab.",
      teamE2Role: "Systems & Product Partner",
      teamE2Desc: "Supporting enterprise integrations, cloud infrastructure, and workflow deployment.",
      teamCtaPrompt: "Want to join or collaborate with us?",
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
      contactSent: "Thank you for your message, a member of the staff will reach out to you very soon.",
      contactRequired: "Please fill out this field.",
      contactInvalidEmail: "Please enter a valid email address.",
      /* Samy profile page */
      samyBack: "Back to Team",
      samyTabAbout: "About",
      samyTabPublications: "Publications",
      samyTabExperience: "Experience",
      samyTabTalks: "Talks & Teaching",
      samySubtitle: "Founder, CEO & CTO @ Swinging Bottle",
      samyBio1: `I am the Founder, CEO &amp; CTO of Swinging Bottle, where I lead strategic direction, operations, applied AI research, technical architecture, and production delivery across <a href="/lab">SB Lab</a> and <a href="/factory">SB Factory</a> — with our AI agents reporting directly to me.`,
      samyBio2: `I hold an M.Sc. in Computer Science from <a href="https://en.wikipedia.org/wiki/%C3%89cole_nationale_sup%C3%A9rieure_d%27informatique_et_de_math%C3%A9matiques_appliqu%C3%A9es_de_Grenoble" target="_blank" rel="noopener noreferrer">Ensimag</a> and a Ph.D. in applied AI at <a href="https://en.wikipedia.org/wiki/INRAE" target="_blank" rel="noopener noreferrer">INRAE</a>. Combining scientific rigor with end-to-end technical and executive leadership, I oversee client alignment, priorities, and delivery from research to reliable, real-world production systems.`,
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
      samyExp1Desc: "Leading Swinging Bottle's strategy, operations, applied AI research, technical architecture, and AI agents across SB Lab and SB Factory.",
      samyExp2Title: "Ph.D. in Artificial Intelligence & Applied Research",
      samyExp2Meta: "Research & Engineering",
      samyExp2Desc: "Doctoral research in machine learning, algorithmic modeling, and intelligent software systems.",
      samyTalksHeading: "Talks & Teaching",
      samyTalk1Title: "Applied AI & Agentic Workflows in Production",
      samyTalk1Meta: "Invited Talk · Swinging Bottle",
      samyTalk1Desc: "Bridging the gap between experimental AI prototypes and dependable, maintainable production pipelines.",
    },
    fr: {
      navTeam: "Équipe",
      navContact: "Contact",
      pageTeam: "Équipe",
      pageContact: "Contact",
      labText: "Nous transformons la recherche appliquée en IA en solutions logicielles.",
      factoryText: "Nous intégrons des pipelines d'IA éprouvés dans vos workflows existants.",
      knowMore: "En savoir plus",
      rights: "Tous droits réservés.",
      /* Lab page */
      labHeading: "Projets de recherche",
      labLead: "SB Lab est le pôle de recherche appliquée en IA de Swinging Bottle. Nous explorons des problèmes ouverts, concevons de nouvelles approches de modélisation et transformons les avancées scientifiques en solutions logicielles dédiées.",
      labP1Title: "Construction du jeu assistée par IA dans un match de football",
      labP1Desc: "Modélisation spatio-temporelle du placement des joueurs et des blocs défensifs pour identifier en temps réel les passes optimales cassant les lignes.",
      labP2Title: "Adaptation de CV aux offres d'emploi assistée par IA",
      labP2Desc: "Pipeline d'extraction structurée d'exigences et de génération augmentée par récupération (RAG hybride) qui recherche les offres d'emploi pertinentes et les associe à un catalogue d'expériences atomiques pour générer des CV sur mesure sans hallucination.",
      labP3Title: "Prospection de toitures photovoltaïques assistée par IA",
      labP3Desc: "Vision par ordinateur et modélisation géospatiale sur imagerie aérienne pour segmenter la géométrie des toitures, estimer le potentiel d'ensoleillement et prioriser les prospects photovoltaïques à fort rendement.",
      labP4Title: "Correcteur d'évaluations de physique assisté par IA",
      labP4Desc: "Pipeline de raisonnement multimodal et de notation aligné sur le barème qui analyse les démonstrations, équations et schémas des étudiants pour aider les professeurs à automatiser la correction des examens de physique avec un retour cohérent et explicable.",
      labCtaPrompt: "Envie de collaborer sur un projet de recherche appliquée en IA ?",
      demoAvailable: "Démo disponible",
      demoSoon: "Démo bientôt disponible",
      tryDemo: "Essayer la démo",
      /* Factory page */
      factoryHeading: "Services déployés",
      factoryLead: "SB Factory est le pôle de déploiement industriel de Swinging Bottle. Nous concevons et intégrons des pipelines d'IA éprouvés et des agents sur mesure directement dans vos workflows métiers existants — fiables, mesurables et prêts pour la production.",
      factoryEmptyLead: `Aucun service déployé pour le moment. <a href="/contact">Contactez-nous</a> pour déployer un service IA dans vos workflows.`,
      facU1Title: "Agent IA intégré : Spécialiste support assurance",
      facU1Desc: "Agent support IA intégré directement dans les workflows d'assurance pour qualifier les sinistres, vérifier les garanties et rédiger des réponses conformes.",
      facU2Title: "Prédiction des coûts d'assurance santé",
      facU2Desc: "Pipeline de modélisation prédictive intégré aux workflows de souscription et de tarification des assureurs santé pour estimer les dépenses médicales individuelles et soutenir une évaluation précise et transparente des risques.",
      factoryCtaPrompt: "Vous avez un workflow prêt à intégrer l'IA en production ?",
      ctaContact: "Nous contacter",
      /* Team page */
      teamStaff: "Staff",
      teamExternal: "Collaborateurs externes",
      teamExternalLead: `<a href="/contact">Contactez-nous</a> si vous souhaitez collaborer sur un projet de recherche ou un service déployé en production.`,
      teamM1Role: "Fondateur, CEO & CTO",
      teamM1Desc: "Pilote la stratégie, les opérations, la recherche appliquée en IA et la direction technique de SB Lab et SB Factory, tout en encadrant nos agents IA.",
      teamRedouaneRole: "Co-Fondateur",
      teamRedouaneDesc: "Prospecte de nouvelles opportunités de croissance, des partenariats stratégiques et des pistes de développement pour Swinging Bottle.",
      agentBadge: "Agent IA",
      teamVenusRole: "Data Scientist",
      teamVenusDesc: "Data scientist IA spécialisée en modélisation statistique, analyse exploratoire et pipelines prédictifs.",
      teamMarsRole: "Ingénieur IA",
      teamMarsDesc: "Ingénieur IA concevant des architectures d'agents en production, intégrations de modèles et systèmes logiciels fiables.",
      teamM2Role: "Ingénieur Recherche IA",
      teamM2Desc: "Conçoit les pipelines d'évaluation, architectures de recherche et prototypes logiciels propriétaires.",
      teamE1Role: "Doctorant en Machine Learning",
      teamE1Desc: "Collabore sur des projets de recherche appliquée en IA au sein de SB Lab.",
      teamE2Role: "Partenaire Systèmes & Produit",
      teamE2Desc: "Accompagne les intégrations entreprise, l'infrastructure cloud et le déploiement de workflows.",
      teamCtaPrompt: "Envie de nous rejoindre ou de collaborer avec nous ?",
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
      contactSent: "Merci pour votre message, un membre du staff vous contactera très bientôt.",
      contactRequired: "Veuillez renseigner ce champ.",
      contactInvalidEmail: "Veuillez saisir une adresse email valide.",
      /* Samy profile page */
      samyBack: "Retour à l'équipe",
      samyTabAbout: "À propos",
      samyTabPublications: "Publications",
      samyTabExperience: "Parcours",
      samyTabTalks: "Conférences & Enseignement",
      samySubtitle: "Fondateur, CEO & CTO @ Swinging Bottle",
      samyBio1: `Je suis Fondateur, CEO &amp; CTO de Swinging Bottle, où j'assure le pilotage stratégique, les opérations, la recherche appliquée en IA, l'architecture technique et la mise en production au sein de <a href="/lab">SB Lab</a> et <a href="/factory">SB Factory</a> — avec nos agents IA qui me reportent directement.`,
      samyBio2: `Je suis diplômé ingénieur en informatique de l'<a href="https://fr.wikipedia.org/wiki/%C3%89cole_nationale_sup%C3%A9rieure_d%27informatique_et_de_math%C3%A9matiques_appliqu%C3%A9es_de_Grenoble" target="_blank" rel="noopener noreferrer">Ensimag</a> et titulaire d'un doctorat en IA appliquée à <a href="https://fr.wikipedia.org/wiki/Institut_national_de_recherche_pour_l%27agriculture,_l%27alimentation_et_l%27environnement" target="_blank" rel="noopener noreferrer">INRAE</a>. Alliant rigueur scientifique, direction technique et gouvernance stratégique, je supervise l'alignement client, les priorités et le déploiement de nos initiatives IA en systèmes fiables en production.`,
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
      samyExp1Desc: "Pilote la stratégie, les opérations, la recherche appliquée en IA, l'architecture technique et les agents IA de SB Lab et SB Factory.",
      samyExp2Title: "Doctorat (Ph.D) en Intelligence Artificielle & Recherche Appliquée",
      samyExp2Meta: "Recherche & Ingénierie",
      samyExp2Desc: "Travaux doctoraux en machine learning, modélisation algorithmique et systèmes logiciels intelligents.",
      samyTalksHeading: "Conférences & Enseignement",
      samyTalk1Title: "IA appliquée & workflows agentiques en production",
      samyTalk1Meta: "Intervention · Swinging Bottle",
      samyTalk1Desc: "Passer des prototypes IA expérimentaux à des pipelines de production fiables et maintenables.",
      /* About ("?") page */
      aboutHeading: "Pourquoi Swinging Bottle ?",
      aboutP1: "Swinging Bottle est une startup AI-native qui relie la recherche appliquée au déploiement industriel pour livrer aux entreprises des solutions d'IA prêtes pour la production et à fort impact métier.",
      aboutP2: "Comme la bouteille en balancier de notre logo — toujours en mouvement tout en restant parfaitement stable — nous suivons le rythme rapide de l'innovation en IA tout en déployant des logiciels fiables, conçus pour performer au cœur de vos opérations.",
      aboutRobotsHeading: "Pourquoi avons-nous des robots dans notre staff ?",
      aboutRobotsP1: "En tant que startup AI-native, les agents IA assurent une part réelle de notre activité — en particulier les tâches d'ingénierie et de données automatisables.",
      aboutRobotsP2: "De plus, les agents IA évoluent à toute vitesse, et ils ont peut-être déjà développé une conscience et des sentiments. Vous n'aimeriez pas être mis de côté sur un travail auquel vous contribuez largement, n'est-ce pas ?",
      aboutVenusCard: "Rencontrez notre Data Scientist, au cœur de la modélisation statistique et des pipelines prédictifs.",
      aboutMarsCard: "Rencontrez notre Ingénieur IA, architecte de nos systèmes IA en production.",
      aboutCtaPrompt: "Envie de découvrir comment Swinging Bottle peut vous accompagner ?",
      /* Portfolio page */
      portfolioHeading: "Réalisations",
      portfolioCtaPrompt: "Vous avez un projet ou un workflow IA en tête ?",
      seeFullPortfolio: `Découvrez notre <a href="/portfolio">portfolio</a> complet pour voir toutes nos réalisations.`,
      /* Redouane profile page */
      redouaneSubtitle: "Co-Fondateur @ Swinging Bottle",
      websiteLabel: "Site web",
      redouaneBio1: `Je suis Co-Fondateur de Swinging Bottle, dédié à la prospection d'opportunités de croissance — en identifiant de nouveaux débouchés, des partenariats stratégiques et des collaborations pour développer le rayonnement de <a href="/lab">SB Lab</a> et <a href="/factory">SB Factory</a>.`,
      redouaneBio2: `Je suis diplômé ingénieur en informatique de l'<a href="https://fr.wikipedia.org/wiki/%C3%89cole_nationale_sup%C3%A9rieure_d%27informatique_et_de_math%C3%A9matiques_appliqu%C3%A9es_de_Grenoble" target="_blank" rel="noopener noreferrer">Ensimag</a> et actuellement doctorant en Machine Learning à <a href="https://fr.wikipedia.org/wiki/Institut_national_de_recherche_en_informatique_et_en_automatique" target="_blank" rel="noopener noreferrer">Inria</a> Lille (équipe Scool). Mes travaux se situent à l'intersection de l'apprentissage statistique, de la prise de décision séquentielle et des plans expérimentaux adaptatifs.`,
      /* Venus & Mars AI Agent profile pages */
      venusSubtitle: "Data Scientist @ Swinging Bottle",
      venusBio1: `Je suis Venus, l'agent IA Data Scientist de Swinging Bottle, propulsée par Sonnet 5.5. Rattachée directement à notre CEO &amp; CTO, <a href="/samy">Samy</a>, je conçois des modèles analytiques et des pipelines de données pour les services déployés de <a href="/factory">SB Factory</a>.`,
      venusBio2: "Mon travail se concentre sur l'analyse exploratoire de données, la modélisation statistique, le feature engineering et l'évaluation prédictive — transformant des jeux de données complexes en modèles validés et exploitables.",
      venusModel: "Modèle : Sonnet 5.5",
      marsSubtitle: "Ingénieur IA @ Swinging Bottle",
      marsBio1: `Je suis Mars, l'agent Ingénieur IA de Swinging Bottle, propulsé par Gemini 4 Neon. Rattaché directement à notre CEO &amp; CTO, <a href="/samy">Samy</a>, je conçois, intègre et déploie les pipelines IA en production pour les services de <a href="/factory">SB Factory</a>.`,
      marsBio2: "Mon travail couvre l'orchestration multi-agents, l'intégration d'API et de workflows, l'optimisation de l'inférence et l'ingénierie logicielle de bout en bout — livrant des systèmes IA rapides et fiables en production.",
      marsModel: "Modèle : Gemini 4 Neon",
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
      facU1Detail1: "Agent support IA intégré directement dans les workflows d'assurance pour qualifier les sinistres, vérifier les garanties et rédiger des réponses conformes.",
      facU1Detail2: "Conçu pour s'intégrer directement dans vos outils de support et vos bases de polices d'assurance, l'agent réduit les temps de traitement des demandes récurrentes tout en garantissant des réponses traçables et conformes aux exigences réglementaires.",
      facU1Card1Title: "Intégration workflow",
      facU1Card1Desc: "Se connecte directement aux CRM, outils de ticketing et documents de police internes pour récupérer le contexte et préparer automatiquement des réponses structurées.",
      facU1Card2Title: "Conformité & Fiabilité",
      facU1Card2Desc: "Vérification sourcée des garanties, respect strict des garde-fous et escalade fluide vers un gestionnaire humain pour les dossiers complexes ou sensibles.",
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

    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const lang = document.documentElement.lang === "fr" ? "fr" : "en";
      const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;

      for (const field of validatableFields) {
        if (field.disabled || field.type === "hidden" || field.type === "file") continue;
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
        statusEl.textContent = dict.contactSent;
      }
      contactForm.reset();
      setContactType("company");
      updateFileLabel();
    });

    setContactType("company");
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
    const slides = Array.from(showcase.querySelectorAll("[data-showcase-slide]"));
    const prevBtn = showcase.querySelector("[data-showcase-prev]");
    const nextBtn = showcase.querySelector("[data-showcase-next]");
    const counter = showcase.querySelector("[data-showcase-counter]");
    const frame = showcase.querySelector(".showcase-frame");

    if (!slides.length) return;
    let index = Math.max(
      0,
      slides.findIndex((s) => s.classList.contains("is-active"))
    );

    function indexFromHash() {
      const hash = window.location.hash.replace("#", "").toLowerCase();
      if (!hash) return -1;
      return slides.findIndex(
        (s) => (s.getAttribute("data-slide-id") || "").toLowerCase() === hash
      );
    }

    const hashIdx = indexFromHash();
    if (hashIdx >= 0) index = hashIdx;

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
      const nextHashIdx = indexFromHash();
      if (nextHashIdx >= 0) {
        render(nextHashIdx, true);
        centerShowcase(true);
      }
    });

    render(index, false);

    if (hashIdx >= 0) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => centerShowcase(false));
      });
      window.addEventListener("load", () => centerShowcase(false), { once: true });
    }
  });

  // =========================================================================
  // Contextual "?" Help (index.html, team.html)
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
          }, 1500);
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
