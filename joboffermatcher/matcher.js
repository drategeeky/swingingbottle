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

  const SEARCH_PRESETS = {
    mlops: {
      jobTitle: "MLOps Engineer",
      location: "France",
    },
    platform: {
      jobTitle: "ML Platform Engineer",
      location: "Paris",
    },
    ds: {
      jobTitle: "Senior Data Scientist",
      location: "France",
    },
    edge: {
      jobTitle: "Embedded AI & Computer Vision Engineer",
      location: "Toulouse",
    },
    llm: {
      jobTitle: "AI Engineer RAG & LLM",
      location: "Lyon",
    },
  };

  const EXAMPLE_OFFER_TEXT = `Senior MLOps Engineer — AeroCloud AI (Remote / Toulouse)

We are seeking a Senior MLOps Engineer to industrialize our computer vision and forecasting models across Kubernetes clusters.

Responsibilities:
- Build reproducible ML CI/CD pipelines (training, validation, shadow and canary rollouts) with MLflow, Kubeflow, Docker, and GitHub Actions.
- Operate low-latency model serving APIs using FastAPI and KServe with GPU autoscaling.
- Maintain a shared offline/online feature store to eliminate training/serving skew.
- Implement production observability and automated data/model drift monitoring (Prometheus, Grafana, Evidently AI) triggering continuous retraining.
- Manage infrastructure as code with Terraform on AWS EKS.

Must-have stack: Python, MLflow, Kubeflow, Kubernetes, Docker, FastAPI, KServe, Feast, Prometheus, Grafana, Evidently AI, GitHub Actions, Terraform.`;

  // Interactive sample grounded 100% in real Catalog.txt bullet IDs
  const SAMPLE_RESPONSE = {
    processed: 2,
    filtered_out: 1,
    results: [
      {
        offer: {
          offer_id: "sample-mlops-01",
          title: "Senior MLOps Engineer — Production ML Platform",
          company: "AeroCloud AI (Sample)",
          url: "",
          snippet:
            "Build reproducible ML CI/CD pipelines, KServe/FastAPI serving on Kubernetes, Feast feature store, and Evidently/Prometheus drift monitoring.",
          content: EXAMPLE_OFFER_TEXT,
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
      {
        offer: {
          offer_id: "sample-edge-02",
          title: "Embedded Computer Vision & Edge AI Engineer",
          company: "AgroRobotics Systems (Sample)",
          url: "",
          snippet:
            "Optimize PyTorch/TensorFlow vision models with ONNX and TensorRT int8 quantization for real-time C++20/ROS 2 embedded targets.",
          content: "",
          source: "sample",
        },
        job_spec: {
          title: "Embedded Computer Vision & Edge AI Engineer",
          company: "AgroRobotics Systems (Sample)",
          must_have_skills: [
            "Real-time C++20 inference optimization under strict latency/memory budgets",
            "Model export and INT8/FP16 quantization (ONNX, TensorRT)",
            "Embedded Linux / Yocto & ROS 2 integration",
            "Hardware-in-the-loop CI/CD & deterministic fallback",
          ],
          tools: [
            "C/C++",
            "Python",
            "PyTorch",
            "TensorFlow",
            "ONNX",
            "TensorRT",
            "ROS 2",
            "Yocto",
            "RTOS",
            "Docker",
            "CUDA",
          ],
          responsibilities: [
            "Convert and quantize neural networks to TensorRT/ONNX for edge devices",
            "Integrate real-time inference loops in C++20 / ROS 2 / RTOS with safe fallback",
            "Automate hardware-in-the-loop latency regression testing",
          ],
          exact_wording: [
            "INT8/FP16 quantization",
            "real-time inference",
            "hardware-in-the-loop",
            "latency regression",
            "safe fallback",
          ],
        },
        rag_score: 0.865,
        llm_model: "openai/gpt-oss-20b",
        retrieved_bullets: [
          {
            id: "AME-CV.2",
            experience_id: "exp_ametek_2020",
            role: "Software Engineer",
            company: "AMETEK",
            period: "2020 - 2022",
            action:
              "Ajout de modules de planification temps réel par IA embarquée, taux d'erreur réduit de 22 % et latence réduite de 68 %.",
            impact:
              "Ajout de modules de planification temps réel par IA embarquée, taux d'erreur réduit de 22 % et latence réduite de 68 %.",
            tools: ["C/C++", "Python", "PyTorch", "TensorRT", "RTOS"],
            domains: ["edge & embedded AI", "production ML"],
            complementary: false,
            score: 0.948,
            matched_tools: ["C/C++", "Python", "PyTorch", "TensorRT", "RTOS"],
          },
          {
            id: "AME-4.1",
            experience_id: "exp_ametek_2020",
            role: "Software Engineer",
            company: "AMETEK",
            period: "2020 - 2022",
            action:
              "Exporter PyTorch vers ONNX puis vers un moteur TensorRT (FP16/INT8, pruning/quantization), construit par cible matérielle et par version de TensorRT.",
            impact: "",
            tools: ["PyTorch", "ONNX", "TensorRT"],
            domains: ["edge & embedded AI", "GPU optimization"],
            complementary: false,
            score: 0.927,
            matched_tools: ["PyTorch", "ONNX", "TensorRT"],
          },
          {
            id: "AME-4.2",
            experience_id: "exp_ametek_2020",
            role: "Software Engineer",
            company: "AMETEK",
            period: "2020 - 2022",
            action:
              "Intégrer un wrapper C++20 à la boucle temps réel sous RTOS, avec dégradation sûre : retour à l'algorithme classique si l'inférence dépasse son budget ou si la confiance est trop faible.",
            impact: "",
            tools: ["C/C++", "RTOS"],
            domains: ["edge & embedded AI"],
            complementary: false,
            score: 0.892,
            matched_tools: ["C/C++", "RTOS"],
          },
          {
            id: "INR-4.3",
            experience_id: "exp_inrae_2023",
            role: "Data Scientist",
            company: "INRAE",
            period: "2023 - 2025",
            action:
              "Ravageurs : modèle ONNX (Yocto + ROS 2, nœuds capteur, inférence, décision, actionneur) ou binaire int8 Edge Impulse intégré au firmware C/C++ sous RTOS ; CI Jenkins (cross-compilation, Pytest, tests C++, banc matériel) ; mises à jour OTA avec partition A/B et rollback.",
            impact: "",
            tools: ["ONNX", "Yocto", "ROS 2", "Edge Impulse", "C/C++", "RTOS", "Jenkins", "Pytest"],
            domains: ["edge & embedded AI", "CI/CD"],
            complementary: false,
            score: 0.881,
            matched_tools: ["ONNX", "Yocto", "ROS 2", "C/C++", "RTOS"],
          },
        ],
        tailored_cv: {
          target_role: "Embedded Computer Vision & Edge AI Engineer",
          match_score: 94,
          summary:
            "Ingénieur logiciel et Docteur en IA (Ph. D. IoT & computer vision) spécialisé dans la real-time inference embarquée (C++20, RTOS, ROS 2, Yocto, TensorRT, ONNX). Réduction prouvée de 68 % de la latence et 22 % du taux d'erreur en métrologie 3D embarquée.",
          adapted_bullets: [
            {
              experience_id: "exp_ametek_2020",
              source_bullet_ids: ["AME-CV.2", "AME-4.1"],
              rewritten_text:
                "Déploiement de modules d'IA embarquée (PyTorch → ONNX → TensorRT avec INT8/FP16 quantization) réduisant la latence de 68 % et le taux d'erreur de 22 %.",
              used_offer_terms: ["INT8/FP16 quantization"],
            },
            {
              experience_id: "exp_ametek_2020",
              source_bullet_ids: ["AME-4.2"],
              rewritten_text:
                "Intégration d'un wrapper C++20 de real-time inference sous RTOS avec safe fallback vers l'algorithme classique en cas de dépassement de budget.",
              used_offer_terms: ["real-time inference", "safe fallback"],
            },
            {
              experience_id: "exp_inrae_2023",
              source_bullet_ids: ["INR-4.3"],
              rewritten_text:
                "Intégration de modèles ONNX et binaires int8 sous Yocto + ROS 2 / RTOS avec banc matériel Jenkins (hardware-in-the-loop) et mises à jour OTA A/B.",
              used_offer_terms: ["hardware-in-the-loop"],
            },
          ],
          missing_gaps: ["Custom CUDA kernel authoring (absent du catalog)"],
        },
      },
    ],
    skipped: [
      {
        offer: {
          offer_id: "sample-skip-03",
          title: "SAP ERP Functional Consultant",
          company: "LegacyCorp",
          url: "",
          snippet: "",
          content: "",
          source: "sample",
        },
        rag_score: 0.142,
        reason: "RAG relevance score 0.142 below threshold 0.200",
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
        "Enter a job title and how many of the most relevant job offers to retrieve. Each offer is ranked by hybrid RAG and paired with its strictly grounded adapted CV.",
      apiChecking: "Connecting…",
      apiOnline: "API Ready",
      apiOffline: "Waking / Offline",
      apiUrlLabel: "Backend URL",
      apiKeyLabel: "Optional x-api-key",
      apiKeyPlaceholder: "Not needed in public mode",
      testConn: "Test Connection",
      modeSearch: "Search Offers",
      modePaste: "Paste Offer",
      jobTitleLabel: "Job Title",
      jobTitlePlaceholder: "e.g. MLOps Engineer, Senior Data Scientist, AI Engineer",
      quickPresets: "Quick job titles:",
      maxOffersLabel: "Number of most relevant offers",
      timeRangeLabel: "Posted within",
      timeDay: "< 1 day",
      timeWeek: "< 1 week",
      timeMonth: "< 1 month",
      timeYear: "< 1 year",
      timeAny: "Any",
      locationLabel: "Location in France",
      sourcesLabel: "Sources (France only):",
      offerTitleLabel: "Job Title (optional)",
      offerCompanyLabel: "Company (optional)",
      offerTextLabel: "Job Offer Description",
      offerTextPlaceholder: "Paste the full job description (requirements, stack, responsibilities)…",
      fillExample: "Fill example",
      pipelineParams: "Advanced & API Settings",
      cvLangLabel: "CV Language",
      topNLabel: "Top-N RAG bullets",
      minRagLabel: "Min RAG relevance filter",
      includeCompLabel: "Include [+] complementary catalog bullets",
      runSearchBtn: "Find Most Relevant Offers & Adapt CVs",
      runPasteBtn: "Analyze Offer & Adapt CV",
      runningBtn: "Matching Offers & Tailoring CVs…",
      loadSampleBtn: "Load Interactive Sample",
      emptyRunBtn: "Run Live Search Now",
      emptyTitle: "Find the most relevant offers and get a tailored CV for each",
      emptyDesc:
        "Enter a job title and the number of most relevant offers on the left. We search live postings via Tavily, rank them against 254 atomic catalog experiences with Gemini embeddings, and generate a zero-invention adapted CV for every matched offer using Groq.",
      step1Title: "Tavily Discovery & JobSpec",
      step1Desc:
        "Searches live job postings, deduplicates by URL & (company, title), and extracts must-have skills, tools, responsibilities, and ATS wording.",
      step2Title: "Gemini Hybrid RAG Ranking",
      step2Desc:
        "Ranks offers by relevance against 254 atomic catalog bullets (gemini-embedding-2-preview + exact tool overlap bonus) to keep only the top N offers.",
      step3Title: "Groq Zero-Invention CVs",
      step3Desc:
        "Rotates across Groq LLMs to tailor concise, traceable CV bullets bound to source IDs and transparently flags any missing skill gaps.",
      sampleBannerText:
        'Viewing interactive sample grounded in real Catalog.txt bullet IDs. Click "Find Most Relevant Offers & Adapt CVs" on the left to run a live search.',
      matchedOffersHeading: "Most Relevant Offers & Adapted CVs",
      viewPosting: "View posting ↗",
      tabTailoredCv: "Adapted CV",
      tabJobSpec: "JobSpec Analysis",
      tabRagEvidence: "RAG Evidence",
      copyMd: "Copy Markdown",
      printPdf: "Print / PDF",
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
      shortOfferErr: "Please paste at least 30 characters of job description text.",
      missingJobTitleErr: "Please enter a job title to search.",
      stageSearch: "Searching Tavily, ranking via Gemini RAG & adapting CVs with Groq…",
      stagePaste: "Extracting JobSpec, running Gemini RAG & adapting CV with Groq…",
      stageHint: "First request after Render sleep may take ~25–50s (cold start + embeddings).",
      noResultsMsg:
        "No offers matched above the minimum RAG threshold. Try a broader job title or lowering the Min RAG filter in Advanced Settings.",
    },
    fr: {
      navFounder: "Fondateur",
      navContact: "Contact",
      appTitle: "Job Offer Matcher",
      appSubtitle:
        "Saisissez un intitulé de poste et le nombre d'offres les plus pertinentes souhaitées. Chaque offre est classée par RAG hybride et présentée avec son CV adapté sans hallucination.",
      apiChecking: "Connexion…",
      apiOnline: "API Prête",
      apiOffline: "Réveil / Hors ligne",
      apiUrlLabel: "URL du backend",
      apiKeyLabel: "Clé x-api-key (optionnelle)",
      apiKeyPlaceholder: "Non requise en mode public",
      testConn: "Tester la connexion",
      modeSearch: "Rechercher",
      modePaste: "Coller une offre",
      jobTitleLabel: "Intitulé du poste",
      jobTitlePlaceholder: "ex. MLOps Engineer, Data Scientist Senior, Ingénieur IA",
      quickPresets: "Postes rapides :",
      maxOffersLabel: "Nombre d'offres les plus pertinentes",
      timeRangeLabel: "Publiée depuis",
      timeDay: "< 1 jour",
      timeWeek: "< 1 sem.",
      timeMonth: "< 1 mois",
      timeYear: "< 1 an",
      timeAny: "Toutes",
      locationLabel: "Localisation en France",
      sourcesLabel: "Sources (France uniquement) :",
      offerTitleLabel: "Intitulé du poste (optionnel)",
      offerCompanyLabel: "Entreprise (optionnel)",
      offerTextLabel: "Texte de l'offre d'emploi",
      offerTextPlaceholder: "Collez l'annonce complète (compétences, outils, missions)…",
      fillExample: "Remplir un exemple",
      pipelineParams: "Paramètres avancés & API",
      cvLangLabel: "Langue du CV",
      topNLabel: "Top-N bullets RAG",
      minRagLabel: "Seuil de pertinence RAG",
      includeCompLabel: "Inclure les tâches complémentaires [+] du catalog",
      runSearchBtn: "Trouver les offres pertinentes & Adapter les CV",
      runPasteBtn: "Analyser l'offre & Adapter le CV",
      runningBtn: "Recherche RAG & génération des CV…",
      loadSampleBtn: "Charger l'exemple interactif",
      emptyRunBtn: "Lancer une recherche réelle",
      emptyTitle: "Trouvez les offres les plus pertinentes avec un CV adapté pour chacune",
      emptyDesc:
        "Indiquez un intitulé de poste et le nombre d'offres souhaité à gauche. Nous recherchons des offres via Tavily, les classons par pertinence sur 254 bullets atomiques via Gemini Embeddings et générons un CV adapté sans invention pour chaque offre avec Groq.",
      step1Title: "Recherche Tavily & JobSpec",
      step1Desc:
        "Recherche des annonces web, déduplique par URL et (entreprise, titre), puis extrait compétences, outils, missions et wording ATS.",
      step2Title: "Classement RAG Hybride Gemini",
      step2Desc:
        "Classe les offres face aux 254 bullets atomiques du catalog (gemini-embedding-2-preview + bonus outils exacts) pour garder les N plus pertinentes.",
      step3Title: "CV Zéro Invention via Groq",
      step3Desc:
        "Alterne entre les modèles Groq pour rédiger des bullets concis liés aux source_bullet_ids et lister les écarts réels.",
      sampleBannerText:
        "Aperçu interactif basé sur de vrais identifiants de Catalog.txt. Cliquez sur « Trouver les offres pertinentes & Adapter les CV » à gauche pour lancer une recherche réelle.",
      matchedOffersHeading: "Offres les plus pertinentes & CV adaptés",
      viewPosting: "Voir l'annonce ↗",
      tabTailoredCv: "CV Adapté",
      tabJobSpec: "Analyse JobSpec",
      tabRagEvidence: "Preuves RAG",
      copyMd: "Copier Markdown",
      printPdf: "Imprimer / PDF",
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
      shortOfferErr: "Veuillez coller au moins 30 caractères de description d'offre.",
      missingJobTitleErr: "Veuillez saisir un intitulé de poste à rechercher.",
      stageSearch: "Recherche Tavily, classement RAG Gemini & adaptation des CV avec Groq…",
      stagePaste: "Extraction JobSpec, RAG Gemini & adaptation du CV avec Groq…",
      stageHint: "La première requête après mise en veille Render peut prendre ~25–50 s.",
      noResultsMsg:
        "Aucune offre n'a dépassé le seuil RAG minimum. Essayez un intitulé plus large ou réduisez le seuil dans Paramètres avancés.",
    },
  };

  // =========================================================================
  // State
  // =========================================================================
  let currentLang = localStorage.getItem("sb-lang") === "fr" ? "fr" : "en";
  let currentMode = "search";
  let currentTimeRange = "week";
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

    updateRunButtonLabel();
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
  // Mode Switching, Presets & Offer Count Controls
  // =========================================================================
  function updateRunButtonLabel() {
    const label = document.getElementById("runBtnLabel");
    label.textContent = currentMode === "search" ? t("runSearchBtn") : t("runPasteBtn");
  }

  function setMode(mode) {
    currentMode = mode;
    document.getElementById("tabSearch").classList.toggle("is-active", mode === "search");
    document.getElementById("tabSearch").setAttribute("aria-selected", String(mode === "search"));
    document.getElementById("tabPaste").classList.toggle("is-active", mode === "paste");
    document.getElementById("tabPaste").setAttribute("aria-selected", String(mode === "paste"));
    document.getElementById("panelSearch").hidden = mode !== "search";
    document.getElementById("panelPaste").hidden = mode !== "paste";
    showError("");
    updateRunButtonLabel();
  }

  document.getElementById("tabSearch").addEventListener("click", () => setMode("search"));
  document.getElementById("tabPaste").addEventListener("click", () => setMode("paste"));

  document.querySelectorAll("[data-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = SEARCH_PRESETS[btn.getAttribute("data-preset")];
      if (!p) return;
      document.getElementById("jobTitleInput").value = p.jobTitle;
      document.getElementById("locationInput").value = p.location;
    });
  });

  const maxOffersInput = document.getElementById("maxOffersInput");
  function syncQuickNumBtns() {
    const val = parseInt(maxOffersInput.value, 10);
    document.querySelectorAll("[data-num-offers]").forEach((b) => {
      b.classList.toggle("is-active", parseInt(b.getAttribute("data-num-offers"), 10) === val);
    });
  }
  document.querySelectorAll("[data-num-offers]").forEach((btn) => {
    btn.addEventListener("click", () => {
      maxOffersInput.value = btn.getAttribute("data-num-offers");
      syncQuickNumBtns();
    });
  });
  maxOffersInput.addEventListener("input", syncQuickNumBtns);

  document.querySelectorAll("[data-time-range]").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentTimeRange = btn.getAttribute("data-time-range") || "week";
      document.querySelectorAll("[data-time-range]").forEach((b) => {
        const active = b.getAttribute("data-time-range") === currentTimeRange;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-checked", String(active));
      });
    });
  });

  document.getElementById("fillExampleOfferBtn").addEventListener("click", () => {
    document.getElementById("pasteTitleInput").value = "Senior MLOps Engineer";
    document.getElementById("pasteCompanyInput").value = "AeroCloud AI";
    document.getElementById("offerTextInput").value = EXAMPLE_OFFER_TEXT;
  });

  const minRagInput = document.getElementById("minRagInput");
  const minRagVal = document.getElementById("minRagVal");
  minRagInput.addEventListener("input", () => {
    minRagVal.textContent = Number(minRagInput.value).toFixed(2);
  });

  // =========================================================================
  // Pipeline Execution
  // =========================================================================
  function setLoading(loading, stageText = "") {
    const runBtn = document.getElementById("runBtn");
    const progressCard = document.getElementById("progressCard");
    runBtn.disabled = loading;
    progressCard.hidden = !loading;
    if (loading) {
      document.getElementById("runBtnLabel").textContent = t("runningBtn");
      document.getElementById("progressStage").textContent = stageText;
      document.getElementById("progressMsg").textContent = t("stageHint");
    } else {
      updateRunButtonLabel();
    }
  }

  async function runPipeline() {
    showError("");

    const language = document.getElementById("cvLangSelect").value;
    const topN = Math.max(
      3,
      Math.min(40, parseInt(document.getElementById("topNInput").value, 10) || 15)
    );
    const includeComp = document.getElementById("includeCompCheckbox").checked;

    let endpoint = "";
    let payload = null;
    let stageText = "";

    if (currentMode === "search") {
      const jobTitle = (document.getElementById("jobTitleInput").value || "").trim();
      if (!jobTitle) {
        showError(t("missingJobTitleErr"));
        return;
      }
      const requestedOffers = Math.max(
        1,
        Math.min(10, parseInt(maxOffersInput.value, 10) || 3)
      );
      endpoint = "/jobs/adapt";
      payload = {
        job_title: jobTitle,
        location: (document.getElementById("locationInput").value || "France").trim(),
        time_range: currentTimeRange,
        max_offers: requestedOffers,
        include_complementary: includeComp,
        min_rag_score: parseFloat(minRagInput.value) || 0.2,
        top_n_bullets: topN,
        language,
      };
      stageText = t("stageSearch");
    } else {
      const offerText = document.getElementById("offerTextInput").value.trim();
      if (offerText.length < 30) {
        showError(t("shortOfferErr"));
        return;
      }
      endpoint = "/jobs/adapt-text";
      payload = {
        offer_text: offerText,
        title: document.getElementById("pasteTitleInput").value.trim() || null,
        company: document.getElementById("pasteCompanyInput").value.trim() || null,
        include_complementary: includeComp,
        top_n_bullets: topN,
        language,
      };
      stageText = t("stagePaste");
    }

    setLoading(true, stageText);
    const ctrl = new AbortController();
    const reqTimeout = setTimeout(() => ctrl.abort(), 95000);
    try {
      const resp = await fetch(`${getApiBase()}${endpoint}`, {
        method: "POST",
        headers: buildAuthHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify(payload),
        signal: ctrl.signal,
      });

      const body = await resp.json().catch(() => ({}));
      if (!resp.ok) {
        if (resp.status === 401 || resp.status === 422) {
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
        showError("Request timed out after 95s. Please try again with fewer offers.");
      } else {
        showError(err.message || "Request failed. The Render backend may be waking up—please retry.");
      }
    } finally {
      clearTimeout(reqTimeout);
      setLoading(false);
    }
  }

  document.getElementById("runBtn").addEventListener("click", runPipeline);
  document.getElementById("emptyRunBtn").addEventListener("click", runPipeline);

  function loadInteractiveSample() {
    showError("");
    isSampleMode = true;
    renderResponse(SAMPLE_RESPONSE);
  }

  document.getElementById("loadSampleBtn").addEventListener("click", loadInteractiveSample);
  document.getElementById("emptySampleBtn").addEventListener("click", loadInteractiveSample);

  // =========================================================================
  // Rendering ALL Offers + Their Adapted CVs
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
          <span class="jm-rank-pill">#${idx + 1}</span>
          <span class="jm-company-pill">${escapeHtml(spec.company || item.offer.company || "Company")}</span>
          ${
            item.offer?.source && !["sample", "manual", "search"].includes(item.offer.source)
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

    // Toolbar (per-card subtabs + exports)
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
        <button type="button" class="jm-mini-btn" data-action="export-json">JSON</button>
        <button type="button" class="jm-mini-btn jm-mini-btn--gold" data-action="print-pdf">${escapeHtml(
          t("printPdf")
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

    // Wire per-card subtabs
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

    // Wire per-card exports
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

    toolbar.querySelector('[data-action="export-json"]').addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(item, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `tailored-cv-offer-${idx + 1}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    });

    toolbar.querySelector('[data-action="print-pdf"]').addEventListener("click", () => {
      document.querySelectorAll(".jm-detail-card").forEach((c) => c.classList.remove("is-print-target"));
      article.classList.add("is-print-target");
      document.body.classList.add("is-printing-single");
      window.print();
      setTimeout(() => {
        document.body.classList.remove("is-printing-single");
        article.classList.remove("is-print-target");
      }, 400);
    });

    return article;
  }

  function renderResponse(data) {
    currentResponse = data;

    document.getElementById("emptyState").hidden = true;
    document.getElementById("resultsWorkspace").hidden = false;
    document.getElementById("sampleBanner").hidden = !isSampleMode;

    const results = data.results || [];
    const skipped = data.skipped || [];

    document.getElementById("offersCountPill").textContent = `${results.length} ${
      results.length === 1 ? "offer" : "offers"
    }`;

    const filteredPill = document.getElementById("filteredCountPill");
    if (skipped.length > 0) {
      filteredPill.hidden = false;
      filteredPill.textContent = `${skipped.length} filtered`;
    } else {
      filteredPill.hidden = true;
    }

    // Quick jump strip
    const strip = document.getElementById("offersStrip");
    strip.innerHTML = "";
    results.forEach((item, idx) => {
      const score = item.tailored_cv?.match_score ?? 0;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "jm-offer-card";
      btn.innerHTML = `
        <div class="jm-offer-card__top">
          <span class="jm-offer-card__company">#${idx + 1} · ${escapeHtml(
        item.job_spec?.company || item.offer?.company || "Company"
      )}</span>
          <span class="jm-score-pill" style="background:${scoreColor(score)}">${score}/100</span>
        </div>
        <div class="jm-offer-card__title">${escapeHtml(
          item.tailored_cv?.target_role || item.job_spec?.title || "Role"
        )}</div>
        <div class="jm-offer-card__foot">
          <span>RAG ${(item.rag_score ?? 0).toFixed(2)}</span>
          <span>${(item.tailored_cv?.adapted_bullets || []).length} bullets</span>
        </div>
      `;
      btn.addEventListener("click", () => {
        const target = document.getElementById(`offer-card-${idx}`);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      strip.appendChild(btn);
    });

    // Render ALL offers with their complete adapted CVs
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

    // Render skipped offers
    const box = document.getElementById("skippedDetails");
    const list = document.getElementById("skippedList");
    const summary = document.getElementById("skippedSummary");
    if (!skipped.length) {
      box.hidden = true;
    } else {
      box.hidden = false;
      summary.textContent = `Filtered / Lower-Relevance Offers (${skipped.length})`;
      list.innerHTML = skipped
        .map(
          (s) => `
          <div class="jm-skipped-item">
            <strong>${escapeHtml(s.offer?.title || "Offer")}</strong>
            ${s.offer?.company ? ` — ${escapeHtml(s.offer.company)}` : ""}
            <div>${escapeHtml(s.reason || "")}</div>
          </div>
        `
        )
        .join("");
    }
  }

  // Initialize
  syncQuickNumBtns();
  applyLanguage(currentLang);
  checkApiHealth(false);
})();
