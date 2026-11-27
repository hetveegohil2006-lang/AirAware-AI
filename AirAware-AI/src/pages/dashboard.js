// Atmospheric Intelligence Dashboard Page (Location-Adaptive)
import { AtmosphericService } from '../services/atmosphericService.js';
import { LocationService } from '../services/locationService.js';
import { showToast } from '../utils/toast.js';
import { showModal } from '../utils/modal.js';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

let trajectoryChart = null;

export function renderDashboard() {
  const station = AtmosphericService.activeStation;
  const { country, city } = LocationService.getCurrentLocation();

  const aqiColor = city.aqi <= 50 ? 'text-emerald-400' : (city.aqi <= 100 ? 'text-amber-400' : 'text-rose-400');
  const aqiBadgeBg = city.aqi <= 50 ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' : (city.aqi <= 100 ? 'bg-amber-500/20 text-amber-400 border-amber-500/30' : 'bg-rose-500/20 text-rose-400 border-rose-500/30');

  return `
    <div class="relative w-full flex-1 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-surface-container/40 via-surface-container-lowest to-surface-container-lowest overflow-y-auto px-4 md:px-8 py-6">
      
      <!-- Top Alert Hero Banner adapted to City -->
      <div class="mb-6 p-5 rounded-2xl bg-gradient-to-r from-surface-container-low via-surface-container to-surface-container-low border border-primary/20 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div class="flex items-start gap-3.5">
          <div class="p-2.5 rounded-xl bg-primary/10 text-primary shrink-0 mt-0.5">
            <span class="material-symbols-outlined text-2xl">satellite_alt</span>
          </div>
          <div>
            <div class="flex items-center gap-2">
              <span class="text-lg">${country.flag}</span>
              <span class="text-xs uppercase font-bold tracking-wider text-secondary">${country.name} • ${city.name} Atmospheric Vector</span>
            </div>
            <h2 class="font-headline-sm text-base md:text-lg font-bold text-white mt-0.5">
              ${city.inversionRisk} detected across ${city.name}.
            </h2>
            <p class="text-xs md:text-sm text-on-surface-variant mt-1 max-w-3xl leading-relaxed">
              ${city.advisory} Recommended shift: Delay outdoor aerobic exposure or utilize filtered indoor sanctuary until 16:30.
            </p>
          </div>
        </div>
        <div class="flex items-center gap-2 self-end md:self-auto shrink-0">
          <button id="view-plan-btn" class="px-4 py-2 rounded-xl bg-primary-container text-white text-xs font-semibold hover:brightness-110 shadow-lg shadow-indigo-500/20 transition-all flex items-center gap-1.5">
            <span class="material-symbols-outlined text-sm">calendar_month</span>
            <span>View Today's Plan</span>
          </button>
        </div>
      </div>

      <!-- Core Telemetry Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        
        <!-- Live AQI Dial Card -->
        <div class="p-5 rounded-2xl bg-surface-container/70 backdrop-blur-xl border border-outline-variant/30 shadow-xl flex flex-col justify-between">
          <div class="flex items-center justify-between">
            <span class="text-xs font-semibold text-outline uppercase tracking-wider">Real-Time AQI Index</span>
            <span class="px-2.5 py-0.5 rounded-full text-xs font-bold border ${aqiBadgeBg}">${city.status}</span>
          </div>
          <div class="flex items-baseline gap-3 my-4">
            <span class="font-display-lg text-5xl font-extrabold ${aqiColor}">${city.aqi}</span>
            <span class="text-xs text-outline">US-EPA Scale</span>
          </div>
          <div class="flex items-center justify-between text-xs text-outline pt-2 border-t border-outline-variant/20">
            <span>WHO 24h Baseline: 15 µg</span>
            <span class="text-primary font-medium">Optimal Window at 16:30</span>
          </div>
        </div>

        <!-- PM2.5 & PM10 Card -->
        <div class="p-5 rounded-2xl bg-surface-container/70 backdrop-blur-xl border border-outline-variant/30 shadow-xl flex flex-col justify-between">
          <div class="flex items-center justify-between">
            <span class="text-xs font-semibold text-outline uppercase tracking-wider">Particulate Density</span>
            <span class="material-symbols-outlined text-primary text-lg">grain</span>
          </div>
          <div class="grid grid-cols-2 gap-3 my-3">
            <div>
              <span class="text-[10px] text-outline uppercase font-semibold">PM2.5 Fine</span>
              <div class="text-2xl font-bold text-white mt-0.5">${city.pm25} <span class="text-xs font-normal text-outline">µg/m³</span></div>
            </div>
            <div>
              <span class="text-[10px] text-outline uppercase font-semibold">PM10 Coarse</span>
              <div class="text-2xl font-bold text-white mt-0.5">${city.pm10} <span class="text-xs font-normal text-outline">µg/m³</span></div>
            </div>
          </div>
          <div class="w-full bg-surface-container-highest rounded-full h-1.5 overflow-hidden">
            <div class="bg-primary-container h-1.5 rounded-full" style="width: ${Math.min(100, (city.pm25 / 100) * 100)}%"></div>
          </div>
        </div>

        <!-- Microclimate Weather & Wind Vectors -->
        <div class="p-5 rounded-2xl bg-surface-container/70 backdrop-blur-xl border border-outline-variant/30 shadow-xl flex flex-col justify-between">
          <div class="flex items-center justify-between">
            <span class="text-xs font-semibold text-outline uppercase tracking-wider">Boundary Microclimate</span>
            <span class="material-symbols-outlined text-secondary text-lg">air</span>
          </div>
          <div class="grid grid-cols-2 gap-3 my-3">
            <div>
              <span class="text-[10px] text-outline uppercase font-semibold">Temperature</span>
              <div class="text-2xl font-bold text-white mt-0.5">${city.temp}</div>
            </div>
            <div>
              <span class="text-[10px] text-outline uppercase font-semibold">Wind Speed</span>
              <div class="text-2xl font-bold text-white mt-0.5">${city.wind}</div>
            </div>
          </div>
          <div class="flex items-center justify-between text-xs text-outline pt-2 border-t border-outline-variant/20">
            <span>Humidity: ${city.humidity}</span>
            <span>Pressure: ${city.pressure}</span>
          </div>
        </div>

        <!-- Quick Atmospheric Protection Card -->
        <div class="p-5 rounded-2xl bg-surface-container/70 backdrop-blur-xl border border-outline-variant/30 shadow-xl flex flex-col justify-between">
          <div class="flex items-center justify-between">
            <span class="text-xs font-semibold text-outline uppercase tracking-wider">Sanctuary Shield</span>
            <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          </div>
          <div class="my-2">
            <div class="text-sm font-bold text-white flex items-center gap-1.5">
              <span class="material-symbols-outlined text-primary text-base">shield</span>
              <span>Indoor HEPA Active</span>
            </div>
            <p class="text-xs text-on-surface-variant mt-1 leading-relaxed">
              Living Room & Bedroom scrubbers cycling at 4.2 ACH.
            </p>
          </div>
          <button id="set-window-alert-btn" class="w-full py-2 rounded-xl bg-surface-container-high hover:bg-surface-container-highest text-xs font-semibold text-primary border border-primary/20 transition-all flex items-center justify-center gap-1">
            <span class="material-symbols-outlined text-sm">notification_add</span>
            <span>Set 16:30 Clean Window Alert</span>
          </button>
        </div>
      </div>

      <!-- 24-Hour Atmospheric Trajectory Chart Section -->
      <div class="mb-6 p-5 rounded-2xl bg-surface-container/70 backdrop-blur-xl border border-outline-variant/30 shadow-xl">
        <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
          <div>
            <h3 class="font-headline-sm text-base md:text-lg font-bold text-white flex items-center gap-2">
              <span class="material-symbols-outlined text-primary">timeline</span>
              <span>24-Hour Atmospheric Trajectory & Inversion Cycle — ${city.name}</span>
            </h3>
            <p class="text-xs text-outline mt-0.5">Satellite predictive trajectory calibrated via DeepOrbital Array</p>
          </div>
          <div class="flex items-center gap-2">
            <button class="px-3 py-1 rounded-lg bg-primary-container text-white text-xs font-semibold">24H Curve</button>
            <button id="log-mitigation-action-btn" class="px-3 py-1 rounded-lg bg-surface-container-high text-xs text-outline hover:text-white transition-colors flex items-center gap-1">
              <span class="material-symbols-outlined text-sm">check_circle</span>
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
        
        <div class="p-5 rounded-2xl bg-surface-container/70 border border-outline-variant/30 shadow-lg">
          <div class="flex items-center gap-2 text-primary text-xs font-bold uppercase mb-2">
            <span class="material-symbols-outlined text-sm">directions_subway</span>
            <span>Recommended Commute Corridor</span>
          </div>
          <h4 class="text-sm font-bold text-white">${city.commuteClean}</h4>
          <p class="text-xs text-on-surface-variant mt-1 leading-relaxed">
            Avoids particulate exposure along ${city.commuteDirty} (saves ~72% PM2.5 inhalation).
          </p>
        </div>

        <div class="p-5 rounded-2xl bg-surface-container/70 border border-outline-variant/30 shadow-lg">
          <div class="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase mb-2">
            <span class="material-symbols-outlined text-sm">park</span>
            <span>Outdoor Clean-Air Canopy</span>
          </div>
          <h4 class="text-sm font-bold text-white">${city.recreationSpot}</h4>
          <p class="text-xs text-on-surface-variant mt-1 leading-relaxed">
            Vegetative canopy air pocket exhibiting 40% lower fine particulate than street corridors.
          </p>
        </div>

        <div class="p-5 rounded-2xl bg-surface-container/70 border border-outline-variant/30 shadow-lg">
          <div class="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase mb-2">
            <span class="material-symbols-outlined text-sm">home_and_garden</span>
            <span>Building Envelope Status</span>
          </div>
          <h4 class="text-sm font-bold text-white">Pre-Ventilation Purge Ready</h4>
          <p class="text-xs text-on-surface-variant mt-1 leading-relaxed">
            Window latches sealed. Automated 15-minute flush scheduled for ${city.name} dispersion window.
          </p>
        </div>
      </div>
    </div>
  `;
}

