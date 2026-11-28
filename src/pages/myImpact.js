// My Impact / Atmospheric Mitigation Ledger (Real SQLite Totals + Dynamic Chart + Real CSV Export)
import { ImpactService } from '../services/impactService.js';
import { LocationService } from '../services/locationService.js';
import { AuthService } from '../services/authService.js';
import { showToast } from '../utils/toast.js';
import { showModal } from '../utils/modal.js';
import { escapeHtml } from '../utils/sanitize.js';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

let impactChart = null;
let ledgerData = { stats: {}, records: [] };
let activeSeries = 'co2';

export function renderMyImpact() {
  const user = AuthService.getCurrentUser() || { name: 'User' };

  return `
    <div class="relative w-full flex-1 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-surface-container-high/30 via-surface-container-lowest to-surface-container-lowest overflow-y-auto px-4 md:px-8 py-6">
      <div class="flex flex-col w-full gap-6">
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <span class="text-xs uppercase font-bold tracking-wider text-primary">Personal Mitigation Ledger</span>
            <h1 class="font-headline-lg text-headline-lg font-bold text-on-surface mt-1">
              My Impact <span class="text-outline font-light">/</span> <span class="text-primary">Clean-Air Accounting</span>
            </h1>
            <p class="text-sm text-on-surface-variant mt-1">
              Estimated CO₂ avoided and particulate exposure spared for <strong class="text-on-surface">${escapeHtml(user.name)}</strong> (based on your logged actions).
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <button id="impact-log-btn" class="px-3.5 py-2 rounded-xl bg-surface-container-high border border-outline-variant/50 text-xs font-semibold text-on-surface hover:border-primary/40 flex items-center gap-1.5">
              <span class="material-symbols-outlined text-sm text-primary">add_circle</span>
              <span>Log Action</span>
            </button>
            <button id="impact-methodology-btn" class="px-3.5 py-2 rounded-xl bg-surface-container-high border border-outline-variant/50 text-xs font-semibold text-secondary flex items-center gap-1.5">
              <span class="material-symbols-outlined text-sm">science</span>
              <span>Methodology</span>
            </button>
            <button id="export-csv-btn" class="px-4 py-2 rounded-xl bg-primary-container text-white text-xs font-semibold hover:brightness-110 shadow-lg flex items-center gap-1.5">
              <span class="material-symbols-outlined text-sm">download</span>
              <span>Export CSV Ledger</span>
            </button>
          </div>
        </div>

        <!-- Dynamic 4 KPI Pillars -->
        <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          <div class="p-5 rounded-2xl bg-surface-container/90 border border-outline-variant/40 shadow-md">
            <span class="text-xs uppercase text-outline font-semibold">Avoided Carbon Mass</span>
            <div class="flex items-baseline gap-2 mt-2">
              <span id="kpi-co2" class="text-3xl font-extrabold text-on-surface">0</span>
              <span class="text-xs font-semibold text-primary">kg CO₂e</span>
            </div>
            <div class="text-xs text-outline mt-2">≈ <span id="kpi-trees">0</span> trees annual equivalence</div>
          </div>

          <div class="p-5 rounded-2xl bg-surface-container/90 border border-outline-variant/40 shadow-md">
            <span class="text-xs uppercase text-outline font-semibold">PM2.5 Exposure Spared</span>
            <div class="flex items-baseline gap-2 mt-2">
              <span id="kpi-pm25" class="text-3xl font-extrabold text-on-surface">0</span>
              <span class="text-xs font-semibold text-secondary">mg PM2.5</span>
            </div>
            <div class="text-xs text-outline mt-2">Estimated avoided inhalation load</div>
          </div>

          <div class="p-5 rounded-2xl bg-surface-container/90 border border-outline-variant/40 shadow-md">
            <span class="text-xs uppercase text-outline font-semibold">Clean Air Cycled</span>
            <div class="flex items-baseline gap-2 mt-2">
              <span id="kpi-liters" class="text-3xl font-extrabold text-on-surface">0</span>
              <span class="text-xs font-semibold text-emerald-400">Liters</span>
            </div>
            <div class="text-xs text-outline mt-2">Via logged indoor &amp; transit actions</div>
          </div>

          <div class="p-5 rounded-2xl bg-surface-container/90 border border-outline-variant/40 shadow-md">
            <span class="text-xs uppercase text-outline font-semibold">Steward Merit Score</span>
            <div class="flex items-baseline gap-2 mt-2">
              <span id="kpi-points" class="text-3xl font-extrabold text-primary">0</span>
              <span class="text-xs font-semibold text-outline">pts</span>
            </div>
            <div class="text-xs text-outline mt-2"><span id="kpi-count">0</span> logged actions synced</div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <!-- Chart + Ledger Table -->
          <div class="lg:col-span-8 flex flex-col gap-6">
            <div class="p-5 rounded-2xl bg-surface-container/90 border border-outline-variant/40 shadow-md">
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <h2 class="font-headline-sm text-base font-bold text-on-surface">Action Impact Breakdown</h2>
                <div class="flex items-center gap-1.5 bg-surface-container-low p-1 rounded-xl text-xs">
                  <button class="series-toggle-btn px-2.5 py-1 rounded-lg bg-primary-container text-white font-semibold" data-series="co2">CO₂ (kg)</button>
                  <button class="series-toggle-btn px-2.5 py-1 rounded-lg text-outline hover:text-on-surface" data-series="pm25">PM2.5 (µg)</button>
                  <button class="series-toggle-btn px-2.5 py-1 rounded-lg text-outline hover:text-on-surface" data-series="liters">Clean Air (L)</button>
                </div>
              </div>
              <div class="relative w-full h-64">
                <canvas id="impact-chart-canvas"></canvas>
              </div>
            </div>

            <div class="p-5 rounded-2xl bg-surface-container/90 border border-outline-variant/40 shadow-md">
              <h3 class="font-headline-sm text-base font-bold text-on-surface mb-4">Execution History</h3>
              <div id="impact-ledger-list" class="flex flex-col gap-2.5"></div>
            </div>
          </div>

          <!-- Right Sidebar Cards -->
          <div class="lg:col-span-4 flex flex-col gap-6">
            <div class="p-5 rounded-2xl bg-surface-container/90 border border-outline-variant/40 shadow-md flex flex-col gap-3">
              <h3 class="text-base font-bold text-on-surface">Community Syndicate</h3>
              <p class="text-xs text-on-surface-variant leading-relaxed">Your logged mitigation actions directly boost your standing on the Community Leaderboard.</p>
              <a href="#community" class="inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-surface-container-high hover:border-primary/40 border border-outline-variant/40 text-primary text-xs font-semibold transition-colors">
                <span>Explore Community Challenges</span>
                <span class="material-symbols-outlined text-base">arrow_forward</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

export async function initMyImpact() {
  await loadAndRenderImpact();

  document.querySelectorAll('.series-toggle-btn').forEach(btn => {
    btn.onclick = () => {
      activeSeries = btn.getAttribute('data-series') || 'co2';
      document.querySelectorAll('.series-toggle-btn').forEach(b => {
        b.classList.remove('bg-primary-container', 'text-white', 'font-semibold');
        b.classList.add('text-outline');
      });
      btn.classList.add('bg-primary-container', 'text-white', 'font-semibold');
      btn.classList.remove('text-outline');
      renderImpactChart();
    };
  });

  const exportBtn = document.getElementById('export-csv-btn');
  if (exportBtn) {
    exportBtn.onclick = () => {
      ImpactService.downloadCsv();
      showToast('Downloading CSV Mitigation Ledger...', 'success');
    };
  }

  const methBtn = document.getElementById('impact-methodology-btn');
  if (methBtn) {
    methBtn.onclick = () => {
      showModal({
        title: 'Mitigation Estimation Methodology',
        content: `
          <div class="space-y-3 text-xs text-on-surface-variant leading-relaxed">
            <p><strong class="text-on-surface">1. Avoided CO₂e:</strong> Modeled using average passenger vehicle displacement (approx. 0.40 kg CO₂/mile avoided when shifting to rapid transit or EV carpool).</p>
            <p><strong class="text-on-surface">2. Spared PM2.5 Exposure:</strong> Estimated reduction comparing ambient roadside levels vs. indoor HEPA or subterranean transit exposure.</p>
            <p><strong class="text-on-surface">Note:</strong> Calculations are educational estimates based on user-logged activities.</p>
          </div>
        `,
        confirmText: 'Close',
        onConfirm: () => {}
      });
    };
  }

  const logBtn = document.getElementById('impact-log-btn');
  if (logBtn) {
    logBtn.onclick = () => {
      const { city } = LocationService.getCurrentLocation();
      showModal({
        title: 'Log New Mitigation Action',
        content: `
          <div class="flex flex-col gap-3">
            <label for="imp-type" class="text-xs font-semibold uppercase text-outline">Action Category</label>
            <select id="imp-type" class="w-full bg-surface-container-low border border-outline-variant/60 rounded-xl p-2.5 text-sm text-on-surface">
              <option value="commute">Public Transit Commute (${escapeHtml(city.commuteClean)})</option>
              <option value="indoor">Indoor Aerobic Workout Shift</option>
              <option value="purge">Clean-Window Cross Ventilation</option>
              <option value="ev">Zero-Emission EV Carpool</option>
              <option value="walk">Walking / Cycling Errand</option>
            </select>
          </div>
        `,
        confirmText: 'Log Action',
        onConfirm: async () => {
          const sel = document.getElementById('imp-type');
          await ImpactService.logAction({
            actionType: sel.value,
            actionTitle: sel.options[sel.selectedIndex].text,
            cityName: city.name
          });
          await loadAndRenderImpact();
          showToast('Mitigation action logged and synced!', 'success');
        }
      });
    };
  }
}

async function loadAndRenderImpact() {
  ledgerData = await ImpactService.getLedger();
  const s = ledgerData.stats || {};
  const setText = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  setText('kpi-co2', s.co2AvoidedKg ?? 0);
  setText('kpi-trees', s.treesEquivalent ?? 0);
  setText('kpi-pm25', s.particulateSparedMg ?? 0);
  setText('kpi-liters', (s.cleanAirLitersInhaled ?? 0).toLocaleString());
  setText('kpi-points', (s.points ?? 0).toLocaleString());
  setText('kpi-count', s.actionsCount ?? 0);

  const listEl = document.getElementById('impact-ledger-list');
  if (listEl) {
    const records = ledgerData.records || [];
    if (records.length === 0) {
      listEl.innerHTML = '<div class="text-xs text-outline p-4 text-center">No mitigation actions logged yet. Click Log Action above to record your first choice!</div>';
    } else {
      listEl.innerHTML = records.map(r => `
        <div class="p-3.5 rounded-xl bg-surface-container-low flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div class="text-sm font-semibold text-on-surface">${escapeHtml(r.action_title)}</div>
            <div class="text-xs text-outline mt-0.5">${escapeHtml(r.city_name)} • ${escapeHtml(r.created_at)}</div>
          </div>
          <div class="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold shrink-0">
            <span class="px-2 py-0.5 rounded bg-primary/15 text-primary">-${r.co2_kg} kg CO₂</span>
            <span class="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400">-${r.pm25_ug} µg PM2.5</span>
            <span class="px-2 py-0.5 rounded bg-surface-container-high text-on-surface">+${r.points} pts</span>
          </div>
        </div>
      `).join('');
    }
  }

  renderImpactChart();
}

function renderImpactChart() {
  const canvas = document.getElementById('impact-chart-canvas');
  if (!canvas) return;

  const records = [...(ledgerData.records || [])].slice(0, 7).reverse();
  const labels = records.map(r => r.action_title.slice(0, 16) + (r.action_title.length > 16 ? '…' : ''));
  const values = records.map(r => activeSeries === 'co2' ? r.co2_kg : (activeSeries === 'pm25' ? r.pm25_ug : r.clean_air_liters));
  const seriesLabel = activeSeries === 'co2' ? 'CO₂ Avoided (kg)' : (activeSeries === 'pm25' ? 'PM2.5 Spared (µg)' : 'Clean Air Cycled (L)');
  const barColor = activeSeries === 'co2' ? 'rgba(99, 102, 241, 0.75)' : (activeSeries === 'pm25' ? 'rgba(139, 92, 246, 0.75)' : 'rgba(16, 185, 129, 0.75)');

  const tickColor = getComputedStyle(document.documentElement).getPropertyValue('--outline').trim() || '#918fa1';

  const ctx = canvas.getContext('2d');
  if (impactChart) impactChart.destroy();

  impactChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [{ label: seriesLabel, data: values, backgroundColor: barColor, borderRadius: 6 }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { labels: { color: tickColor, font: { size: 11 } } } },
      scales: {
        x: { grid: { color: 'rgba(145, 143, 161, 0.12)' }, ticks: { color: tickColor, font: { size: 10 } } },
        y: { grid: { color: 'rgba(145, 143, 161, 0.12)' }, ticks: { color: tickColor, font: { size: 10 } } }
      }
    }
  });
}
