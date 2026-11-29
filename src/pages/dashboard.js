// Atmospheric Intelligence Dashboard (Live Open-Meteo AQI + Transparent Fallback + Real Ledger Logging)
import { AtmosphericService } from '../services/atmosphericService.js';
import { LocationService } from '../services/locationService.js';
import { ImpactService } from '../services/impactService.js';
import { showToast } from '../utils/toast.js';
import { showModal } from '../utils/modal.js';
import { escapeHtml } from '../utils/sanitize.js';
import { getAqiDetails, getAqiTextColorClass, getAqiBadgeClass, getAqiColor, AQI_LEVELS, POLLUTANT_PROFILES } from '../utils/aqiUtils.js';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

let trajectoryChart = null;
let chartMode = '24h';

export function renderDashboard() {
  const station = AtmosphericService.activeStation;
  const { country, city } = LocationService.getCurrentLocation();

  const aqiInfo = getAqiDetails(station.aqi);
  const aqiColor = aqiInfo.colorClass;
  const aqiBadgeBg = aqiInfo.bgBadgeClass;

  return `
    <div class="relative w-full flex-1 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-surface-container-high/30 via-surface-container-lowest to-surface-container-lowest overflow-y-auto px-4 md:px-8 py-6">
      
      <!-- Top Alert Hero Banner -->
      <div class="mb-6 p-5 rounded-2xl bg-surface-container/90 border border-primary/25 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div class="flex items-start gap-3.5">
          <div class="p-2.5 rounded-xl bg-primary/15 text-primary shrink-0 mt-0.5">
            <span class="material-symbols-outlined text-2xl">satellite_alt</span>
          </div>
          <div>
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-lg">${country.flag}</span>
              <span class="text-xs uppercase font-bold tracking-wider text-secondary">${escapeHtml(country.name)} • ${escapeHtml(city.name)}</span>
              <span id="dash-data-source-pill" class="px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${station.isLive ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30' : 'bg-amber-500/15 text-amber-400 border-amber-500/30'}">
                ${station.isLive ? 'LIVE • Open-Meteo Copernicus CAMS' : 'SYNCING / DEMO FALLBACK'}
              </span>
            </div>
            <h2 id="dash-hero-title" class="font-headline-sm text-base md:text-lg font-bold text-on-surface mt-1">
              ${escapeHtml(station.microclimate.inversionRisk)} across ${escapeHtml(city.name)}.
            </h2>
            <p class="text-xs md:text-sm text-on-surface-variant mt-1 max-w-3xl leading-relaxed">
              ${escapeHtml(city.advisory)}
            </p>
          </div>
        </div>
        <div class="flex flex-wrap items-center gap-2 self-end md:self-auto shrink-0">
          <button id="view-aqi-guide-btn" aria-label="Open EPA Air Quality Index guide" class="px-3 py-2 rounded-xl bg-surface-container-high text-on-surface text-xs font-medium hover:border-primary/40 border border-outline-variant/40 transition-all flex items-center gap-1.5" title="EPA Air Quality Guide">
            <span class="material-symbols-outlined text-sm text-primary">info</span>
            <span>AQI Guide</span>
          </button>
          <button id="refresh-live-aqi-btn" class="px-3 py-2 rounded-xl bg-surface-container-high text-on-surface text-xs font-medium hover:border-primary/40 border border-outline-variant/40 transition-all flex items-center gap-1" title="Refresh Live Data">
            <span class="material-symbols-outlined text-sm">refresh</span>
            <span>Refresh</span>
          </button>
          <button id="view-plan-btn" class="px-4 py-2 rounded-xl bg-primary-container text-white text-xs font-semibold hover:brightness-110 shadow-lg shadow-indigo-500/20 transition-all flex items-center gap-1.5">
            <span class="material-symbols-outlined text-sm">calendar_month</span>
            <span>View Today's Plan</span>
          </button>
        </div>
      </div>

      <!-- Core Telemetry Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <!-- Live AQI Card -->
        <div class="p-5 rounded-2xl bg-surface-container/90 backdrop-blur-xl border border-outline-variant/40 shadow-lg flex flex-col justify-between">
          <div class="flex items-center justify-between">
            <span class="text-xs font-semibold text-outline uppercase tracking-wider">US AQI Index</span>
            <span id="dash-aqi-status" class="px-2.5 py-0.5 rounded-full text-xs font-bold border ${aqiBadgeBg}">${escapeHtml(station.status)}</span>
          </div>
          <div class="flex items-baseline gap-3 my-4">
            <span id="dash-aqi-value" class="font-display-lg text-5xl font-extrabold ${aqiColor}">${station.aqi}</span>
            <span class="text-xs text-outline">US-EPA Scale</span>
          </div>
          <div class="flex items-center justify-between text-xs text-outline pt-2 border-t border-outline-variant/30">
            <span>WHO 24h PM2.5 Target: 15 µg</span>
            <span id="dash-data-tag" class="text-primary font-medium">${station.isLive ? 'Live CAMS' : 'Simulated'}</span>
          </div>
        </div>

        <!-- Particulate Card -->
        <div class="p-5 rounded-2xl bg-surface-container/90 backdrop-blur-xl border border-outline-variant/40 shadow-lg flex flex-col justify-between">
          <div class="flex items-center justify-between">
            <span class="text-xs font-semibold text-outline uppercase tracking-wider">Particulate Density</span>
            <button id="view-pollutants-guide-btn" aria-label="Learn about air pollutants and health effects" class="text-[11px] text-primary hover:underline font-semibold flex items-center gap-0.5">
              <span>Health Guide</span>
              <span class="material-symbols-outlined text-xs">info</span>
            </button>
          </div>
          <div class="grid grid-cols-2 gap-3 my-3">
            <div>
              <span class="text-[10px] text-outline uppercase font-semibold">PM2.5 Fine</span>
              <div class="text-2xl font-bold text-on-surface mt-0.5"><span id="dash-pm25">${station.metrics.pm25}</span> <span class="text-xs font-normal text-outline">µg/m³</span></div>
            </div>
            <div>
              <span class="text-[10px] text-outline uppercase font-semibold">PM10 Coarse</span>
              <div class="text-2xl font-bold text-on-surface mt-0.5"><span id="dash-pm10">${station.metrics.pm10}</span> <span class="text-xs font-normal text-outline">µg/m³</span></div>
            </div>
          </div>
          <div class="flex items-center justify-between text-[11px] text-outline pt-2 border-t border-outline-variant/30">
            <span>NO₂: <strong id="dash-no2" class="text-on-surface">${station.metrics.no2}</strong> µg/m³</span>
            <span>O₃: <strong id="dash-o3" class="text-on-surface">${station.metrics.o3}</strong> µg/m³</span>
          </div>
        </div>

        <!-- Microclimate Card -->
        <div class="p-5 rounded-2xl bg-surface-container/90 backdrop-blur-xl border border-outline-variant/40 shadow-lg flex flex-col justify-between">
          <div class="flex items-center justify-between">
            <span class="text-xs font-semibold text-outline uppercase tracking-wider">Atmospheric Weather</span>
            <span class="material-symbols-outlined text-secondary text-lg">air</span>
          </div>
          <div class="grid grid-cols-2 gap-3 my-3">
            <div>
              <span class="text-[10px] text-outline uppercase font-semibold">Temperature</span>
              <div id="dash-temp" class="text-2xl font-bold text-on-surface mt-0.5">${escapeHtml(station.microclimate.temp)}</div>
            </div>
            <div>
              <span class="text-[10px] text-outline uppercase font-semibold">Wind</span>
              <div id="dash-wind" class="text-lg font-bold text-on-surface mt-1">${escapeHtml(station.microclimate.windSpeed)}</div>
            </div>
          </div>
          <div class="flex items-center justify-between text-xs text-outline pt-2 border-t border-outline-variant/30">
            <span>Humidity: <span id="dash-humidity">${escapeHtml(station.microclimate.humidity)}</span></span>
            <span>Pressure: <span id="dash-pressure">${escapeHtml(station.microclimate.pressure)}</span></span>
          </div>
        </div>

        <!-- Quick Actions Card -->
        <div class="p-5 rounded-2xl bg-surface-container/90 backdrop-blur-xl border border-outline-variant/40 shadow-lg flex flex-col justify-between">
          <div class="flex items-center justify-between">
            <span class="text-xs font-semibold text-outline uppercase tracking-wider">Protective Actions</span>
            <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
          </div>
          <div class="my-2">
            <div class="text-sm font-bold text-on-surface flex items-center gap-1.5">
              <span class="material-symbols-outlined text-primary text-base">shield</span>
              <span>Mitigation Tracking</span>
            </div>
            <p class="text-xs text-on-surface-variant mt-1 leading-relaxed">
              Log protective shifts to track avoided CO₂ and particulate exposure in your ledger.
            </p>
          </div>
          <button id="set-window-alert-btn" class="w-full py-2 rounded-xl bg-surface-container-high hover:bg-surface-container-highest text-xs font-semibold text-primary border border-primary/25 transition-all flex items-center justify-center gap-1">
            <span class="material-symbols-outlined text-sm">notification_add</span>
            <span>Set Clean-Air Window Alert</span>
          </button>
        </div>
      </div>

      <!-- 24-Hour Atmospheric Trajectory Chart Section -->
      <div class="mb-6 p-5 rounded-2xl bg-surface-container/90 backdrop-blur-xl border border-outline-variant/40 shadow-lg">
        <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
          <div>
            <h3 class="font-headline-sm text-base md:text-lg font-bold text-on-surface flex items-center gap-2">
              <span class="material-symbols-outlined text-primary">timeline</span>
              <span>Hourly Atmospheric Trajectory — ${escapeHtml(city.name)}</span>
            </h3>
            <p id="dash-chart-subtitle" class="text-xs text-outline mt-0.5">${escapeHtml(station.source)}</p>
          </div>
          <div class="flex items-center gap-2">
            <button id="toggle-curve-range-btn" class="px-3 py-1 rounded-lg bg-primary-container text-white text-xs font-semibold">24H Curve</button>
            <button id="log-mitigation-action-btn" class="px-3 py-1 rounded-lg bg-surface-container-high border border-outline-variant/40 text-xs text-on-surface hover:border-primary/40 transition-colors flex items-center gap-1">
              <span class="material-symbols-outlined text-sm text-primary">check_circle</span>
              <span>Log Action</span>
            </button>
          </div>
        </div>

        <div class="relative w-full h-64">
          <canvas id="trajectory-chart-canvas"></canvas>
        </div>
      </div>

      <!-- Atmospheric Action Vectors Grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div class="p-5 rounded-2xl bg-surface-container/90 border border-outline-variant/40 shadow-md">
          <div class="flex items-center gap-2 text-primary text-xs font-bold uppercase mb-2">
            <span class="material-symbols-outlined text-sm">directions_subway</span>
            <span>Recommended Commute Corridor</span>
          </div>
          <h4 class="text-sm font-bold text-on-surface">${escapeHtml(city.commuteClean)}</h4>
          <p class="text-xs text-on-surface-variant mt-1 leading-relaxed">
            Helps minimize roadside exposure compared to ${escapeHtml(city.commuteDirty)}.
          </p>
        </div>

        <div class="p-5 rounded-2xl bg-surface-container/90 border border-outline-variant/40 shadow-md">
          <div class="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase mb-2">
            <span class="material-symbols-outlined text-sm">park</span>
            <span>Outdoor Clean-Air Canopy</span>
          </div>
          <h4 class="text-sm font-bold text-on-surface">${escapeHtml(city.recreationSpot)}</h4>
          <p class="text-xs text-on-surface-variant mt-1 leading-relaxed">
            Vegetative park corridors typically experience lower traffic exhaust accumulation.
          </p>
        </div>

        <div class="p-5 rounded-2xl bg-surface-container/90 border border-outline-variant/40 shadow-md">
          <div class="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase mb-2">
            <span class="material-symbols-outlined text-sm">home_and_garden</span>
            <span>Indoor Ventilation Advice</span>
          </div>
          <h4 class="text-sm font-bold text-on-surface">Cross-Ventilate During Low AQI Windows</h4>
          <p class="text-xs text-on-surface-variant mt-1 leading-relaxed">
            Monitor hourly dips in ${escapeHtml(city.name)} before opening windows for natural air exchange.
          </p>
        </div>
      </div>
    </div>
  `;
}

