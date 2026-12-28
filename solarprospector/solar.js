(() => {
  // =========================================================================
  // Configuration
  // =========================================================================
  const DEFAULT_API_BASE = "https://dratesammy--solar-prospector-api.us-east.modal.run";
  const urlParams = new URLSearchParams(window.location.search);
  const API_BASE = (urlParams.get("api") || DEFAULT_API_BASE).replace(/\/+$/, "");

  const MAX_ZONE_AREA_M2 = 1_000_000;
  const MIN_ZONE_AREA_M2 = 50;

  // Small French communes with exact official boundaries (1-click full commune selection)
  const PRESETS = {
    // Castelmoron-d'Albret (33) — full commune (2.84 ha)
    castelmoron: {
      center: [44.6797, -0.0115],
      polygon: [[44.678663, -0.011799], [44.678729, -0.011621], [44.678831, -0.011636], [44.679066, -0.011867], [44.679364, -0.012042], [44.679291, -0.012616], [44.679444, -0.012738], [44.679669, -0.01282], [44.679955, -0.012808], [44.680258, -0.012705], [44.680485, -0.012718], [44.680982, -0.012477], [44.680678, -0.012142], [44.680099, -0.011471], [44.678936, -0.010103], [44.678606, -0.010516], [44.678421, -0.010859], [44.678348, -0.011086], [44.678361, -0.011318], [44.678515, -0.011597], [44.678613, -0.011839]],
    },
    // Vaudherland (95) — full commune (9.71 ha)
    vaudherland: {
      center: [49.0005, 2.4864],
      polygon: [[48.999333, 2.485756], [48.999482, 2.485291], [48.999536, 2.484923], [48.999675, 2.484242], [48.999468, 2.483706], [48.999247, 2.483499], [48.999784, 2.483574], [48.999941, 2.483514], [49.000934, 2.483623], [49.001118, 2.483585], [49.001184, 2.48422], [49.001199, 2.484843], [49.001226, 2.48533], [49.001235, 2.486434], [49.001865, 2.486683], [49.001753, 2.487286], [49.001928, 2.487382], [49.001883, 2.487565], [49.002017, 2.487629], [49.001992, 2.488036], [49.0022, 2.488119], [49.002104, 2.489034], [49.001943, 2.488983], [49.001948, 2.489123], [49.001127, 2.488766], [49.001162, 2.489175], [49.001012, 2.489262], [49.000196, 2.489284], [49.000224, 2.488602], [49.000141, 2.488506], [48.999057, 2.488015], [48.998873, 2.487955], [48.999005, 2.486852], [48.999221, 2.486163]],
    },
    // Mont-Louis (66) — full commune (38.55 ha)
    mont_louis: {
      center: [42.5098, 2.1197],
      polygon: [[42.512716, 2.116112], [42.512712, 2.116361], [42.512667, 2.116568], [42.512677, 2.116775], [42.512767, 2.116947], [42.512924, 2.117149], [42.5132, 2.117418], [42.513371, 2.117749], [42.513438, 2.118044], [42.513451, 2.118434], [42.513508, 2.118671], [42.513484, 2.118899], [42.513408, 2.119055], [42.513168, 2.119257], [42.513071, 2.119308], [42.512911, 2.119606], [42.512778, 2.119762], [42.51269, 2.119963], [42.51259, 2.120406], [42.512475, 2.120729], [42.512447, 2.120887], [42.512351, 2.121081], [42.512178, 2.121191], [42.512067, 2.121421], [42.511995, 2.121642], [42.512002, 2.121916], [42.512097, 2.122097], [42.512099, 2.122292], [42.511985, 2.122645], [42.511834, 2.122943], [42.511598, 2.123157], [42.511257, 2.123595], [42.511034, 2.123717], [42.51086, 2.123856], [42.51079, 2.123237], [42.511099, 2.122717], [42.51102, 2.122457], [42.510359, 2.122038], [42.509688, 2.123271], [42.50913, 2.124218], [42.50878, 2.124236], [42.508382, 2.124887], [42.508193, 2.124759], [42.507862, 2.124382], [42.507516, 2.124093], [42.507426, 2.123928], [42.507267, 2.123421], [42.507168, 2.123191], [42.506556, 2.12344], [42.506224, 2.122661], [42.506149, 2.122183], [42.506085, 2.121644], [42.506141, 2.121446], [42.506301, 2.121352], [42.506644, 2.121783], [42.506725, 2.121845], [42.506641, 2.121331], [42.50665, 2.121013], [42.506741, 2.120754], [42.507202, 2.120171], [42.507381, 2.119896], [42.507472, 2.119701], [42.507556, 2.119426], [42.507636, 2.119055], [42.507761, 2.118776], [42.50801, 2.118498], [42.508196, 2.118256], [42.508406, 2.117859], [42.508541, 2.117756], [42.508698, 2.117461], [42.508805, 2.117161], [42.508962, 2.116649], [42.509211, 2.116373], [42.509728, 2.115565], [42.509958, 2.115259], [42.510169, 2.114944], [42.51043, 2.114639], [42.51065, 2.114511], [42.511044, 2.114524], [42.51146, 2.11461], [42.511782, 2.114696], [42.51221, 2.115523]],
    },
    // Riverie (69) — full commune (40.74 ha)
    riverie: {
      center: [45.5985, 4.5883],
      polygon: [[45.600195, 4.585691], [45.600313, 4.585721], [45.600559, 4.585936], [45.600637, 4.586081], [45.601048, 4.586249], [45.601275, 4.586149], [45.60164, 4.586355], [45.601802, 4.586579], [45.601822, 4.586719], [45.601789, 4.587269], [45.602883, 4.587584], [45.602816, 4.587977], [45.602716, 4.588278], [45.602615, 4.588465], [45.602437, 4.588656], [45.602219, 4.588998], [45.602102, 4.589079], [45.60245, 4.59173], [45.601935, 4.591407], [45.601837, 4.591294], [45.60174, 4.591052], [45.601617, 4.590605], [45.601315, 4.590199], [45.601208, 4.590143], [45.601167, 4.589677], [45.601016, 4.589962], [45.60091, 4.590077], [45.600352, 4.590583], [45.599505, 4.591377], [45.599292, 4.591486], [45.599005, 4.591677], [45.598267, 4.591245], [45.597794, 4.591805], [45.597423, 4.59259], [45.597396, 4.592884], [45.596874, 4.593353], [45.595966, 4.593377], [45.595429, 4.593349], [45.59517, 4.593256], [45.594918, 4.592994], [45.594495, 4.592372], [45.594485, 4.592091], [45.594576, 4.591451], [45.594569, 4.591206], [45.5944, 4.590453], [45.594218, 4.589937], [45.594154, 4.589661], [45.594146, 4.589049], [45.594413, 4.588621], [45.594963, 4.588237], [45.595774, 4.587543], [45.596077, 4.587216], [45.59624, 4.587005], [45.59676, 4.586437], [45.596959, 4.586166], [45.597103, 4.58592], [45.597326, 4.585408], [45.597494, 4.584865], [45.597627, 4.583864], [45.597738, 4.583422], [45.597881, 4.583262], [45.598123, 4.583306], [45.598692, 4.583727], [45.598875, 4.583932], [45.599067, 4.58428], [45.599226, 4.584692], [45.59956, 4.585359], [45.599886, 4.585782], [45.600137, 4.585768]],
    },
  };

  // =========================================================================
  // Translations (EN / FR) synced with swingingbottle.com's `sb-lang`
  // =========================================================================
  const I18N = {
    en: {
      navFounder: "Founder",
      navContact: "Contact",
      appTitle: "Solar Prospector",
      appSubtitle:
        "Draw a zone anywhere in France to identify high-potential rooftops, estimate annual solar production, and prioritize your best commercial and residential prospects.",
      apiChecking: "Connecting…",
      apiOnline: "Service Ready",
      apiOffline: "Service Offline",
      searchLabel: "Search a French address or city",
      searchPlaceholder: "e.g. Toulouse, Rue de Metz, Lyon…",
      quickZones: "Quick demo zones:",
      zoneLabel: "1. Target Zone",
      selectZone: "Draw Polygon",
      undoPoint: "Undo",
      cancelDraw: "Cancel (Esc)",
      selectHint: "Click to place points; click the 1st point to close loop",
      closeLoopHint: "Click the highlighted 1st point to finish polygon",
      advancedOptions: "Solar Parameters",
      optEfficiency: "Panel efficiency (η)",
      optMinArea: "Min roof area",
      analyzeBtn: "Analyze Solar Potential",
      analyzingBtn: "Analyzing…",
      resultsHeading: "2. Prospection Results",
      kpiYield: "Annual Yield",
      kpiNetArea: "Net Usable Area",
      kpiRoofs: "Roof Planes",
      kpiCo2: "CO₂ Avoided",
      filterMinScore: "Min score:",
      mapOrtho: "Satellite",
      mapPlan: "Map",
      mapCadastre: "Cadastre",
      legendTitle: "Solar Score (/100)",
      mapHint: "Click Draw Polygon, place points on the map, and click the first point to close the loop.",
      stageQueued: "Queued",
      stageStarting: "Starting analysis",
      stageAcquisition: "Loading aerial imagery",
      stageGeometry3d: "3D roof & shading analysis",
      stageSegmentation: "Detecting rooftops & obstacles",
      stageScoring: "Estimating solar yield",
      stageCompleted: "Completed",
      noRoofs: "No roof planes match the current score filter.",
      zoneTooLarge: "Zone exceeds the 100 ha (1,000,000 m²) limit. Draw a smaller polygon.",
      zoneTooSmall: "Zone is too small (minimum 50 m²).",
      roofPlane: "Roof Plane",
      grossArea: "Gross Area",
      obstacles: "Obstacles",
      netArea: "Net Usable",
      tilt: "Tilt",
      azimuth: "Azimuth",
      shading: "Unshaded",
      irradiance: "Irradiance",
      estYield: "Est. Yield",
    },
    fr: {
      navFounder: "Fondateur",
      navContact: "Contact",
      appTitle: "Solar Prospector",
      appSubtitle:
        "Tracez une zone partout en France pour identifier les toitures les plus prometteuses, estimer leur production solaire annuelle et prioriser vos meilleurs prospects commerciaux et résidentiels.",
      apiChecking: "Connexion…",
      apiOnline: "Service Prêt",
      apiOffline: "Service Hors-ligne",
      searchLabel: "Rechercher une adresse ou une ville en France",
      searchPlaceholder: "ex. Toulouse, Rue de Metz, Lyon…",
      quickZones: "Zones de démo rapides :",
      zoneLabel: "1. Zone cible",
      selectZone: "Tracer un polygone",
      undoPoint: "Annuler pt",
      cancelDraw: "Annuler (Échap)",
      selectHint: "Cliquez pour placer les points ; cliquez sur le 1er point pour fermer",
      closeLoopHint: "Cliquez sur le 1er point pour terminer le polygone",
      advancedOptions: "Paramètres solaires",
      optEfficiency: "Rendement panneau (η)",
      optMinArea: "Surface toit min.",
      analyzeBtn: "Analyser le Potentiel Solaire",
      analyzingBtn: "Analyse en cours…",
      resultsHeading: "2. Résultats de Prospection",
      kpiYield: "Production Annuelle",
      kpiNetArea: "Surface Nette Utile",
      kpiRoofs: "Pans de Toits",
      kpiCo2: "CO₂ Évité",
      filterMinScore: "Score min. :",
      mapOrtho: "Satellite",
      mapPlan: "Plan",
      mapCadastre: "Cadastre",
      legendTitle: "Score Solaire (/100)",
      mapHint: "Cliquez sur Tracer un polygone, placez vos points, puis cliquez sur le 1er point pour fermer la boucle.",
      stageQueued: "En file d'attente",
      stageStarting: "Démarrage de l'analyse",
      stageAcquisition: "Chargement imagerie aérienne",
      stageGeometry3d: "Analyse 3D & ombrage",
      stageSegmentation: "Détection toitures & obstacles",
      stageScoring: "Estimation production solaire",
      stageCompleted: "Terminé",
      noRoofs: "Aucun pan de toit ne correspond au filtre de score.",
      zoneTooLarge: "La zone dépasse la limite de 100 ha (1 000 000 m²). Tracez un polygone plus petit.",
      zoneTooSmall: "La zone est trop petite (minimum 50 m²).",
      roofPlane: "Pan de Toit",
      grossArea: "Surface Brute",
      obstacles: "Obstacles",
      netArea: "Surface Nette",
      tilt: "Pente",
      azimuth: "Azimut",
      shading: "Ensoleillement",
      irradiance: "Irradiation",
      estYield: "Prod. estimée",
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

    // Update lang dropdown UI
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

  // =========================================================================
  // Leaflet Map Setup (IGN Géoplateforme WMTS + OSM + Cadastre)
  // =========================================================================
  const map = L.map("map", {
    center: [43.6026, 1.4418],
    zoom: 17,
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
  const roofsLayer = L.geoJSON(null, {
    style: styleRoofFeature,
    onEachFeature: bindRoofInteractions,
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
  let roofLayerById = new Map();
  let selectedRoofId = null;
  let isRunning = false;

  // Geodesic polygon area approximation in m² (Shoelace on local equirectangular projection)
  function computePolygonAreaM2(latlngs) {
    if (!latlngs || latlngs.length < 3) return 0;
    const R = 6378137;
    const meanLat =
      latlngs.reduce((acc, p) => acc + p.lat, 0) / latlngs.length;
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
    roofsLayer.clearLayers();
    roofLayerById.clear();
    currentPolygonGeoJSON = null;
    currentZoneAreaM2 = 0;
    lastResult = null;
    selectedRoofId = null;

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

  document.getElementById("selectZoneBtn").addEventListener("click", () => {
    startPolyDraw();
  });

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
      map.fitBounds(poly.getBounds(), { padding: [32, 32], maxZoom: 18, animate: true });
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
          map.flyTo([lat, lon], 18, { duration: 0.8 });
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

    const efficiencyPct = parseFloat(document.getElementById("efficiencyInput").value) || 20;
    const minArea = parseFloat(document.getElementById("minAreaInput").value) || 8;

    try {
      updateProgress("queued", 3, "Submitting polygon to Modal serverless GPU…");
      const postResp = await fetch(`${API_BASE}/api/v1/analyze`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          polygon: currentPolygonGeoJSON,
          options: {
            panel_efficiency: Math.max(0.1, Math.min(0.3, efficiencyPct / 100)),
            min_roof_area_m2: Math.max(2, Math.min(200, minArea)),
          },
        }),
      });

      if (!postResp.ok) {
        const errBody = await postResp.json().catch(() => ({}));
        throw new Error(errBody.detail || `HTTP ${postResp.status}`);
      }

      const { job_id } = await postResp.json();

      // Poll job status until completed or failed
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

  function styleRoofFeature(feature) {
    const score = feature.properties.potential_score || 0;
    const isSel = feature.properties.roof_id === selectedRoofId;
    const color = scoreColor(score);
    return {
      color: isSel ? "#111111" : color,
      weight: isSel ? 3.5 : 2,
      fillColor: color,
      fillOpacity: isSel ? 0.72 : 0.48,
    };
  }

  function buildPopupHtml(p) {
    const color = scoreColor(p.potential_score);
    return `
      <div class="sp-popup">
        <div class="sp-popup__header">
          <span class="sp-popup__title">${escapeHtml(p.building_usage || t("roofPlane"))}</span>
          <span class="sp-score-badge" style="background:${color}">${p.potential_score}/100</span>
        </div>
        <div class="sp-popup__grid">
          <div><span>${t("estYield")}</span><strong>${p.estimated_kwh_year.toLocaleString()} kWh/yr</strong></div>
          <div><span>Peak Power</span><strong>${p.peak_power_kwp} kWp</strong></div>
          <div><span>${t("netArea")}</span><strong>${p.surface_nette_m2} m²</strong></div>
          <div><span>${t("grossArea")} / ${t("obstacles")}</span><strong>${p.surface_brute_m2} / -${p.surface_obstacles_m2} m²</strong></div>
          <div><span>${t("tilt")} / ${t("azimuth")}</span><strong>${p.tilt_deg}° / ${Math.round(p.azimuth_deg)}° ${compassLabel(p.azimuth_deg)}</strong></div>
          <div><span>${t("shading")}</span><strong>${Math.round(p.shading_factor * 100)}%</strong></div>
        </div>
      </div>
    `;
  }

  function bindRoofInteractions(feature, layer) {
    const id = feature.properties.roof_id;
    roofLayerById.set(id, layer);
    layer.bindPopup(buildPopupHtml(feature.properties), { maxWidth: 280 });
    layer.on("click", () => selectRoof(id, false));
  }

  function selectRoof(roofId, flyTo) {
    selectedRoofId = roofId;
    roofsLayer.setStyle(styleRoofFeature);

    document.querySelectorAll(".sp-roof-card").forEach((el) => {
      el.classList.toggle("is-selected", el.dataset.roofId === roofId);
    });

    const layer = roofLayerById.get(roofId);
    if (layer) {
      if (flyTo) {
        map.fitBounds(layer.getBounds(), { maxZoom: 19, padding: [50, 50] });
      }
      layer.openPopup();
    }
  }

  function renderResults(collection) {
    const section = document.getElementById("resultsSection");
    section.hidden = false;

    const s = collection.summary;
    const yieldText =
      s.total_estimated_kwh_year >= 10_000
        ? `${(s.total_estimated_kwh_year / 1000).toFixed(1)} MWh/yr`
        : `${s.total_estimated_kwh_year.toLocaleString()} kWh/yr`;

    document.getElementById("kpiYield").textContent = yieldText;
    document.getElementById("kpiPower").textContent = `${s.total_peak_power_kwp.toFixed(1)} kWp`;
    document.getElementById("kpiNetArea").textContent = `${Math.round(
      s.total_surface_nette_m2
    ).toLocaleString()} m²`;
    document.getElementById("kpiObstacles").textContent = `-${Math.round(
      s.total_surface_obstacles_m2
    ).toLocaleString()} m² obs.`;
    document.getElementById("kpiRoofs").textContent = String(s.roof_planes_detected);
    document.getElementById("kpiHighPot").textContent = `${s.high_potential_count} ≥ 75/100`;
    document.getElementById("kpiCo2").textContent = `${(
      s.total_co2_avoided_kg_year / 1000
    ).toFixed(1)} t/yr`;
    document.getElementById("kpiAvgScore").textContent = `Avg ${s.avg_potential_score}/100`;

    document.getElementById("metaStrip").innerHTML = `
      <span><strong>MNS:</strong> ${escapeHtml(s.mns_source)}</span>
      <span><strong>Compute:</strong> ${escapeHtml(s.compute_device)}</span>
      <span><strong>Time:</strong> ${s.processing_time_sec}s</span>
    `;

    applyScoreFilter();
  }

  function applyScoreFilter() {
    if (!lastResult) return;
    const minScore = parseInt(document.getElementById("scoreFilter").value, 10) || 0;
    document.getElementById("scoreFilterVal").textContent = String(minScore);

    const filtered = lastResult.features.filter(
      (f) => (f.properties.potential_score || 0) >= minScore
    );

    roofsLayer.clearLayers();
    roofLayerById.clear();
    roofsLayer.addData({ type: "FeatureCollection", features: filtered });

    const listEl = document.getElementById("roofList");
    listEl.innerHTML = "";

    if (!filtered.length) {
      listEl.innerHTML = `<p class="sp-subtitle">${escapeHtml(t("noRoofs"))}</p>`;
      return;
    }

    filtered.forEach((f, idx) => {
      const p = f.properties;
      const card = document.createElement("div");
      card.className = "sp-roof-card" + (p.roof_id === selectedRoofId ? " is-selected" : "");
      card.dataset.roofId = p.roof_id;
      card.innerHTML = `
        <div class="sp-roof-card__top">
          <span class="sp-roof-card__title">#${idx + 1} · ${escapeHtml(
        p.building_usage || t("roofPlane")
      )}</span>
          <span class="sp-score-badge" style="background:${scoreColor(p.potential_score)}">${
        p.potential_score
      }/100</span>
        </div>
        <div class="sp-roof-card__metrics">
          <span><strong>${p.estimated_kwh_year.toLocaleString()}</strong> kWh/yr</span>
          <span>${p.surface_nette_m2} m² net</span>
          <span>${p.tilt_deg}° / ${Math.round(p.azimuth_deg)}° ${compassLabel(p.azimuth_deg)}</span>
          <span>☀ ${Math.round(p.shading_factor * 100)}%</span>
        </div>
      `;
      card.addEventListener("click", () => selectRoof(p.roof_id, true));
      listEl.appendChild(card);
    });
  }

  document.getElementById("scoreFilter").addEventListener("input", applyScoreFilter);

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
      "solar-prospector-results.geojson",
      JSON.stringify(lastResult, null, 2),
      "application/geo+json"
    );
  });

  document.getElementById("exportCsvBtn").addEventListener("click", () => {
    if (!lastResult) return;
    const cols = [
      "roof_id",
      "building_id",
      "building_usage",
      "potential_score",
      "estimated_kwh_year",
      "peak_power_kwp",
      "surface_brute_m2",
      "surface_obstacles_m2",
      "surface_nette_m2",
      "tilt_deg",
      "azimuth_deg",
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
    triggerDownload("solar-prospector-results.csv", rows.join("\n"), "text/csv;charset=utf-8;");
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
      projectName: "Solar Prospector",
    });
  }
})();
