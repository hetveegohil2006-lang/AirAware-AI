// Global AirMap / Atmospheric Heatmap Page with Leaflet
import { LocationService } from '../services/locationService.js';
import { showToast } from '../utils/toast.js';
import { showModal } from '../utils/modal.js';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

let leafletMap = null;
let cityMarkersLayer = null;

export function renderAirMap() {
  const { country, city, isSimulated } = LocationService.getCurrentLocation();
  const countries = LocationService.countries;

  return `
    <div class="relative w-full flex-1 flex flex-col bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-surface-container/40 via-surface-container-lowest to-surface-container-lowest overflow-hidden">
      
      <!-- Top Map Control Toolbar -->
      <div class="px-4 md:px-8 py-3 bg-surface/90 backdrop-blur-xl border-b border-outline-variant/20 flex flex-wrap items-center justify-between gap-3 z-20">
        <div class="flex items-center gap-3">
          <div class="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-surface-container border border-outline-variant/30 text-xs text-white">
            <span class="text-base">${country.flag}</span>
            <select id="map-country-selector" class="bg-transparent text-white font-semibold cursor-pointer focus:outline-none">
              ${countries.map(c => `
                <option value="${c.code}" class="bg-[#1b1f2b] text-white" ${c.code === country.code ? 'selected' : ''}>
                  ${c.flag} ${c.name}
                </option>
              `).join('')}
            </select>
          </div>

          <div class="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-surface-container border border-outline-variant/30 text-xs text-white">
            <span class="material-symbols-outlined text-primary text-sm">location_city</span>
            <select id="map-city-selector" class="bg-transparent text-white font-semibold cursor-pointer focus:outline-none">
              ${country.cities.map(c => `
                <option value="${c.id}" class="bg-[#1b1f2b] text-white" ${c.id === city.id ? 'selected' : ''}>
                  ${c.name} (AQI ${c.aqi})
                </option>
              `).join('')}
            </select>
          </div>

          <!-- Altitude Layer Switcher -->
          <div class="hidden md:flex items-center p-1 rounded-xl bg-surface-container-low border border-outline-variant/20 text-xs">
            <button class="altitude-btn px-2.5 py-1 rounded-lg bg-primary-container text-white font-medium" data-alt="0">Surface (0m)</button>
            <button class="altitude-btn px-2.5 py-1 rounded-lg text-outline hover:text-white" data-alt="500">Mid-Tropo (500m)</button>
            <button class="altitude-btn px-2.5 py-1 rounded-lg text-outline hover:text-white" data-alt="1200">Boundary (1200m)</button>
          </div>
        </div>

        <!-- Filter Layers & Demo Indicator -->
        <div class="flex items-center gap-2">
          <div class="hidden xl:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-high/60 text-[11px] text-outline border border-outline-variant/20">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>Simulated Sensor & Satellite Mesh</span>
          </div>

          <button id="toggle-heatmap-btn" class="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-surface-container border border-primary/30 text-primary text-xs hover:bg-primary-container hover:text-white transition-all">
            <span class="material-symbols-outlined text-sm">layers</span>
            <span>PM2.5 Heatmap</span>
          </button>

          <button id="recenter-map-btn" class="p-1.5 rounded-xl bg-surface-container border border-outline-variant/30 text-outline hover:text-white transition-all" title="Recenter on Country">
            <span class="material-symbols-outlined text-base">my_location</span>
          </button>
        </div>
      </div>

      <!-- Main Leaflet Map Viewport Container -->
      <div class="relative flex-1 w-full min-h-[500px]" style="height: calc(100vh - 12rem);">
        <div id="leaflet-airmap" class="w-full h-full z-10" style="background: #0B0F1A;"></div>

        <!-- Floating City Telemetry Overlay Drawer on Map -->
        <div id="floating-station-card" class="absolute bottom-5 left-5 z-20 max-w-sm w-full bg-surface-container/90 backdrop-blur-2xl border border-outline-variant/40 rounded-2xl p-4 shadow-2xl transition-all">
          <div class="flex items-center justify-between pb-2 border-b border-outline-variant/30">
            <div>
              <span class="text-[10px] uppercase font-bold text-outline">Selected Atmospheric Node</span>
              <h3 id="overlay-city-name" class="text-sm font-bold text-white flex items-center gap-1.5">
                <span>${country.flag}</span>
                <span>${city.name}, ${city.state || country.name}</span>
              </h3>
            </div>
            <span id="overlay-aqi-badge" class="px-2.5 py-1 rounded-full text-xs font-bold ${city.aqi <= 50 ? 'bg-emerald-500/20 text-emerald-400' : (city.aqi > 100 ? 'bg-rose-500/20 text-rose-400' : 'bg-amber-500/20 text-amber-400')}">
              AQI ${city.aqi} • ${city.status}
            </span>
          </div>

          <div class="grid grid-cols-3 gap-2 text-center text-xs my-3">
            <div class="p-2 rounded-lg bg-surface-container-high/60">
              <span class="text-[10px] text-outline uppercase">PM2.5</span>
              <div id="overlay-pm25" class="font-bold text-white mt-0.5">${city.pm25} µg/m³</div>
            </div>
            <div class="p-2 rounded-lg bg-surface-container-high/60">
              <span class="text-[10px] text-outline uppercase">Temp</span>
              <div id="overlay-temp" class="font-bold text-white mt-0.5">${city.temp}</div>
            </div>
            <div class="p-2 rounded-lg bg-surface-container-high/60">
              <span class="text-[10px] text-outline uppercase">Wind</span>
              <div id="overlay-wind" class="font-bold text-white mt-0.5">${city.wind}</div>
            </div>
          </div>

          <p id="overlay-advisory" class="text-[11px] text-on-surface-variant leading-relaxed line-clamp-2">
            ${city.advisory}
          </p>

          <div class="flex items-center gap-2 mt-3 pt-2 border-t border-outline-variant/20">
            <button id="view-deep-audit-btn" class="flex-1 py-1.5 rounded-lg bg-primary-container text-white text-xs font-semibold hover:brightness-110 transition-all">
              Inspect Telemetry Mesh
            </button>
            <button id="jump-dashboard-btn" class="py-1.5 px-3 rounded-lg bg-surface-container-high text-xs text-outline hover:text-white transition-all">
              Dashboard
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function initAirMap() {
  const mapElement = document.getElementById('leaflet-airmap');
  if (!mapElement) return;

  const { country, city } = LocationService.getCurrentLocation();

  // If a map instance already exists, remove it cleanly before reinitializing
  if (leafletMap) {
    leafletMap.remove();
    leafletMap = null;
  }

  // 1. Initialize Leaflet Map centered on the selected country
  leafletMap = L.map('leaflet-airmap', {
    zoomControl: true,
    attributionControl: false
  }).setView(country.center, country.defaultZoom);

  // 2. Add CartoDB Dark Matter tile layer for the aesthetic atmospheric look
  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    maxZoom: 19,
    subdomains: 'abcd',
  }).addTo(leafletMap);

  cityMarkersLayer = L.layerGroup().addTo(leafletMap);

  // 3. Render markers for all cities in the country
  renderCityMarkers(country, city);

  // 4. Country Selector Handler
  const countrySelector = document.getElementById('map-country-selector');
  if (countrySelector) {
    countrySelector.onchange = () => {
      const newCountryCode = countrySelector.value;
      const newLoc = LocationService.setCountry(newCountryCode);
      showToast(`AirMap relocated to ${newLoc.country.flag} ${newLoc.country.name}`, 'info');
      // Fly to new country
      leafletMap.flyTo(newLoc.country.center, newLoc.country.defaultZoom, { duration: 1.5 });
      // Update city selector dropdown
      updateCitySelectorDropdown(newLoc.country, newLoc.city);
      renderCityMarkers(newLoc.country, newLoc.city);
      updateOverlayCard(newLoc.country, newLoc.city);
    };
  }

  // 5. City Selector Handler
  const citySelector = document.getElementById('map-city-selector');
  if (citySelector) {
    citySelector.onchange = () => {
      const cityId = citySelector.value;
      const newLoc = LocationService.setCity(cityId);
      showToast(`Selected city: ${newLoc.city.name} (AQI ${newLoc.city.aqi})`, 'info');
      leafletMap.flyTo(newLoc.city.coords, 10, { duration: 1.2 });
      renderCityMarkers(newLoc.country, newLoc.city);
      updateOverlayCard(newLoc.country, newLoc.city);
    };
  }

  // 6. Recenter button
  const recenterBtn = document.getElementById('recenter-map-btn');
  if (recenterBtn) {
    recenterBtn.onclick = () => {
      const cur = LocationService.getCurrentLocation();
      leafletMap.flyTo(cur.country.center, cur.country.defaultZoom, { duration: 1 });
      showToast(`Recentered on ${cur.country.name}`, 'info');
    };
  }

  // 7. Heatmap toggle button
  const heatmapBtn = document.getElementById('toggle-heatmap-btn');
  if (heatmapBtn) {
    heatmapBtn.onclick = () => {
      heatmapBtn.classList.toggle('bg-primary-container');
      heatmapBtn.classList.toggle('text-white');
      showToast('Atmospheric PM2.5 particle dispersion vector layer toggled.', 'info');
    };
  }

  // 8. Altitude buttons
  document.querySelectorAll('.altitude-btn').forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll('.altitude-btn').forEach(b => {
        b.classList.remove('bg-primary-container', 'text-white', 'font-medium');
        b.classList.add('text-outline');
      });
      btn.classList.add('bg-primary-container', 'text-white', 'font-medium');
      btn.classList.remove('text-outline');
      showToast(`Atmospheric layer shifted to ${btn.innerText}`, 'info');
    };
  });

  // 9. Floating drawer buttons
  const auditBtn = document.getElementById('view-deep-audit-btn');
  if (auditBtn) {
    auditBtn.onclick = () => {
      const cur = LocationService.getCurrentLocation();
      showModal({
        title: `${cur.city.name} Atmospheric Node Telemetry`,
        content: `
          <div class="flex flex-col gap-3">
            <div class="p-3 rounded-xl bg-surface-container-low border border-primary/20 flex items-center justify-between">
              <div>
                <span class="text-xs text-outline uppercase font-semibold">Station Calibration</span>
                <div class="text-base font-bold text-white">${cur.city.station}</div>
              </div>
              <span class="px-2.5 py-1 rounded-full text-xs font-bold ${cur.city.aqi <= 50 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'}">
                AQI ${cur.city.aqi} • ${cur.city.status}
              </span>
            </div>
            <div class="grid grid-cols-2 gap-2 text-xs">
              <div class="p-2.5 rounded bg-surface-container"><span class="text-outline">PM10:</span> <strong class="text-white">${cur.city.pm10} µg/m³</strong></div>
              <div class="p-2.5 rounded bg-surface-container"><span class="text-outline">NO2:</span> <strong class="text-white">${cur.city.no2} ppb</strong></div>
              <div class="p-2.5 rounded bg-surface-container"><span class="text-outline">Ozone (O3):</span> <strong class="text-white">${cur.city.o3} ppb</strong></div>
              <div class="p-2.5 rounded bg-surface-container"><span class="text-outline">TVOC:</span> <strong class="text-white">${cur.city.tvoc} ppb</strong></div>
            </div>
            <div class="p-2.5 rounded bg-surface-container text-xs">
              <span class="text-outline block mb-1 font-semibold">Microclimate Dynamics:</span>
              <p class="text-on-surface-variant leading-relaxed">${cur.city.inversionRisk} • Atmospheric pressure: ${cur.city.pressure} • Humidity: ${cur.city.humidity}</p>
            </div>
          </div>
        `,
        confirmText: 'Done',
        onConfirm: () => {}
      });
    };
  }

  const jumpDashBtn = document.getElementById('jump-dashboard-btn');
  if (jumpDashBtn) {
    jumpDashBtn.onclick = () => {
      window.location.hash = '#overview';
    };
  }
}

function renderCityMarkers(country, activeCity) {
  if (!leafletMap || !cityMarkersLayer) return;
  cityMarkersLayer.clearLayers();

  country.cities.forEach(city => {
    const isCurrent = city.id === activeCity.id;
    const aqiColor = city.aqi <= 50 ? '#4ade80' : (city.aqi <= 100 ? '#fbbf24' : (city.aqi <= 200 ? '#fb923c' : '#f43f5e'));

    // Custom pulse HTML icon
    const iconHtml = `
      <div class="relative flex items-center justify-center cursor-pointer">
        <div class="absolute w-8 h-8 rounded-full animate-ping opacity-40" style="background-color: ${aqiColor}"></div>
        <div class="relative px-2 py-1 rounded-full text-xs font-bold text-white shadow-xl flex items-center gap-1 border border-white/20"
          style="background-color: #0f131e; border-color: ${aqiColor}; box-shadow: 0 0 16px ${aqiColor}60;">
          <span class="w-2 h-2 rounded-full" style="background-color: ${aqiColor}"></span>
          <span>${city.name}</span>
          <span class="text-[10px] opacity-80">${city.aqi}</span>
        </div>
      </div>
    `;

    const customIcon = L.divIcon({
      className: 'custom-aqi-marker',
      html: iconHtml,
      iconSize: [80, 30],
      iconAnchor: [40, 15]
    });

    const marker = L.marker(city.coords, { icon: customIcon }).addTo(cityMarkersLayer);

    marker.on('click', () => {
      LocationService.setCity(city.id);
      leafletMap.flyTo(city.coords, 10, { duration: 1 });
      renderCityMarkers(country, city);
      updateOverlayCard(country, city);
      showToast(`Selected ${city.name} (${country.name}) • AQI ${city.aqi}`, 'info');
      // Update city selector dropdown
      const citySelector = document.getElementById('map-city-selector');
      if (citySelector) citySelector.value = city.id;
    });
  });
}

function updateCitySelectorDropdown(country, activeCity) {
  const citySelector = document.getElementById('map-city-selector');
  if (!citySelector) return;
  citySelector.innerHTML = country.cities.map(c => `
    <option value="${c.id}" class="bg-[#1b1f2b] text-white" ${c.id === activeCity.id ? 'selected' : ''}>
      ${c.name} (AQI ${c.aqi})
    </option>
  `).join('');
}

function updateOverlayCard(country, city) {
  const nameEl = document.getElementById('overlay-city-name');
  if (nameEl) nameEl.innerHTML = `<span>${country.flag}</span><span>${city.name}, ${city.state || country.name}</span>`;

  const badgeEl = document.getElementById('overlay-aqi-badge');
  if (badgeEl) {
    badgeEl.innerText = `AQI ${city.aqi} • ${city.status}`;
    badgeEl.className = `px-2.5 py-1 rounded-full text-xs font-bold ${city.aqi <= 50 ? 'bg-emerald-500/20 text-emerald-400' : (city.aqi > 100 ? 'bg-rose-500/20 text-rose-400' : 'bg-amber-500/20 text-amber-400')}`;
  }

  const pm25El = document.getElementById('overlay-pm25');
  if (pm25El) pm25El.innerText = `${city.pm25} µg/m³`;

  const tempEl = document.getElementById('overlay-temp');
  if (tempEl) tempEl.innerText = city.temp;

  const windEl = document.getElementById('overlay-wind');
  if (windEl) windEl.innerText = city.wind;

  const advisoryEl = document.getElementById('overlay-advisory');
  if (advisoryEl) advisoryEl.innerText = city.advisory;
}
