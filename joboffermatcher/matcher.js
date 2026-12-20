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
      keywords: "MLOps Engineer, Kubernetes, MLflow, FastAPI, CI/CD",
      location: "Remote",
    },
    platform: {
      keywords: "ML Platform Engineer, Airflow, Spark, Feast, Delta Lake",
      location: "France",
    },
    edge: {
      keywords: "Computer Vision Engineer, TensorRT, ONNX, PyTorch, Embedded AI",
      location: "Toulouse",
    },
    llm: {
      keywords: "AI Engineer, RAG, LangGraph, FastAPI, ChromaDB, vLLM",
      location: "Remote",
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
              "Calculer la dérive avec Evidently (PSI, KS, Wasserstein, Chi-2) en tâche Airflow, par culture et région, contre la même période de la campagne précédente (saisonnalité distinguée de la dérive) ; archiver les résultats dans PostgreSQL, lus par Grafana.",
            impact: "",
            tools: ["Evidently AI", "Airflow", "PostgreSQL", "Grafana"],
            domains: ["drift monitoring", "observability"],
            complementary: false,
            score: 0.874,
            matched_tools: ["Evidently AI", "Grafana"],
          },
          {
            id: "ABE-3.6",
            experience_id: "exp_abelio_2025",
            role: "Data Scientist",
            company: "Abelio",
            period: "2025 - présent",
            action:
              "Entraîner les images sur un pool GPU Kubernetes via un pipeline Kubeflow (limité à cette chaîne ; Airflow suffit pour le reste).",
            impact: "",
            tools: ["Kubernetes", "Kubeflow", "Airflow"],
            domains: ["model training", "GPU optimization"],
            complementary: false,
            score: 0.861,
            matched_tools: ["Kubernetes", "Kubeflow"],
          },
          {
            id: "ABE-CV.1",
            experience_id: "exp_abelio_2025",
            role: "Data Scientist",
            company: "Abelio",
            period: "2025 - présent",
            action:
              "Pilotage des projets de la roadmap, du besoin client jusqu'aux livrables et leur maintenance : 6 solutions chez 160 clients.",
            impact:
              "Pilotage des projets de la roadmap, du besoin client jusqu'aux livrables et leur maintenance : 6 solutions chez 160 clients.",
            tools: ["Python", "Spark", "TensorFlow", "Scikit-Learn", "OpenCV", "Grafana"],
            domains: ["production ML", "business impact"],
            complementary: false,
            score: 0.812,
            matched_tools: ["Python", "Grafana"],
          },
          {
            id: "VIS-4.3",
            experience_id: "exp_visuary_2022",
            role: "Software Engineer",
            company: "Visuary",
            period: "2022 - 2023",
            action:
              "Autoscaler les workers avec KEDA sur le retard de consommation Kafka (Kubernetes managé) ; clés d'idempotence, retries, dead-letter topic.",
            impact: "",
            tools: ["KEDA", "Kafka", "Kubernetes"],
            domains: ["progressive delivery", "model serving"],
            complementary: false,
            score: 0.793,
            matched_tools: ["Kubernetes"],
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
              source_bullet_ids: ["ABE-4.3", "ABE-CV.1"],
              rewritten_text:
                "Déploiement en production de 6 solutions ML chez 160 clients, dont un service de model serving vision via FastAPI, Celery/Redis et KServe avec GPU autoscaling et canaryTrafficPercent.",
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
              source_bullet_ids: ["ABE-2.2", "ABE-2.3"],
              rewritten_text:
                "Déploiement du feature store Feast (offline Delta/Parquet, online Redis) avec point-in-time joins stricts et matérialisation Airflow éliminant tout training/serving skew.",
              used_offer_terms: ["training/serving skew"],
            },
            {
              experience_id: "exp_abelio_2025",
              source_bullet_ids: ["ABE-5.2", "ABE-3.6"],
              rewritten_text:
                "Monitoring automatisé du data/model drift (PSI, KS, Wasserstein) avec Evidently AI et Grafana déclenchant le continuous retraining GPU via Kubeflow sur Kubernetes.",
              used_offer_terms: ["data/model drift", "continuous retraining"],
            },
            {
              experience_id: "exp_visuary_2022",
              source_bullet_ids: ["VIS-CV.1", "VIS-4.3"],
              rewritten_text:
                "Conception et exploitation d'un service de model serving génératif pour plus de 1500 utilisateurs sur Kubernetes managé avec workers GPU autoscalés par KEDA sur Kafka.",
              used_offer_terms: ["model serving"],
            },
          ],
          missing_gaps: ["Terraform (Infrastructure as Code)", "AWS EKS (expérience Kubernetes/K3s et AWS séparées dans le catalog)"],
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
          tools: ["C/C++", "Python", "PyTorch", "TensorFlow", "ONNX", "TensorRT", "ROS 2", "Yocto", "RTOS", "Docker", "CUDA"],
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
          {
            id: "INR-CV.2",
            experience_id: "exp_inrae_2023",
            role: "Data Scientist",
            company: "INRAE",
            period: "2023 - 2025",
            action:
              "Intégration des modèles dans des dispositifs IoT pour une prise de décision in situ, rendement augmenté de 35 %.",
            impact:
              "Intégration des modèles dans des dispositifs IoT pour une prise de décision in situ, rendement augmenté de 35 %.",
            tools: ["TensorFlow", "Edge Impulse", "ONNX", "C/C++", "RTOS", "ROS 2", "Yocto"],
            domains: ["edge & embedded AI", "production ML"],
            complementary: false,
            score: 0.815,
            matched_tools: ["TensorFlow", "ONNX", "C/C++", "RTOS", "ROS 2", "Yocto"],
          },
        ],
        tailored_cv: {
          target_role: "Embedded Computer Vision & Edge AI Engineer",
          match_score: 94,
          summary:
            "Ingénieur logiciel et Docteur en IA (Ph. D. IoT & computer vision) spécialisé dans la real-time inference embarquée (C++20, RTOS, ROS 2, Yocto, TensorRT, ONNX). Réduction prouvée de 68 % de la latence et 22 % du taux d'erreur en métrologie 3D embarquée, et +35 % de rendement sur dispositifs IoT in situ.",
          adapted_bullets: [
            {
              experience_id: "exp_ametek_2020",
              source_bullet_ids: ["AME-CV.2", "AME-4.1"],
              rewritten_text:
                "Déploiement de modules d'IA embarquée (PyTorch -> ONNX -> TensorRT avec INT8/FP16 quantization) réduisant la latence de 68 % et le taux d'erreur de 22 %.",
              used_offer_terms: ["INT8/FP16 quantization"],
            },
            {
              experience_id: "exp_ametek_2020",
              source_bullet_ids: ["AME-4.2", "AME-4.4"],
              rewritten_text:
                "Intégration d'un wrapper C++20 de real-time inference sous RTOS avec safe fallback vers l'algorithme classique et garde-fou de latency regression en CI Azure DevOps (hardware-in-the-loop).",
              used_offer_terms: ["real-time inference", "safe fallback", "latency regression", "hardware-in-the-loop"],
            },
            {
              experience_id: "exp_inrae_2023",
              source_bullet_ids: ["INR-4.3", "INR-CV.2"],
              rewritten_text:
                "Intégration de modèles ONNX et binaires int8 sous Yocto + ROS 2 / RTOS avec banc matériel Jenkins et OTA A/B, augmentant le rendement terrain de 35 %.",
              used_offer_terms: ["hardware-in-the-loop"],
            },
          ],
          missing_gaps: ["Custom CUDA kernel authoring (non explicitement présent dans le catalog)"],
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
        reason: "RAG relevance score 0.142 below threshold 0.250",
      },
    ],
  };

  // =========================================================================
  // Translations (EN / FR) synced with swingingbottle.com `sb-lang`
  // =========================================================================
  const I18N = {
    en: {
      navTeam: "Team",
      navContact: "Contact",
      appTitle: "Job Offer Matcher",
      appSubtitle:
        "Discover MLOps & AI offers or paste a job description to match atomic catalog experiences with hybrid vector+tool RAG and zero-hallucination CV tailoring.",
      apiChecking: "Connecting…",
      apiOnline: "API Ready",
      apiOffline: "Offline (Sample OK)",
      connSettings: "API Connection (Render)",
      apiUrlLabel: "Backend Base URL",
      apiKeyLabel: "API Key (x-api-key)",
      apiKeyPlaceholder: "Enter API_ACCESS_KEY…",
      testConn: "Test & Sync Catalog",
      keyNeeded: "Key needed",
      keySet: "Key set",
      modeSearch: "Web Search",
      modePaste: "Paste Offer",
      keywordsLabel: "Keywords (comma-separated)",
      keywordsPlaceholder: "e.g. MLOps, Kubeflow, PyTorch, CI/CD",
      quickPresets: "Quick presets:",
      locationLabel: "Location",
      maxOffersLabel: "Max offers",
      offerTitleLabel: "Job Title (optional)",
      offerCompanyLabel: "Company (optional)",
      offerTextLabel: "Job Offer Description",
      offerTextPlaceholder: "Paste the full job description (requirements, stack, responsibilities)…",
      fillExample: "Fill example",
      pipelineParams: "RAG & Tailoring Parameters",
      cvLangLabel: "CV Language",
      topNLabel: "Top-N RAG bullets",
      minRagLabel: "Min RAG relevance filter",
      includeCompLabel: "Include [+] complementary catalog bullets",
      runSearchBtn: "Search & Tailor CV",
      runPasteBtn: "Analyze & Tailor CV",
      runningBtn: "Running RAG + LLM…",
      loadSampleBtn: "Load Interactive Sample",
      tryPasteBtn: "Paste a Job Offer",
      emptyTitle: "Ground every CV bullet in verified catalog evidence",
      emptyDesc:
        "Connect your Render FastAPI service to search live offers or paste a job description, or load the interactive sample to inspect the hybrid RAG retrieval and source-bullet traceability.",
      step1Title: "JobSpec Extraction",
      step1Desc:
        "Deduplicates offers via URL & (company, title) hashes and extracts must-have skills, tools, responsibilities, and exact ATS wording.",
      step2Title: "Hybrid Multi-Query RAG",
      step2Desc:
        "Queries an L2-normalized .npz embedding index of 254 atomic catalog bullets with max-similarity scoring plus exact tool overlap bonuses.",
      step3Title: "Zero-Invention Synthesis",
      step3Desc:
        "Rewrites concise bullets strictly bound to source IDs, preserves non-interchangeable tools, and surfaces honest missing skill gaps.",
      sampleBannerText:
        "Viewing interactive sample grounded in real Catalog.txt bullet IDs. Enter your Render API URL & key on the left to run live searches.",
      matchedOffersHeading: "Matched Offers",
      viewPosting: "View posting ↗",
      tabTailoredCv: "Tailored CV",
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
      missingKeyErr: "Please enter your x-api-key in API Connection (Render) or click Load Interactive Sample.",
      shortOfferErr: "Please paste at least 30 characters of job description text.",
      missingKeywordsErr: "Please enter at least one search keyword.",
      stageSearch: "Searching & deduplicating offers…",
      stagePaste: "Extracting JobSpec & retrieving RAG bullets…",
      stageHint: "Render free/starter instances may take ~20–40s on cold start.",
    },
    fr: {
      navTeam: "Équipe",
      navContact: "Contact",
      appTitle: "Job Offer Matcher",
      appSubtitle:
        "Recherchez des offres MLOps / IA ou collez une annonce pour faire correspondre vos expériences atomiques via RAG hybride et générer un CV sans hallucination.",
      apiChecking: "Connexion…",
      apiOnline: "API Prête",
      apiOffline: "Hors ligne (Démo OK)",
      connSettings: "Connexion API (Render)",
      apiUrlLabel: "URL du backend Render",
      apiKeyLabel: "Clé API (x-api-key)",
      apiKeyPlaceholder: "Saisir API_ACCESS_KEY…",
      testConn: "Tester & synchroniser",
      keyNeeded: "Clé requise",
      keySet: "Clé configurée",
      modeSearch: "Recherche web",
      modePaste: "Coller une offre",
      keywordsLabel: "Mots-clés (séparés par virgules)",
      keywordsPlaceholder: "ex. MLOps, Kubeflow, PyTorch, CI/CD",
      quickPresets: "Préréglages rapides :",
      locationLabel: "Localisation",
      maxOffersLabel: "Offres max",
      offerTitleLabel: "Intitulé du poste (optionnel)",
      offerCompanyLabel: "Entreprise (optionnel)",
      offerTextLabel: "Texte de l'offre d'emploi",
      offerTextPlaceholder: "Collez l'annonce complète (compétences, outils, missions)…",
      fillExample: "Remplir un exemple",
      pipelineParams: "Paramètres RAG & Génération",
      cvLangLabel: "Langue du CV",
      topNLabel: "Top-N bullets RAG",
      minRagLabel: "Seuil de pertinence RAG",
      includeCompLabel: "Inclure les tâches complémentaires [+] du catalog",
      runSearchBtn: "Rechercher & Adapter le CV",
      runPasteBtn: "Analyser & Adapter le CV",
      runningBtn: "Pipeline RAG + LLM en cours…",
      loadSampleBtn: "Charger l'exemple interactif",
      tryPasteBtn: "Coller une offre d'emploi",
      emptyTitle: "Ancrez chaque ligne du CV sur une preuve vérifiée du catalog",
      emptyDesc:
        "Connectez votre service FastAPI sur Render pour rechercher des offres en direct ou coller une annonce, ou chargez l'exemple interactif pour explorer le RAG hybride et la traçabilité par ID.",
      step1Title: "Extraction JobSpec",
      step1Desc:
        "Déduplique les offres par URL et couple (entreprise, titre) puis extrait compétences clés, outils, responsabilités et wording exact ATS.",
      step2Title: "RAG Hybride Multi-Requêtes",
      step2Desc:
        "Interroge un index d'embeddings .npz normalisé L2 de 254 bullets atomiques avec score max de similarité et bonus sur les outils exacts.",
      step3Title: "Synthèse Zéro Invention",
      step3Desc:
        "Rédige des bullets concis liés strictement aux source_bullet_ids, respecte les outils non interchangeables et liste les missing_gaps.",
      sampleBannerText:
        "Aperçu interactif basé sur de vrais identifiants de Catalog.txt. Renseignez votre URL Render et votre clé API à gauche pour lancer des recherches réelles.",
      matchedOffersHeading: "Offres correspondantes",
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
      missingKeyErr: "Veuillez saisir votre x-api-key dans Connexion API (Render) ou charger l'exemple interactif.",
      shortOfferErr: "Veuillez coller au moins 30 caractères de description d'offre.",
      missingKeywordsErr: "Veuillez saisir au moins un mot-clé de recherche.",
      stageSearch: "Recherche et déduplication des offres…",
      stagePaste: "Extraction JobSpec et recherche RAG hybride…",
      stageHint: "Un démarrage à froid sur Render peut prendre 20 à 40 secondes.",
    },
  };

  // =========================================================================
  // State
  // =========================================================================
  let currentLang = localStorage.getItem("sb-lang") === "fr" ? "fr" : "en";
  let currentMode = "search"; // "search" | "paste"
  let currentSubView = "cv"; // "cv" | "spec" | "rag"
  let currentResponse = null;
  let selectedOfferIndex = 0;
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
    updateKeyBadge();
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

  function updateKeyBadge() {
    const badge = document.getElementById("keyBadge");
    const hasKey = Boolean(getApiKey());
    badge.textContent = hasKey ? t("keySet") : t("keyNeeded");
    badge.classList.toggle("is-set", hasKey);
  }

  apiUrlInput.addEventListener("change", () => {
    localStorage.setItem(STORAGE_API_KEY, getApiBase());
    checkApiHealth();
  });

  apiKeyInput.addEventListener("input", () => {
    sessionStorage.setItem(SESSION_KEY_STORAGE, getApiKey());
    updateKeyBadge();
  });

  document.getElementById("toggleKeyBtn").addEventListener("click", () => {
    apiKeyInput.type = apiKeyInput.type === "password" ? "text" : "password";
  });

  async function checkApiHealth(syncCatalog = false) {
    const pill = document.getElementById("apiStatusPill");
    const statusText = document.getElementById("apiStatusText");
    const feedback = document.getElementById("connFeedback");
    const catalogBar = document.getElementById("catalogBar");
    const catalogBarText = document.getElementById("catalogBarText");

    pill.className = "jm-status-pill jm-status-pill--checking";
    statusText.textContent = t("apiChecking");
    if (syncCatalog) feedback.textContent = "Testing…";

    try {
      const ctrl = new AbortController();
      const timeout = setTimeout(() => ctrl.abort(), 12000);
      const resp = await fetch(`${getApiBase()}/health`, { signal: ctrl.signal });
      clearTimeout(timeout);
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const data = await resp.json();

      pill.className = "jm-status-pill jm-status-pill--online";
      statusText.textContent = t("apiOnline");
      catalogBar.hidden = false;
      catalogBarText.textContent = `${data.catalog_bullets ?? 254} atomic bullets · ${
        data.experiences ?? 6
      } experiences · ${data.llm_model ?? "LLM"}`;

      if (syncCatalog && getApiKey()) {
        const catResp = await fetch(`${getApiBase()}/catalog/summary`, {
          headers: { "x-api-key": getApiKey() },
        });
        if (catResp.status === 401) {
          feedback.textContent = "Health OK, but invalid x-api-key (401).";
        } else if (catResp.ok) {
          const catData = await catResp.json();
          catalogBulletsById = catData.bullets_by_id || {};
          feedback.textContent = `Connected & synced (${catData.total_bullets} bullets).`;
        } else {
          feedback.textContent = `Health OK (catalog HTTP ${catResp.status}).`;
        }
      } else if (syncCatalog) {
        feedback.textContent = "Health OK. Add x-api-key to run queries.";
      }
    } catch (err) {
      pill.className = "jm-status-pill jm-status-pill--offline";
      statusText.textContent = t("apiOffline");
      if (syncCatalog) {
        feedback.textContent = `Unreachable (${err.name === "AbortError" ? "timeout" : "network/CORS"}).`;
      }
    }
  }

  document.getElementById("testConnBtn").addEventListener("click", () => checkApiHealth(true));

  // =========================================================================
  // Mode Switching, Presets & Parameters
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
      document.getElementById("keywordsInput").value = p.keywords;
      document.getElementById("locationInput").value = p.location;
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
    const apiKey = getApiKey();
    if (!apiKey) {
      document.getElementById("connectionDetails").open = true;
      showError(t("missingKeyErr"));
      return;
    }

    const language = document.getElementById("cvLangSelect").value;
    const topN = Math.max(3, Math.min(40, parseInt(document.getElementById("topNInput").value, 10) || 15));
    const includeComp = document.getElementById("includeCompCheckbox").checked;

    let endpoint = "";
    let payload = null;
    let stageText = "";

    if (currentMode === "search") {
      const keywords = document
        .getElementById("keywordsInput")
        .value.split(",")
        .map((k) => k.trim())
        .filter(Boolean);
      if (!keywords.length) {
        showError(t("missingKeywordsErr"));
        return;
      }
      endpoint = "/jobs/adapt";
      payload = {
        keywords,
        location: (document.getElementById("locationInput").value || "Remote").trim(),
        max_offers: Math.max(1, Math.min(20, parseInt(document.getElementById("maxOffersInput").value, 10) || 5)),
        include_complementary: includeComp,
        min_rag_score: parseFloat(minRagInput.value) || 0.25,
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
    try {
      const resp = await fetch(`${getApiBase()}${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": apiKey,
        },
        body: JSON.stringify(payload),
      });

      const body = await resp.json().catch(() => ({}));
      if (!resp.ok) {
        throw new Error(body.detail || `API returned HTTP ${resp.status}`);
      }

      isSampleMode = false;
      renderResponse(body);

      // Lazily fetch catalog bullet dictionary if not yet loaded
      if (!Object.keys(catalogBulletsById).length) {
        fetch(`${getApiBase()}/catalog/summary`, { headers: { "x-api-key": apiKey } })
          .then((r) => (r.ok ? r.json() : null))
          .then((d) => {
            if (d && d.bullets_by_id) catalogBulletsById = d.bullets_by_id;
          })
          .catch(() => {});
      }
    } catch (err) {
      showError(err.message || "Request failed. Verify Render API URL, CORS, and x-api-key.");
    } finally {
      setLoading(false);
    }
  }

  document.getElementById("runBtn").addEventListener("click", runPipeline);

  function loadInteractiveSample() {
    showError("");
    isSampleMode = true;
    renderResponse(SAMPLE_RESPONSE);
  }

  document.getElementById("loadSampleBtn").addEventListener("click", loadInteractiveSample);
  document.getElementById("emptySampleBtn").addEventListener("click", loadInteractiveSample);
  document.getElementById("emptyPasteBtn").addEventListener("click", () => {
    setMode("paste");
    document.getElementById("offerTextInput").focus();
  });

  // =========================================================================
  // Rendering Results
  // =========================================================================
  function renderResponse(data) {
    currentResponse = data;
    selectedOfferIndex = 0;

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

    renderOffersStrip(results);
    renderSkipped(skipped);

    const detailCard = document.getElementById("detailCard");
    if (results.length > 0) {
      detailCard.hidden = false;
      renderSelectedOffer(0);
    } else {
      detailCard.hidden = true;
    }
  }

  function renderOffersStrip(results) {
    const strip = document.getElementById("offersStrip");
    strip.innerHTML = "";
    results.forEach((item, idx) => {
      const score = item.tailored_cv?.match_score ?? 0;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "jm-offer-card" + (idx === selectedOfferIndex ? " is-selected" : "");
      btn.setAttribute("role", "option");
      btn.setAttribute("aria-selected", String(idx === selectedOfferIndex));
      btn.innerHTML = `
        <div class="jm-offer-card__top">
          <span class="jm-offer-card__company">${escapeHtml(item.job_spec?.company || item.offer?.company || "Company")}</span>
          <span class="jm-score-pill" style="background:${scoreColor(score)}">${score}/100</span>
        </div>
        <div class="jm-offer-card__title">${escapeHtml(item.tailored_cv?.target_role || item.job_spec?.title || "Role")}</div>
        <div class="jm-offer-card__foot">
          <span>RAG ${(item.rag_score ?? 0).toFixed(2)}</span>
          <span>${(item.tailored_cv?.adapted_bullets || []).length} bullets</span>
        </div>
      `;
      btn.addEventListener("click", () => {
        selectedOfferIndex = idx;
        renderOffersStrip(results);
        renderSelectedOffer(idx);
      });
      strip.appendChild(btn);
    });
  }

  function lookupSourceBullet(bulletId, item) {
    const fromRetrieved = (item.retrieved_bullets || []).find((b) => b.id === bulletId);
    if (fromRetrieved) return fromRetrieved;
    if (catalogBulletsById[bulletId]) return catalogBulletsById[bulletId];
    return null;
  }

  function renderSelectedOffer(idx) {
    const item = currentResponse.results[idx];
    if (!item) return;

    const cv = item.tailored_cv;
    const spec = item.job_spec;
    const score = cv.match_score ?? 0;

    // Header
    document.getElementById("detailCompany").textContent = spec.company || item.offer.company || "Company";
    document.getElementById("detailRagScore").textContent = `RAG ${(item.rag_score ?? 0).toFixed(3)}`;
    document.getElementById("detailRole").textContent = cv.target_role || spec.title;

    const linkEl = document.getElementById("detailOfferLink");
    if (item.offer?.url) {
      linkEl.href = item.offer.url;
      linkEl.hidden = false;
    } else {
      linkEl.hidden = true;
    }

    // SVG Gauge (r=36 -> C=226.19)
    const circumference = 2 * Math.PI * 36;
    const offset = circumference * (1 - Math.max(0, Math.min(100, score)) / 100);
    const gaugeCircle = document.getElementById("gaugeCircle");
    gaugeCircle.style.strokeDashoffset = offset.toFixed(2);
    gaugeCircle.style.stroke = scoreColor(score);
    document.getElementById("detailMatchScore").textContent = String(score);

    // View 1: Tailored CV
    document.getElementById("detailSummary").textContent = cv.summary || "";

    const bulletsContainer = document.getElementById("adaptedBulletsList");
    bulletsContainer.innerHTML = "";

    // Group adapted bullets by experience_id preserving order
    const grouped = new Map();
    (cv.adapted_bullets || []).forEach((b) => {
      if (!grouped.has(b.experience_id)) grouped.set(b.experience_id, []);
      grouped.get(b.experience_id).push(b);
    });

    grouped.forEach((bullets, expId) => {
      const meta = EXPERIENCE_META[expId] || {
        company: expId,
        role: "",
        period: "",
      };
      const groupEl = document.createElement("div");
      groupEl.className = "jm-exp-group";
      groupEl.innerHTML = `
        <div class="jm-exp-group__header">
          <span class="jm-exp-group__title">${escapeHtml(meta.company)}${meta.role ? " · " + escapeHtml(meta.role) : ""}</span>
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

      bulletsContainer.appendChild(groupEl);
    });

    // Missing Gaps
    const gapsEl = document.getElementById("missingGapsList");
    gapsEl.innerHTML = "";
    const gaps = cv.missing_gaps || [];
    if (!gaps.length) {
      gapsEl.innerHTML = `<span class="jm-ok-chip">${escapeHtml(t("noGaps"))}</span>`;
    } else {
      gaps.forEach((g) => {
        const chip = document.createElement("span");
        chip.className = "jm-gap-chip";
        chip.textContent = g;
        gapsEl.appendChild(chip);
      });
    }

    // View 2: JobSpec Analysis
    const matchedToolSet = new Set(
      (item.retrieved_bullets || [])
        .flatMap((b) => b.tools || [])
        .map((x) => x.toLowerCase())
    );
    const specToolsEl = document.getElementById("specToolsList");
    specToolsEl.innerHTML = "";
    (spec.tools || []).forEach((tool) => {
      const matched = matchedToolSet.has(tool.toLowerCase());
      const span = document.createElement("span");
      span.className = matched ? "jm-ok-chip" : "jm-gap-chip";
      span.textContent = `${matched ? "✓ " : "✕ "}${tool}`;
      specToolsEl.appendChild(span);
    });

    const wordingEl = document.getElementById("specWordingList");
    wordingEl.innerHTML = "";
    (spec.exact_wording || []).forEach((w) => {
      const span = document.createElement("span");
      span.className = "jm-term-pill";
      span.textContent = w;
      wordingEl.appendChild(span);
    });

    const skillsEl = document.getElementById("specSkillsList");
    skillsEl.innerHTML = (spec.must_have_skills || [])
      .map((s) => `<li>${escapeHtml(s)}</li>`)
      .join("");

    const respEl = document.getElementById("specRespList");
    respEl.innerHTML = (spec.responsibilities || [])
      .map((r) => `<li>${escapeHtml(r)}</li>`)
      .join("");

    // View 3: RAG Evidence
    const ragEl = document.getElementById("ragEvidenceList");
    ragEl.innerHTML = "";
    (item.retrieved_bullets || []).forEach((b, rank) => {
      const card = document.createElement("div");
      card.className = "jm-rag-card";
      const matchedHtml = (b.matched_tools || [])
        .map((mt) => `<span class="jm-ok-chip">${escapeHtml(mt)}</span>`)
        .join("");
      const otherToolsHtml = (b.tools || [])
        .filter((tool) => !(b.matched_tools || []).includes(tool))
        .map((tool) => `<span class="jm-tool-mini">${escapeHtml(tool)}</span>`)
        .join("");
      card.innerHTML = `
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
      `;
      ragEl.appendChild(card);
    });
  }

  function renderSkipped(skipped) {
    const box = document.getElementById("skippedDetails");
    const list = document.getElementById("skippedList");
    const summary = document.getElementById("skippedSummary");
    if (!skipped.length) {
      box.hidden = true;
      return;
    }
    box.hidden = false;
    summary.textContent = `Filtered / Skipped Offers (${skipped.length})`;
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

  // Sub-tabs switching
  document.querySelectorAll(".jm-subtab").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentSubView = btn.getAttribute("data-view");
      document.querySelectorAll(".jm-subtab").forEach((b) => {
        const active = b.getAttribute("data-view") === currentSubView;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      document.getElementById("viewCv").hidden = currentSubView !== "cv";
      document.getElementById("viewSpec").hidden = currentSubView !== "spec";
      document.getElementById("viewRag").hidden = currentSubView !== "rag";
    });
  });

  // =========================================================================
  // Exports (Markdown, JSON, Print/PDF)
  // =========================================================================
  function buildMarkdownForSelected() {
    if (!currentResponse || !currentResponse.results[selectedOfferIndex]) return "";
    const item = currentResponse.results[selectedOfferIndex];
    const cv = item.tailored_cv;
    const lines = [
      `# ${cv.target_role} — ${item.job_spec.company}`,
      `**Match Score:** ${cv.match_score}/100 | **RAG Score:** ${(item.rag_score ?? 0).toFixed(3)}`,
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

  document.getElementById("copyMdBtn").addEventListener("click", async () => {
    const md = buildMarkdownForSelected();
    if (!md) return;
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

  document.getElementById("exportJsonBtn").addEventListener("click", () => {
    if (!currentResponse) return;
    const item = currentResponse.results[selectedOfferIndex] || currentResponse;
    const blob = new Blob([JSON.stringify(item, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "tailored-cv-match.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });

  document.getElementById("printPdfBtn").addEventListener("click", () => {
    window.print();
  });

  // Initialize
  applyLanguage(currentLang);
  checkApiHealth(false);
})();