export async function initDashboard() {
  initTrajectoryChart(AtmosphericService.activeStation.hourly);

  const guideBtn = document.getElementById('view-aqi-guide-btn');
  if (guideBtn) {
    guideBtn.onclick = () => {
      showModal({
        title: 'US EPA Air Quality Index (AQI) Reference Guide',
        content: `
          <div class="flex flex-col gap-3 text-xs leading-relaxed max-h-[70vh] overflow-y-auto pr-1">
            <p class="text-on-surface-variant">
              The US EPA Air Quality Index runs from 0 to 500. Higher AQI values represent greater air pollution and higher risk of adverse health effects.
            </p>
            <div class="grid grid-cols-1 gap-2.5">
              ${Object.values(AQI_LEVELS).map(lvl => `
                <div class="p-3 rounded-xl bg-surface-container-low border border-outline-variant/40 flex flex-col gap-1.5">
                  <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                      <span class="w-3 h-3 rounded-full shrink-0" style="background-color: ${lvl.colorHex}"></span>
                      <strong class="text-on-surface text-sm font-bold">${lvl.label}</strong>
                    </div>
                    <span class="px-2 py-0.5 rounded-full text-[11px] font-bold ${lvl.bgBadgeClass}">
                      AQI ${lvl.min} – ${lvl.max}
                    </span>
                  </div>
                  <div class="text-on-surface-variant text-[11px]">${lvl.advisory}</div>
                  <div class="text-primary text-[11px] font-medium mt-0.5"><strong>Action:</strong> ${lvl.recommendation}</div>
                </div>
              `).join('')}
            </div>
            <div class="p-2.5 rounded-xl bg-surface-container-high/60 border border-primary/20 text-[11px] text-outline">
              <strong>WHO Guideline Contrast:</strong> WHO recommends annual mean PM2.5 not to exceed 5 µg/m³ and 24-hour mean not to exceed 15 µg/m³.
            </div>
          </div>
        `,
        confirmText: 'Understood',
        onConfirm: () => {}
      });
    };
  }

  const pollGuideBtn = document.getElementById('view-pollutants-guide-btn');
  if (pollGuideBtn) {
    pollGuideBtn.onclick = () => {
      showModal({
        title: 'Atmospheric Pollutant Profiles & Biological Health Impact',
        content: `
          <div class="flex flex-col gap-3 text-xs leading-relaxed max-h-[70vh] overflow-y-auto pr-1">
            <p class="text-on-surface-variant">
              Comprehensive breakdown of atmospheric pollutants tracked by AirAware AI, their biological mechanisms, and medical protection strategies.
            </p>
            <div class="grid grid-cols-1 gap-2.5">
              ${Object.entries(POLLUTANT_PROFILES).map(([key, p]) => `
                <div class="p-3 rounded-xl bg-surface-container-low border border-outline-variant/40 flex flex-col gap-1">
                  <div class="flex items-center justify-between">
                    <strong class="text-sm font-bold text-on-surface">${p.name}</strong>
                    <span class="px-2 py-0.5 rounded text-[10px] font-semibold bg-primary/15 text-primary border border-primary/20">${p.particleSize}</span>
                  </div>
                  <div class="text-[11px] text-on-surface-variant mt-0.5"><strong>Health Impact:</strong> ${p.healthImpact}</div>
                  <div class="text-[11px] text-outline"><strong>Common Sources:</strong> ${p.sources}</div>
                  <div class="text-[11px] text-secondary"><strong>WHO Target:</strong> ${p.whoTarget}</div>
                  <div class="text-[11px] text-emerald-400 font-medium"><strong>Recommended Action:</strong> ${p.protection}</div>
                </div>
              `).join('')}
            </div>
          </div>
        `,
        confirmText: 'Understood',
        onConfirm: () => {}
      });
    };
  }

  const planBtn = document.getElementById('view-plan-btn');
  if (planBtn) planBtn.onclick = () => { window.location.hash = '#daily-planner'; };

  const alertBtn = document.getElementById('set-window-alert-btn');
  if (alertBtn) {
    alertBtn.onclick = () => {
      const { city } = LocationService.getCurrentLocation();
      showToast(`Clean-Air Window Alert scheduled for 16:30 in ${city.name}.`, 'success');
    };
  }

  const rangeBtn = document.getElementById('toggle-curve-range-btn');
  if (rangeBtn) {
    rangeBtn.onclick = () => {
      chartMode = chartMode === '24h' ? '12h' : '24h';
      rangeBtn.innerText = chartMode === '24h' ? '24H Curve' : 'Next 12H';
      const hourly = AtmosphericService.activeStation.hourly;
      initTrajectoryChart(chartMode === '12h' ? hourly.slice(0, 12) : hourly);
    };
  }

  const logBtn = document.getElementById('log-mitigation-action-btn');
  if (logBtn) {
    logBtn.onclick = () => {
      const { city } = LocationService.getCurrentLocation();
      showModal({
        title: `Log Clean-Air Action in ${city.name}`,
        content: `
          <div class="flex flex-col gap-3">
            <p>Record a clean-air protective choice into your persistent Mitigation Ledger.</p>
            <label for="action-type-select" class="block text-xs font-semibold uppercase text-outline">Action Type</label>
            <select id="action-type-select" class="w-full bg-surface-container-low border border-outline-variant/60 rounded-lg p-2.5 text-sm text-on-surface">
              <option value="commute">Shifted to ${escapeHtml(city.commuteClean)}</option>
              <option value="indoor">Indoor Aerobic Workout Shift</option>
              <option value="purge">Afternoon Window Cross-Ventilation</option>
              <option value="walk">Walk / Zero-Emission Errand</option>
            </select>
          </div>
        `,
        confirmText: 'Save to Ledger',
        onConfirm: async () => {
          const sel = document.getElementById('action-type-select');
          const actionType = sel?.value || 'commute';
          const actionTitle = sel?.options[sel.selectedIndex]?.text || 'Protective Action';
          try {
            await ImpactService.logAction({ actionType, actionTitle, cityName: city.name });
            showToast('Action saved to your Mitigation Ledger!', 'success');
          } catch (e) {
            showToast(e.message, 'error');
          }
        }
      });
    };
  }

  const loadLive = async () => {
    const { city } = LocationService.getCurrentLocation();
    const liveStation = await AtmosphericService.fetchLiveConditions(city);
    applyStationToDom(liveStation);
    initTrajectoryChart(chartMode === '12h' ? liveStation.hourly.slice(0, 12) : liveStation.hourly);
  };

  const refreshBtn = document.getElementById('refresh-live-aqi-btn');
  if (refreshBtn) {
    refreshBtn.onclick = async () => {
      showToast('Fetching latest Open-Meteo telemetry...', 'info');
      await loadLive();
    };
  }

  await loadLive();
}

