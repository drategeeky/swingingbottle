(() => {
  // =========================================================================
  // Configuration
  // =========================================================================
  const DEFAULT_API_BASE = "https://dratesammy--parking-prospector-api.us-east.modal.run";
  const urlParams = new URLSearchParams(window.location.search);
  const API_BASE = (urlParams.get("api") || DEFAULT_API_BASE).replace(/\/+$/, "");

  const MAX_ZONE_AREA_M2 = 600_000;
  const MIN_ZONE_AREA_M2 = 100;

  // Commercial retail park demo zones in France (large outdoor car parks)
  const PRESETS = {
    blagnac: {
      center: [43.6458, 1.3742],
      zoom: 16,
      bounds: [
        [43.6430, 1.3700],
        [43.6485, 1.3785],
      ],
    },
    labege: {
      center: [43.5425, 1.5125],
      zoom: 16,
      bounds: [
        [43.5398, 1.5082],
        [43.5452, 1.5168],
      ],
    },
    venissieux: {
      center: [45.7165, 4.8805],
      zoom: 16,
      bounds: [
        [45.7140, 4.8768],
        [45.7190, 4.8842],
      ],
    },
    merignac: {
      center: [44.8325, -0.6650],
      zoom: 16,
      bounds: [
        [44.8298, -0.6692],
        [44.8352, -0.6608],
      ],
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
        "Draw a zone anywhere in France to detect outdoor car parks, check Loi APER / Loi Huwart solar canopy obligations (≥1,500 m²), measure tree shading on GPU, and score PV yield.",
      apiChecking: "Connecting…",
      apiOnline: "Modal GPU Ready",
      apiOffline: "API Unreachable",
      searchLabel: "Search a French address, retail park or city",
      searchPlaceholder: "e.g. Blagnac, Labège, Mérignac Soleil…",
      quickZones: "Quick commercial park demo zones:",
      zoneLabel: "1. Target Zone (EPSG:4326)",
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
      analyzeBtn: "Detect Car Parks & Score PV",
      analyzingBtn: "Analyzing on Modal GPU…",
      resultsHeading: "2. Car Park Prospection Results",
      kpiYield: "Annual Yield",
      kpiCanopyArea: "Canopy PV Area",
      kpiParkings: "Car Parks",
      kpiCo2: "CO₂ Avoided",
      filterAll: "All",
      filterHuwart: "Loi Huwart (≥1,500 m²)",
      filter2026: "2026 (≥10,000 m²)",
      filterMinScore: "Min score:",
      mapOrtho: "IGN Ortho 20cm",
      mapPlan: "IGN Plan",
      mapCadastre: "Cadastre",
      legendTitle: "Canopy Score (/100)",
      mapHint: "Click Draw Polygon, place points on the map, and click the first point to close the loop.",
      stageQueued: "Queued on Modal",
      stageStarting: "Warming GPU worker",
      stageAcquisition: "IGN + OSM Acquisition",
      stageGeometry3d: "GPU 3D & Canopy Shading",
      stageSegmentation: "Car Park & Tree AI",
      stageScoring: "pvlib & Loi Huwart Scoring",
      stageCompleted: "Completed",
      noParkings: "No car parks match the current filter.",
      zoneTooLarge: "Zone exceeds the 60 ha (600,000 m²) limit. Draw a smaller polygon.",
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
        "Tracez une zone partout en France pour détecter les parkings extérieurs, vérifier les obligations d'ombrières Loi APER / Loi Huwart (≥ 1 500 m²), mesurer la canopée arborée sur GPU et scorer le potentiel PV.",
      apiChecking: "Connexion…",
      apiOnline: "GPU Modal Prêt",
      apiOffline: "API Hors-ligne",
      searchLabel: "Rechercher une adresse, zone commerciale ou ville",
      searchPlaceholder: "ex. Blagnac, Labège, Mérignac Soleil…",
      quickZones: "Zones commerciales de démo rapides :",
      zoneLabel: "1. Zone cible (EPSG:4326)",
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
      analyzeBtn: "Détecter Parkings & Scorer PV",
      analyzingBtn: "Analyse sur GPU Modal…",
      resultsHeading: "2. Résultats de Prospection Parkings",
      kpiYield: "Production Annuelle",
      kpiCanopyArea: "Surface Ombrières PV",
      kpiParkings: "Parkings Détectés",
      kpiCo2: "CO₂ Évité",
      filterAll: "Tous",
      filterHuwart: "Loi Huwart (≥ 1 500 m²)",
      filter2026: "2026 (≥ 10 000 m²)",
      filterMinScore: "Score min. :",
      mapOrtho: "IGN Ortho 20cm",
      mapPlan: "Plan IGN",
      mapCadastre: "Cadastre",
      legendTitle: "Score Ombrières (/100)",
      mapHint: "Cliquez sur Tracer un polygone, placez vos points, puis cliquez sur le 1er point pour fermer la boucle.",
      stageQueued: "En file sur Modal",
      stageStarting: "Démarrage GPU",
      stageAcquisition: "Acquisition IGN + OSM",
      stageGeometry3d: "3D & Ombrage Ombrières",
      stageSegmentation: "IA Parkings & Arbres",
      stageScoring: "Scoring pvlib & Loi Huwart",
      stageCompleted: "Terminé",
      noParkings: "Aucun parking ne correspond aux filtres sélectionnés.",
      zoneTooLarge: "La zone dépasse la limite de 60 ha (600 000 m²). Tracez un polygone plus petit.",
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

  // Preset commercial park demo zones
  document.querySelectorAll("[data-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = PRESETS[btn.getAttribute("data-preset")];
      if (!p) return;
      stopActiveDraw();
      map.flyTo(p.center, p.zoom, { duration: 0.7 });
      const rect = L.rectangle(p.bounds, drawStyle);
      setZoneLayer(rect);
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