export function initDashboard() {
  initTrajectoryChart();

  const planBtn = document.getElementById('view-plan-btn');
  if (planBtn) {
    planBtn.onclick = () => {
      window.location.hash = '#daily-planner';
    };
  }

  const alertBtn = document.getElementById('set-window-alert-btn');
  if (alertBtn) {
    alertBtn.onclick = () => {
      const { city } = LocationService.getCurrentLocation();
      showToast(`Clean-Air Window Alert scheduled for 16:30 in ${city.name}.`, 'success');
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
            <p>Record a clean-air protective choice to verify in your Atmospheric Mitigation Ledger.</p>
            <label class="block text-xs font-semibold uppercase text-outline">Action Type</label>
            <select id="action-type-select" class="w-full bg-surface-container-high border border-outline-variant/40 rounded-lg p-2.5 text-sm text-white">
              <option value="commute">Shifted to ${city.commuteClean}</option>
              <option value="indoor">Indoor Aerobic Workout Shift</option>
              <option value="purge">Sanctuary Pre-Ventilation Purge</option>
            </select>
          </div>
        `,
        confirmText: 'Verify & Log',
        onConfirm: () => {
          showToast('Action verified via sensor mesh and added to your ledger! (+150 pts)', 'success');
        }
      });
    };
  }
}

function initTrajectoryChart() {
  const canvas = document.getElementById('trajectory-chart-canvas');
  if (!canvas) return;

  const forecast = AtmosphericService.get24HourForecast();
  const ctx = canvas.getContext('2d');
  if (trajectoryChart) trajectoryChart.destroy();

  const gradient = ctx.createLinearGradient(0, 0, 0, 240);
  gradient.addColorStop(0, 'rgba(80, 70, 229, 0.45)');
  gradient.addColorStop(0.6, 'rgba(80, 70, 229, 0.1)');
  gradient.addColorStop(1, 'rgba(15, 19, 30, 0)');

  trajectoryChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: forecast.map(f => f.time),
      datasets: [
        {
          label: 'Atmospheric AQI',
          data: forecast.map(f => f.aqi),
          borderColor: '#8B7CF6',
          backgroundColor: gradient,
          borderWidth: 2.5,
          tension: 0.4,
          fill: true,
          pointBackgroundColor: forecast.map(f => f.aqi <= 50 ? '#4ade80' : (f.aqi > 100 ? '#fb7185' : '#fbbf24')),
          pointRadius: 4,
          pointHoverRadius: 6
        },
        {
          label: 'PM2.5 (µg/m³)',
          data: forecast.map(f => f.pm25),
          borderColor: '#7bd4dd',
          borderWidth: 1.5,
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
      plugins: {
        legend: {
          labels: { color: '#918fa1', font: { family: 'Inter', size: 11 } }
        },
        tooltip: {
          backgroundColor: 'rgba(27, 31, 43, 0.95)',
          titleColor: '#ffffff',
          bodyColor: '#dfe2f2',
          borderColor: 'rgba(80, 70, 229, 0.4)',
          borderWidth: 1,
          padding: 10
        }
      },
      scales: {
        x: {
          grid: { color: 'rgba(145, 143, 161, 0.1)' },
          ticks: { color: '#918fa1', font: { size: 10 } }
        },
        y: {
          grid: { color: 'rgba(145, 143, 161, 0.1)' },
          ticks: { color: '#918fa1', font: { size: 10 } }
        }
      }
    }
  });
}
