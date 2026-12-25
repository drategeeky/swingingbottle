(() => {
  // =========================================================================
  // Configuration
  // =========================================================================
  const DEFAULT_API_BASE = "https://joboffermatcher.onrender.com";
  const urlParams = new URLSearchParams(window.location.search);
  const STORAGE_API_KEY = "jm-api-url";
  const SESSION_KEY_STORAGE = "jm-x-api-key";

  const EXPERIENCE_META = {
    exp_abelio_2025: {
      company: "Abelio",
      role: "Data Scientist",
      period: "2025 – présent",
    },
    exp_inrae_2023: {
      company: "INRAE",
      role: "Data Scientist",
      period: "2023 – 2025",
    },
    exp_visuary_2022: {
      company: "Visuary",
      role: "Software Engineer",
      period: "2022 – 2023",
    },
    exp_ametek_2020: {
      company: "AMETEK",
      role: "Software Engineer",
      period: "2020 – 2022",
    },
    exp_personal_assistant_2026: {
      company: "Projet personnel — Assistant IA",
      role: "AI / LLM Engineer",
      period: "2026",
    },
    exp_personal_mobile_2024: {
      company: "Projet personnel — App Mobile",
      role: "Full-Stack & ML Engineer",
      period: "2024",
    },
  };

  // Interactive sample grounded 100% in real Catalog.txt bullet IDs
  const SAMPLE_RESPONSE = {
    processed: 1,
    results: [
      {
        offer: {
          offer_id: "sample-mlops-01",
          title: "Senior MLOps Engineer — Production ML Platform",
          company: "AeroCloud AI (Sample)",
          url: "",
          snippet:
            "Build reproducible ML CI/CD pipelines, KServe/FastAPI serving on Kubernetes, Feast feature store, and Evidently/Prometheus drift monitoring.",
          content: "",
          source: "sample",
        },
        job_spec: {
          title: "Senior MLOps Engineer — Production ML Platform",
          company: "AeroCloud AI (Sample)",
          must_have_skills: [
            "ML CI/CD automation (training, validation, shadow & canary rollouts)",
            "Low-latency model serving with GPU autoscaling",
            "Offline/online feature store preventing training/serving skew",
            "Production observability & automated drift monitoring (CM/CT)",
            "Infrastructure as Code (Terraform on AWS EKS)",
          ],
          tools: [
            "Python",
            "MLflow",
            "Kubeflow",
            "Kubernetes",
            "Docker",
            "FastAPI",
            "KServe",
            "Feast",
            "Prometheus",
            "Grafana",
            "Evidently AI",
            "GitHub Actions",
            "Terraform",
            "AWS",
          ],
          responsibilities: [
            "Design end-to-end ML CI/CD pipelines with shadow and canary deployment strategies",
            "Serve vision and tabular models via FastAPI and KServe on Kubernetes",
            "Eliminate training/serving skew through shared feature definitions",
            "Monitor model drift and trigger controlled retraining pipelines",
          ],
          exact_wording: [
            "ML CI/CD",
            "shadow and canary",
            "model serving",
            "GPU autoscaling",
            "training/serving skew",
            "data/model drift",
            "continuous retraining",
          ],
        },
        rag_score: 0.892,
        llm_model: "openai/gpt-oss-120b",
        retrieved_bullets: [
          {
            id: "ABE-4.3",
            experience_id: "exp_abelio_2025",
            role: "Data Scientist",
            company: "Abelio",
            period: "2025 - présent",
            action:
              "Adventices : FastAPI en façade (authentification par client, contrat OpenAPI), workers Celery + Redis pour tuilage et recomposition, modèle servi par KServe (autoscaling GPU, canaryTrafficPercent) ; pruning/quantization pour réduire le coût GPU.",
            impact: "",
            tools: ["FastAPI", "OpenAPI", "Celery", "Redis", "KServe"],
            domains: ["CI/CD", "model serving", "progressive delivery", "GPU optimization"],
            complementary: false,
            score: 0.962,
            matched_tools: ["FastAPI", "KServe"],
          },
          {
            id: "ABE-4.4",
            experience_id: "exp_abelio_2025",
            role: "Data Scientist",
            company: "Abelio",
            period: "2025 - présent",
            action:
              "CI/CD GitHub Actions : ruff, Pytest (features sur jeux synthétiques, schémas Pandera, test d'API en conteneur), build Docker, staging, tests de charge, timeouts et retries fixés avant promotion.",
            impact: "",
            tools: ["GitHub Actions", "ruff", "Pytest", "Pandera", "Docker"],
            domains: ["CI/CD", "model serving", "deployment"],
            complementary: false,
            score: 0.931,
            matched_tools: ["GitHub Actions", "Docker"],
          },
          {
            id: "ABE-4.5",
            experience_id: "exp_abelio_2025",
            role: "Data Scientist",
            company: "Abelio",
            period: "2025 - présent",
            action:
              "Déployer en shadow (challenger en parallèle, comparaison en Delta), puis canary sur quelques clients pilotes, puis généralisation ; rollback par alias MLflow ou tag d'image.",
            impact: "",
            tools: ["Delta Lake", "MLflow"],
            domains: ["progressive delivery", "reproducibility"],
            complementary: false,
            score: 0.914,
            matched_tools: ["MLflow"],
          },
          {
            id: "ABE-2.2",
            experience_id: "exp_abelio_2025",
            role: "Data Scientist",
            company: "Abelio",
            period: "2025 - présent",
            action:
              "Configurer Feast : offline store sur Delta/Parquet, online store sur Redis ; get_historical_features pour des point-in-time joins stricts (délai de revisite satellite inclus) ; job Airflow quotidien de matérialisation vers Redis.",
            impact: "",
            tools: ["Feast", "Delta Lake", "Parquet", "Redis", "Airflow"],
            domains: ["feature store", "feature engineering"],
            complementary: false,
            score: 0.885,
            matched_tools: ["Feast"],
          },
          {
            id: "ABE-5.2",
            experience_id: "exp_abelio_2025",
            role: "Data Scientist",
            company: "Abelio",
            period: "2025 - présent",
            action:
              "Calculer la dérive avec Evidently (PSI, KS, Wasserstein, Chi-2) en tâche Airflow, par culture et région, contre la même période de la campagne précédente ; archiver les résultats dans PostgreSQL, lus par Grafana.",
            impact: "",
            tools: ["Evidently AI", "Airflow", "PostgreSQL", "Grafana"],
            domains: ["drift monitoring", "observability"],
            complementary: false,
            score: 0.874,
            matched_tools: ["Evidently AI", "Grafana"],
          },
          {
            id: "VIS-CV.1",
            experience_id: "exp_visuary_2022",
            role: "Software Engineer",
            company: "Visuary",
            period: "2022 - 2023",
            action:
              "Conception et déploiement d'un modèle génératif de plans d'étage, assurant un service fiable à plus de 1500 utilisateurs.",
            impact:
              "Conception et déploiement d'un modèle génératif de plans d'étage, assurant un service fiable à plus de 1500 utilisateurs.",
            tools: ["Python", "PyTorch", "MLflow", "Kafka", "Airflow", "Docker"],
            domains: ["production ML", "generative AI"],
            complementary: false,
            score: 0.774,
            matched_tools: ["Python", "MLflow", "Docker"],
          },
        ],
        tailored_cv: {
          target_role: "Senior MLOps Engineer — Production ML Platform",
          match_score: 91,
          summary:
            "Ingénieur de recherche (Ph. D.) en IA et Data Scientist / MLOps avec 6 ans de mise en production de systèmes ML (6 solutions déployées chez 160 clients, service génératif pour 1500+ utilisateurs). Expertise avérée en pipelines ML CI/CD (GitHub Actions, Docker, Kubeflow, MLflow), model serving basse latence (FastAPI, KServe sur Kubernetes), feature store Feast et monitoring de dérive (Evidently AI, Prometheus, Grafana).",
          adapted_bullets: [
            {
              experience_id: "exp_abelio_2025",
              source_bullet_ids: ["ABE-4.3"],
              rewritten_text:
                "Déploiement d'un service de model serving vision via FastAPI, Celery/Redis et KServe avec GPU autoscaling et canaryTrafficPercent.",
              used_offer_terms: ["model serving", "GPU autoscaling"],
            },
            {
              experience_id: "exp_abelio_2025",
              source_bullet_ids: ["ABE-4.4", "ABE-4.5"],
              rewritten_text:
                "Industrialisation de pipelines ML CI/CD (GitHub Actions, Pytest, Pandera, Docker) avec déploiements progressifs shadow and canary et rollback piloté par alias MLflow.",
              used_offer_terms: ["ML CI/CD", "shadow and canary"],
            },
            {
              experience_id: "exp_abelio_2025",
              source_bullet_ids: ["ABE-2.2"],
              rewritten_text:
                "Déploiement du feature store Feast (offline Delta/Parquet, online Redis) avec point-in-time joins stricts éliminant tout training/serving skew.",
              used_offer_terms: ["training/serving skew"],
            },
            {
              experience_id: "exp_abelio_2025",
              source_bullet_ids: ["ABE-5.2"],
              rewritten_text:
                "Monitoring automatisé du data/model drift (PSI, KS, Wasserstein) avec Evidently AI et Grafana pour piloter le continuous retraining.",
              used_offer_terms: ["data/model drift", "continuous retraining"],
            },
            {
              experience_id: "exp_visuary_2022",
              source_bullet_ids: ["VIS-CV.1"],
              rewritten_text:
                "Conception et exploitation d'un service de model serving génératif pour plus de 1500 utilisateurs (PyTorch, MLflow, Docker, Kafka).",
              used_offer_terms: ["model serving"],
            },
          ],
          missing_gaps: [
            "Terraform (Infrastructure as Code)",
            "AWS EKS (Kubernetes/K3s et AWS présents séparément dans le catalog)",
          ],
        },
      },
    ],
  };

  // =========================================================================
  // Translations (EN / FR) synced with swingingbottle.com `sb-lang`
  // =========================================================================
  const I18N = {
    en: {
      navFounder: "Founder",
      navContact: "Contact",
      appTitle: "Job Offer Matcher",
      appSubtitle:
        "Paste a job offer URL to automatically extract the posting, match it against your atomic experience catalog via hybrid RAG, and generate a strictly grounded adapted CV.",
      apiChecking: "Connecting…",
      apiOnline: "API Ready",
      apiOffline: "Waking / Offline",
      apiUrlLabel: "Backend URL",
      apiKeyLabel: "Optional x-api-key",
      apiKeyPlaceholder: "Not needed in public mode",
      testConn: "Test Connection",
      offerUrlLabel: "Job Offer URL",
      offerUrlPlaceholder: "https://www.welcometothejungle.com/fr/companies/...",
      offerUrlHint:
        "Supports Indeed, LinkedIn, HelloWork, Welcome to the Jungle, and direct company career pages.",
      pipelineParams: "Advanced & API Settings",
      cvLangLabel: "CV Language",
      topNLabel: "Top-N RAG bullets",
      includeCompLabel: "Include [+] complementary catalog bullets",
      runUrlBtn: "Adapt CV from URL",
      runningBtn: "Fetching URL & Tailoring CV…",
      loadSampleBtn: "Load Interactive Sample",
      emptyRunBtn: "Paste a URL & Adapt CV",
      emptyTitle: "Paste a job offer URL to generate a tailored CV",
      emptyDesc:
        "Paste any job posting link on the left. We scrape the offer via Apify, match it against 254 atomic catalog experiences with Gemini embeddings, and generate a zero-invention adapted CV with Groq.",
      step1Title: "URL Extraction & JobSpec",
      step1Desc:
        "Scrapes the pasted job posting URL via Apify (with HTML/JSON-LD fallback), removes unrelated sidebars, and extracts must-have skills, tools, responsibilities, and ATS wording.",
      step2Title: "Gemini Hybrid RAG Retrieval",
      step2Desc:
        "Retrieves the most relevant atomic catalog bullets using gemini-embedding-2-preview cosine similarity plus an exact tool overlap bonus.",
      step3Title: "Groq Zero-Invention CV",
      step3Desc:
        "Rotates across Groq LLMs to tailor 20 concise, traceable CV bullets bound to source catalog IDs and transparently flags any missing skill gaps.",
      sampleBannerText:
        'Viewing interactive sample grounded in real Catalog.txt bullet IDs. Paste a job offer URL on the left and click "Adapt CV from URL" to run a live adaptation.',
      viewPosting: "View posting ↗",
      tabTailoredCv: "Adapted CV",
      tabJobSpec: "JobSpec Analysis",
      tabRagEvidence: "RAG Evidence",
      copyMd: "Copy Markdown",
      downloadTex: "Download .tex",
      downloadPdf: "Download CV PDF",
      downloadingPdf: "Compiling PDF…",
      summaryHeading: "Tailored Profile Summary",
      bulletsHeading: "Grounded Experience Bullets",
      clickIdHint: "Click any source ID to inspect original catalog evidence",
      gapsHeading: "Missing Gaps (Zero-Invention Guardrail)",
      gapsNote:
        "Required tools or skills absent from catalog.yaml are never fabricated or substituted—they are listed transparently here.",
      specTools: "Detected Tools (Matched vs Missing)",
      specWording: "Exact Offer Wording (ATS)",
      specSkills: "Must-Have Skills",
      specResp: "Key Responsibilities",
      ragNote:
        "Top atomic bullets retrieved by multi-query cosine similarity + exact tool overlap bonus (+0.08 per matched tool).",
      noGaps: "No major gaps detected for this offer.",
      copiedToast: "Tailored CV Markdown copied to clipboard!",
      pdfDownloadedToast: "Compiled LaTeX CV PDF downloaded!",
      texDownloadedToast: "Ingested LaTeX CV (.tex) downloaded!",
      pdfFailedErr: "Failed to compile CV PDF.",
      invalidUrlErr: "Please enter a valid job offer URL starting with http:// or https://.",
      stageUrl: "Fetching job offer via Apify, running Gemini RAG & adapting CV with Groq…",
      stageHint: "First request after Render sleep may take ~25–50s (cold start + scraping).",
      noResultsMsg: "No adapted CV could be generated from this URL. Please try another job posting link.",
    },
    fr: {
      navFounder: "Fondateur",
      navContact: "Contact",
      appTitle: "Job Offer Matcher",
      appSubtitle:
        "Collez l'URL d'une offre d'emploi pour extraire automatiquement l'annonce, la rapprocher de votre catalog d'expériences par RAG hybride et générer un CV adapté sans hallucination.",
      apiChecking: "Connexion…",
      apiOnline: "API Prête",
      apiOffline: "Réveil / Hors ligne",
      apiUrlLabel: "URL du backend",
      apiKeyLabel: "Clé x-api-key (optionnelle)",
      apiKeyPlaceholder: "Non requise en mode public",
      testConn: "Tester la connexion",
      offerUrlLabel: "URL de l'offre d'emploi",
      offerUrlPlaceholder: "https://www.welcometothejungle.com/fr/companies/...",
      offerUrlHint:
        "Compatible Indeed, LinkedIn, HelloWork, Welcome to the Jungle et pages carrières directes.",
      pipelineParams: "Paramètres avancés & API",
      cvLangLabel: "Langue du CV",
      topNLabel: "Top-N bullets RAG",
      includeCompLabel: "Inclure les tâches complémentaires [+] du catalog",
      runUrlBtn: "Adapter le CV depuis l'URL",
      runningBtn: "Extraction de l'URL & génération du CV…",
      loadSampleBtn: "Charger l'exemple interactif",
      emptyRunBtn: "Coller une URL & Adapter le CV",
      emptyTitle: "Collez l'URL d'une offre pour générer un CV adapté",
      emptyDesc:
        "Collez le lien d'une annonce à gauche. Nous extrayons l'offre via Apify, sélectionnons les expériences pertinentes parmi 254 bullets atomiques via Gemini Embeddings et générons un CV adapté sans invention avec Groq.",
      step1Title: "Extraction URL & JobSpec",
      step1Desc:
        "Extrait l'annonce collée via Apify (avec repli HTML/JSON-LD), supprime les offres similaires parasites et extrait compétences, outils, missions et wording ATS.",
      step2Title: "RAG Hybride Gemini",
      step2Desc:
        "Sélectionne les bullets atomiques les plus pertinents via gemini-embedding-2-preview (similarité cosinus + bonus outils exacts).",
      step3Title: "CV Zéro Invention via Groq",
      step3Desc:
        "Alterne entre les modèles Groq pour rédiger 20 bullets concis liés aux source_bullet_ids et lister les écarts réels.",
      sampleBannerText:
        "Aperçu interactif basé sur de vrais identifiants de Catalog.txt. Collez une URL d'offre à gauche et cliquez sur « Adapter le CV depuis l'URL » pour lancer une adaptation réelle.",
      viewPosting: "Voir l'annonce ↗",
      tabTailoredCv: "CV Adapté",
      tabJobSpec: "Analyse JobSpec",
      tabRagEvidence: "Preuves RAG",
      copyMd: "Copier Markdown",
      downloadTex: "Télécharger .tex",
      downloadPdf: "Télécharger le CV PDF",
      downloadingPdf: "Compilation PDF…",
      summaryHeading: "Résumé de profil adapté",
      bulletsHeading: "Expériences adaptées et sourcées",
      clickIdHint: "Cliquez sur un ID source pour afficher la ligne originale du catalog",
      gapsHeading: "Écarts identifiés (Garde-fou zéro invention)",
      gapsNote:
        "Les outils ou compétences absents de catalog.yaml ne sont jamais inventés ni substitués : ils sont listés ici en toute transparence.",
      specTools: "Outils détectés (Présents vs Manquants)",
      specWording: "Wording exact de l'offre (ATS)",
      specSkills: "Compétences indispensables",
      specResp: "Responsabilités clés",
      ragNote:
        "Meilleurs bullets atomiques remontés par similarité cosinus multi-requêtes + bonus lexical sur les outils exacts (+0.08 par outil).",
      noGaps: "Aucun écart majeur détecté pour cette offre.",
      copiedToast: "CV adapté (Markdown) copié dans le presse-papiers !",
      pdfDownloadedToast: "CV PDF LaTeX compilé et téléchargé !",
      texDownloadedToast: "Source LaTeX (.tex) téléchargée !",
      pdfFailedErr: "Échec de la compilation du CV PDF.",
      invalidUrlErr: "Veuillez saisir une URL d'offre valide commençant par http:// ou https://.",
      stageUrl: "Extraction de l'offre via Apify, RAG Gemini & adaptation du CV avec Groq…",
      stageHint: "La première requête après mise en veille Render peut prendre ~25–50 s.",
      noResultsMsg: "Aucun CV adapté n'a pu être généré depuis cette URL. Essayez un autre lien d'offre.",
    },
  };

  // =========================================================================
  // State
  // =========================================================================
  let currentLang = localStorage.getItem("sb-lang") === "fr" ? "fr" : "en";
  let currentResponse = null;
  let isSampleMode = false;
  let catalogBulletsById = {};

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getApiBase() {
    const raw = (document.getElementById("apiUrlInput").value || DEFAULT_API_BASE).trim();
    return raw.replace(/\/+$/, "");
  }

  function getApiKey() {
    return (document.getElementById("apiKeyInput").value || "").trim();
  }

  function buildAuthHeaders(extra = {}) {
    const headers = { ...extra };
    const key = getApiKey();
    if (key) headers["x-api-key"] = key;
    return headers;
  }

  function scoreColor(score) {
    if (score >= 80) return "#16a34a";
    if (score >= 65) return "#65a30d";
    if (score >= 45) return "#d97706";
    return "#dc2626";
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2800);
  }

  function showError(msg) {
    const el = document.getElementById("errorBanner");
    if (!msg) {
      el.hidden = true;
      el.textContent = "";
      return;
    }
    el.textContent = msg;
    el.hidden = false;
  }

  // =========================================================================
  // Header Navigation & Language Switch (matching swingingbottle.com)
  // =========================================================================
  const FLAGS = {
    en: '<svg viewBox="0 0 60 40" aria-hidden="true"><rect width="60" height="40" fill="#012169"/><path d="M0,0 L60,40 M60,0 L0,40" stroke="#ffffff" stroke-width="7"/><path d="M0,0 L60,40 M60,0 L0,40" stroke="#C8102E" stroke-width="4"/><path d="M30,0 V40 M0,20 H60" stroke="#ffffff" stroke-width="11"/><path d="M30,0 V40 M0,20 H60" stroke="#C8102E" stroke-width="6.5"/></svg>',
    fr: '<svg viewBox="0 0 60 40" aria-hidden="true"><rect width="20" height="40" fill="#002395"/><rect x="20" width="20" height="40" fill="#ffffff"/><rect x="40" width="20" height="40" fill="#ED2939"/></svg>',
  };

  function applyLanguage(lang) {
    currentLang = lang === "fr" ? "fr" : "en";
    localStorage.setItem("sb-lang", currentLang);
    document.documentElement.lang = currentLang;

    document.querySelectorAll("[data-jm-i18n]").forEach((el) => {
      const key = el.getAttribute("data-jm-i18n");
      if (key) el.textContent = t(key);
    });
    document.querySelectorAll("[data-jm-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-jm-placeholder");
      if (key) el.setAttribute("placeholder", t(key));
    });

    const flagEl = document.getElementById("langFlag");
    if (flagEl) flagEl.innerHTML = FLAGS[currentLang];

    document.querySelectorAll("[data-lang-option]").forEach((btn) => {
      const active = btn.getAttribute("data-lang-option") === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-checked", String(active));
    });

    if (currentResponse) renderResponse(currentResponse);
  }

  const langSwitch = document.getElementById("langSwitch");
  const langBtn = document.getElementById("langBtn");
  langBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = langSwitch.classList.toggle("is-open");
    langBtn.setAttribute("aria-expanded", String(open));
  });
  document.querySelectorAll("[data-lang-option]").forEach((opt) => {
    opt.addEventListener("click", () => {
      applyLanguage(opt.getAttribute("data-lang-option"));
      langSwitch.classList.remove("is-open");
      langBtn.setAttribute("aria-expanded", "false");
    });
  });
  document.addEventListener("click", () => {
    langSwitch.classList.remove("is-open");
    langBtn.setAttribute("aria-expanded", "false");
  });

  const menuToggle = document.getElementById("menuToggle");
  const siteNav = document.getElementById("siteNav");
  menuToggle.addEventListener("click", () => {
    const open = siteNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });

  // =========================================================================
  // API Connection & Health
  // =========================================================================
  const apiUrlInput = document.getElementById("apiUrlInput");
  const apiKeyInput = document.getElementById("apiKeyInput");

  const savedApiUrl = localStorage.getItem(STORAGE_API_KEY);
  apiUrlInput.value =
    urlParams.get("api") ||
    (savedApiUrl && !savedApiUrl.includes("mlops-cv-assistant.onrender.com")
      ? savedApiUrl
      : DEFAULT_API_BASE);
  apiKeyInput.value = sessionStorage.getItem(SESSION_KEY_STORAGE) || "";

  apiUrlInput.addEventListener("change", () => {
    localStorage.setItem(STORAGE_API_KEY, getApiBase());
    checkApiHealth(false);
  });

  apiKeyInput.addEventListener("input", () => {
    sessionStorage.setItem(SESSION_KEY_STORAGE, getApiKey());
  });

  document.getElementById("toggleKeyBtn").addEventListener("click", () => {
    apiKeyInput.type = apiKeyInput.type === "password" ? "text" : "password";
  });

  async function syncCatalogProvenance() {
    try {
      const catResp = await fetch(`${getApiBase()}/catalog/summary`, {
        headers: buildAuthHeaders(),
      });
      if (catResp.ok) {
        const catData = await catResp.json();
        if (catData && catData.bullets_by_id) {
          catalogBulletsById = catData.bullets_by_id;
        }
        return catData;
      }
    } catch {
      // Ignore silent background sync errors
    }
    return null;
  }

  async function checkApiHealth(showFeedback = false) {
    const pill = document.getElementById("apiStatusPill");
    const statusText = document.getElementById("apiStatusText");
    const feedback = document.getElementById("connFeedback");
    const catalogBar = document.getElementById("catalogBar");
    const catalogBarText = document.getElementById("catalogBarText");

    pill.className = "jm-status-pill jm-status-pill--checking";
    statusText.textContent = t("apiChecking");
    if (showFeedback) feedback.textContent = "Testing…";

    try {
      const ctrl = new AbortController();
      const timeout = setTimeout(() => ctrl.abort(), 20000);
      const resp = await fetch(`${getApiBase()}/health`, { signal: ctrl.signal });
      clearTimeout(timeout);
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const data = await resp.json();

      pill.className = "jm-status-pill jm-status-pill--online";
      statusText.textContent = t("apiOnline");
      catalogBar.hidden = false;
      const modelCount = (data.llm_models || []).length || 1;
      catalogBarText.textContent = `${data.catalog_bullets ?? 254} bullets · ${
        data.embedding_model ?? "gemini-embedding-2"
      } · ${modelCount} Groq LLMs`;

      const cat = await syncCatalogProvenance();
      if (showFeedback) {
        feedback.textContent = cat
          ? `Connected & synced (${cat.total_bullets} bullets).`
          : "Health OK.";
      }
    } catch (err) {
      pill.className = "jm-status-pill jm-status-pill--offline";
      statusText.textContent = t("apiOffline");
      if (showFeedback) {
        feedback.textContent = `Unreachable (${err.name === "AbortError" ? "cold start timeout" : "network"}).`;
      }
    }
  }

  document.getElementById("testConnBtn").addEventListener("click", () => checkApiHealth(true));

  // =========================================================================
  // URL Input & Pipeline Execution
  // =========================================================================
  const offerUrlInput = document.getElementById("offerUrlInput");
  offerUrlInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      runPipeline();
    }
  });

  function setLoading(loading) {
    const runBtn = document.getElementById("runBtn");
    const progressCard = document.getElementById("progressCard");
    runBtn.disabled = loading;
    progressCard.hidden = !loading;
    if (loading) {
      document.getElementById("runBtnLabel").textContent = t("runningBtn");
      document.getElementById("progressStage").textContent = t("stageUrl");
      document.getElementById("progressMsg").textContent = t("stageHint");
    } else {
      document.getElementById("runBtnLabel").textContent = t("runUrlBtn");
    }
  }

  async function runPipeline() {
    showError("");

    const offerUrl = (offerUrlInput.value || "").trim();
    let parsedUrl = null;
    try {
      parsedUrl = new URL(offerUrl);
    } catch {
      parsedUrl = null;
    }
    if (!parsedUrl || !["http:", "https:"].includes(parsedUrl.protocol)) {
      showError(t("invalidUrlErr"));
      offerUrlInput.focus();
      return;
    }

    const language = document.getElementById("cvLangSelect").value;
    const topN = Math.max(
      20,
      Math.min(50, parseInt(document.getElementById("topNInput").value, 10) || 30)
    );
    const includeComp = document.getElementById("includeCompCheckbox").checked;

    const payload = {
      url: offerUrl,
      include_complementary: includeComp,
      top_n_bullets: topN,
      language,
    };

    setLoading(true);
    const ctrl = new AbortController();
    const reqTimeout = setTimeout(() => ctrl.abort(), 120000);
    try {
      const resp = await fetch(`${getApiBase()}/jobs/adapt-url`, {
        method: "POST",
        headers: buildAuthHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify(payload),
        signal: ctrl.signal,
      });

      const body = await resp.json().catch(() => ({}));
      if (!resp.ok) {
        if (resp.status === 401) {
          document.getElementById("advancedDetails").open = true;
        }
        throw new Error(body.detail || `API returned HTTP ${resp.status}`);
      }

      isSampleMode = false;
      if (!Object.keys(catalogBulletsById).length) {
        await syncCatalogProvenance();
      }
      renderResponse(body);
    } catch (err) {
      if (err && err.name === "AbortError") {
        showError("Request timed out after 120s. Please try again.");
      } else {
        showError(err.message || "Request failed. The Render backend may be waking up—please retry.");
      }
    } finally {
      clearTimeout(reqTimeout);
      setLoading(false);
    }
  }

  document.getElementById("runBtn").addEventListener("click", runPipeline);
  document.getElementById("emptyRunBtn").addEventListener("click", () => {
    if ((offerUrlInput.value || "").trim()) {
      runPipeline();
    } else {
      offerUrlInput.focus();
    }
  });

  function loadInteractiveSample() {
    showError("");
    isSampleMode = true;
    renderResponse(SAMPLE_RESPONSE);
  }

  document.getElementById("loadSampleBtn").addEventListener("click", loadInteractiveSample);
  document.getElementById("emptySampleBtn").addEventListener("click", loadInteractiveSample);

  // =========================================================================
  // Rendering Adapted CV Result
  // =========================================================================
  function lookupSourceBullet(bulletId, item) {
    const fromRetrieved = (item.retrieved_bullets || []).find((b) => b.id === bulletId);
    if (fromRetrieved) return fromRetrieved;
    if (catalogBulletsById[bulletId]) return catalogBulletsById[bulletId];
    return null;
  }

  function buildMarkdownForOffer(item) {
    const cv = item.tailored_cv;
    const lines = [
      `# ${cv.target_role} — ${item.job_spec.company}`,
      `**Match Score:** ${cv.match_score}/100 | **RAG Score:** ${(item.rag_score ?? 0).toFixed(3)}${
        item.offer?.url ? ` | **Posting:** ${item.offer.url}` : ""
      }`,
      "",
      "## Summary",
      cv.summary,
      "",
      "## Tailored Experience",
    ];

    const grouped = new Map();
    (cv.adapted_bullets || []).forEach((b) => {
      if (!grouped.has(b.experience_id)) grouped.set(b.experience_id, []);
      grouped.get(b.experience_id).push(b);
    });

    grouped.forEach((bullets, expId) => {
      const meta = EXPERIENCE_META[expId] || { company: expId, role: "", period: "" };
      lines.push(`\n### ${meta.company}${meta.role ? " — " + meta.role : ""} (${meta.period})`);
      bullets.forEach((b) => {
        lines.push(`- ${b.rewritten_text} _[${b.source_bullet_ids.join(", ")}]_`);
      });
    });

    if (cv.missing_gaps && cv.missing_gaps.length) {
      lines.push("", "## Missing Gaps");
      cv.missing_gaps.forEach((g) => lines.push(`- ${g}`));
    }
    return lines.join("\n");
  }

  function buildOfferCardElement(item, idx) {
    const cv = item.tailored_cv;
    const spec = item.job_spec;
    const score = cv.match_score ?? 0;
    const circumference = 2 * Math.PI * 36;
    const offset = circumference * (1 - Math.max(0, Math.min(100, score)) / 100);
    const cardId = `offer-card-${idx}`;

    const article = document.createElement("article");
    article.className = "jm-detail-card";
    article.id = cardId;

    // Header
    const header = document.createElement("header");
    header.className = "jm-detail-header";
    header.innerHTML = `
      <div class="jm-detail-header__info">
        <div class="jm-detail-badges">
          <span class="jm-company-pill">${escapeHtml(spec.company || item.offer.company || "Company")}</span>
          ${
            item.offer?.source && !["sample", "url"].includes(item.offer.source)
              ? `<span class="jm-board-pill">${escapeHtml(item.offer.source)}</span>`
              : ""
          }
          <span class="jm-rag-pill">RAG ${(item.rag_score ?? 0).toFixed(3)}</span>
          ${item.llm_model ? `<span class="jm-model-pill">${escapeHtml(item.llm_model)}</span>` : ""}
          ${
            item.offer?.url
              ? `<a class="jm-link-pill" href="${escapeHtml(item.offer.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("viewPosting"))}</a>`
              : ""
          }
        </div>
        <h2 class="jm-detail-role">${escapeHtml(cv.target_role || spec.title)}</h2>
        ${
          item.offer?.snippet
            ? `<p class="jm-offer-snippet">${escapeHtml(item.offer.snippet)}</p>`
            : ""
        }
      </div>
      <div class="jm-gauge-wrap" title="Overall Match Score">
        <svg class="jm-gauge" viewBox="0 0 88 88" aria-hidden="true">
          <circle class="jm-gauge__track" cx="44" cy="44" r="36" />
          <circle class="jm-gauge__fill" cx="44" cy="44" r="36" stroke-dasharray="${circumference.toFixed(
            2
          )}" stroke-dashoffset="${offset.toFixed(2)}" style="stroke:${scoreColor(score)}" />
        </svg>
        <div class="jm-gauge__text">
          <strong>${score}</strong>
          <span>/100</span>
        </div>
      </div>
    `;
    article.appendChild(header);

    // Toolbar (subtabs + exports)
    const toolbar = document.createElement("div");
    toolbar.className = "jm-detail-toolbar";
    toolbar.innerHTML = `
      <div class="jm-subtabs" role="tablist">
        <button type="button" class="jm-subtab is-active" data-view="cv" role="tab" aria-selected="true">${escapeHtml(
          t("tabTailoredCv")
        )}</button>
        <button type="button" class="jm-subtab" data-view="spec" role="tab" aria-selected="false">${escapeHtml(
          t("tabJobSpec")
        )}</button>
        <button type="button" class="jm-subtab" data-view="rag" role="tab" aria-selected="false">${escapeHtml(
          t("tabRagEvidence")
        )} (${(item.retrieved_bullets || []).length})</button>
      </div>
      <div class="jm-export-group">
        <button type="button" class="jm-mini-btn" data-action="copy-md">${escapeHtml(t("copyMd"))}</button>
        <button type="button" class="jm-mini-btn" data-action="download-tex">${escapeHtml(
          t("downloadTex")
        )}</button>
        <button type="button" class="jm-mini-btn" data-action="export-json">JSON</button>
        <button type="button" class="jm-mini-btn jm-mini-btn--gold" data-action="download-pdf">${escapeHtml(
          t("downloadPdf")
        )}</button>
      </div>
    `;
    article.appendChild(toolbar);

    // View 1: Adapted CV
    const viewCv = document.createElement("div");
    viewCv.className = "jm-subview jm-subview--cv";

    const summarySec = document.createElement("section");
    summarySec.className = "jm-cv-summary";
    summarySec.innerHTML = `
      <h3 class="jm-block-label">${escapeHtml(t("summaryHeading"))}</h3>
      <p>${escapeHtml(cv.summary || "")}</p>
    `;
    viewCv.appendChild(summarySec);

    const bulletsSec = document.createElement("section");
    bulletsSec.className = "jm-cv-bullets";
    bulletsSec.innerHTML = `
      <div class="jm-block-header">
        <h3 class="jm-block-label">${escapeHtml(t("bulletsHeading"))}</h3>
        <span class="jm-block-hint">${escapeHtml(t("clickIdHint"))}</span>
      </div>
    `;
    const bulletsList = document.createElement("div");
    bulletsList.className = "jm-bullets-list";

    const grouped = new Map();
    (cv.adapted_bullets || []).forEach((b) => {
      if (!grouped.has(b.experience_id)) grouped.set(b.experience_id, []);
      grouped.get(b.experience_id).push(b);
    });

    grouped.forEach((bullets, expId) => {
      const meta = EXPERIENCE_META[expId] || { company: expId, role: "", period: "" };
      const groupEl = document.createElement("div");
      groupEl.className = "jm-exp-group";
      groupEl.innerHTML = `
        <div class="jm-exp-group__header">
          <span class="jm-exp-group__title">${escapeHtml(meta.company)}${
        meta.role ? " · " + escapeHtml(meta.role) : ""
      }</span>
          <span class="jm-exp-group__period">${escapeHtml(meta.period)}</span>
        </div>
      `;

      bullets.forEach((b) => {
        const row = document.createElement("div");
        row.className = "jm-bullet-item";

        const textEl = document.createElement("p");
        textEl.className = "jm-bullet-text";
        textEl.textContent = b.rewritten_text;
        row.appendChild(textEl);

        const metaRow = document.createElement("div");
        metaRow.className = "jm-bullet-meta";

        const drawer = document.createElement("div");
        drawer.className = "jm-source-drawer";
        drawer.hidden = true;

        (b.source_bullet_ids || []).forEach((sid) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "jm-source-btn";
          btn.textContent = sid;
          btn.title = "Inspect source catalog bullet";
          btn.addEventListener("click", () => {
            const alreadyOpen = !drawer.hidden && drawer.dataset.activeId === sid;
            metaRow.querySelectorAll(".jm-source-btn").forEach((x) => x.classList.remove("is-open"));
            if (alreadyOpen) {
              drawer.hidden = true;
              drawer.dataset.activeId = "";
              return;
            }
            btn.classList.add("is-open");
            const src = lookupSourceBullet(sid, item);
            drawer.dataset.activeId = sid;
            if (src) {
              const toolsHtml = (src.tools || [])
                .map((tool) => `<span class="jm-tool-mini">${escapeHtml(tool)}</span>`)
                .join("");
              drawer.innerHTML = `
                <div><strong>${escapeHtml(sid)}</strong>${
                src.complementary ? ' <span class="jm-comp-badge">[+]</span>' : ""
              } — ${escapeHtml(src.action)}</div>
                ${toolsHtml ? `<div class="jm-source-drawer__tools">${toolsHtml}</div>` : ""}
              `;
            } else {
              drawer.innerHTML = `<strong>${escapeHtml(sid)}</strong> — Source catalog bullet ID verified by backend guardrail.`;
            }
            drawer.hidden = false;
          });
          metaRow.appendChild(btn);
        });

        (b.used_offer_terms || []).forEach((term) => {
          const chip = document.createElement("span");
          chip.className = "jm-term-pill";
          chip.textContent = `“${term}”`;
          metaRow.appendChild(chip);
        });

        row.appendChild(metaRow);
        row.appendChild(drawer);
        groupEl.appendChild(row);
      });

      bulletsList.appendChild(groupEl);
    });

    bulletsSec.appendChild(bulletsList);
    viewCv.appendChild(bulletsSec);

    // Missing Gaps
    const gapsSec = document.createElement("section");
    gapsSec.className = "jm-cv-gaps";
    const gaps = cv.missing_gaps || [];
    const gapsChips = gaps.length
      ? gaps.map((g) => `<span class="jm-gap-chip">${escapeHtml(g)}</span>`).join("")
      : `<span class="jm-ok-chip">${escapeHtml(t("noGaps"))}</span>`;
    gapsSec.innerHTML = `
      <h3 class="jm-block-label">${escapeHtml(t("gapsHeading"))}</h3>
      <p class="jm-gaps-note">${escapeHtml(t("gapsNote"))}</p>
      <div class="jm-chips-wrap">${gapsChips}</div>
    `;
    viewCv.appendChild(gapsSec);
    article.appendChild(viewCv);

    // View 2: JobSpec Analysis
    const viewSpec = document.createElement("div");
    viewSpec.className = "jm-subview jm-subview--spec";
    viewSpec.hidden = true;
    const matchedToolSet = new Set(
      (item.retrieved_bullets || [])
        .flatMap((b) => b.tools || [])
        .map((x) => x.toLowerCase())
    );
    const toolsHtml = (spec.tools || [])
      .map((tool) => {
        const matched = matchedToolSet.has(tool.toLowerCase());
        return `<span class="${matched ? "jm-ok-chip" : "jm-gap-chip"}">${
          matched ? "✓ " : "✕ "
        }${escapeHtml(tool)}</span>`;
      })
      .join("");
    const wordingHtml = (spec.exact_wording || [])
      .map((w) => `<span class="jm-term-pill">${escapeHtml(w)}</span>`)
      .join("");
    const skillsHtml = (spec.must_have_skills || [])
      .map((s) => `<li>${escapeHtml(s)}</li>`)
      .join("");
    const respHtml = (spec.responsibilities || [])
      .map((r) => `<li>${escapeHtml(r)}</li>`)
      .join("");
    viewSpec.innerHTML = `
      <div class="jm-spec-grid">
        <section class="jm-spec-box">
          <h3 class="jm-block-label">${escapeHtml(t("specTools"))}</h3>
          <div class="jm-chips-wrap">${toolsHtml}</div>
        </section>
        <section class="jm-spec-box">
          <h3 class="jm-block-label">${escapeHtml(t("specWording"))}</h3>
          <div class="jm-chips-wrap">${wordingHtml}</div>
        </section>
        <section class="jm-spec-box">
          <h3 class="jm-block-label">${escapeHtml(t("specSkills"))}</h3>
          <ul class="jm-plain-list">${skillsHtml}</ul>
        </section>
        <section class="jm-spec-box">
          <h3 class="jm-block-label">${escapeHtml(t("specResp"))}</h3>
          <ul class="jm-plain-list">${respHtml}</ul>
        </section>
      </div>
    `;
    article.appendChild(viewSpec);

    // View 3: RAG Evidence
    const viewRag = document.createElement("div");
    viewRag.className = "jm-subview jm-subview--rag";
    viewRag.hidden = true;
    const ragCardsHtml = (item.retrieved_bullets || [])
      .map((b, rank) => {
        const matchedHtml = (b.matched_tools || [])
          .map((mt) => `<span class="jm-ok-chip">${escapeHtml(mt)}</span>`)
          .join("");
        const otherToolsHtml = (b.tools || [])
          .filter((tool) => !(b.matched_tools || []).includes(tool))
          .map((tool) => `<span class="jm-tool-mini">${escapeHtml(tool)}</span>`)
          .join("");
        return `
          <div class="jm-rag-card">
            <div class="jm-rag-card__top">
              <div>
                <span class="jm-rag-card__id">#${rank + 1} · ${escapeHtml(b.id)}</span>
                <span class="jm-block-hint"> · ${escapeHtml(b.company)} (${escapeHtml(b.period)})</span>
                ${b.complementary ? '<span class="jm-comp-badge">[+]</span>' : ""}
              </div>
              <span class="jm-rag-card__score">Score ${(b.score ?? 0).toFixed(3)}</span>
            </div>
            <p class="jm-bullet-text">${escapeHtml(b.action)}</p>
            <div class="jm-bullet-meta">${matchedHtml}${otherToolsHtml}</div>
          </div>
        `;
      })
      .join("");
    viewRag.innerHTML = `
      <p class="jm-gaps-note">${escapeHtml(t("ragNote"))}</p>
      <div class="jm-rag-list">${ragCardsHtml}</div>
    `;
    article.appendChild(viewRag);

    // Wire subtabs
    toolbar.querySelectorAll(".jm-subtab").forEach((tabBtn) => {
      tabBtn.addEventListener("click", () => {
        const view = tabBtn.getAttribute("data-view");
        toolbar.querySelectorAll(".jm-subtab").forEach((b) => {
          const active = b.getAttribute("data-view") === view;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
        viewCv.hidden = view !== "cv";
        viewSpec.hidden = view !== "spec";
        viewRag.hidden = view !== "rag";
      });
    });

    // Wire exports
    toolbar.querySelector('[data-action="copy-md"]').addEventListener("click", async () => {
      const md = buildMarkdownForOffer(item);
      try {
        await navigator.clipboard.writeText(md);
        showToast(t("copiedToast"));
      } catch {
        const ta = document.createElement("textarea");
        ta.value = md;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
        showToast(t("copiedToast"));
      }
    });

    function extractFilenameFromHeader(resp, fallbackName) {
      const disp = resp.headers.get("Content-Disposition") || "";
      const match = disp.match(/filename="?([^"]+)"?/i);
      return match && match[1] ? match[1] : fallbackName;
    }

    function triggerBlobDownload(blob, filename) {
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    }

    toolbar.querySelector('[data-action="download-tex"]').addEventListener("click", async () => {
      showError("");
      const fallbackName = `CV_Samy_Benhoussa_${idx + 1}.tex`;
      if (item.cv_tex) {
        triggerBlobDownload(new Blob([item.cv_tex], { type: "application/x-tex;charset=utf-8" }), fallbackName);
        showToast(t("texDownloadedToast"));
        return;
      }
      try {
        const resp = await fetch(`${getApiBase()}/cv/tex`, {
          method: "POST",
          headers: buildAuthHeaders({ "Content-Type": "application/json" }),
          body: JSON.stringify({
            tailored_cv: item.tailored_cv,
            company: item.job_spec?.company || item.offer?.company || "",
          }),
        });
        if (!resp.ok) {
          const errBody = await resp.json().catch(() => ({}));
          throw new Error(errBody.detail || `HTTP ${resp.status}`);
        }
        const blob = await resp.blob();
        triggerBlobDownload(blob, extractFilenameFromHeader(resp, fallbackName));
        showToast(t("texDownloadedToast"));
      } catch (err) {
        showError(err.message || t("pdfFailedErr"));
      }
    });

    toolbar.querySelector('[data-action="export-json"]').addEventListener("click", () => {
      triggerBlobDownload(
        new Blob([JSON.stringify(item, null, 2)], { type: "application/json" }),
        `tailored-cv-offer-${idx + 1}.json`
      );
    });

    const pdfBtn = toolbar.querySelector('[data-action="download-pdf"]');
    pdfBtn.addEventListener("click", async () => {
      showError("");
      const originalText = pdfBtn.textContent;
      pdfBtn.disabled = true;
      pdfBtn.textContent = t("downloadingPdf");
      try {
        const resp = await fetch(`${getApiBase()}/cv/pdf`, {
          method: "POST",
          headers: buildAuthHeaders({ "Content-Type": "application/json" }),
          body: JSON.stringify({
            tailored_cv: item.tailored_cv,
            company: item.job_spec?.company || item.offer?.company || "",
          }),
        });
        if (!resp.ok) {
          const errBody = await resp.json().catch(() => ({}));
          throw new Error(errBody.detail || `HTTP ${resp.status}`);
        }
        const blob = await resp.blob();
        const filename = extractFilenameFromHeader(resp, `CV_Samy_Benhoussa_${idx + 1}.pdf`);
        triggerBlobDownload(blob, filename);
        showToast(t("pdfDownloadedToast"));
      } catch (err) {
        showError(err.message || t("pdfFailedErr"));
      } finally {
        pdfBtn.disabled = false;
        pdfBtn.textContent = originalText;
      }
    });

    return article;
  }

  function renderResponse(data) {
    currentResponse = data;

    document.getElementById("emptyState").hidden = true;
    document.getElementById("resultsWorkspace").hidden = false;
    document.getElementById("sampleBanner").hidden = !isSampleMode;

    const results = data.results || [];
    const container = document.getElementById("offersCardsContainer");
    container.innerHTML = "";
    if (!results.length) {
      container.innerHTML = `<div class="jm-alert jm-alert--error">${escapeHtml(
        t("noResultsMsg")
      )}</div>`;
    } else {
      results.forEach((item, idx) => {
        container.appendChild(buildOfferCardElement(item, idx));
      });
    }
  }

  // Initialize
  applyLanguage(currentLang);
  checkApiHealth(false);
})();
