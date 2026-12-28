(() => {
  // =========================================================================
  // Configuration
  // =========================================================================
  const DEFAULT_API_BASE = "https://dratesammy--parking-prospector-api.us-east.modal.run";
  const urlParams = new URLSearchParams(window.location.search);
  const API_BASE = (urlParams.get("api") || DEFAULT_API_BASE).replace(/\/+$/, "");

  const MAX_ZONE_AREA_M2 = 1_000_000;
  const MIN_ZONE_AREA_M2 = 100;

  // Small French communes with verified outdoor car parks (1-click full commune selection)
  const PRESETS = {
    // La Roche-Bernard (56) — full commune (45.22 ha)
    la_roche_bernard: {
      center: [47.5196, -2.3025],
      polygon: [[47.518546, -2.308756], [47.518718, -2.308613], [47.51937, -2.308253], [47.520159, -2.307779], [47.520854, -2.307406], [47.521477, -2.307316], [47.521906, -2.307176], [47.522305, -2.306993], [47.522815, -2.306669], [47.52359, -2.306061], [47.523274, -2.304508], [47.523217, -2.304299], [47.523053, -2.304131], [47.523004, -2.303707], [47.522906, -2.303523], [47.523191, -2.303217], [47.523146, -2.303128], [47.523079, -2.302612], [47.523043, -2.302469], [47.522847, -2.302098], [47.522569, -2.301761], [47.522327, -2.301704], [47.522146, -2.301696], [47.521639, -2.301767], [47.521471, -2.300858], [47.52143, -2.300409], [47.521482, -2.300168], [47.521303, -2.29929], [47.520995, -2.299241], [47.520728, -2.298953], [47.520609, -2.298875], [47.520376, -2.298937], [47.519943, -2.298415], [47.519668, -2.298026], [47.519311, -2.297615], [47.519186, -2.297823], [47.518566, -2.29794], [47.518456, -2.296931], [47.518318, -2.29678], [47.518094, -2.29683], [47.517885, -2.296953], [47.517759, -2.296325], [47.516957, -2.296523], [47.517239, -2.297267], [47.517173, -2.297313], [47.516812, -2.297354], [47.516578, -2.297223], [47.516389, -2.297248], [47.516346, -2.297305], [47.516225, -2.297179], [47.516106, -2.297202], [47.516004, -2.297413], [47.515847, -2.297028], [47.515633, -2.297308], [47.515566, -2.297482], [47.515575, -2.297776], [47.515643, -2.298085], [47.51575, -2.29834], [47.515885, -2.298543], [47.516067, -2.298789], [47.516204, -2.299058], [47.516306, -2.299504], [47.516343, -2.300159], [47.516283, -2.300409], [47.516095, -2.300538], [47.516016, -2.300758], [47.516025, -2.301102], [47.516065, -2.30132], [47.516228, -2.301595], [47.516387, -2.301659], [47.516483, -2.30162], [47.516782, -2.301185], [47.516923, -2.301043], [47.516996, -2.301045], [47.517256, -2.301256], [47.517304, -2.301395], [47.517307, -2.302007], [47.517204, -2.302478], [47.517187, -2.302895], [47.517218, -2.303208], [47.517295, -2.303448], [47.517572, -2.303356], [47.517605, -2.30366], [47.51757, -2.304891], [47.517774, -2.306147], [47.517962, -2.307022], [47.518261, -2.308047]],
    },
    // Saint-Laurent-sur-Saône (01) — full commune (51.58 ha)
    saint_laurent: {
      center: [46.3053, 4.8395],
      polygon: [[46.302281, 4.841093], [46.303006, 4.839802], [46.303419, 4.839129], [46.302252, 4.838201], [46.301582, 4.837714], [46.301242, 4.837348], [46.300861, 4.837023], [46.300645, 4.836864], [46.300555, 4.836748], [46.300451, 4.836718], [46.299866, 4.836422], [46.299572, 4.836312], [46.299004, 4.836146], [46.298615, 4.83605], [46.299805, 4.833135], [46.301482, 4.834371], [46.304843, 4.837391], [46.310707, 4.840213], [46.311995, 4.841103], [46.311498, 4.8431], [46.311475, 4.843298], [46.311253, 4.843918], [46.311221, 4.844155], [46.311232, 4.844353], [46.311129, 4.844958], [46.310915, 4.84594], [46.308582, 4.84485], [46.30574, 4.843696], [46.305149, 4.842835], [46.304345, 4.842587]],
    },
    // Monpazier (24) — full commune (54.05 ha)
    monpazier: {
      center: [44.6811, 0.8938],
      polygon: [[44.674535, 0.891925], [44.674716, 0.891777], [44.675751, 0.891596], [44.675904, 0.891438], [44.676385, 0.891247], [44.676859, 0.891076], [44.677575, 0.8909], [44.678233, 0.890824], [44.678356, 0.890856], [44.678929, 0.891226], [44.679506, 0.89121], [44.680155, 0.891175], [44.680652, 0.89106], [44.681911, 0.890521], [44.682443, 0.890447], [44.682846, 0.89031], [44.683206, 0.890315], [44.683291, 0.890554], [44.683372, 0.890315], [44.683481, 0.890192], [44.684008, 0.89097], [44.68414, 0.890949], [44.684664, 0.891027], [44.684991, 0.891039], [44.685229, 0.890924], [44.685383, 0.890936], [44.685949, 0.890883], [44.686155, 0.890983], [44.685893, 0.891629], [44.685609, 0.892286], [44.685396, 0.89265], [44.685129, 0.893005], [44.685123, 0.893384], [44.685062, 0.893896], [44.685536, 0.893833], [44.685959, 0.89383], [44.685853, 0.895465], [44.687662, 0.895906], [44.687669, 0.8967], [44.687443, 0.896981], [44.687357, 0.897238], [44.687056, 0.897136], [44.68617, 0.897019], [44.685968, 0.896845], [44.684742, 0.896566], [44.683969, 0.896225], [44.683627, 0.89603], [44.683476, 0.895826], [44.683408, 0.895447], [44.683069, 0.895507], [44.68295, 0.895669], [44.682888, 0.895999], [44.682632, 0.896019], [44.682235, 0.896382], [44.681775, 0.896656], [44.681091, 0.896973], [44.680557, 0.897038], [44.679859, 0.897239], [44.679394, 0.897332], [44.679028, 0.897386], [44.678877, 0.897434], [44.677894, 0.897264], [44.677141, 0.897478], [44.676935, 0.897493], [44.676984, 0.897044], [44.676608, 0.896157], [44.675909, 0.894805], [44.675369, 0.893475], [44.67472, 0.892166]],
    },
    // Saint-Jean-de-Losne (21) — full commune (59.12 ha)
    saint_jean_de_losne: {
      center: [47.1019, 5.2668],
      polygon: [[47.100693, 5.259937], [47.101134, 5.259833], [47.101503, 5.259686], [47.101819, 5.259429], [47.10212, 5.259114], [47.102479, 5.258771], [47.103131, 5.258094], [47.10355, 5.258207], [47.103583, 5.258291], [47.103864, 5.258735], [47.104567, 5.259673], [47.104785, 5.259949], [47.105172, 5.263135], [47.10514, 5.263527], [47.10535, 5.263893], [47.105495, 5.264299], [47.105648, 5.264407], [47.105341, 5.26467], [47.105507, 5.265245], [47.105366, 5.266068], [47.105361, 5.266421], [47.105398, 5.266643], [47.10543, 5.267113], [47.105424, 5.267438], [47.105459, 5.267982], [47.105396, 5.268145], [47.1052, 5.268236], [47.104944, 5.268436], [47.104816, 5.268621], [47.104671, 5.268947], [47.10446, 5.26933], [47.103907, 5.269677], [47.103786, 5.269142], [47.103731, 5.269008], [47.103174, 5.268937], [47.102832, 5.268916], [47.102634, 5.268964], [47.102196, 5.269191], [47.101939, 5.269409], [47.101687, 5.269969], [47.101223, 5.270307], [47.100619, 5.270464], [47.100879, 5.271718], [47.101105, 5.273048], [47.101337, 5.274864], [47.101432, 5.275423], [47.100793, 5.275533], [47.100714, 5.275525], [47.100425, 5.275195], [47.100045, 5.274941], [47.09993, 5.274752], [47.099878, 5.274557], [47.09988, 5.274043], [47.099857, 5.273798], [47.099768, 5.273497], [47.099403, 5.272762], [47.099155, 5.272317], [47.099085, 5.272149], [47.098708, 5.271598], [47.098646, 5.271465], [47.098325, 5.270496], [47.098276, 5.269708], [47.098294, 5.268808], [47.098328, 5.268405], [47.09832, 5.26794], [47.098282, 5.267235], [47.098201, 5.26602], [47.098226, 5.265382], [47.098311, 5.265142], [47.098427, 5.264671], [47.098564, 5.264381], [47.098647, 5.264279], [47.098827, 5.264229], [47.099184, 5.264217], [47.099733, 5.264277], [47.100402, 5.264314], [47.100426, 5.264137], [47.100519, 5.262963], [47.100557, 5.261651], [47.100569, 5.260699]],
    },
  };

  // =========================================================================
  // Translations (EN / FR) synced with swingingbottle.com's `sb-lang`
  // =========================================================================
  const I18N = {
    en: {
      navFounder: "Founder",
      navContact: "Contact",
      appTitle: "Parking Prospector",
      appSubtitle:
        "Draw a zone anywhere in France to detect outdoor car parks, identify sites subject to Loi Huwart solar canopy obligations (≥ 1,500 m²), and score their solar production potential.",
      apiChecking: "Connecting…",
      apiOnline: "Service Ready",
      apiOffline: "Service Offline",
      searchLabel: "Search a French address, retail park or city",
      searchPlaceholder: "e.g. Blagnac, Labège, Mérignac Soleil…",
      quickZones: "Quick demo zones:",
      zoneLabel: "1. Target Zone",
      selectZone: "Draw Polygon",
      undoPoint: "Undo",
      cancelDraw: "Cancel (Esc)",
      selectHint: "Click to place points; click the 1st point to close loop",
      closeLoopHint: "Click the highlighted 1st point to finish polygon",
      advancedOptions: "Solar Canopy & Loi Huwart Parameters",
      optEfficiency: "Panel efficiency (η)",
      optMinArea: "Min parking area",
      optCoverage: "Canopy coverage",
      optTilt: "Canopy tilt",
      covAper50: "50% Full Solar",
      covHuwart175: "17.5% Huwart Min PV",
      analyzeBtn: "Detect Car Parks & Score Potential",
      analyzingBtn: "Analyzing…",
      resultsHeading: "2. Car Park Prospection Results",
      kpiYield: "Annual Yield",
      kpiCanopyArea: "Canopy PV Area",
      kpiParkings: "Car Parks",
      kpiCo2: "CO₂ Avoided",
      filterAll: "All",
      filterHuwart: "Loi Huwart (≥1,500 m²)",
      filter2026: "2026 (≥10,000 m²)",
      filterMinScore: "Min score:",
      mapOrtho: "Satellite",
      mapPlan: "Map",
      mapCadastre: "Cadastre",
      legendTitle: "Canopy Score (/100)",
      mapHint: "Click Draw Polygon, place points on the map, and click the first point to close the loop.",
      stageQueued: "Queued",
      stageStarting: "Starting analysis",
      stageAcquisition: "Loading site imagery",
      stageGeometry3d: "3D shading analysis",
      stageSegmentation: "Detecting car parks & trees",
      stageScoring: "Scoring solar yield & Loi Huwart",
      stageCompleted: "Completed",
      noParkings: "No car parks match the current filter.",
      zoneTooLarge: "Zone exceeds the 100 ha (1,000,000 m²) limit. Draw a smaller polygon.",
      zoneTooSmall: "Zone is too small (minimum 100 m²).",
      outdoorParking: "Outdoor Car Park",
      tier_huwart_2026: "Loi Huwart · 2026 (≥1 ha)",
      tier_huwart_2028: "Loi Huwart · 2028 (≥1,500 m²)",
      tier_exempt_trees: "Tree Exempt (≥50%)",
      tier_voluntary: "Below 1,500 m²",
      grossArea: "Gross Area",
      netArea: "Net Usable",
      canopyArea: "Canopy PV",
      huwartMin: "Huwart Min (17.5%)",
      treeCanopy: "Tree Canopy",
      spaces: "Est. Spaces",
      shading: "Unshaded (+3m)",
      estYield: "Est. Yield",
      peakPower: "Peak Power",
      slopeAz: "Slope / Canopy Az.",
      visualCue: "Detected Cue",
      cue_slots_and_cars: "Car Slots + Parked Cars",
      cue_car_slots: "Car Slots (Empty)",
      cue_parked_cars: "Parked Cars",
      cue_vector_map: "Map Footprint",
      carsUnit: "cars",
    },
    fr: {
      navFounder: "Fondateur",
      navContact: "Contact",
      appTitle: "Parking Prospector",
      appSubtitle:
        "Tracez une zone partout en France pour détecter les parkings extérieurs, identifier les sites soumis aux obligations d'ombrières de la loi Huwart (≥ 1 500 m²) et évaluer leur potentiel de production solaire.",
      apiChecking: "Connexion…",
      apiOnline: "Service Prêt",
      apiOffline: "Service Hors-ligne",
      searchLabel: "Rechercher une adresse, zone commerciale ou ville",
      searchPlaceholder: "ex. Blagnac, Labège, Mérignac Soleil…",
      quickZones: "Zones de démo rapides :",
      zoneLabel: "1. Zone cible",
      selectZone: "Tracer un polygone",
      undoPoint: "Annuler pt",
      cancelDraw: "Annuler (Échap)",
      selectHint: "Cliquez pour placer les points ; cliquez sur le 1er point pour fermer",
      closeLoopHint: "Cliquez sur le 1er point pour terminer le polygone",
      advancedOptions: "Paramètres Ombrières & Loi Huwart",
      optEfficiency: "Rendement panneau (η)",
      optMinArea: "Surface parking min.",
      optCoverage: "Taux de couverture",
      optTilt: "Inclinaison ombrière",
      covAper50: "50 % Tout Solaire",
      covHuwart175: "17,5 % Min. PV Huwart",
      analyzeBtn: "Détecter les Parkings & Scorer",
      analyzingBtn: "Analyse en cours…",
      resultsHeading: "2. Résultats de Prospection Parkings",
      kpiYield: "Production Annuelle",
      kpiCanopyArea: "Surface Ombrières PV",
      kpiParkings: "Parkings Détectés",
      kpiCo2: "CO₂ Évité",
      filterAll: "Tous",
      filterHuwart: "Loi Huwart (≥ 1 500 m²)",
      filter2026: "2026 (≥ 10 000 m²)",
      filterMinScore: "Score min. :",
      mapOrtho: "Satellite",
      mapPlan: "Plan",
      mapCadastre: "Cadastre",
      legendTitle: "Score Ombrières (/100)",
      mapHint: "Cliquez sur Tracer un polygone, placez vos points, puis cliquez sur le 1er point pour fermer la boucle.",
      stageQueued: "En file d'attente",
      stageStarting: "Démarrage de l'analyse",
      stageAcquisition: "Chargement imagerie du site",
      stageGeometry3d: "Analyse 3D & ombrage",
      stageSegmentation: "Détection parkings & arbres",
      stageScoring: "Scoring solaire & Loi Huwart",
      stageCompleted: "Terminé",
      noParkings: "Aucun parking ne correspond aux filtres sélectionnés.",
      zoneTooLarge: "La zone dépasse la limite de 100 ha (1 000 000 m²). Tracez un polygone plus petit.",
      zoneTooSmall: "La zone est trop petite (minimum 100 m²).",
      outdoorParking: "Parking Extérieur",
      tier_huwart_2026: "Loi Huwart · 2026 (≥ 1 ha)",
      tier_huwart_2028: "Loi Huwart · 2028 (≥ 1 500 m²)",
      tier_exempt_trees: "Exonéré Arbres (≥ 50 %)",
      tier_voluntary: "Hors seuil (< 1 500 m²)",
      grossArea: "Surface Brute",
      netArea: "Surface Utile",
      canopyArea: "Ombrières PV",
      huwartMin: "Min. Huwart (17,5 %)",
      treeCanopy: "Canopée Arbres",
      spaces: "Places est.",
      shading: "Ensoleillement (+3m)",
      estYield: "Prod. estimée",
      peakPower: "Puissance Crête",
      slopeAz: "Pente / Azimut PV",
      visualCue: "Détection",
      cue_slots_and_cars: "Places + Voitures garées",
      cue_car_slots: "Places vides tracées",
      cue_parked_cars: "Voitures garées",
      cue_vector_map: "Emprise carte",
      carsUnit: "voitures",
    },
  };

  let currentLang = (() => {
    try {
      const saved = localStorage.getItem("sb-lang");
      if (saved === "fr" || saved === "en") return saved;
    } catch (_) {}
    return navigator.language && navigator.language.toLowerCase().startsWith("fr") ? "fr" : "en";
  })();

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
  }

  function applyLanguage(lang) {
    currentLang = lang === "fr" ? "fr" : "en";
    document.documentElement.lang = currentLang;
    try {
      localStorage.setItem("sb-lang", currentLang);
    } catch (_) {}

    document.querySelectorAll("[data-sp-i18n]").forEach((el) => {
      const key = el.getAttribute("data-sp-i18n");
      if (key && I18N[currentLang][key]) el.textContent = I18N[currentLang][key];
    });
    document.querySelectorAll("[data-sp-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-sp-placeholder");
      if (key && I18N[currentLang][key]) el.setAttribute("placeholder", I18N[currentLang][key]);
    });

    const langFlag = document.getElementById("langFlag");
    document.querySelectorAll("[data-lang-option]").forEach((btn) => {
      const active = btn.getAttribute("data-lang-option") === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-checked", String(active));
      if (active && langFlag) {
        const flagSvg = btn.querySelector(".lang-switch__flag");
        if (flagSvg) langFlag.innerHTML = flagSvg.innerHTML;
      }
    });

    if (lastResult) renderResults(lastResult);
  }

  // Header nav & language dropdown interactions
  const langSwitch = document.getElementById("langSwitch");
  const langBtn = document.getElementById("langBtn");
  if (langBtn && langSwitch) {
    langBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = langSwitch.classList.toggle("is-open");
      langBtn.setAttribute("aria-expanded", String(open));
    });
    document.querySelectorAll("[data-lang-option]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLanguage(btn.getAttribute("data-lang-option"));
        langSwitch.classList.remove("is-open");
        langBtn.setAttribute("aria-expanded", "false");
      });
    });
    document.addEventListener("click", () => {
      langSwitch.classList.remove("is-open");
      langBtn.setAttribute("aria-expanded", "false");
    });
  }

  const menuToggle = document.getElementById("menuToggle");
  const siteNav = document.getElementById("siteNav");
  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", () => {
      const open = siteNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });
  }

  // Coverage quick presets
  document.querySelectorAll("[data-coverage-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("coverageInput").value = btn.getAttribute("data-coverage-preset");
    });
  });

  // =========================================================================
  // Leaflet Map Setup (IGN Géoplateforme WMTS + OSM + Cadastre)
  // =========================================================================
  const map = L.map("map", {
    center: [43.6458, 1.3742],
    zoom: 16,
    maxZoom: 20,
    minZoom: 6,
    zoomControl: true,
  });

  const basemaps = {
    ortho: L.tileLayer(
      "https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0" +
        "&LAYER=ORTHOIMAGERY.ORTHOPHOTOS&STYLE=normal&FORMAT=image/jpeg" +
        "&TILEMATRIXSET=PM&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}",
      {
        maxZoom: 20,
        maxNativeZoom: 19,
        attribution: "&copy; IGN Géoplateforme — BD ORTHO",
      }
    ),
    plan: L.tileLayer(
      "https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0" +
        "&LAYER=GEOGRAPHICALGRIDSYSTEMS.PLANIGNV2&STYLE=normal&FORMAT=image/png" +
        "&TILEMATRIXSET=PM&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}",
      {
        maxZoom: 20,
        maxNativeZoom: 19,
        attribution: "&copy; IGN Géoplateforme — Plan IGN v2",
      }
    ),
    osm: L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 20,
      maxNativeZoom: 19,
      attribution: "&copy; OpenStreetMap contributors",
    }),
  };

  const cadastreLayer = L.tileLayer(
    "https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0" +
      "&LAYER=CADASTRALPARCELS.PARCELLAIRE_EXPRESS&STYLE=PCI%20vecteur&FORMAT=image/png" +
      "&TILEMATRIXSET=PM&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}",
    {
      maxZoom: 20,
      maxNativeZoom: 19,
      opacity: 0.72,
      attribution: "&copy; IGN Cadastre",
    }
  );

  let activeBasemapKey = "ortho";
  basemaps.ortho.addTo(map);

  document.querySelectorAll("[data-basemap]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-basemap");
      if (!basemaps[key] || key === activeBasemapKey) return;
      map.removeLayer(basemaps[activeBasemapKey]);
      basemaps[key].addTo(map);
      if (document.getElementById("cadastreToggle").checked) {
        cadastreLayer.bringToFront();
      }
      activeBasemapKey = key;
      document.querySelectorAll("[data-basemap]").forEach((b) =>
        b.classList.toggle("is-active", b === btn)
      );
    });
  });

  document.getElementById("cadastreToggle").addEventListener("change", (e) => {
    if (e.target.checked) {
      cadastreLayer.addTo(map);
      cadastreLayer.bringToFront();
    } else {
      map.removeLayer(cadastreLayer);
    }
  });

  // Drawing layer & results layer
  const drawnItems = new L.FeatureGroup().addTo(map);
  const parkingsLayer = L.geoJSON(null, {
    style: styleParkingFeature,
    onEachFeature: bindParkingInteractions,
  }).addTo(map);

  const drawStyle = {
    color: "#ebb41c",
    weight: 3,
    fillColor: "#ebb41c",
    fillOpacity: 0.14,
    dashArray: "6 5",
  };

  let currentPolygonGeoJSON = null;
  let currentZoneAreaM2 = 0;
  let lastResult = null;
  let parkingLayerById = new Map();
  let selectedParkingId = null;
  let activeTierFilter = "all";
  let isRunning = false;

  function computePolygonAreaM2(latlngs) {
    if (!latlngs || latlngs.length < 3) return 0;
    const R = 6378137;
    const meanLat = latlngs.reduce((acc, p) => acc + p.lat, 0) / latlngs.length;
    const cosLat = Math.cos((meanLat * Math.PI) / 180);
    let area = 0;
    for (let i = 0; i < latlngs.length; i++) {
      const p1 = latlngs[i];
      const p2 = latlngs[(i + 1) % latlngs.length];
      const x1 = ((p1.lng * Math.PI) / 180) * R * cosLat;
      const y1 = ((p1.lat * Math.PI) / 180) * R;
      const x2 = ((p2.lng * Math.PI) / 180) * R * cosLat;
      const y2 = ((p2.lat * Math.PI) / 180) * R;
      area += x1 * y2 - x2 * y1;
    }
    return Math.abs(area) / 2;
  }

  function formatArea(m2) {
    if (m2 >= 10_000) return `${(m2 / 10_000).toFixed(2)} ha`;
    return `${Math.round(m2).toLocaleString()} m²`;
  }

  function setZoneLayer(layer) {
    drawnItems.clearLayers();
    drawnItems.addLayer(layer);
    const ring = layer.getLatLngs()[0];
    currentZoneAreaM2 = computePolygonAreaM2(ring);
    currentPolygonGeoJSON = layer.toGeoJSON().geometry;

    const badge = document.getElementById("zoneAreaBadge");
    document.getElementById("zoneAreaWrap").hidden = false;
    badge.textContent = formatArea(currentZoneAreaM2);
    const invalid =
      currentZoneAreaM2 > MAX_ZONE_AREA_M2 || currentZoneAreaM2 < MIN_ZONE_AREA_M2;
    badge.classList.toggle("sp-area-badge--warn", invalid);

    document.getElementById("analyzeBtn").disabled = invalid || isRunning;
    document.getElementById("mapHint").hidden = true;

    hideError();
    if (currentZoneAreaM2 > MAX_ZONE_AREA_M2) {
      showError(t("zoneTooLarge"));
    } else if (currentZoneAreaM2 < MIN_ZONE_AREA_M2) {
      showError(t("zoneTooSmall"));
    }
  }

  function clearZone() {
    drawnItems.clearLayers();
    parkingsLayer.clearLayers();
    parkingLayerById.clear();
    currentPolygonGeoJSON = null;
    currentZoneAreaM2 = 0;
    lastResult = null;
    selectedParkingId = null;

    document.getElementById("zoneAreaWrap").hidden = true;
    document.getElementById("analyzeBtn").disabled = true;
    document.getElementById("resultsSection").hidden = true;
    document.getElementById("progressCard").hidden = true;
    document.getElementById("mapHint").hidden = false;
    hideError();
  }

  const drawBanner = document.getElementById("drawBanner");
  const drawBannerText = document.getElementById("drawBannerText");
  const drawLiveDims = document.getElementById("drawLiveDims");
  const undoDrawBtn = document.getElementById("undoDrawBtn");
  const mapContainer = map.getContainer();

  const CLOSE_LOOP_PX = 16;
  let polyDrawState = null; // { points, group, polyline, rubberLine, previewPoly, markers, hoverClose }

  function styleFirstMarker(marker, canClose, isHovering) {
    if (!marker) return;
    if (canClose && isHovering) {
      marker.setRadius(9);
      marker.setStyle({
        color: "#ffffff",
        weight: 2.5,
        fillColor: "#16a34a",
        fillOpacity: 1,
      });
    } else if (canClose) {
      marker.setRadius(7);
      marker.setStyle({
        color: "#1f1d1e",
        weight: 2.5,
        fillColor: "#16a34a",
        fillOpacity: 0.95,
      });
    } else {
      marker.setRadius(6);
      marker.setStyle({
        color: "#1f1d1e",
        weight: 2,
        fillColor: "#ebb41c",
        fillOpacity: 1,
      });
    }
  }

  function isNearFirstPoint(latlng) {
    if (!polyDrawState || polyDrawState.points.length < 3) return false;
    const p0 = map.latLngToContainerPoint(polyDrawState.points[0]);
    const pCurr = map.latLngToContainerPoint(latlng);
    return p0.distanceTo(pCurr) <= CLOSE_LOOP_PX;
  }

  function updatePolyPreview(cursorLatLng) {
    if (!polyDrawState) return;
    const pts = polyDrawState.points;
    const canClose = pts.length >= 3;
    const nearFirst = Boolean(cursorLatLng && isNearFirstPoint(cursorLatLng));
    polyDrawState.hoverClose = nearFirst;

    polyDrawState.polyline.setLatLngs(pts);

    if (pts.length > 0 && cursorLatLng) {
      const target = nearFirst ? pts[0] : cursorLatLng;
      polyDrawState.rubberLine.setLatLngs([pts[pts.length - 1], target]);
    } else {
      polyDrawState.rubberLine.setLatLngs([]);
    }

    if (canClose) {
      const previewRing = cursorLatLng && !nearFirst ? [...pts, cursorLatLng] : pts;
      polyDrawState.previewPoly.setLatLngs(previewRing);
      const areaM2 = computePolygonAreaM2(previewRing);
      drawLiveDims.hidden = false;
      drawLiveDims.textContent = `${pts.length} pts · ${formatArea(areaM2)}`;
      drawLiveDims.classList.toggle("is-warn", areaM2 > MAX_ZONE_AREA_M2);
    } else if (pts.length > 0) {
      polyDrawState.previewPoly.setLatLngs([]);
      drawLiveDims.hidden = false;
      drawLiveDims.textContent = `${pts.length} pt${pts.length > 1 ? "s" : ""}`;
      drawLiveDims.classList.remove("is-warn");
    } else {
      polyDrawState.previewPoly.setLatLngs([]);
      drawLiveDims.hidden = true;
    }

    if (undoDrawBtn) undoDrawBtn.hidden = pts.length === 0;
    drawBannerText.textContent = nearFirst ? t("closeLoopHint") : t("selectHint");
    styleFirstMarker(polyDrawState.markers[0], canClose, nearFirst);
  }

  function finishPolyDraw() {
    if (!polyDrawState || polyDrawState.points.length < 3) return;
    const finalPts = polyDrawState.points.slice();
    stopActiveDraw();
    const finalPoly = L.polygon(finalPts, drawStyle);
    setZoneLayer(finalPoly);
  }

  function undoLastPoint() {
    if (!polyDrawState || !polyDrawState.points.length) return;
    polyDrawState.points.pop();
    const removed = polyDrawState.markers.pop();
    if (removed) polyDrawState.group.removeLayer(removed);
    updatePolyPreview(polyDrawState.lastCursor || null);
  }

  function onPolyMapClick(e) {
    if (!polyDrawState) return;
    const pts = polyDrawState.points;

    // Close loop when clicking the first point once >= 3 points exist
    if (pts.length >= 3 && isNearFirstPoint(e.latlng)) {
      finishPolyDraw();
      return;
    }

    // Ignore accidental duplicate micro-click on the previous vertex
    if (pts.length > 0) {
      const prevPt = map.latLngToContainerPoint(pts[pts.length - 1]);
      const currPt = map.latLngToContainerPoint(e.latlng);
      if (prevPt.distanceTo(currPt) < 4) return;
    }

    pts.push(e.latlng);
    const isFirst = pts.length === 1;
    const marker = L.circleMarker(e.latlng, {
      radius: isFirst ? 6 : 5,
      color: "#1f1d1e",
      weight: 2,
      fillColor: "#ebb41c",
      fillOpacity: 1,
      interactive: isFirst,
    }).addTo(polyDrawState.group);

    if (isFirst) {
      marker.on("click", (ev) => {
        L.DomEvent.stopPropagation(ev);
        if (polyDrawState && polyDrawState.points.length >= 3) {
          finishPolyDraw();
        }
      });
    }

    polyDrawState.markers.push(marker);
    polyDrawState.lastCursor = e.latlng;
    updatePolyPreview(e.latlng);
  }

  function onPolyMouseMove(e) {
    if (!polyDrawState) return;
    polyDrawState.lastCursor = e.latlng;
    updatePolyPreview(e.latlng);
  }

  function startPolyDraw() {
    const alreadyActive = Boolean(polyDrawState);
    stopActiveDraw();
    if (alreadyActive) return;

    const group = L.layerGroup().addTo(map);
    const previewPoly = L.polygon([], {
      color: "transparent",
      weight: 0,
      fillColor: "#ebb41c",
      fillOpacity: 0.16,
      interactive: false,
    }).addTo(group);
    const polyline = L.polyline([], {
      color: "#ebb41c",
      weight: 3,
      interactive: false,
    }).addTo(group);
    const rubberLine = L.polyline([], {
      color: "#ebb41c",
      weight: 2.5,
      dashArray: "6 5",
      interactive: false,
    }).addTo(group);

    polyDrawState = {
      points: [],
      group,
      polyline,
      rubberLine,
      previewPoly,
      markers: [],
      hoverClose: false,
      lastCursor: null,
    };

    map.doubleClickZoom.disable();
    mapContainer.classList.add("is-drawing");

    map.on("click", onPolyMapClick);
    map.on("mousemove", onPolyMouseMove);

    document.getElementById("selectZoneBtn").classList.add("is-active");
    drawBannerText.textContent = t("selectHint");
    drawLiveDims.hidden = true;
    if (undoDrawBtn) undoDrawBtn.hidden = true;
    drawBanner.hidden = false;
    document.getElementById("mapHint").hidden = true;
  }

  function stopActiveDraw() {
    if (polyDrawState) {
      map.removeLayer(polyDrawState.group);
      map.off("click", onPolyMapClick);
      map.off("mousemove", onPolyMouseMove);
      map.doubleClickZoom.enable();
      mapContainer.classList.remove("is-drawing");
      polyDrawState = null;
    }
    drawBanner.hidden = true;
    drawLiveDims.hidden = true;
    if (undoDrawBtn) undoDrawBtn.hidden = true;
    document.getElementById("selectZoneBtn").classList.remove("is-active");
  }

  document.getElementById("selectZoneBtn").addEventListener("click", startPolyDraw);
  if (undoDrawBtn) {
    undoDrawBtn.addEventListener("click", undoLastPoint);
  }
  document.getElementById("cancelDrawBtn").addEventListener("click", stopActiveDraw);
  document.addEventListener("keydown", (e) => {
    if (!polyDrawState) return;
    const tag = e.target && e.target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (e.key === "Escape") {
      stopActiveDraw();
    } else if (e.key === "Backspace") {
      e.preventDefault();
      undoLastPoint();
    } else if (e.key === "Enter" && polyDrawState.points.length >= 3) {
      e.preventDefault();
      finishPolyDraw();
    }
  });

  document.getElementById("clearZoneBtn").addEventListener("click", () => {
    stopActiveDraw();
    clearZone();
  });

  // Preset demo communes (selects the entire official commune boundary polygon)
  document.querySelectorAll("[data-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = PRESETS[btn.getAttribute("data-preset")];
      if (!p) return;
      stopActiveDraw();
      const poly = L.polygon(p.polygon, drawStyle);
      setZoneLayer(poly);
      map.fitBounds(poly.getBounds(), { padding: [32, 32], maxZoom: 17, animate: true });
    });
  });

  // =========================================================================
  // Address Search (Official French API Adresse — free, no API key)
  // =========================================================================
  const addressInput = document.getElementById("addressInput");
  const searchResults = document.getElementById("searchResults");
  let searchTimer = null;

  async function searchAddress(query) {
    const q = query.trim();
    if (q.length < 3) {
      searchResults.hidden = true;
      return;
    }
    try {
      const resp = await fetch(
        `https://api-adresse.data.gouv.fr/search/?q=${encodeURIComponent(q)}&limit=5`
      );
      if (!resp.ok) return;
      const data = await resp.json();
      const feats = data.features || [];
      if (!feats.length) {
        searchResults.hidden = true;
        return;
      }
      searchResults.innerHTML = "";
      feats.forEach((f) => {
        const li = document.createElement("li");
        li.innerHTML = `<strong>${escapeHtml(f.properties.label)}</strong><small>${escapeHtml(
          f.properties.context || ""
        )}</small>`;
        li.addEventListener("click", () => {
          const [lon, lat] = f.geometry.coordinates;
          map.flyTo([lat, lon], 16, { duration: 0.8 });
          addressInput.value = f.properties.label;
          searchResults.hidden = true;
        });
        searchResults.appendChild(li);
      });
      searchResults.hidden = false;
    } catch (_) {
      searchResults.hidden = true;
    }
  }

  addressInput.addEventListener("input", () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => searchAddress(addressInput.value), 260);
  });

  document.getElementById("searchBtn").addEventListener("click", () => {
    searchAddress(addressInput.value);
  });

  addressInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      searchAddress(addressInput.value);
    }
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".sp-search-wrap")) {
      searchResults.hidden = true;
    }
  });

  // =========================================================================
  // Modal Backend API Client
  // =========================================================================
  async function checkApiHealth() {
    const pill = document.getElementById("apiStatusPill");
    const txt = document.getElementById("apiStatusText");
    try {
      const resp = await fetch(`${API_BASE}/api/v1/health`, { method: "GET" });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      pill.className = "sp-status-pill sp-status-pill--online";
      txt.textContent = t("apiOnline");
      txt.setAttribute("data-sp-i18n", "apiOnline");
    } catch (_) {
      pill.className = "sp-status-pill sp-status-pill--offline";
      txt.textContent = t("apiOffline");
      txt.setAttribute("data-sp-i18n", "apiOffline");
    }
  }

  function showError(msg) {
    const el = document.getElementById("errorBanner");
    el.textContent = msg;
    el.hidden = false;
  }

  function hideError() {
    const el = document.getElementById("errorBanner");
    el.hidden = true;
    el.textContent = "";
  }

  function stageLabel(stage) {
    const mapStages = {
      queued: "stageQueued",
      starting: "stageStarting",
      acquisition: "stageAcquisition",
      geometry_3d: "stageGeometry3d",
      segmentation: "stageSegmentation",
      scoring: "stageScoring",
      completed: "stageCompleted",
    };
    return t(mapStages[stage] || "stageStarting");
  }

  function updateProgress(stage, pct, msg) {
    const card = document.getElementById("progressCard");
    card.hidden = false;
    document.getElementById("progressStage").textContent = stageLabel(stage);
    document.getElementById("progressPct").textContent = `${pct}%`;
    document.getElementById("progressFill").style.width = `${Math.max(4, pct)}%`;
    document.getElementById("progressMsg").textContent = msg || "";
  }

  async function runAnalysis() {
    if (!currentPolygonGeoJSON || isRunning) return;
    isRunning = true;
    hideError();

    const btn = document.getElementById("analyzeBtn");
    const btnLabel = document.getElementById("analyzeBtnLabel");
    btn.disabled = true;
    btnLabel.textContent = t("analyzingBtn");

    const efficiencyPct = parseFloat(document.getElementById("efficiencyInput").value) || 21;
    const minArea = parseFloat(document.getElementById("minAreaInput").value) || 250;
    const coveragePct = parseFloat(document.getElementById("coverageInput").value) || 50;
    const tiltDeg = parseFloat(document.getElementById("tiltInput").value) || 10;

    try {
      updateProgress("queued", 3, "Submitting polygon to Modal serverless GPU…");
      const postResp = await fetch(`${API_BASE}/api/v1/analyze`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          polygon: currentPolygonGeoJSON,
          options: {
            panel_efficiency: Math.max(0.1, Math.min(0.3, efficiencyPct / 100)),
            min_parking_area_m2: Math.max(50, Math.min(20000, minArea)),
            canopy_coverage_ratio: Math.max(0.175, Math.min(0.8, coveragePct / 100)),
            canopy_tilt_deg: Math.max(5, Math.min(25, tiltDeg)),
          },
        }),
      });

      if (!postResp.ok) {
        const errBody = await postResp.json().catch(() => ({}));
        throw new Error(errBody.detail || `HTTP ${postResp.status}`);
      }

      const { job_id } = await postResp.json();

      const startedAt = Date.now();
      while (true) {
        await new Promise((r) => setTimeout(r, 1200));
        const pollResp = await fetch(`${API_BASE}/api/v1/jobs/${encodeURIComponent(job_id)}`);
        if (!pollResp.ok) {
          throw new Error(`Polling error (HTTP ${pollResp.status})`);
        }
        const job = await pollResp.json();
        updateProgress(job.stage || job.status, job.progress || 10, job.message || "");

        if (job.status === "completed" && job.result) {
          lastResult = job.result;
          renderResults(job.result);
          break;
        }
        if (job.status === "failed") {
          throw new Error(job.error || "Analysis failed on GPU worker.");
        }
        if (Date.now() - startedAt > 240_000) {
          throw new Error("Analysis timed out after 4 minutes.");
        }
      }
    } catch (err) {
      showError(err.message || String(err));
      document.getElementById("progressCard").hidden = true;
    } finally {
      isRunning = false;
      btn.disabled = !currentPolygonGeoJSON || currentZoneAreaM2 > MAX_ZONE_AREA_M2;
      btnLabel.textContent = t("analyzeBtn");
    }
  }

  document.getElementById("analyzeBtn").addEventListener("click", runAnalysis);

  // =========================================================================
  // Score Visualization, Map Rendering & Export
  // =========================================================================
  function scoreColor(score) {
    if (score >= 80) return "#16a34a";
    if (score >= 65) return "#84cc16";
    if (score >= 45) return "#ebb41c";
    return "#ef4444";
  }

  function compassLabel(deg) {
    const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
    return dirs[Math.round(((deg % 360) / 45)) % 8];
  }

  function tierLabel(tier) {
    return t(`tier_${tier || "voluntary"}`);
  }

  function cueLabel(p) {
    const base = t(`cue_${p.detection_cue || "vector_map"}`);
    if (p.detected_cars_count > 0) {
      return `${base} (~${p.detected_cars_count} ${t("carsUnit")})`;
    }
    return base;
  }

  function styleParkingFeature(feature) {
    const score = feature.properties.potential_score || 0;
    const isSel = feature.properties.parking_id === selectedParkingId;
    const color = scoreColor(score);
    return {
      color: isSel ? "#111111" : color,
      weight: isSel ? 3.5 : 2.2,
      fillColor: color,
      fillOpacity: isSel ? 0.68 : 0.42,
    };
  }

  function buildPopupHtml(p) {
    const color = scoreColor(p.potential_score);
    const title = p.parking_name || t("outdoorParking");
    const yieldStr =
      p.estimated_kwh_year >= 10_000
        ? `${(p.estimated_kwh_year / 1000).toFixed(1)} MWh/yr`
        : `${p.estimated_kwh_year.toLocaleString()} kWh/yr`;

    return `
      <div class="sp-popup">
        <div class="sp-popup__header">
          <span class="sp-popup__title">${escapeHtml(title)}</span>
          <span class="sp-score-badge" style="background:${color}">${p.potential_score}/100</span>
        </div>
        <div class="sp-popup__tier">
          <span class="sp-tier-badge sp-tier-badge--${escapeHtml(p.regulatory_tier)}">${escapeHtml(tierLabel(p.regulatory_tier))}</span>
          <span class="sp-source-tag">${escapeHtml(p.detection_source)}</span>
        </div>
        <div class="sp-popup__grid">
          <div><span>${t("estYield")}</span><strong>${yieldStr}</strong></div>
          <div><span>${t("peakPower")}</span><strong>${p.peak_power_kwp} kWp</strong></div>
          <div><span>${t("grossArea")} / ${t("netArea")}</span><strong>${Math.round(p.surface_brute_m2).toLocaleString()} / ${Math.round(p.surface_nette_m2).toLocaleString()} m²</strong></div>
          <div><span>${t("canopyArea")}</span><strong>${Math.round(p.canopy_area_m2).toLocaleString()} m²</strong></div>
          <div><span>${t("huwartMin")}</span><strong>${p.huwart_min_pv_m2 > 0 ? `${Math.round(p.huwart_min_pv_m2).toLocaleString()} m²` : "—"}</strong></div>
          <div><span>${t("spaces")}</span><strong>~${p.estimated_spaces.toLocaleString()}</strong></div>
          <div><span>${t("treeCanopy")} / ${t("shading")}</span><strong>${p.tree_canopy_pct}% / ${Math.round(p.shading_factor * 100)}%</strong></div>
          <div><span>${t("slopeAz")}</span><strong>${p.ground_slope_deg}° / ${Math.round(p.canopy_azimuth_deg)}° ${compassLabel(p.canopy_azimuth_deg)}</strong></div>
          <div style="grid-column: 1 / -1"><span>${t("visualCue")}</span><strong>${escapeHtml(cueLabel(p))}</strong></div>
        </div>
      </div>
    `;
  }

  function bindParkingInteractions(feature, layer) {
    const id = feature.properties.parking_id;
    parkingLayerById.set(id, layer);
    layer.bindPopup(buildPopupHtml(feature.properties), { maxWidth: 310 });
    layer.on("click", () => selectParking(id, false));
  }

  function selectParking(parkingId, flyTo) {
    selectedParkingId = parkingId;
    parkingsLayer.setStyle(styleParkingFeature);

    document.querySelectorAll(".sp-roof-card").forEach((el) => {
      el.classList.toggle("is-selected", el.dataset.parkingId === parkingId);
    });

    const layer = parkingLayerById.get(parkingId);
    if (layer) {
      if (flyTo) {
        map.fitBounds(layer.getBounds(), { maxZoom: 18, padding: [50, 50] });
      }
      layer.openPopup();
    }
  }

  function renderResults(collection) {
    const section = document.getElementById("resultsSection");
    section.hidden = false;

    const s = collection.summary;
    const yieldText =
      s.total_estimated_kwh_year >= 1_000_000
        ? `${(s.total_estimated_kwh_year / 1_000_000).toFixed(2)} GWh/yr`
        : s.total_estimated_kwh_year >= 10_000
        ? `${(s.total_estimated_kwh_year / 1000).toFixed(1)} MWh/yr`
        : `${s.total_estimated_kwh_year.toLocaleString()} kWh/yr`;

    document.getElementById("kpiYield").textContent = yieldText;
    document.getElementById("kpiPower").textContent = `${s.total_peak_power_kwp.toFixed(1)} kWp`;
    document.getElementById("kpiCanopyArea").textContent = formatArea(s.total_canopy_area_m2);
    document.getElementById("kpiGrossArea").textContent = `${formatArea(s.total_surface_brute_m2)} gross`;
    document.getElementById("kpiParkings").textContent = String(s.parkings_detected);
    document.getElementById("kpiHuwartCount").textContent = `${s.huwart_obligated_count} Loi Huwart`;
    document.getElementById("kpiCo2").textContent = `${(
      s.total_co2_avoided_kg_year / 1000
    ).toFixed(1)} t/yr`;
    document.getElementById("kpiSpaces").textContent = `~${s.total_estimated_spaces.toLocaleString()} ${
      currentLang === "fr" ? "places" : "spaces"
    }`;

    document.getElementById("metaStrip").innerHTML = `
      <span><strong>MNS:</strong> ${escapeHtml(s.mns_source)}</span>
      <span><strong>Compute:</strong> ${escapeHtml(s.compute_device)}</span>
      <span><strong>Time:</strong> ${s.processing_time_sec}s</span>
    `;

    applyFilters();
  }

  function applyFilters() {
    if (!lastResult) return;
    const minScore = parseInt(document.getElementById("scoreFilter").value, 10) || 0;
    document.getElementById("scoreFilterVal").textContent = String(minScore);

    const filtered = lastResult.features.filter((f) => {
      const p = f.properties;
      if ((p.potential_score || 0) < minScore) return false;
      if (activeTierFilter === "obligated" && !p.huwart_obligated) return false;
      if (activeTierFilter === "huwart_2026" && p.regulatory_tier !== "huwart_2026") return false;
      return true;
    });

    parkingsLayer.clearLayers();
    parkingLayerById.clear();
    parkingsLayer.addData({ type: "FeatureCollection", features: filtered });

    const listEl = document.getElementById("parkingList");
    listEl.innerHTML = "";

    if (!filtered.length) {
      listEl.innerHTML = `<p class="sp-subtitle">${escapeHtml(t("noParkings"))}</p>`;
      return;
    }

    filtered.forEach((f, idx) => {
      const p = f.properties;
      const card = document.createElement("div");
      card.className = "sp-roof-card" + (p.parking_id === selectedParkingId ? " is-selected" : "");
      card.dataset.parkingId = p.parking_id;
      const yieldShort =
        p.estimated_kwh_year >= 10_000
          ? `${(p.estimated_kwh_year / 1000).toFixed(1)} MWh/yr`
          : `${p.estimated_kwh_year.toLocaleString()} kWh/yr`;

      card.innerHTML = `
        <div class="sp-roof-card__top">
          <span class="sp-roof-card__title">#${idx + 1} · ${escapeHtml(
        p.parking_name || t("outdoorParking")
      )}</span>
          <span class="sp-score-badge" style="background:${scoreColor(p.potential_score)}">${
        p.potential_score
      }/100</span>
        </div>
        <div class="sp-roof-card__badges">
          <span class="sp-tier-badge sp-tier-badge--${escapeHtml(p.regulatory_tier)}">${escapeHtml(
        tierLabel(p.regulatory_tier)
      )}</span>
          <span class="sp-source-tag">${escapeHtml(p.detection_source)}</span>
        </div>
        <div class="sp-roof-card__metrics">
          <span><strong>${yieldShort}</strong> (${p.peak_power_kwp} kWp)</span>
          <span>${formatArea(p.surface_brute_m2)}</span>
          <span>~${p.estimated_spaces} pl.</span>
          ${p.detected_cars_count > 0 ? `<span>🚗 ~${p.detected_cars_count}</span>` : ""}
          <span>🌳 ${p.tree_canopy_pct}%</span>
          <span>☀ ${Math.round(p.shading_factor * 100)}%</span>
        </div>
      `;
      card.addEventListener("click", () => selectParking(p.parking_id, true));
      listEl.appendChild(card);
    });
  }

  document.getElementById("scoreFilter").addEventListener("input", applyFilters);

  document.querySelectorAll("[data-tier-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeTierFilter = btn.getAttribute("data-tier-filter") || "all";
      document.querySelectorAll("[data-tier-filter]").forEach((b) =>
        b.classList.toggle("is-active", b === btn)
      );
      applyFilters();
    });
  });

  // Exports
  function triggerDownload(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  document.getElementById("exportGeojsonBtn").addEventListener("click", () => {
    if (!lastResult) return;
    triggerDownload(
      "parking-prospector-results.geojson",
      JSON.stringify(lastResult, null, 2),
      "application/geo+json"
    );
  });

  document.getElementById("exportCsvBtn").addEventListener("click", () => {
    if (!lastResult) return;
    const cols = [
      "parking_id",
      "source_id",
      "parking_name",
      "detection_source",
      "detection_cue",
      "detected_cars_count",
      "has_marked_slots",
      "regulatory_tier",
      "huwart_obligated",
      "huwart_deadline",
      "exempt_tree_shading",
      "potential_score",
      "estimated_kwh_year",
      "peak_power_kwp",
      "surface_brute_m2",
      "surface_obstacles_m2",
      "surface_nette_m2",
      "canopy_area_m2",
      "huwart_min_pv_m2",
      "tree_canopy_pct",
      "estimated_spaces",
      "ground_slope_deg",
      "canopy_tilt_deg",
      "canopy_azimuth_deg",
      "shading_factor",
      "irradiance_kwh_m2_year",
      "co2_avoided_kg_year",
    ];
    const rows = [
      cols.join(","),
      ...lastResult.features.map((f) =>
        cols
          .map((c) => {
            const v = f.properties[c] ?? "";
            const s = String(v).replace(/"/g, '""');
            return s.includes(",") ? `"${s}"` : s;
          })
          .join(",")
      ),
    ];
    triggerDownload("parking-prospector-results.csv", rows.join("\n"), "text/csv;charset=utf-8;");
  });

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Initialize
  applyLanguage(currentLang);
  checkApiHealth();
  if (window.SBLabAuth) {
    window.SBLabAuth.init({
      apiBase: API_BASE,
      projectName: "Parking Prospector",
    });
  }
})();
