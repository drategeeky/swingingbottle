(() => {
  // =========================================================================
  // Configuration
  // =========================================================================
  const DEFAULT_API_BASE = "https://dratesammy--irrigation-advisor-api.us-east.modal.run";
  const urlParams = new URLSearchParams(window.location.search);
  const API_BASE = (urlParams.get("api") || DEFAULT_API_BASE).replace(/\/+$/, "");

  const MAX_SCAN_AREA_HA = 2500;
  const MIN_SCAN_AREA_HA = 0.05;

  // French agricultural demo zones (IGN RPG coverage)
  const PRESETS = {
    lauragais: {
      center: [43.528, 1.531],
      zoom: 15,
      bounds: [
        [43.521, 1.521],
        [43.535, 1.542],
      ],
    },
    beauce: {
      center: [48.352, 1.552],
      zoom: 14,
      bounds: [
        [48.344, 1.538],
        [48.360, 1.566],
      ],
    },
    saint_emilion: {
      center: [44.892, -0.156],
      zoom: 15,
      bounds: [
        [44.886, -0.165],
        [44.898, -0.146],
      ],
    },
    durance: {
      center: [43.822, 5.048],
      zoom: 15,
      bounds: [
        [43.816, 5.039],
        [43.828, 5.058],
      ],
    },
  };

  const FAMILY_COLORS = {
    annual_field: "#ebb41c",
    grassland: "#16a34a",
    perennial_row: "#7c3aed",
    vegetable: "#ea580c",
    unknown: "#64748b",
  };

  // =========================================================================
  // Translations (EN / FR) synced with swingingbottle.com `sb-lang`
  // =========================================================================
  const I18N = {
    en: {
      navFounder: "Founder",
      navContact: "Contact",
      appTitle: "Crop Irrigation Advisor",
      appSubtitle:
        "Select an agricultural area in France, pick a detected RPG parcel and crop type, and compute a daily FAO-56 irrigation plan driven by Sentinel-2 L2A & Météo-France AROME.",
      apiChecking: "Connecting…",
      apiOnline: "Modal API Ready",
      apiOffline: "API Unreachable",
      searchLabel: "Search a French commune or locality",
      searchPlaceholder: "e.g. Castanet-Tolosan, Chartres, Saint-Émilion…",
      quickZones: "Quick agricultural demo zones:",
      zoneLabel: "1. Scan Agricultural Zone (IGN RPG)",
      selectZone: "Draw Zone",
      scanZoneBtn: "Scan RPG Parcels",
      scanningBtn: "Scanning IGN RPG…",
      configHeading: "2. Selected Parcel & Crop",
      cropLabel: "Crop / plantation type",
      advancedOptions: "Field & Irrigation Parameters (Optional)",
      optSoilTexture: "Soil texture",
      soilDefault: "Default (140 mm/m)",
      soilSandy: "Sandy (90 mm/m)",
      soilLoamySand: "Loamy sand (115 mm/m)",
      soilLoam: "Loam (145 mm/m)",
      soilSiltLoam: "Silt loam (170 mm/m)",
      soilClayLoam: "Clay loam (180 mm/m)",
      soilClay: "Clay (155 mm/m)",
      optSoilAwc: "Custom AWC",
      optSowingDate: "Sowing date",
      optHorizon: "Forecast horizon",
      optEfficiency: "System efficiency (η)",
      optWetted: "Wetted fraction (fw)",
      optMaxDose: "Max dose / event",
      optInterRow: "Inter-row grass cover",
      analyzeBtn: "Run Irrigation Analysis",
      analyzingBtn: "Analyzing on Modal…",
      recomputeBtn: "Recompute",
      resultsHeading: "3. FAO-56 Irrigation Advisory",
      kpiDose: "Recommended Gross Dose",
      kpiDepletion: "Root-Zone Depletion",
      kpiKcKs: "Canopy Kc / Stress Ks",
      kpiConfidence: "Confidence Score",
      chartTitle: "Daily Soil Depletion (Dr) vs RAW & Trigger",
      spectralTitle: "Sentinel-2 L2A Spectral Indices (SCL Masked)",
      logEventHeading: "Log Applied Irrigation or Rain Gauge",
      eventType: "Event type",
      eventIrr: "Applied Irrigation",
      eventRain: "Local Rain Gauge",
      eventDate: "Date",
      eventAmount: "Amount",
      recordEventBtn: "Record & Recompute",
      mapOrtho: "IGN Ortho 20cm",
      mapPlan: "IGN Plan",
      mapRpgOverlay: "RPG Layer",
      mapCadastre: "Cadastre",
      legendTitle: "Detected RPG Parcels",
      legAnnual: "Annual Field",
      legGrass: "Grassland",
      legPerennial: "Vine / Orchard",
      legVeg: "Vegetable",
      undoPoint: "Undo",
      cancelDraw: "Cancel (Esc)",
      selectHint: "Click to place points; click the 1st point to close",
      closeLoopHint: "Click the highlighted 1st point to close polygon",
      mapHint: "Pick a demo zone or click Draw Zone to detect IGN RPG agricultural parcels.",
      statusOptimal: "Optimal Moisture",
      statusWatch: "Watch Closely",
      statusSoon: "Irrigate Soon",
      statusNow: "Irrigate Now",
      noIrrigationNeeded: "No irrigation needed",
      parcelsDetected: "parcels detected",
      noParcelsFound: "No RPG agricultural parcels found in this zone. Try another agricultural area.",
    },
    fr: {
      navFounder: "Fondateur",
      navContact: "Contact",
      appTitle: "Conseil d'Irrigation Parcellaire",
      appSubtitle:
        "Sélectionnez une zone agricole en France, choisissez une parcelle RPG et la culture, puis calculez le bilan hydrique FAO-56 piloté par Sentinel-2 L2A & Météo-France AROME.",
      apiChecking: "Connexion…",
      apiOnline: "API Modal Prête",
      apiOffline: "API Indisponible",
      searchLabel: "Rechercher une commune ou un lieu-dit en France",
      searchPlaceholder: "ex. Castanet-Tolosan, Chartres, Saint-Émilion…",
      quickZones: "Zones agricoles de démo :",
      zoneLabel: "1. Scanner une zone agricole (IGN RPG)",
      selectZone: "Tracer une zone",
      scanZoneBtn: "Scanner le RPG",
      scanningBtn: "Scan IGN RPG…",
      configHeading: "2. Parcelle sélectionnée & Culture",
      cropLabel: "Type de culture / plantation",
      advancedOptions: "Paramètres sol & irrigation (Optionnel)",
      optSoilTexture: "Texture du sol",
      soilDefault: "Par défaut (140 mm/m)",
      soilSandy: "Sableux (90 mm/m)",
      soilLoamySand: "Sablo-limoneux (115 mm/m)",
      soilLoam: "Limoneux (145 mm/m)",
      soilSiltLoam: "Limon fin (170 mm/m)",
      soilClayLoam: "Argilo-limoneux (180 mm/m)",
      soilClay: "Argileux (155 mm/m)",
      optSoilAwc: "RU personnalisée",
      optSowingDate: "Date de semis",
      optHorizon: "Horizon prévision",
      optEfficiency: "Efficience réseau (η)",
      optWetted: "Fraction humectée (fw)",
      optMaxDose: "Dose max / tour d'eau",
      optInterRow: "Enherbement inter-rang",
      analyzeBtn: "Lancer l'analyse irrigation",
      analyzingBtn: "Analyse sur Modal…",
      recomputeBtn: "Recalculer",
      resultsHeading: "3. Conseil d'irrigation FAO-56",
      kpiDose: "Dose brute recommandée",
      kpiDepletion: "Déficit racinaire (Dr)",
      kpiKcKs: "Kc couvert / Stress Ks",
      kpiConfidence: "Indice de confiance",
      chartTitle: "Déficit hydrique journalier (Dr) vs RFU & Seuil",
      spectralTitle: "Indices spectraux Sentinel-2 L2A (Masque SCL)",
      logEventHeading: "Saisir une irrigation ou un pluviomètre local",
      eventType: "Type d'événement",
      eventIrr: "Irrigation appliquée",
      eventRain: "Pluviomètre local",
      eventDate: "Date",
      eventAmount: "Hauteur",
      recordEventBtn: "Enregistrer & Recalculer",
      mapOrtho: "IGN Ortho 20cm",
      mapPlan: "IGN Plan",
      mapRpgOverlay: "Couche RPG",
      mapCadastre: "Cadastre",
      legendTitle: "Parcelles RPG détectées",
      legAnnual: "Grande culture",
      legGrass: "Prairie",
      legPerennial: "Vigne / Verger",
      legVeg: "Maraîchage / PdT",
      undoPoint: "Annuler pt",
      cancelDraw: "Annuler (Échap)",
      selectHint: "Cliquez pour placer les sommets ; cliquez sur le 1er point pour fermer",
      closeLoopHint: "Cliquez sur le 1er sommet en surbrillance pour fermer",
      mapHint: "Choisissez une zone de démo ou cliquez sur Tracer une zone pour détecter les parcelles RPG.",
      statusOptimal: "Réserve optimale",
      statusWatch: "Sous surveillance",
      statusSoon: "Irriguer bientôt",
      statusNow: "Irriguer maintenant",
      noIrrigationNeeded: "Pas d'irrigation requise",
      parcelsDetected: "parcelles détectées",
      noParcelsFound: "Aucune parcelle agricole RPG trouvée dans cette zone. Essayez une zone agricole.",
    },
  };

  let currentLang = localStorage.getItem("sb-lang") === "fr" ? "fr" : "en";
  const t = (key) => (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;

  // =========================================================================
  // DOM Elements
  // =========================================================================
  const el = {
    apiStatusPill: document.getElementById("apiStatusPill"),
    apiStatusText: document.getElementById("apiStatusText"),
    addressInput: document.getElementById("addressInput"),
    searchBtn: document.getElementById("searchBtn"),
    searchResults: document.getElementById("searchResults"),
    zoneAreaWrap: document.getElementById("zoneAreaWrap"),
    zoneAreaBadge: document.getElementById("zoneAreaBadge"),
    clearZoneBtn: document.getElementById("clearZoneBtn"),
    selectZoneBtn: document.getElementById("selectZoneBtn"),
    scanZoneBtn: document.getElementById("scanZoneBtn"),
    scanZoneBtnLabel: document.getElementById("scanZoneBtnLabel"),
    errorBanner: document.getElementById("errorBanner"),
    parcelsSection: document.getElementById("parcelsSection"),
    parcelsCountLabel: document.getElementById("parcelsCountLabel"),
    rpgSourceBadge: document.getElementById("rpgSourceBadge"),
    parcelList: document.getElementById("parcelList"),
    parcelConfigSection: document.getElementById("parcelConfigSection"),
    selectedParcelBadge: document.getElementById("selectedParcelBadge"),
    selectedParcelMeta: document.getElementById("selectedParcelMeta"),
    cropSelect: document.getElementById("cropSelect"),
    soilTextureSelect: document.getElementById("soilTextureSelect"),
    soilAwcInput: document.getElementById("soilAwcInput"),
    sowingDateInput: document.getElementById("sowingDateInput"),
    horizonSelect: document.getElementById("horizonSelect"),
    efficiencyInput: document.getElementById("efficiencyInput"),
    wettedFractionInput: document.getElementById("wettedFractionInput"),
    maxDoseInput: document.getElementById("maxDoseInput"),
    interRowGrassInput: document.getElementById("interRowGrassInput"),
    analyzeBtn: document.getElementById("analyzeBtn"),
    analyzeBtnLabel: document.getElementById("analyzeBtnLabel"),
    recomputeBtn: document.getElementById("recomputeBtn"),
    progressCard: document.getElementById("progressCard"),
    progressStage: document.getElementById("progressStage"),
    progressPct: document.getElementById("progressPct"),
    progressFill: document.getElementById("progressFill"),
    progressMsg: document.getElementById("progressMsg"),
    resultsSection: document.getElementById("resultsSection"),
    statusBanner: document.getElementById("statusBanner"),
    statusBadge: document.getElementById("statusBadge"),
    statusDate: document.getElementById("statusDate"),
    statusReason: document.getElementById("statusReason"),
    kpiDose: document.getElementById("kpiDose"),
    kpiVolume: document.getElementById("kpiVolume"),
    kpiDepletion: document.getElementById("kpiDepletion"),
    kpiRawTaw: document.getElementById("kpiRawTaw"),
    kpiKcKs: document.getElementById("kpiKcKs"),
    kpiRootDepth: document.getElementById("kpiRootDepth"),
    kpiConfidence: document.getElementById("kpiConfidence"),
    kpiConfLevel: document.getElementById("kpiConfLevel"),
    balanceChart: document.getElementById("balanceChart"),
    spectralDateBadge: document.getElementById("spectralDateBadge"),
    spectralGrid: document.getElementById("spectralGrid"),
    weatherMetaStrip: document.getElementById("weatherMetaStrip"),
    confidenceWarnings: document.getElementById("confidenceWarnings"),
    eventTypeSelect: document.getElementById("eventTypeSelect"),
    eventDateInput: document.getElementById("eventDateInput"),
    eventAmountInput: document.getElementById("eventAmountInput"),
    recordEventBtn: document.getElementById("recordEventBtn"),
    recordedEventsList: document.getElementById("recordedEventsList"),
    exportJsonBtn: document.getElementById("exportJsonBtn"),
    exportCsvBtn: document.getElementById("exportCsvBtn"),
    drawBanner: document.getElementById("drawBanner"),
    drawBannerText: document.getElementById("drawBannerText"),
    drawLiveDims: document.getElementById("drawLiveDims"),
    undoDrawBtn: document.getElementById("undoDrawBtn"),
    cancelDrawBtn: document.getElementById("cancelDrawBtn"),
    mapHint: document.getElementById("mapHint"),
    rpgOverlayToggle: document.getElementById("rpgOverlayToggle"),
    cadastreToggle: document.getElementById("cadastreToggle"),
  };

  // =========================================================================
  // Application State
  // =========================================================================
  let cropsCatalog = [];
  let cropsByKey = {};
  let selectedZoneGeoJSON = null;
  let scannedParcels = [];
  let selectedParcel = null;
  let currentPlan = null;
  let isDrawing = false;
  let drawPoints = [];
  let drawVertexMarkers = [];
  let drawPolyline = null;
  let drawPreviewLine = null;
  let drawPreviewPoly = null;
  let zoneLayer = null;
  let parcelsGeoLayer = null;
  let parcelLayerById = new Map();
  let activePollTimer = null;

  // =========================================================================
  // Header Navigation & Language Switcher
  // =========================================================================
  const FLAG_EN =
    '<svg viewBox="0 0 60 40" aria-hidden="true"><rect width="60" height="40" fill="#012169"/><path d="M0,0 L60,40 M60,0 L0,40" stroke="#ffffff" stroke-width="7"/><path d="M0,0 L60,40 M60,0 L0,40" stroke="#C8102E" stroke-width="4"/><path d="M30,0 V40 M0,20 H60" stroke="#ffffff" stroke-width="11"/><path d="M30,0 V40 M0,20 H60" stroke="#C8102E" stroke-width="6.5"/></svg>';
  const FLAG_FR =
    '<svg viewBox="0 0 60 40" aria-hidden="true"><rect width="20" height="40" fill="#002395"/><rect x="20" width="20" height="40" fill="#ffffff"/><rect x="40" width="20" height="40" fill="#ED2939"/></svg>';

  function applyTranslations() {
    document.documentElement.lang = currentLang;
    document.querySelectorAll("[data-ci-i18n]").forEach((node) => {
      const k = node.getAttribute("data-ci-i18n");
      if (k) node.textContent = t(k);
    });
    document.querySelectorAll("[data-ci-placeholder]").forEach((node) => {
      const k = node.getAttribute("data-ci-placeholder");
      if (k) node.setAttribute("placeholder", t(k));
    });
    const flag = document.getElementById("langFlag");
    if (flag) flag.innerHTML = currentLang === "fr" ? FLAG_FR : FLAG_EN;
    document.querySelectorAll("[data-lang-option]").forEach((btn) => {
      const active = btn.getAttribute("data-lang-option") === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-checked", String(active));
    });
    populateCropSelector(el.cropSelect.value);
    if (scannedParcels.length) renderParcelList();
    if (currentPlan) renderPlan(currentPlan);
  }

  function initHeaderControls() {
    const langSwitch = document.getElementById("langSwitch");
    const langBtn = document.getElementById("langBtn");
    const menuToggle = document.getElementById("menuToggle");
    const siteNav = document.getElementById("siteNav");

    if (langBtn && langSwitch) {
      langBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const open = langSwitch.classList.toggle("is-open");
        langBtn.setAttribute("aria-expanded", String(open));
      });
      document.querySelectorAll("[data-lang-option]").forEach((opt) => {
        opt.addEventListener("click", () => {
          currentLang = opt.getAttribute("data-lang-option") === "fr" ? "fr" : "en";
          localStorage.setItem("sb-lang", currentLang);
          langSwitch.classList.remove("is-open");
          langBtn.setAttribute("aria-expanded", "false");
          applyTranslations();
        });
      });
      document.addEventListener("click", () => {
        langSwitch.classList.remove("is-open");
        langBtn.setAttribute("aria-expanded", "false");
      });
    }
    if (menuToggle && siteNav) {
      menuToggle.addEventListener("click", () => {
        const open = siteNav.classList.toggle("is-open");
        menuToggle.setAttribute("aria-expanded", String(open));
      });
    }
  }

  // =========================================================================
  // Leaflet Map & IGN Géoplateforme Layers
  // =========================================================================
  const map = L.map("map", {
    center: PRESETS.lauragais.center,
    zoom: PRESETS.lauragais.zoom,
    zoomControl: true,
    maxZoom: 20,
  });

  const ignOrtho = L.tileLayer(
    "https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=ORTHOIMAGERY.ORTHOPHOTOS&STYLE=normal&FORMAT=image/jpeg&TILEMATRIXSET=PM&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}",
    { maxZoom: 20, maxNativeZoom: 19, attribution: "© IGN Géoplateforme" }
  );
  const ignPlan = L.tileLayer(
    "https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=GEOGRAPHICALGRIDSYSTEMS.PLANIGNV2&STYLE=normal&FORMAT=image/png&TILEMATRIXSET=PM&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}",
    { maxZoom: 20, maxNativeZoom: 19, attribution: "© IGN Géoplateforme" }
  );
  const osmTiles = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "© OpenStreetMap",
  });

  const rpgOverlay = L.tileLayer.wms("https://data.geopf.fr/wms-r/wms", {
    layers: "LANDUSE.AGRICULTURE.LATEST",
    format: "image/png",
    transparent: true,
    opacity: 0.45,
    attribution: "© IGN RPG",
  });

  const cadastreOverlay = L.tileLayer(
    "https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=CADASTRALPARCELS.PARCELLAIRE_EXPRESS&STYLE=PCI%20vecteur&FORMAT=image/png&TILEMATRIXSET=PM&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}",
    { maxZoom: 20, maxNativeZoom: 19, opacity: 0.65, attribution: "© IGN Cadastre" }
  );

  const basemaps = { ortho: ignOrtho, plan: ignPlan, osm: osmTiles };
  let activeBasemap = ignOrtho;
  activeBasemap.addTo(map);
  rpgOverlay.addTo(map);

  document.querySelectorAll("[data-basemap]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-basemap");
      if (!basemaps[key] || basemaps[key] === activeBasemap) return;
      map.removeLayer(activeBasemap);
      activeBasemap = basemaps[key];
      activeBasemap.addTo(map);
      if (el.rpgOverlayToggle.checked) rpgOverlay.bringToFront();
      if (el.cadastreToggle.checked) cadastreOverlay.bringToFront();
      document.querySelectorAll("[data-basemap]").forEach((b) => b.classList.toggle("is-active", b === btn));
    });
  });

  el.rpgOverlayToggle.addEventListener("change", () => {
    if (el.rpgOverlayToggle.checked) {
      rpgOverlay.addTo(map);
      rpgOverlay.bringToFront();
    } else {
      map.removeLayer(rpgOverlay);
    }
  });

  el.cadastreToggle.addEventListener("change", () => {
    if (el.cadastreToggle.checked) {
      cadastreOverlay.addTo(map);
      cadastreOverlay.bringToFront();
    } else {
      map.removeLayer(cadastreOverlay);
    }
  });

  // =========================================================================
  // Geometry Helpers (WGS84 geodesic area in hectares)
  // =========================================================================
  function polygonAreaHa(latlngs) {
    if (!latlngs || latlngs.length < 3) return 0;
    const R = 6378137;
    const rad = Math.PI / 180;
    let area = 0;
    for (let i = 0; i < latlngs.length; i++) {
      const p1 = latlngs[i];
      const p2 = latlngs[(i + 1) % latlngs.length];
      area += (p2.lng - p1.lng) * rad * (2 + Math.sin(p1.lat * rad) + Math.sin(p2.lat * rad));
    }
    return Math.abs((area * R * R) / 2) / 10000;
  }

  function showError(msg) {
    if (!msg) {
      el.errorBanner.hidden = true;
      el.errorBanner.textContent = "";
      return;
    }
    el.errorBanner.textContent = msg;
    el.errorBanner.hidden = false;
  }

  // =========================================================================
  // Polygon Drawing Mode
  // =========================================================================
  function clearDrawPreview() {
    drawVertexMarkers.forEach((m) => map.removeLayer(m));
    drawVertexMarkers = [];
    if (drawPolyline) { map.removeLayer(drawPolyline); drawPolyline = null; }
    if (drawPreviewLine) { map.removeLayer(drawPreviewLine); drawPreviewLine = null; }
    if (drawPreviewPoly) { map.removeLayer(drawPreviewPoly); drawPreviewPoly = null; }
  }

  function stopDrawing() {
    isDrawing = false;
    drawPoints = [];
    clearDrawPreview();
    document.getElementById("map").classList.remove("is-drawing");
    el.selectZoneBtn.classList.remove("is-active");
    el.drawBanner.hidden = true;
    el.drawLiveDims.hidden = true;
    el.undoDrawBtn.hidden = true;
  }

  function startDrawing() {
    clearZoneSelection();
    isDrawing = true;
    drawPoints = [];
    document.getElementById("map").classList.add("is-drawing");
    el.selectZoneBtn.classList.add("is-active");
    el.drawBannerText.textContent = t("selectHint");
    el.drawBanner.hidden = false;
    el.mapHint.hidden = true;
    showError(null);
  }

  function updateDrawPreview(hoverLatLng) {
    if (drawPolyline) map.removeLayer(drawPolyline);
    if (drawPreviewLine) map.removeLayer(drawPreviewLine);
    if (drawPreviewPoly) map.removeLayer(drawPreviewPoly);

    if (drawPoints.length >= 2) {
      drawPolyline = L.polyline(drawPoints, { color: "#ebb41c", weight: 2.5 }).addTo(map);
    }
    if (hoverLatLng && drawPoints.length >= 1) {
      drawPreviewLine = L.polyline([drawPoints[drawPoints.length - 1], hoverLatLng], {
        color: "#ebb41c",
        weight: 2,
        dashArray: "5,6",
      }).addTo(map);
    }
    const ring = hoverLatLng && drawPoints.length >= 2 ? [...drawPoints, hoverLatLng] : drawPoints;
    if (ring.length >= 3) {
      drawPreviewPoly = L.polygon(ring, {
        color: "#ebb41c",
        weight: 1,
        fillColor: "#ebb41c",
        fillOpacity: 0.16,
      }).addTo(map);
      const ha = polygonAreaHa(ring);
      el.drawLiveDims.textContent = `${ha.toFixed(1)} ha`;
      el.drawLiveDims.classList.toggle("is-warn", ha > MAX_SCAN_AREA_HA);
      el.drawLiveDims.hidden = false;
    } else {
      el.drawLiveDims.hidden = true;
    }
    el.undoDrawBtn.hidden = drawPoints.length === 0;
    el.drawBannerText.textContent = drawPoints.length >= 3 ? t("closeLoopHint") : t("selectHint");
  }

  function finishDrawnPolygon(latlngs) {
    const ha = polygonAreaHa(latlngs);
    stopDrawing();
    if (ha < MIN_SCAN_AREA_HA || ha > MAX_SCAN_AREA_HA) {
      showError(`Zone area (${ha.toFixed(2)} ha) must be between ${MIN_SCAN_AREA_HA} ha and ${MAX_SCAN_AREA_HA} ha.`);
      return;
    }
    const coords = latlngs.map((ll) => [Number(ll.lng.toFixed(6)), Number(ll.lat.toFixed(6))]);
    coords.push(coords[0]);
    setTargetZone({ type: "Polygon", coordinates: [coords] }, latlngs, ha);
    runZoneScan();
  }

  function setTargetZone(geojson, latlngs, ha) {
    if (zoneLayer) map.removeLayer(zoneLayer);
    selectedZoneGeoJSON = geojson;
    zoneLayer = L.polygon(latlngs, {
      color: "#ebb41c",
      weight: 2.5,
      dashArray: "6,5",
      fillColor: "#ebb41c",
      fillOpacity: 0.08,
    }).addTo(map);
    el.zoneAreaBadge.textContent = `${ha.toFixed(1)} ha`;
    el.zoneAreaWrap.hidden = false;
    el.scanZoneBtn.disabled = false;
    el.mapHint.hidden = true;
  }

  function clearZoneSelection() {
    if (zoneLayer) { map.removeLayer(zoneLayer); zoneLayer = null; }
    if (parcelsGeoLayer) { map.removeLayer(parcelsGeoLayer); parcelsGeoLayer = null; }
    parcelLayerById.clear();
    selectedZoneGeoJSON = null;
    scannedParcels = [];
    selectedParcel = null;
    currentPlan = null;
    el.zoneAreaWrap.hidden = true;
    el.scanZoneBtn.disabled = true;
    el.parcelsSection.hidden = true;
    el.parcelConfigSection.hidden = true;
    el.resultsSection.hidden = true;
    el.progressCard.hidden = true;
    showError(null);
  }

  map.on("click", (e) => {
    if (!isDrawing) return;
    // Close loop if clicking near first vertex with >= 3 points
    if (drawPoints.length >= 3) {
      const p0 = map.latLngToContainerPoint(drawPoints[0]);
      const pClick = map.latLngToContainerPoint(e.latlng);
      if (p0.distanceTo(pClick) <= 16) {
        finishDrawnPolygon(drawPoints);
        return;
      }
    }
    drawPoints.push(e.latlng);
    const isFirst = drawPoints.length === 1;
    const marker = L.circleMarker(e.latlng, {
      radius: isFirst ? 7 : 5,
      color: "#333132",
      weight: 2,
      fillColor: isFirst ? "#16a34a" : "#ebb41c",
      fillOpacity: 1,
    }).addTo(map);
    if (isFirst) {
      marker.on("click", (ev) => {
        L.DomEvent.stopPropagation(ev);
        if (isDrawing && drawPoints.length >= 3) {
          finishDrawnPolygon(drawPoints);
        }
      });
    }
    drawVertexMarkers.push(marker);
    updateDrawPreview(null);
  });

  map.on("mousemove", (e) => {
    if (isDrawing && drawPoints.length > 0) updateDrawPreview(e.latlng);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isDrawing) stopDrawing();
  });

  el.selectZoneBtn.addEventListener("click", () => (isDrawing ? stopDrawing() : startDrawing()));
  el.cancelDrawBtn.addEventListener("click", stopDrawing);
  el.undoDrawBtn.addEventListener("click", () => {
    if (!drawPoints.length) return;
    drawPoints.pop();
    const m = drawVertexMarkers.pop();
    if (m) map.removeLayer(m);
    updateDrawPreview(null);
  });
  el.clearZoneBtn.addEventListener("click", clearZoneSelection);

  // =========================================================================
  // Address Search (French BAN) & Agricultural Presets
  // =========================================================================
  async function runAddressSearch() {
    const q = el.addressInput.value.trim();
    if (q.length < 2) { el.searchResults.hidden = true; return; }
    try {
      const r = await fetch(`https://api-adresse.data.gouv.fr/search/?q=${encodeURIComponent(q)}&limit=5`);
      const data = await r.json();
      el.searchResults.innerHTML = "";
      (data.features || []).forEach((feat) => {
        const li = document.createElement("li");
        const [lon, lat] = feat.geometry.coordinates;
        li.innerHTML = `<strong>${feat.properties.label}</strong><small>${feat.properties.context || ""}</small>`;
        li.addEventListener("click", () => {
          map.setView([lat, lon], 15);
          el.addressInput.value = feat.properties.label;
          el.searchResults.hidden = true;
        });
        el.searchResults.appendChild(li);
      });
      el.searchResults.hidden = el.searchResults.children.length === 0;
    } catch {
      el.searchResults.hidden = true;
    }
  }

  let searchTimer = null;
  el.addressInput.addEventListener("input", () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(runAddressSearch, 260);
  });
  el.searchBtn.addEventListener("click", runAddressSearch);
  document.addEventListener("click", (e) => {
    if (!el.searchResults.contains(e.target) && e.target !== el.addressInput) {
      el.searchResults.hidden = true;
    }
  });

  document.querySelectorAll("[data-preset]").forEach((chip) => {
    chip.addEventListener("click", () => {
      const p = PRESETS[chip.getAttribute("data-preset")];
      if (!p) return;
      stopDrawing();
      const [[s, w], [n, e]] = p.bounds;
      const latlngs = [L.latLng(s, w), L.latLng(s, e), L.latLng(n, e), L.latLng(n, w)];
      const coords = [[w, s], [e, s], [e, n], [w, n], [w, s]];
      map.fitBounds(p.bounds, { padding: [32, 32] });
      setTargetZone({ type: "Polygon", coordinates: [coords] }, latlngs, polygonAreaHa(latlngs));
      runZoneScan();
    });
  });

  // =========================================================================
  // API Integration: Health, Crops, Scan, Analyze, Poll, Patch, Events
  // =========================================================================
  async function checkHealthAndLoadCrops() {
    try {
      const [hRes, cRes] = await Promise.all([
        fetch(`${API_BASE}/v1/health`),
        fetch(`${API_BASE}/v1/crops`),
      ]);
      if (!hRes.ok || !cRes.ok) throw new Error("API error");
      const cropsData = await cRes.json();
      cropsCatalog = cropsData.crops || [];
      cropsByKey = {};
      cropsCatalog.forEach((c) => { cropsByKey[c.key] = c; });
      populateCropSelector();

      el.apiStatusPill.classList.remove("sp-status-pill--checking", "sp-status-pill--offline");
      el.apiStatusPill.classList.add("sp-status-pill--online");
      el.apiStatusText.textContent = t("apiOnline");
    } catch {
      el.apiStatusPill.classList.remove("sp-status-pill--checking", "sp-status-pill--online");
      el.apiStatusPill.classList.add("sp-status-pill--offline");
      el.apiStatusText.textContent = t("apiOffline");
    }
  }

  function cropDisplayName(key) {
    const c = cropsByKey[key];
    if (!c) return key || "—";
    return currentLang === "fr" ? c.label_fr : c.label_en;
  }

  function populateCropSelector(selectedKey) {
    if (!cropsCatalog.length) return;
    const prev = selectedKey || el.cropSelect.value || "mais_grain";
    el.cropSelect.innerHTML = "";
    cropsCatalog.forEach((c) => {
      const opt = document.createElement("option");
      opt.value = c.key;
      opt.textContent = `${currentLang === "fr" ? c.label_fr : c.label_en} (${c.key})`;
      el.cropSelect.appendChild(opt);
    });
    if (cropsByKey[prev]) el.cropSelect.value = prev;
  }

  function getParcelColor(parcel) {
    const c = parcel.suggested_crop_type ? cropsByKey[parcel.suggested_crop_type] : null;
    return FAMILY_COLORS[c ? c.family : "unknown"] || FAMILY_COLORS.unknown;
  }

  async function runZoneScan() {
    if (!selectedZoneGeoJSON) return;
    showError(null);
    el.scanZoneBtn.disabled = true;
    el.scanZoneBtnLabel.textContent = t("scanningBtn");
    try {
      const resp = await fetch(`${API_BASE}/v1/zones/scan`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ geometry: selectedZoneGeoJSON, max_parcels: 100 }),
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.detail || `HTTP ${resp.status}`);

      scannedParcels = data.parcels || [];
      el.rpgSourceBadge.textContent = (data.source || "IGN RPG").replace("ign_wfs:", "");
      el.parcelsCountLabel.textContent = `${scannedParcels.length} ${t("parcelsDetected")}`;
      el.parcelsSection.hidden = false;

      renderParcelsOnMap();
      renderParcelList();

      if (scannedParcels.length > 0) {
        selectParcel(scannedParcels[0]);
      } else {
        showError(t("noParcelsFound"));
      }
    } catch (err) {
      showError(err.message || String(err));
    } finally {
      el.scanZoneBtn.disabled = !selectedZoneGeoJSON;
      el.scanZoneBtnLabel.textContent = t("scanZoneBtn");
    }
  }

  el.scanZoneBtn.addEventListener("click", runZoneScan);

  function renderParcelsOnMap() {
    if (parcelsGeoLayer) map.removeLayer(parcelsGeoLayer);
    parcelLayerById.clear();

    const fc = {
      type: "FeatureCollection",
      features: scannedParcels.map((p) => ({
        type: "Feature",
        properties: { parcel_id: p.parcel_id },
        geometry: p.geometry,
      })),
    };

    parcelsGeoLayer = L.geoJSON(fc, {
      style: (feat) => {
        const p = scannedParcels.find((x) => x.parcel_id === feat.properties.parcel_id);
        const col = getParcelColor(p);
        const isSel = selectedParcel && selectedParcel.parcel_id === p.parcel_id;
        return {
          color: isSel ? "#1f1d1e" : col,
          weight: isSel ? 3 : 1.8,
          fillColor: col,
          fillOpacity: isSel ? 0.42 : 0.24,
        };
      },
      onEachFeature: (feat, layer) => {
        const p = scannedParcels.find((x) => x.parcel_id === feat.properties.parcel_id);
        parcelLayerById.set(p.parcel_id, layer);
        layer.bindTooltip(
          `<strong>${p.parcel_id}</strong> · ${p.area_ha} ha${p.rpg_code ? ` · RPG ${p.rpg_code}` : ""}`,
          { sticky: true }
        );
        layer.on("click", (ev) => {
          L.DomEvent.stopPropagation(ev);
          selectParcel(p);
        });
      },
    }).addTo(map);
  }

  function renderParcelList() {
    el.parcelList.innerHTML = "";
    scannedParcels.forEach((p) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `ci-parcel-card${selectedParcel && selectedParcel.parcel_id === p.parcel_id ? " is-selected" : ""}`;
      const sugLabel = p.suggested_crop_type ? cropDisplayName(p.suggested_crop_type) : (p.rpg_code || "—");
      btn.innerHTML = `
        <div class="ci-parcel-card__left">
          <span class="ci-parcel-card__title">${p.parcel_id}${p.bio ? " · BIO" : ""}</span>
          <span class="ci-parcel-card__sub">RPG ${p.rpg_code || "N/A"} → ${sugLabel}</span>
        </div>
        <span class="ci-parcel-card__area">${p.area_ha.toFixed(2)} ha</span>
      `;
      btn.addEventListener("click", () => selectParcel(p));
      el.parcelList.appendChild(btn);
    });
  }

  function selectParcel(parcel) {
    selectedParcel = parcel;
    currentPlan = null;
    el.resultsSection.hidden = true;
    el.recomputeBtn.hidden = true;
    el.progressCard.hidden = true;
    el.parcelConfigSection.hidden = false;
    el.selectedParcelBadge.textContent = `${parcel.area_ha.toFixed(2)} ha`;
    el.selectedParcelMeta.innerHTML = `
      <span><strong>ID:</strong> ${parcel.parcel_id}</span>
      <span><strong>RPG:</strong> ${parcel.rpg_code || "—"}</span>
      <span><strong>GPS:</strong> ${parcel.centroid.lat.toFixed(4)}, ${parcel.centroid.lon.toFixed(4)}</span>
    `;

    // Pre-fill crop selector with RPG suggestion (user can freely override!)
    const initialCrop = parcel.suggested_crop_type || "mais_grain";
    populateCropSelector(initialCrop);
    applyCropDefaultsToPlaceholders(initialCrop);

    // Highlight on map & list
    renderParcelList();
    if (parcelsGeoLayer) {
      parcelsGeoLayer.eachLayer((layer) => {
        const pid = layer.feature.properties.parcel_id;
        const p = scannedParcels.find((x) => x.parcel_id === pid);
        const col = getParcelColor(p);
        const isSel = pid === parcel.parcel_id;
        layer.setStyle({
          color: isSel ? "#1f1d1e" : col,
          weight: isSel ? 3 : 1.8,
          fillColor: col,
          fillOpacity: isSel ? 0.45 : 0.22,
        });
        if (isSel) layer.bringToFront();
      });
    }
    const targetLayer = parcelLayerById.get(parcel.parcel_id);
    if (targetLayer) map.fitBounds(targetLayer.getBounds(), { padding: [50, 50], maxZoom: 16 });
  }

  function applyCropDefaultsToPlaceholders(cropKey) {
    const c = cropsByKey[cropKey];
    if (!c) return;
    el.efficiencyInput.placeholder = String(Math.round(c.default_efficiency * 100));
    el.wettedFractionInput.placeholder = String(Math.round(c.wetted_fraction * 100));
  }

  el.cropSelect.addEventListener("change", () => applyCropDefaultsToPlaceholders(el.cropSelect.value));

  function buildConfigPayload() {
    const cfg = { crop_type: el.cropSelect.value };
    if (el.soilAwcInput.value) {
      cfg.soil_awc_mm_per_m = Number(el.soilAwcInput.value);
    } else if (el.soilTextureSelect.value) {
      cfg.soil_texture = el.soilTextureSelect.value;
    }
    if (el.sowingDateInput.value) cfg.sowing_date = el.sowingDateInput.value;
    if (el.efficiencyInput.value) cfg.irrigation_efficiency = Number(el.efficiencyInput.value) / 100;
    if (el.wettedFractionInput.value) cfg.wetted_fraction = Number(el.wettedFractionInput.value) / 100;
    if (el.maxDoseInput.value) cfg.max_dose_mm = Number(el.maxDoseInput.value);
    cfg.inter_row_grass_cover = Boolean(el.interRowGrassInput.checked);
    return cfg;
  }

  async function runParcelAnalysis() {
    if (!selectedParcel) return;
    if (activePollTimer) clearTimeout(activePollTimer);
    showError(null);

    el.analyzeBtn.disabled = true;
    el.analyzeBtnLabel.textContent = t("analyzingBtn");
    el.progressCard.hidden = false;
    el.progressStage.textContent = "Pending…";
    el.progressPct.textContent = "5%";
    el.progressFill.style.width = "5%";
    el.progressMsg.textContent = "Spawning Modal geospatial worker…";

    const cfg = buildConfigPayload();
    const horizon = Number(el.horizonSelect.value) || 7;

    try {
      const resp = await fetch(`${API_BASE}/v1/parcels/${encodeURIComponent(selectedParcel.parcel_id)}/analyze`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          crop_type: cfg.crop_type,
          geometry: selectedParcel.geometry,
          rpg_code: selectedParcel.rpg_code,
          area_ha: selectedParcel.area_ha,
          config: cfg,
          horizon_days: horizon,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.detail || `HTTP ${resp.status}`);
      pollJob(data.job_id);
    } catch (err) {
      showError(err.message || String(err));
      el.analyzeBtn.disabled = false;
      el.analyzeBtnLabel.textContent = t("analyzeBtn");
      el.progressCard.hidden = true;
    }
  }

  async function pollJob(jobId) {
    try {
      const resp = await fetch(`${API_BASE}/v1/jobs/${encodeURIComponent(jobId)}`);
      const jb = await resp.json();
      if (!resp.ok) throw new Error(jb.detail || `HTTP ${resp.status}`);

      el.progressStage.textContent = jb.stage || jb.status;
      el.progressPct.textContent = `${jb.progress || 0}%`;
      el.progressFill.style.width = `${jb.progress || 0}%`;
      el.progressMsg.textContent = jb.message || "";

      if (jb.status === "completed" && jb.result) {
        el.analyzeBtn.disabled = false;
        el.analyzeBtnLabel.textContent = t("analyzeBtn");
        el.progressCard.hidden = true;
        el.recomputeBtn.hidden = false;
        currentPlan = jb.result;
        renderPlan(currentPlan);
        return;
      }
      if (jb.status === "failed") {
        throw new Error(jb.error || "Analysis failed.");
      }
      activePollTimer = setTimeout(() => pollJob(jobId), 1800);
    } catch (err) {
      showError(err.message || String(err));
      el.analyzeBtn.disabled = false;
      el.analyzeBtnLabel.textContent = t("analyzeBtn");
      el.progressCard.hidden = true;
    }
  }

  async function recomputeConfig() {
    if (!selectedParcel || !currentPlan) return;
    showError(null);
    el.recomputeBtn.disabled = true;
    const cfg = buildConfigPayload();
    cfg.horizon_days = Number(el.horizonSelect.value) || 7;
    try {
      const resp = await fetch(`${API_BASE}/v1/parcels/${encodeURIComponent(selectedParcel.parcel_id)}/config`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cfg),
      });
      const plan = await resp.json();
      if (!resp.ok) throw new Error(plan.detail || `HTTP ${resp.status}`);
      currentPlan = plan;
      renderPlan(currentPlan);
    } catch (err) {
      showError(err.message || String(err));
    } finally {
      el.recomputeBtn.disabled = false;
    }
  }

  async function recordFieldEvent() {
    if (!selectedParcel || !currentPlan) return;
    const day = el.eventDateInput.value || currentPlan.reference_date;
    const amount = Number(el.eventAmountInput.value);
    if (!Number.isFinite(amount) || amount < 0) return;

    showError(null);
    el.recordEventBtn.disabled = true;
    try {
      const resp = await fetch(`${API_BASE}/v1/parcels/${encodeURIComponent(selectedParcel.parcel_id)}/events`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          day,
          event_type: el.eventTypeSelect.value,
          amount_mm: amount,
        }),
      });
      const plan = await resp.json();
      if (!resp.ok) throw new Error(plan.detail || `HTTP ${resp.status}`);
      currentPlan = plan;
      renderPlan(currentPlan);
    } catch (err) {
      showError(err.message || String(err));
    } finally {
      el.recordEventBtn.disabled = false;
    }
  }

  el.analyzeBtn.addEventListener("click", runParcelAnalysis);
  el.recomputeBtn.addEventListener("click", recomputeConfig);
  el.recordEventBtn.addEventListener("click", recordFieldEvent);

  // =========================================================================
  // Render Irrigation Plan, SVG Water Balance Chart, Spectral Strip & Events
  // =========================================================================
  function renderPlan(plan) {
    el.resultsSection.hidden = false;
    const rec = plan.recommendation;
    const conf = plan.confidence;
    const ws = plan.weather_summary;

    // Status Banner
    const statusMap = {
      optimal: t("statusOptimal"),
      watch: t("statusWatch"),
      irrigate_soon: t("statusSoon"),
      irrigate_now: t("statusNow"),
    };
    el.statusBanner.className = `ci-status-card ci-status-card--${rec.status}`;
    el.statusBadge.textContent = statusMap[rec.status] || rec.status;
    el.statusDate.textContent = rec.recommended_date ? rec.recommended_date : t("noIrrigationNeeded");
    el.statusReason.textContent = rec.reason;

    // KPIs
    el.kpiDose.textContent = rec.needs_irrigation ? `${rec.gross_dose_mm.toFixed(1)} mm` : "0 mm";
    el.kpiVolume.textContent = `${rec.gross_volume_m3_per_ha.toFixed(0)} m³/ha (η=${Math.round(rec.efficiency_used * 100)}%)`;
    el.kpiDepletion.textContent = `${rec.current_depletion_mm.toFixed(1)} mm`;
    el.kpiRawTaw.textContent = `RAW ${rec.current_raw_mm.toFixed(0)} / TAW ${rec.current_taw_mm.toFixed(0)} mm`;

    const refStep = plan.daily_series.find((s) => s.day === plan.reference_date) || plan.daily_series[0];
    el.kpiKcKs.textContent = refStep ? `${refStep.kc.toFixed(2)} / ${refStep.ks.toFixed(2)}` : "—";
    el.kpiRootDepth.textContent = refStep ? `Zr: ${refStep.root_depth_m.toFixed(2)} m · ETc: ${refStep.etc_mm.toFixed(1)} mm/d` : "";

    el.kpiConfidence.textContent = `${conf.score}/100`;
    el.kpiConfLevel.textContent = `${conf.level.toUpperCase()} · S2 ${conf.sentinel_age_days != null ? `${conf.sentinel_age_days}d` : "GDD"}`;

    // Water balance SVG chart
    renderBalanceChart(plan.daily_series, plan.reference_date);

    // Sentinel-2 spectral indices
    const sp = plan.latest_spectral;
    el.spectralDateBadge.textContent = sp
      ? `${sp.acquisition_date} · ${Math.round(sp.valid_pixel_ratio * 100)}% clear`
      : "GDD fallback";
    el.spectralGrid.innerHTML = "";
    ["ndvi", "osavi", "ndre", "ndmi", "ndwi"].forEach((idxKey) => {
      const stat = sp && sp[idxKey];
      const div = document.createElement("div");
      div.className = "ci-idx-tile";
      div.innerHTML = `
        <span class="ci-idx-tile__name">${idxKey.toUpperCase()}</span>
        <span class="ci-idx-tile__val">${stat ? stat.median.toFixed(2) : "—"}</span>
      `;
      el.spectralGrid.appendChild(div);
    });

    // Weather & meta strip
    el.weatherMetaStrip.innerHTML = `
      <span><strong>Weather:</strong> ${ws.source.replace("open_meteo_", "")} (${ws.grid_cell})</span>
      <span><strong>7d Rain:</strong> ${ws.forecast_rain_7d_mm} mm</span>
      <span><strong>7d ET0:</strong> ${ws.forecast_et0_7d_mm} mm</span>
      ${ws.mean_vpd_kpa_7d != null ? `<span><strong>VPD:</strong> ${ws.mean_vpd_kpa_7d} kPa</span>` : ""}
    `;

    // Confidence warnings
    el.confidenceWarnings.innerHTML = "";
    if (conf.warnings && conf.warnings.length) {
      conf.warnings.forEach((w) => {
        const li = document.createElement("li");
        li.textContent = w;
        el.confidenceWarnings.appendChild(li);
      });
      el.confidenceWarnings.hidden = false;
    } else {
      el.confidenceWarnings.hidden = true;
    }

    // Event logger default date & recorded events list
    if (!el.eventDateInput.value) el.eventDateInput.value = plan.reference_date;
    el.recordedEventsList.innerHTML = "";
    (plan.events || []).forEach((ev) => {
      const row = document.createElement("div");
      row.className = "ci-event-pill";
      row.innerHTML = `<span>${ev.day} · ${ev.event_type === "irrigation" ? t("eventIrr") : t("eventRain")}</span><strong>+${ev.amount_mm} mm</strong>`;
      el.recordedEventsList.appendChild(row);
    });
  }

  function renderBalanceChart(series, refDate) {
    if (!series || !series.length) {
      el.balanceChart.innerHTML = "";
      return;
    }
    const W = 380;
    const H = 155;
    const padL = 32;
    const padR = 10;
    const padT = 12;
    const padB = 22;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const maxY = Math.max(
      ...series.map((s) => Math.max(s.taw_mm, s.depletion_mm, s.trigger_depletion_mm)),
      40
    );
    const maxWater = Math.max(...series.map((s) => s.effective_rain_mm + s.applied_irrigation_mm), 20);
    const xAt = (i) => padL + (series.length > 1 ? (i / (series.length - 1)) * plotW : plotW / 2);
    const yAt = (v) => padT + plotH - (Math.min(Math.max(v, 0), maxY) / maxY) * plotH;

    const drPoints = series.map((s, i) => `${xAt(i).toFixed(1)},${yAt(s.depletion_mm).toFixed(1)}`).join(" ");
    const trigPoints = series.map((s, i) => `${xAt(i).toFixed(1)},${yAt(s.trigger_depletion_mm).toFixed(1)}`).join(" ");
    const rawPoints = series.map((s, i) => `${xAt(i).toFixed(1)},${yAt(s.raw_mm).toFixed(1)}`).join(" ");

    const refIdx = series.findIndex((s) => s.day === refDate);
    const refX = refIdx >= 0 ? xAt(refIdx) : null;

    const bars = series
      .map((s, i) => {
        const w = s.effective_rain_mm + s.applied_irrigation_mm;
        if (w <= 0.2) return "";
        const bh = Math.max(3, (w / maxWater) * (plotH * 0.35));
        const bx = xAt(i) - 3;
        const by = padT + plotH - bh;
        return `<rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="6" height="${bh.toFixed(1)}" rx="1.5" fill="#16a34a" opacity="0.72"><title>${s.day}: +${w.toFixed(1)} mm</title></rect>`;
      })
      .join("");

    const firstLabel = series[0].day.slice(5);
    const midLabel = refDate ? refDate.slice(5) : "";
    const lastLabel = series[series.length - 1].day.slice(5);

    el.balanceChart.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="FAO-56 soil water depletion chart">
        ${refX != null ? `<rect x="${refX.toFixed(1)}" y="${padT}" width="${(padL + plotW - refX).toFixed(1)}" height="${plotH}" fill="#f5f5f4" />` : ""}
        <line x1="${padL}" y1="${padT}" x2="${padL + plotW}" y2="${padT}" stroke="#e7e5e4" stroke-dasharray="2,3" />
        <line x1="${padL}" y1="${padT + plotH / 2}" x2="${padL + plotW}" y2="${padT + plotH / 2}" stroke="#e7e5e4" stroke-dasharray="2,3" />
        <line x1="${padL}" y1="${padT + plotH}" x2="${padL + plotW}" y2="${padT + plotH}" stroke="#d6d3d1" />
        ${bars}
        <polyline fill="none" stroke="#9ca3af" stroke-width="1.2" stroke-dasharray="3,3" points="${rawPoints}" />
        <polyline fill="none" stroke="#ebb41c" stroke-width="1.8" stroke-dasharray="4,3" points="${trigPoints}" />
        <polyline fill="none" stroke="#2563eb" stroke-width="2.4" stroke-linejoin="round" points="${drPoints}" />
        ${refX != null ? `<line x1="${refX.toFixed(1)}" y1="${padT}" x2="${refX.toFixed(1)}" y2="${padT + plotH}" stroke="#333132" stroke-width="1" stroke-dasharray="2,2" />` : ""}
        <text x="${padL - 4}" y="${padT + 8}" text-anchor="end" font-size="9" fill="#6b686a">${Math.round(maxY)}</text>
        <text x="${padL - 4}" y="${padT + plotH}" text-anchor="end" font-size="9" fill="#6b686a">0</text>
        <text x="${padL}" y="${H - 6}" text-anchor="start" font-size="9" fill="#6b686a">${firstLabel}</text>
        ${refX != null ? `<text x="${refX.toFixed(1)}" y="${H - 6}" text-anchor="middle" font-size="9" font-weight="700" fill="#333132">${midLabel}</text>` : ""}
        <text x="${padL + plotW}" y="${H - 6}" text-anchor="end" font-size="9" fill="#6b686a">${lastLabel}</text>
      </svg>
    `;
  }

  // =========================================================================
  // Exports (JSON & CSV)
  // =========================================================================
  function downloadFile(content, filename, mime) {
    const blob = new Blob([content], { type: mime });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  el.exportJsonBtn.addEventListener("click", () => {
    if (!currentPlan) return;
    downloadFile(
      JSON.stringify(currentPlan, null, 2),
      `irrigation-plan-${currentPlan.parcel_id}.json`,
      "application/json"
    );
  });

  el.exportCsvBtn.addEventListener("click", () => {
    if (!currentPlan) return;
    const cols = [
      "day", "is_forecast", "ndvi", "kc", "et0_mm", "etc_mm", "ks",
      "root_depth_m", "taw_mm", "raw_mm", "trigger_depletion_mm",
      "precipitation_mm", "effective_rain_mm", "applied_irrigation_mm", "depletion_mm",
    ];
    const rows = [
      cols.join(","),
      ...currentPlan.daily_series.map((s) => cols.map((k) => s[k]).join(",")),
    ];
    downloadFile(rows.join("\n"), `irrigation-plan-${currentPlan.parcel_id}.csv`, "text/csv");
  });

  // =========================================================================
  // Bootstrap
  // =========================================================================
  initHeaderControls();
  applyTranslations();
  checkHealthAndLoadCrops();
})();