function applyStationToDom(station) {
  const pill = document.getElementById('dash-data-source-pill');
  if (pill) {
    pill.textContent = station.isLive ? 'LIVE • Open-Meteo Copernicus CAMS' : 'SIMULATED DEMO FALLBACK';
    pill.className = `px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${station.isLive ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30' : 'bg-amber-500/15 text-amber-400 border-amber-500/30'}`;
  }

  const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  setText('dash-aqi-value', station.aqi);
  setText('dash-aqi-status', station.status);
  setText('dash-data-tag', station.isLive ? 'Live CAMS' : 'Simulated');
  setText('dash-pm25', station.metrics.pm25);
  setText('dash-pm10', station.metrics.pm10);
  setText('dash-no2', station.metrics.no2);
  setText('dash-o3', station.metrics.o3);
  setText('dash-temp', station.microclimate.temp);
  setText('dash-wind', station.microclimate.windSpeed);
  setText('dash-humidity', station.microclimate.humidity);
  setText('dash-pressure', station.microclimate.pressure);
  setText('dash-chart-subtitle', station.source);

  const aqiValEl = document.getElementById('dash-aqi-value');
  if (aqiValEl) {
    const aqiMeta = getAqiDetails(station.aqi);
    aqiValEl.className = `font-display-lg text-5xl font-extrabold ${aqiMeta.colorClass}`;
  }

  const headerAqi = document.getElementById('header-aqi-display');
  if (headerAqi) {
    headerAqi.textContent = `${station.status} (${station.aqi})`;
  }
}

