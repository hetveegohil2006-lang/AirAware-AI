// Global AirMap / Atmospheric Heatmap with Leaflet.js, OpenStreetMap & Live Open-Meteo Telemetry
import { LocationService } from '../services/locationService.js';
import { AtmosphericService } from '../services/atmosphericService.js';
import { showToast } from '../utils/toast.js';
import { showModal } from '../utils/modal.js';
import { escapeHtml } from '../utils/sanitize.js';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

let leafletMap = null;
let currentTileLayer = null;
let cityMarkersLayer = null;
let heatmapCirclesLayer = null;
let searchMarker = null;
let outsideClickListener = null;

let activeTileKey = 'dark';
let heatmapEnabled = true;
let activeAltitudeScale = 1.0;

// Standard OpenStreetMap Tile Layer (No External Key Required)
const OSM_TILE_URL = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
const OSM_ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors';

export function renderAirMap() {
  const { country, city } = LocationService.getCurrentLocation();
  const station = AtmosphericService.activeStation;
  const countries = LocationService.countries;

  return `
    <div class="relative w-full flex-1 flex flex-col bg-surface-container-lowest overflow-hidden">
      <!-- Top Map Control Toolbar -->
      <div class="px-4 md:px-8 py-2.5 bg-surface/90 backdrop-blur-xl border-b border-outline-variant/30 flex flex-wrap items-center justify-between gap-2.5 z-20">
        <div class="flex items-center flex-wrap gap-2">
          <div class="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-surface-container border border-outline-variant/50 text-xs text-on-surface">
            <span class="text-base">${country.flag}</span>
            <select id="map-country-selector" aria-label="Select Country" class="bg-transparent text-on-surface font-semibold cursor-pointer focus:outline-none">
              ${countries.map(c => `
                <option value="${c.code}" class="bg-surface-container text-on-surface" ${c.code === country.code ? 'selected' : ''}>
                  ${c.flag} ${escapeHtml(c.name)}
                </option>
              `).join('')}
            </select>
          </div>

          <div class="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-surface-container border border-outline-variant/50 text-xs text-on-surface">
            <span class="material-symbols-outlined text-primary text-sm">location_city</span>
            <select id="map-city-selector" aria-label="Select City" class="bg-transparent text-on-surface font-semibold cursor-pointer focus:outline-none max-w-[150px] sm:max-w-[200px] truncate">
              ${country.cities.map(c => `
                <option value="${c.id}" class="bg-surface-container text-on-surface" ${c.id === city.id ? 'selected' : ''}>
                  ${escapeHtml(c.name)}
                </option>
              `).join('')}
            </select>
          </div>

          <div class="relative">
            <div class="flex items-center bg-surface-container border border-outline-variant/50 rounded-xl px-2.5 py-1 text-xs">
              <span class="material-symbols-outlined text-outline text-sm mr-1.5">search</span>
              <input type="text" id="map-location-search-input" aria-label="Search global cities or places"
                placeholder="Search cities or places..."
                class="bg-transparent text-on-surface placeholder-outline focus:outline-none w-36 sm:w-48 text-xs" />
              <button id="clear-search-btn" aria-label="Clear search" class="hidden text-outline hover:text-on-surface p-0.5">
                <span class="material-symbols-outlined text-xs">close</span>
              </button>
            </div>

            <div id="search-results-dropdown" class="hidden absolute top-full left-0 mt-1.5 w-72 bg-surface-container border border-outline-variant/60 rounded-xl shadow-2xl p-1.5 z-50 backdrop-blur-2xl max-h-56 overflow-y-auto"></div>
          </div>
        </div>

        <div class="flex items-center flex-wrap gap-2">
          <div class="flex items-center p-1 rounded-xl bg-surface-container-low border border-outline-variant/40 text-xs">
            <button id="tile-dark-btn" class="tile-switch-btn px-2.5 py-1 rounded-lg ${activeTileKey === 'dark' ? 'bg-primary-container text-white font-medium' : 'text-outline hover:text-on-surface'}">
              Dark Map
            </button>
            <button id="tile-std-btn" class="tile-switch-btn px-2.5 py-1 rounded-lg ${activeTileKey === 'standard' ? 'bg-primary-container text-white font-medium' : 'text-outline hover:text-on-surface'}">
              Standard OSM
            </button>
          </div>

          <div class="hidden lg:flex items-center p-1 rounded-xl bg-surface-container-low border border-outline-variant/40 text-xs">
            <button class="altitude-btn px-2.5 py-1 rounded-lg ${activeAltitudeScale === 1.0 ? 'bg-primary-container text-white font-medium' : 'text-outline hover:text-on-surface'}" data-scale="1.0">Surface (0m)</button>
            <button class="altitude-btn px-2.5 py-1 rounded-lg ${activeAltitudeScale === 0.68 ? 'bg-primary-container text-white font-medium' : 'text-outline hover:text-on-surface'}" data-scale="0.68">Mid-Tropo (500m)</button>
            <button class="altitude-btn px-2.5 py-1 rounded-lg ${activeAltitudeScale === 0.38 ? 'bg-primary-container text-white font-medium' : 'text-outline hover:text-on-surface'}" data-scale="0.38">Boundary (1200m)</button>
          </div>

          <button id="toggle-heatmap-btn" class="flex items-center gap-1 px-3 py-1.5 rounded-xl border text-xs transition-all ${heatmapEnabled ? 'bg-primary-container text-white border-primary' : 'bg-surface-container border-primary/40 text-primary'}">
            <span class="material-symbols-outlined text-sm">layers</span>
            <span class="hidden sm:inline">PM2.5 Overlay</span>
          </button>

          <button id="recenter-map-btn" aria-label="Recenter map on selected country" class="p-1.5 rounded-xl bg-surface-container border border-outline-variant/50 text-outline hover:text-on-surface transition-all" title="Recenter on Country">
            <span class="material-symbols-outlined text-base">my_location</span>
          </button>
        </div>
      </div>

      <!-- Main Leaflet Map Viewport -->
      <div class="relative flex-1 w-full min-h-[480px]" style="height: calc(100vh - 12rem);">
        <div id="leaflet-airmap" class="w-full h-full z-10 ${activeTileKey === 'dark' ? 'map-dark-tiles' : ''}" style="background: #0B0F1A;"></div>

        <!-- Data Source Transparency Pill -->
        <div class="absolute top-3 left-3 right-3 sm:right-auto z-20 pointer-events-auto">
          <div id="map-source-pill" class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container/95 border ${station.isLive ? 'border-emerald-500/40 text-emerald-400' : 'border-amber-500/40 text-amber-300'} text-[11px] shadow-xl backdrop-blur-md">
            <span class="w-2 h-2 rounded-full ${station.isLive ? 'bg-emerald-400' : 'bg-amber-400'} animate-pulse shrink-0"></span>
            <span>${station.isLive ? 'LIVE TELEMETRY: Open-Meteo Copernicus CAMS + Simulated Overlay Radius' : 'DEMO DATA: Simulated AQI Telemetry (Syncing / Fallback)'}</span>
          </div>
        </div>

        <!-- Responsive Floating City Telemetry Card (Fixes mobile overflow) -->
        <div id="floating-station-card" class="absolute bottom-4 left-4 right-4 sm:right-auto sm:w-96 z-20 bg-surface-container/95 backdrop-blur-2xl border border-outline-variant/50 rounded-2xl p-4 shadow-2xl transition-all">
          <div class="flex items-center justify-between pb-2 border-b border-outline-variant/30 gap-2">
            <div class="min-w-0">
              <span class="text-[10px] uppercase font-bold text-outline">Selected Atmospheric Node</span>
              <h3 id="overlay-city-name" class="text-sm font-bold text-on-surface flex items-center gap-1.5 truncate">
                <span>${country.flag}</span>
                <span class="truncate">${escapeHtml(city.name)}, ${escapeHtml(city.state || country.name)}</span>
              </h3>
            </div>
            <span id="overlay-aqi-badge" class="shrink-0 px-2.5 py-1 rounded-full text-xs font-bold ${station.aqi <= 50 ? 'bg-emerald-500/20 text-emerald-400' : (station.aqi > 100 ? 'bg-rose-500/20 text-rose-400' : 'bg-amber-500/20 text-amber-400')}">
              AQI ${station.aqi} • ${escapeHtml(station.status)}
            </span>
          </div>

          <div class="grid grid-cols-3 gap-2 text-center text-xs my-3">
            <div class="p-2 rounded-lg bg-surface-container-low">
              <span class="text-[10px] text-outline uppercase">PM2.5</span>
              <div id="overlay-pm25" class="font-bold text-on-surface mt-0.5">${station.metrics.pm25} µg/m³</div>
            </div>
            <div class="p-2 rounded-lg bg-surface-container-low">
              <span class="text-[10px] text-outline uppercase">Temp</span>
              <div id="overlay-temp" class="font-bold text-on-surface mt-0.5">${escapeHtml(station.microclimate.temp)}</div>
            </div>
            <div class="p-2 rounded-lg bg-surface-container-low">
              <span class="text-[10px] text-outline uppercase">Wind</span>
              <div id="overlay-wind" class="font-bold text-on-surface mt-0.5 truncate">${escapeHtml(station.microclimate.windSpeed)}</div>
            </div>
          </div>

          <p id="overlay-advisory" class="text-[11px] text-on-surface-variant leading-relaxed line-clamp-2">
            ${escapeHtml(city.advisory)}
          </p>

          <div class="flex items-center gap-2 mt-3 pt-2 border-t border-outline-variant/30">
            <button id="view-deep-audit-btn" class="flex-1 py-1.5 rounded-lg bg-primary-container text-white text-xs font-semibold hover:brightness-110 transition-all">
              Inspect Node Details
            </button>
            <button id="jump-dashboard-btn" class="py-1.5 px-3 rounded-lg bg-surface-container-high text-xs text-on-surface hover:border-primary/40 border border-outline-variant/30 transition-all">
              Dashboard
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

export async function initAirMap() {
  const mapElement = document.getElementById('leaflet-airmap');
  if (!mapElement) return;

  const { country, city } = LocationService.getCurrentLocation();

  if (leafletMap) {
    leafletMap.remove();
    leafletMap = null;
    currentTileLayer = null;
  }

  leafletMap = L.map('leaflet-airmap', {
    zoomControl: false,
    attributionControl: true
  }).setView(country.center, country.defaultZoom);

  L.control.zoom({ position: 'topright' }).addTo(leafletMap);
  leafletMap.attributionControl.setPosition('bottomright');
  setTileLayer(activeTileKey);

  heatmapCirclesLayer = L.layerGroup().addTo(leafletMap);
  cityMarkersLayer = L.layerGroup().addTo(leafletMap);

  renderCityMarkers(country, city);
  updateOverlayCard(country, city, AtmosphericService.activeStation);

  // Sync live readings for selected city
  AtmosphericService.fetchLiveConditions(city).then((liveStation) => {
    updateOverlayCard(country, city, liveStation);
    const pill = document.getElementById('map-source-pill');
    if (pill && liveStation.isLive) {
      pill.className = 'inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container/95 border border-emerald-500/40 text-emerald-400 text-[11px] shadow-xl backdrop-blur-md';
      pill.innerHTML = '<span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0"></span><span>LIVE TELEMETRY: Open-Meteo Copernicus CAMS + Simulated Dispersion Radius</span>';
    }
  });

  const countrySelector = document.getElementById('map-country-selector');
  if (countrySelector) {
    countrySelector.onchange = () => {
      const newLoc = LocationService.setCountry(countrySelector.value);
      showToast(`AirMap relocated to ${newLoc.country.flag} ${newLoc.country.name}`, 'info');
    };
  }

  const citySelector = document.getElementById('map-city-selector');
  if (citySelector) {
    citySelector.onchange = () => {
      const cur = LocationService.getCurrentLocation();
      const targetCity = cur.country.cities.find(c => c.id === citySelector.value);
      if (targetCity) {
        selectCityOnMap(cur.country, targetCity);
      }
    };
  }

  const tileDarkBtn = document.getElementById('tile-dark-btn');
  const tileStdBtn = document.getElementById('tile-std-btn');
  if (tileDarkBtn && tileStdBtn) {
    tileDarkBtn.onclick = () => {
      activeTileKey = 'dark';
      setTileLayer('dark');
      tileDarkBtn.className = 'tile-switch-btn px-2.5 py-1 rounded-lg bg-primary-container text-white font-medium';
      tileStdBtn.className = 'tile-switch-btn px-2.5 py-1 rounded-lg text-outline hover:text-on-surface';
    };
    tileStdBtn.onclick = () => {
      activeTileKey = 'standard';
      setTileLayer('standard');
      tileStdBtn.className = 'tile-switch-btn px-2.5 py-1 rounded-lg bg-primary-container text-white font-medium';
      tileDarkBtn.className = 'tile-switch-btn px-2.5 py-1 rounded-lg text-outline hover:text-on-surface';
    };
  }

  setupLocationSearch();

  const recenterBtn = document.getElementById('recenter-map-btn');
  if (recenterBtn) {
    recenterBtn.onclick = () => {
      const cur = LocationService.getCurrentLocation();
      leafletMap.flyTo(cur.country.center, cur.country.defaultZoom, { duration: 1 });
    };
  }

  const heatmapBtn = document.getElementById('toggle-heatmap-btn');
  if (heatmapBtn) {
    heatmapBtn.onclick = () => {
      heatmapEnabled = !heatmapEnabled;
      heatmapBtn.className = `flex items-center gap-1 px-3 py-1.5 rounded-xl border text-xs transition-all ${heatmapEnabled ? 'bg-primary-container text-white border-primary' : 'bg-surface-container border-primary/40 text-primary'}`;
      const cur = LocationService.getCurrentLocation();
      renderCityMarkers(cur.country, cur.city);
      showToast(heatmapEnabled ? 'PM2.5 Dispersion Overlay enabled.' : 'PM2.5 Dispersion Overlay hidden.', 'info');
    };
  }

  document.querySelectorAll('.altitude-btn').forEach(btn => {
    btn.onclick = () => {
      activeAltitudeScale = parseFloat(btn.getAttribute('data-scale')) || 1.0;
      document.querySelectorAll('.altitude-btn').forEach(b => {
        b.classList.remove('bg-primary-container', 'text-white', 'font-medium');
        b.classList.add('text-outline');
      });
      btn.classList.add('bg-primary-container', 'text-white', 'font-medium');
      btn.classList.remove('text-outline');
      const cur = LocationService.getCurrentLocation();
      renderCityMarkers(cur.country, cur.city);
      showToast(`Atmospheric altitude shifted: ${btn.innerText}`, 'info');
    };
  });

  const auditBtn = document.getElementById('view-deep-audit-btn');
  if (auditBtn) {
    auditBtn.onclick = () => {
      const cur = LocationService.getCurrentLocation();
      const station = AtmosphericService.activeStation;
      showModal({
        title: `${cur.city.name} Atmospheric Node Telemetry`,
        content: `
          <div class="flex flex-col gap-3">
            <div class="p-2.5 rounded-xl ${station.isLive ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-amber-500/10 border-amber-500/30 text-amber-300'} border text-xs">
              <strong>Source:</strong> ${escapeHtml(station.source)}
            </div>
            <div class="p-3 rounded-xl bg-surface-container-low border border-primary/20 flex items-center justify-between">
              <div>
                <span class="text-xs text-outline uppercase font-semibold">Reference Area</span>
                <div class="text-base font-bold text-on-surface">${escapeHtml(cur.city.station)}</div>
              </div>
              <span class="px-2.5 py-1 rounded-full text-xs font-bold ${station.aqi <= 50 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'}">
                AQI ${station.aqi} • ${escapeHtml(station.status)}
              </span>
            </div>
            <div class="grid grid-cols-2 gap-2 text-xs">
              <div class="p-2.5 rounded bg-surface-container-low"><span class="text-outline">PM10:</span> <strong class="text-on-surface">${station.metrics.pm10} µg/m³</strong></div>
              <div class="p-2.5 rounded bg-surface-container-low"><span class="text-outline">NO₂:</span> <strong class="text-on-surface">${station.metrics.no2} µg/m³</strong></div>
              <div class="p-2.5 rounded bg-surface-container-low"><span class="text-outline">Ozone (O₃):</span> <strong class="text-on-surface">${station.metrics.o3} µg/m³</strong></div>
              <div class="p-2.5 rounded bg-surface-container-low"><span class="text-outline">SO₂:</span> <strong class="text-on-surface">${station.metrics.so2} µg/m³</strong></div>
            </div>
          </div>
        `,
        confirmText: 'Close',
        onConfirm: () => {}
      });
    };
  }

  const jumpDashBtn = document.getElementById('jump-dashboard-btn');
  if (jumpDashBtn) jumpDashBtn.onclick = () => { window.location.hash = '#overview'; };
}

function setTileLayer(mode = 'dark') {
  if (!leafletMap) return;
  activeTileKey = mode;
  const mapElement = document.getElementById('leaflet-airmap');
  if (mapElement) {
    mapElement.classList.toggle('map-dark-tiles', mode === 'dark');
  }
  if (!currentTileLayer) {
    currentTileLayer = L.tileLayer(OSM_TILE_URL, {
      attribution: OSM_ATTRIBUTION,
      maxZoom: 19
    }).addTo(leafletMap);
  }
}

function renderCityMarkers(country, activeCity) {
  if (!leafletMap || !cityMarkersLayer || !heatmapCirclesLayer) return;
  cityMarkersLayer.clearLayers();
  heatmapCirclesLayer.clearLayers();

  country.cities.forEach(city => {
    const scaledAqi = Math.max(8, Math.round(city.aqi * activeAltitudeScale));
    const aqiColor = scaledAqi <= 50 ? '#4ade80' : (scaledAqi <= 100 ? '#fbbf24' : (scaledAqi <= 200 ? '#fb923c' : '#f43f5e'));

    if (heatmapEnabled) {
      L.circle(city.coords, {
        color: aqiColor,
        fillColor: aqiColor,
        fillOpacity: 0.22,
        weight: 1,
        radius: 18000 + scaledAqi * 160
      }).addTo(heatmapCirclesLayer);
    }

    const iconHtml = `
      <div class="relative flex items-center justify-center cursor-pointer">
        <div class="absolute w-8 h-8 rounded-full animate-ping opacity-40" style="background-color: ${aqiColor}"></div>
        <div class="relative px-2 py-1 rounded-full text-xs font-bold text-white shadow-xl flex items-center gap-1 border"
          style="background-color: #0f131e; border-color: ${aqiColor}; box-shadow: 0 0 16px ${aqiColor}60;">
          <span class="w-2 h-2 rounded-full" style="background-color: ${aqiColor}"></span>
          <span>${escapeHtml(city.name)}</span>
          <span class="text-[10px] opacity-85">${scaledAqi}</span>
        </div>
      </div>
    `;

    const customIcon = L.divIcon({
      className: 'custom-aqi-marker',
      html: iconHtml,
      iconSize: [90, 30],
      iconAnchor: [45, 15]
    });

    const marker = L.marker(city.coords, { icon: customIcon }).addTo(cityMarkersLayer);
    marker.bindPopup(`
      <div style="font-family: 'Inter', sans-serif; color: #0f172a; padding: 2px;">
        <div style="font-weight: 700; font-size: 13px;">${escapeHtml(city.name)}, ${escapeHtml(city.state || country.name)}</div>
        <div style="font-size: 11px; margin-top: 2px; color: #4f46e5; font-weight: 600;">Baseline AQI: ${scaledAqi}</div>
        <div style="font-size: 10px; color: #475569; margin-top: 4px;">Click pin to load live Open-Meteo telemetry</div>
      </div>
    `);

    marker.on('click', () => {
      selectCityOnMap(country, city);
    });
  });
}

function selectCityOnMap(country, city, triggerToast = true) {
  if (!city) return;

  // Persist silently without triggering global view re-render
  LocationService.setCity(city.id, { silent: true });

  // Update city dropdown if present
  const citySelector = document.getElementById('map-city-selector');
  if (citySelector && citySelector.value !== city.id) {
    citySelector.value = city.id;
  }

  // Smoothly fly to city on the Leaflet map without resetting zoom or state
  if (leafletMap) {
    const targetZoom = Math.max(leafletMap.getZoom(), 11);
    leafletMap.flyTo(city.coords, targetZoom, {
      duration: 1.2,
      easeLinearity: 0.25
    });
  }

  // Update floating telemetry overlay card in-place
  AtmosphericService.fetchLiveConditions(city).then(station => {
    updateOverlayCard(country, city, station);
  }).catch(() => {
    const station = AtmosphericService.getStation(city.name);
    updateOverlayCard(country, city, station);
  });

  if (triggerToast) {
    showToast(`Atmospheric Node Selected: ${city.name} (${city.station})`, 'info');
  }
}

function updateOverlayCard(country, city, station) {
  const nameEl = document.getElementById('overlay-city-name');
  if (nameEl) nameEl.innerHTML = `<span>${country.flag}</span><span class="truncate">${escapeHtml(city.name)}, ${escapeHtml(city.state || country.name)}</span>`;

  const badgeEl = document.getElementById('overlay-aqi-badge');
  if (badgeEl) {
    badgeEl.textContent = `AQI ${station.aqi} • ${station.status}`;
    badgeEl.className = `shrink-0 px-2.5 py-1 rounded-full text-xs font-bold ${station.aqi <= 50 ? 'bg-emerald-500/20 text-emerald-400' : (station.aqi > 100 ? 'bg-rose-500/20 text-rose-400' : 'bg-amber-500/20 text-amber-400')}`;
  }

  const setText = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  setText('overlay-pm25', `${station.metrics.pm25} µg/m³`);
  setText('overlay-temp', station.microclimate.temp);
  setText('overlay-wind', station.microclimate.windSpeed);
  setText('overlay-advisory', city.advisory);
}

function setupLocationSearch() {
  const searchInput = document.getElementById('map-location-search-input');
  const dropdown = document.getElementById('search-results-dropdown');
  const clearBtn = document.getElementById('clear-search-btn');
  if (!searchInput || !dropdown) return;

  if (outsideClickListener) {
    document.removeEventListener('click', outsideClickListener);
  }

  let debounceTimer = null;
  const allKnownCities = [];
  LocationService.countries.forEach(country => {
    country.cities.forEach(city => {
      allKnownCities.push({
        name: city.name,
        countryName: country.name,
        flag: country.flag,
        cityId: city.id,
        coords: city.coords,
        aqi: city.aqi
      });
    });
  });

  searchInput.oninput = () => {
    const query = searchInput.value.trim().toLowerCase();
    clearBtn.classList.toggle('hidden', query.length === 0);

    if (query.length < 2) {
      dropdown.classList.add('hidden');
      return;
    }

    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(async () => {
      const localMatches = allKnownCities.filter(c =>
        c.name.toLowerCase().includes(query) || c.countryName.toLowerCase().includes(query)
      );

      let html = '';
      if (localMatches.length > 0) {
        html += `<div class="px-2 py-1 text-[10px] font-bold uppercase text-outline">Registered Observatories</div>`;
        localMatches.forEach(item => {
          html += `
            <button type="button" data-city-id="${escapeHtml(item.cityId)}" class="search-result-item w-full flex items-center justify-between p-2 rounded-lg hover:bg-surface-container-high transition-colors text-left text-xs">
              <div class="flex items-center gap-1.5 min-w-0">
                <span>${item.flag}</span>
                <span class="font-semibold text-on-surface truncate">${escapeHtml(item.name)}</span>
                <span class="text-outline text-[11px] truncate">${escapeHtml(item.countryName)}</span>
              </div>
              <span class="px-1.5 py-0.5 rounded text-[10px] font-bold bg-primary/15 text-primary shrink-0">Select</span>
            </button>
          `;
        });
      }

      try {
        const res = await fetch(`/api/geocode?q=${encodeURIComponent(query)}`);
        if (res.ok) {
          const data = await res.json();
          const osmResults = data.results || [];
          if (osmResults.length > 0) {
            html += `<div class="px-2 py-1 text-[10px] font-bold uppercase text-outline mt-1 border-t border-outline-variant/30">OpenStreetMap Locations</div>`;
            osmResults.forEach((place, idx) => {
              html += `
                <button type="button" data-osm-idx="${idx}" class="osm-search-item w-full flex items-center gap-2 p-2 rounded-lg hover:bg-surface-container-high transition-colors text-left text-xs">
                  <span class="material-symbols-outlined text-sm text-primary shrink-0">pin_drop</span>
                  <span class="text-on-surface truncate">${escapeHtml(place.name)}</span>
                </button>
              `;
            });
            dropdown._osmResults = osmResults;
          }
        }
      } catch (err) {
        console.warn('Geocode search error:', err);
      }

      if (!html) {
        html = `<div class="p-2 text-xs text-outline text-center">No locations found</div>`;
      }

      dropdown.innerHTML = html;
      dropdown.classList.remove('hidden');

      dropdown.querySelectorAll('.search-result-item').forEach(item => {
        item.onclick = () => {
          LocationService.setCity(item.getAttribute('data-city-id'));
          dropdown.classList.add('hidden');
          searchInput.value = '';
          clearBtn.classList.add('hidden');
        };
      });

      dropdown.querySelectorAll('.osm-search-item').forEach(item => {
        item.onclick = async () => {
          const idx = Number(item.getAttribute('data-osm-idx'));
          const place = dropdown._osmResults?.[idx];
          if (!place) return;

          dropdown.classList.add('hidden');
          searchInput.value = '';
          clearBtn.classList.add('hidden');

          leafletMap.flyTo([place.lat, place.lon], 11, { duration: 1.4 });
          if (searchMarker) leafletMap.removeLayer(searchMarker);

          // Fetch live Open-Meteo AQI for the searched coordinate!
          let popupAqiHtml = `<span style="font-size: 11px; color: #64748b;">Fetching live AQI...</span>`;
          searchMarker = L.marker([place.lat, place.lon]).addTo(leafletMap);
          searchMarker.bindPopup(`
            <div style="font-family: 'Inter', sans-serif; color: #0f172a; padding: 2px;">
              <strong>${escapeHtml(place.name)}</strong><br/>
              ${popupAqiHtml}
            </div>
          `).openPopup();

          try {
            const aqRes = await fetch(`/api/air-quality?lat=${place.lat}&lon=${place.lon}`);
            const aqData = await aqRes.json();
            if (aqData.success && aqData.isLive) {
              searchMarker.setPopupContent(`
                <div style="font-family: 'Inter', sans-serif; color: #0f172a; padding: 2px;">
                  <strong>${escapeHtml(place.name)}</strong><br/>
                  <span style="font-size: 11px; color: #059669; font-weight: 700;">Live US AQI: ${aqData.current.aqi} (${escapeHtml(aqData.current.status)})</span><br/>
                  <span style="font-size: 10px; color: #475569;">PM2.5: ${aqData.current.pm25} µg/m³ • ${escapeHtml(aqData.current.temp)}</span><br/>
                  <span style="font-size: 9px; color: #64748b;">Source: Open-Meteo Copernicus CAMS</span>
                </div>
              `);
            } else {
              searchMarker.setPopupContent(`
                <div style="font-family: 'Inter', sans-serif; color: #0f172a; padding: 2px;">
                  <strong>${escapeHtml(place.name)}</strong><br/>
                  <span style="font-size: 11px; color: #d97706;">Live AQI unavailable offline</span>
                </div>
              `);
            }
          } catch (e) {
            // Keep basic marker popup
          }
          showToast(`Navigated to: ${place.name}`, 'info');
        };
      });
    }, 350);
  };

  clearBtn.onclick = () => {
    searchInput.value = '';
    clearBtn.classList.add('hidden');
    dropdown.classList.add('hidden');
  };

  outsideClickListener = (e) => {
    if (!dropdown.contains(e.target) && e.target !== searchInput) {
      dropdown.classList.add('hidden');
    }
  };
  document.addEventListener('click', outsideClickListener);
}