function initTrajectoryChart(hourlyData) {
  const canvas = document.getElementById('trajectory-chart-canvas');
  if (!canvas || !hourlyData) return;

  const styles = getComputedStyle(document.documentElement);
  const tickColor = styles.getPropertyValue('--outline').trim() || '#918fa1';
  const cardBg = styles.getPropertyValue('--surface-card').trim() || '#1b1f2b';
  const textColor = styles.getPropertyValue('--on-surface').trim() || '#dfe2f2';

  const ctx = canvas.getContext('2d');
  if (trajectoryChart) trajectoryChart.destroy();

  const gradient = ctx.createLinearGradient(0, 0, 0, 240);
  gradient.addColorStop(0, 'rgba(80, 70, 229, 0.4)');
  gradient.addColorStop(1, 'rgba(80, 70, 229, 0.0)');

  trajectoryChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: hourlyData.map(f => f.time),
      datasets: [
        {
          label: 'US AQI',
          data: hourlyData.map(f => f.aqi),
          borderColor: '#6366f1',
          backgroundColor: gradient,
          borderWidth: 2.5,
          tension: 0.4,
          fill: true,
          pointBackgroundColor: hourlyData.map(f => getAqiColor(f.aqi)),
          pointRadius: 3.5,
          pointHoverRadius: 6
        },
        {
          label: 'PM2.5 (µg/m³)',
          data: hourlyData.map(f => f.pm25),
          borderColor: '#06b6d4',
          borderWidth: 1.75,
          borderDash: [4, 4],
          tension: 0.4,
          fill: false,
          pointRadius: 0
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: {
        duration: 750,
        easing: 'easeOutQuart'
      },
      plugins: {
        legend: { labels: { color: tickColor, font: { family: 'Inter', size: 11 } } },
        tooltip: {
          backgroundColor: cardBg,
          titleColor: textColor,
          bodyColor: textColor,
          borderColor: 'rgba(99, 102, 241, 0.4)',
          borderWidth: 1,
          padding: 10
        }
      },
      scales: {
        x: { grid: { color: 'rgba(145, 143, 161, 0.14)' }, ticks: { color: tickColor, font: { size: 10 } } },
        y: { grid: { color: 'rgba(145, 143, 161, 0.14)' }, ticks: { color: tickColor, font: { size: 10 } } }
      }
    }
  });
}
