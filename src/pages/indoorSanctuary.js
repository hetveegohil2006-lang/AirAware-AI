// Indoor Intelligence & Sanctuary Health Diagnostics (Interactive + SQLite State + Transparent Simulated IoT Label)
import { SanctuaryService } from '../services/sanctuaryService.js';
import { AtmosphericService } from '../services/atmosphericService.js';
import { showToast } from '../utils/toast.js';
import { showModal } from '../utils/modal.js';
import { escapeHtml } from '../utils/sanitize.js';
import { getAqiBadgeClass, getAqiDetails } from '../utils/aqiUtils.js';

let currentZones = [];
let activeProtocolFilter = 'all';
let purgeActive = false;
let autoMeshEnabled = true;

export function renderIndoorSanctuary() {
  const station = AtmosphericService.activeStation;

  return `
    <div class="relative w-full flex-1 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-surface-container-high/30 via-surface-container-lowest to-surface-container-lowest overflow-y-auto px-4 md:px-8 py-6">
      <div class="flex flex-col w-full gap-6">
        <!-- Top Sanctuary Banner -->
        <section class="flex flex-col gap-4">
          <div class="flex flex-col xl:flex-row xl:items-end justify-between gap-4">
            <div class="flex flex-col gap-1 max-w-3xl">
              <div class="flex flex-wrap items-center gap-2">
                <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-container/20 text-primary">
                  <span class="material-symbols-outlined text-sm animate-pulse">shield_with_heart</span>
                  <span class="text-xs uppercase tracking-wider font-semibold">Sanctuary Shield Console</span>
                </div>
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500/15 text-amber-400 border border-amber-500/30">
                  Simulated IoT Sensor Demo (State Saved in DB)
                </span>
              </div>
              <h1 class="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight mt-1">
                Indoor Intelligence <span class="text-primary font-normal">•</span> Sanctuary Health Index
              </h1>
              <p class="text-sm text-on-surface-variant">
                Room microclimate controls, filtration diagnostics, and protective indoor air protocols.
              </p>
            </div>

            <div class="flex items-center flex-wrap gap-2.5">
              <button id="cadr-guide-btn" aria-label="Open CADR and Indoor Air Science Guide" class="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-surface-container-high border border-outline-variant/40 text-on-surface text-xs font-semibold hover:border-primary/40 transition-all">
                <span class="material-symbols-outlined text-lg text-primary">menu_book</span>
                <span>CADR & Air Guide</span>
              </button>
              <button id="purge-btn" class="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary-container text-white text-xs font-semibold hover:brightness-110 shadow-lg transition-all">
                <span class="material-symbols-outlined text-lg">cyclone</span>
                <span id="purge-btn-label">Trigger Pre-Ventilation Purge</span>
              </button>
              <button id="room-audit-btn" class="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-container-high border border-outline-variant/40 text-on-surface text-xs font-semibold hover:border-primary/40 transition-all">
                <span class="material-symbols-outlined text-lg text-primary">assessment</span>
                <span>Generate Room Audit</span>
              </button>
              <div class="flex items-center gap-2 px-3 py-2 rounded-xl bg-surface-container border border-outline-variant/40">
                <span class="text-xs text-outline uppercase font-semibold tracking-wider">Auto-Mesh</span>
                <button id="mesh-toggle" type="button" role="switch" aria-checked="true" aria-label="Toggle Auto-Mesh"
                  class="relative w-11 h-6 rounded-full bg-primary-container transition-colors duration-200">
                  <span id="mesh-knob" class="absolute left-6 top-1 w-4 h-4 rounded-full bg-white shadow-md transition-all duration-200"></span>
                </button>
              </div>
            </div>
          </div>

          <!-- KPI Summary Row -->
          <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            <div class="rounded-2xl bg-surface-container/90 border border-outline-variant/40 p-4 shadow-md">
              <div class="flex items-center justify-between">
                <span class="text-xs uppercase font-semibold text-outline">Sanctuary Score</span>
                <span class="material-symbols-outlined text-primary">verified</span>
              </div>
              <div class="flex items-baseline gap-2 mt-2">
                <span id="sanc-overall-score" class="text-3xl font-extrabold text-on-surface">94</span>
                <span class="text-sm text-outline">/ 100</span>
              </div>
              <div class="text-xs text-on-surface-variant mt-2">Exterior AQI ${station.aqi} vs Simulated Indoor Avg 17</div>
            </div>

            <div class="rounded-2xl bg-surface-container/90 border border-outline-variant/40 p-4 shadow-md">
              <div class="flex items-center justify-between">
                <span class="text-xs uppercase font-semibold text-outline">Outdoor vs Indoor</span>
                <span class="material-symbols-outlined text-secondary">compare_arrows</span>
              </div>
              <div class="flex items-baseline gap-2 mt-2">
                <span class="text-3xl font-extrabold text-primary">-82%</span>
                <span class="text-xs text-outline uppercase">Estimated Delta</span>
              </div>
              <div class="text-xs text-on-surface-variant mt-2">Outdoor ${station.metrics.pm25} µg/m³ → Indoor ~5.3 µg/m³</div>
            </div>

            <div class="rounded-2xl bg-surface-container/90 border border-outline-variant/40 p-4 shadow-md">
              <div class="flex items-center justify-between">
                <span class="text-xs uppercase font-semibold text-outline">Envelope Status</span>
                <span class="material-symbols-outlined text-primary">lock</span>
              </div>
              <div class="text-3xl font-extrabold text-on-surface mt-2" id="sanc-envelope-status">SEALED</div>
              <div class="text-xs text-on-surface-variant mt-2">Next suggested flush: 16:30 – 17:15</div>
            </div>

            <div class="rounded-2xl bg-surface-container/90 border border-outline-variant/40 p-4 shadow-md">
              <div class="flex items-center justify-between">
                <span class="text-xs uppercase font-semibold text-outline">Scrubber Mesh</span>
                <span class="material-symbols-outlined text-emerald-400">air</span>
              </div>
              <div class="text-3xl font-extrabold text-on-surface mt-2">4 / 4</div>
              <div class="text-xs text-on-surface-variant mt-2">Simulated Units Online • Avg Fan <span id="sanc-avg-fan">40%</span></div>
            </div>
          </div>
        </section>

        <!-- Dynamic 4 Room Cards Grid -->
        <section class="flex flex-col gap-4">
          <div>
            <h2 class="font-headline-md text-lg font-bold text-on-surface">Microclimate Sanctuary Zones</h2>
            <p class="text-xs text-outline">Configure zone scrubbers and check off protective maintenance tasks</p>
          </div>
          <div id="sanctuary-zones-grid" class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div class="text-xs text-outline p-4">Loading room zones...</div>
          </div>
        </section>

        <!-- Lower Split Section: Fleet Table + Master Protocol Checklist -->
        <section class="grid grid-cols-1 xl:grid-cols-12 gap-6">
          <div class="xl:col-span-7 rounded-2xl bg-surface-container/90 border border-outline-variant/40 p-5 shadow-md flex flex-col gap-4">
            <div class="flex items-center justify-between">
              <div>
                <h2 class="text-base font-bold text-on-surface">Purifier Fleet Status</h2>
                <p class="text-xs text-outline">Simulated hardware control table synced with zone controls</p>
              </div>
              <span class="text-xs font-semibold text-primary bg-primary/15 px-2.5 py-1 rounded-full">Persisted Config</span>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-left text-xs">
                <thead>
                  <tr class="uppercase tracking-wider text-outline border-b border-outline-variant/30">
                    <th class="py-2.5 px-2">Zone</th>
                    <th class="py-2.5 px-2">Mode</th>
                    <th class="py-2.5 px-2">Fan Speed</th>
                    <th class="py-2.5 px-2">Filter Life</th>
                    <th class="py-2.5 px-2 text-right">Action</th>
                  </tr>
                </thead>
                <tbody id="sanctuary-fleet-tbody" class="text-on-surface divide-y divide-outline-variant/20"></tbody>
              </table>
            </div>
          </div>

          <div class="xl:col-span-5 rounded-2xl bg-surface-container/90 border border-outline-variant/40 p-5 shadow-md flex flex-col gap-4">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <span class="material-symbols-outlined text-primary">checklist</span>
                <h2 class="text-base font-bold text-on-surface">Master Protocol Checklist</h2>
              </div>
              <button id="complete-all-protocol-btn" class="text-xs font-semibold text-primary hover:underline">Complete All</button>
            </div>

            <div class="flex items-center gap-1 p-1 rounded-xl bg-surface-container-low overflow-x-auto">
              <button class="protocol-tab px-3 py-1 rounded-lg bg-primary-container text-white text-xs font-semibold whitespace-nowrap" data-filter="all">All Rooms</button>
              <button class="protocol-tab px-3 py-1 rounded-lg text-outline hover:text-on-surface text-xs whitespace-nowrap" data-filter="urgent">Urgent</button>
              <button class="protocol-tab px-3 py-1 rounded-lg text-outline hover:text-on-surface text-xs whitespace-nowrap" data-filter="routine">Daily Routine</button>
              <button class="protocol-tab px-3 py-1 rounded-lg text-outline hover:text-on-surface text-xs whitespace-nowrap" data-filter="asthma">Asthma Guard</button>
            </div>

            <div id="master-protocol-list" class="flex flex-col gap-2 max-h-72 overflow-y-auto"></div>
          </div>
        </section>
      </div>
    </div>
  `;
}

export async function initIndoorSanctuary() {
  currentZones = await SanctuaryService.getZones();
  renderZonesAndFleet();
  renderProtocolChecklist();

  const cadrBtn = document.getElementById('cadr-guide-btn');
  if (cadrBtn) {
    cadrBtn.onclick = () => {
      showModal({
        title: 'Indoor Air Science, CADR Sizing & Ventilation Guide',
        content: `
          <div class="flex flex-col gap-3 text-xs leading-relaxed max-h-[70vh] overflow-y-auto pr-1">
            <div class="p-3 rounded-xl bg-surface-container-low border border-primary/20">
              <h4 class="font-bold text-sm text-on-surface flex items-center gap-1.5 mb-1">
                <span class="material-symbols-outlined text-primary text-base">calculate</span>
                <span>CADR (Clean Air Delivery Rate) Rule of Thumb</span>
              </h4>
              <p class="text-on-surface-variant">
                AHAM recommends a CADR equal to at least <strong>two-thirds of the room's floor area</strong> in square feet (CADR = Room Sq Ft × 2/3). For example, a 300 sq ft living room requires a minimum smoke CADR of 200 CFM to deliver 5 Air Changes per Hour (ACH).
              </p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-2">
              <div class="p-3 rounded-xl bg-surface-container-low border border-outline-variant/40">
                <strong class="text-on-surface text-xs block mb-1">CO₂ Concentration Guidelines</strong>
                <ul class="space-y-1 text-on-surface-variant text-[11px]">
                  <li>• <strong>< 800 ppm:</strong> Optimal cognitive performance</li>
                  <li>• <strong>800–1000 ppm:</strong> Acceptable indoor baseline</li>
                  <li>• <strong>> 1000 ppm:</strong> Drowsiness & loss of focus</li>
                  <li>• <strong>> 1500 ppm:</strong> Severe decision-making impairment</li>
                </ul>
              </div>

              <div class="p-3 rounded-xl bg-surface-container-low border border-outline-variant/40">
                <strong class="text-on-surface text-xs block mb-1">Filtration Media Responsibilities</strong>
                <ul class="space-y-1 text-on-surface-variant text-[11px]">
                  <li>• <strong>True HEPA (H13):</strong> Traps 99.97% of PM2.5, pollen, dander, and mold spores</li>
                  <li>• <strong>Activated Carbon:</strong> Adsorbs cooking VOCs, benzene, ozone, and odors</li>
                  <li>• <strong>Pre-filter:</strong> Extends main HEPA life by capturing hair & coarse dust</li>
                </ul>
              </div>
            </div>

            <div class="p-2.5 rounded-xl bg-surface-container-high/60 border border-primary/20 text-[11px] text-outline">
              <strong>Sanctuary Recommendation:</strong> Maintain bedroom doors latched with HEPA units operating at whisper speed (< 32 dB) throughout sleep cycles to ensure PM2.5 remains below 5 µg/m³.
            </div>
          </div>
        `,
        confirmText: 'Understood',
        onConfirm: () => {}
      });
    };
  }

  const purgeBtn = document.getElementById('purge-btn');
  const purgeLabel = document.getElementById('purge-btn-label');
  if (purgeBtn) {
    purgeBtn.onclick = async () => {
      purgeActive = !purgeActive;
      await SanctuaryService.setPurge(purgeActive);
      currentZones = await SanctuaryService.getZones();
      renderZonesAndFleet();
      if (purgeLabel) purgeLabel.textContent = purgeActive ? 'Stop Pre-Ventilation Purge' : 'Trigger Pre-Ventilation Purge';
      purgeBtn.classList.toggle('animate-pulse', purgeActive);
      const envEl = document.getElementById('sanc-envelope-status');
      if (envEl) envEl.textContent = purgeActive ? 'PURGING' : 'SEALED';
      showToast(purgeActive ? 'Pre-Ventilation Purge triggered (all zones boosted to 100%).' : 'Purge stopped; units returned to Auto-Eco.', purgeActive ? 'success' : 'info');
    };
  }

  const meshToggle = document.getElementById('mesh-toggle');
  const meshKnob = document.getElementById('mesh-knob');
  if (meshToggle && meshKnob) {
    meshToggle.onclick = () => {
      autoMeshEnabled = !autoMeshEnabled;
      meshToggle.setAttribute('aria-checked', String(autoMeshEnabled));
      meshToggle.classList.toggle('bg-primary-container', autoMeshEnabled);
      meshToggle.classList.toggle('bg-surface-container-highest', !autoMeshEnabled);
      meshKnob.classList.toggle('left-6', autoMeshEnabled);
      meshKnob.classList.toggle('left-1', !autoMeshEnabled);
      showToast(`Auto-Mesh coordination ${autoMeshEnabled ? 'enabled' : 'paused'}.`, 'info');
    };
  }

  const auditBtn = document.getElementById('room-audit-btn');
  if (auditBtn) {
    auditBtn.onclick = () => {
      const avgFan = currentZones.length ? Math.round(currentZones.reduce((s, z) => s + z.fan_speed, 0) / currentZones.length) : 35;
      showModal({
        title: 'Sanctuary Environmental Health Audit (Demo)',
        content: `
          <div class="flex flex-col gap-3">
            <div class="p-3 rounded-xl bg-surface-container-low border border-primary/20 flex items-center justify-between">
              <div>
                <span class="text-xs text-outline uppercase font-semibold">Sanctuary Score</span>
                <div class="text-xl font-bold text-on-surface">94 / 100 • Optimal</div>
              </div>
              <span class="material-symbols-outlined text-3xl text-emerald-400">verified_user</span>
            </div>
            <div class="text-xs space-y-1.5 text-on-surface-variant">
              <div>• Monitored Zones: <strong class="text-on-surface">${currentZones.length}</strong></div>
              <div>• Average Scrubber Fan Speed: <strong class="text-on-surface">${avgFan}%</strong></div>
              <div>• Note: Room hardware metrics represent simulated demonstration telemetry.</div>
            </div>
          </div>
        `,
        confirmText: 'Download Summary',
        onConfirm: () => {
          const text = currentZones.map(z => `${z.name}: Mode=${z.purifier_mode}, Fan=${z.fan_speed}%, Filter=${z.filter_life}%`).join('\n');
          const blob = new Blob([`AirAware AI Sanctuary Audit (Demo Telemetry)\n\n${text}`], { type: 'text/plain' });
          const a = document.createElement('a');
          a.href = URL.createObjectURL(blob);
          a.download = 'sanctuary-audit.txt';
          a.click();
          showToast('Audit summary downloaded.', 'success');
        }
      });
    };
  }

  document.querySelectorAll('.protocol-tab').forEach(tab => {
    tab.onclick = () => {
      activeProtocolFilter = tab.getAttribute('data-filter') || 'all';
      document.querySelectorAll('.protocol-tab').forEach(t => {
        t.classList.remove('bg-primary-container', 'text-white', 'font-semibold');
        t.classList.add('text-outline');
      });
      tab.classList.add('bg-primary-container', 'text-white', 'font-semibold');
      tab.classList.remove('text-outline');
      renderProtocolChecklist();
    };
  });

  const completeAllBtn = document.getElementById('complete-all-protocol-btn');
  if (completeAllBtn) {
    completeAllBtn.onclick = async () => {
      await Promise.all(currentZones.map(z => SanctuaryService.updateZone(z.zone_id, { completeAll: true })));
      currentZones = await SanctuaryService.getZones();
      renderZonesAndFleet();
      renderProtocolChecklist();
      showToast('All sanctuary protocol tasks marked complete.', 'success');
    };
  }
}

function renderZoneCard(zone) {
  return `
    <div class="rounded-2xl bg-surface-container/90 border border-outline-variant/40 p-5 flex flex-col gap-4 shadow-md">
      <div class="flex items-start justify-between gap-2">
        <div class="flex items-center gap-3">
          <div class="p-2.5 rounded-xl bg-primary-container/20 text-primary">
            <span class="material-symbols-outlined text-2xl">${escapeHtml(zone.icon)}</span>
          </div>
          <div>
            <h3 class="text-base font-bold text-on-surface">${escapeHtml(zone.name)}</h3>
            <span class="text-xs text-outline">${escapeHtml(zone.status)}</span>
          </div>
        </div>
        <span class="px-2.5 py-1 rounded-full text-xs font-bold ${getAqiBadgeClass(zone.aqi)}">AQI ${zone.aqi} • ${getAqiDetails(zone.aqi).label}</span>
      </div>

      <div class="grid grid-cols-4 gap-2 p-3 rounded-xl bg-surface-container-low text-center">
        <div><span class="text-[10px] text-outline uppercase">PM2.5</span><div class="text-sm font-bold text-on-surface">${zone.pm25}</div></div>
        <div><span class="text-[10px] text-outline uppercase">CO₂</span><div class="text-sm font-bold text-on-surface">${zone.co2} ppm</div></div>
        <div><span class="text-[10px] text-outline uppercase">Temp</span><div class="text-sm font-bold text-on-surface">${zone.temp}°C</div></div>
        <div><span class="text-[10px] text-outline uppercase">RH</span><div class="text-sm font-bold text-on-surface">${zone.humidity}%</div></div>
      </div>

      <div class="flex items-center justify-between p-3 rounded-xl bg-surface-container-low">
        <div>
          <div class="text-xs font-semibold text-on-surface">${escapeHtml(zone.purifier_mode)} • ${zone.fan_speed}% Fan</div>
          <div class="text-[11px] text-outline">HEPA Filter Life: ${zone.filter_life}%</div>
        </div>
        <button type="button" data-zone-id="${escapeHtml(zone.zone_id)}" class="configure-zone-btn px-3 py-1.5 rounded-lg bg-surface-container-high border border-outline-variant/40 text-xs font-semibold text-on-surface hover:border-primary/50 transition-colors">
          Configure
        </button>
      </div>

      <div class="flex flex-col gap-1.5">
        ${(zone.checklist || []).map(task => `
          <label class="flex items-center gap-2 p-2 rounded-lg bg-surface-container-low/70 hover:bg-surface-container-high/60 cursor-pointer text-xs">
            <input type="checkbox" class="zone-task-cb accent-primary w-4 h-4 rounded" data-zone-id="${escapeHtml(zone.zone_id)}" data-task-id="${escapeHtml(task.id)}" ${task.done ? 'checked' : ''} />
            <span class="${task.done ? 'line-through text-outline' : 'text-on-surface'}">${escapeHtml(task.label)}</span>
          </label>
        `).join('')}
      </div>
    </div>
  `;
}

function renderFleetRow(z) {
  return `
    <tr class="hover:bg-surface-container-high/40">
      <td class="py-2.5 px-2 font-semibold">${escapeHtml(z.name)}</td>
      <td class="py-2.5 px-2 text-on-surface-variant">${escapeHtml(z.purifier_mode)}</td>
      <td class="py-2.5 px-2 font-semibold text-primary">${z.fan_speed}%</td>
      <td class="py-2.5 px-2">${z.filter_life}%</td>
      <td class="py-2.5 px-2 text-right">
        <button type="button" data-boost-zone="${escapeHtml(z.zone_id)}" class="boost-zone-btn px-2.5 py-1 rounded-lg bg-primary/15 text-primary hover:bg-primary-container hover:text-white text-[11px] font-semibold transition-colors">
          Boost 100%
        </button>
      </td>
    </tr>
  `;
}

function renderZonesAndFleet() {
  const grid = document.getElementById('sanctuary-zones-grid');
  const tbody = document.getElementById('sanctuary-fleet-tbody');
  const avgFanEl = document.getElementById('sanc-avg-fan');

  if (avgFanEl && currentZones.length > 0) {
    const avg = Math.round(currentZones.reduce((s, z) => s + z.fan_speed, 0) / currentZones.length);
    avgFanEl.textContent = `${avg}%`;
  }

  if (grid) {
    grid.innerHTML = currentZones.map(renderZoneCard).join('');

    grid.querySelectorAll('.configure-zone-btn').forEach(btn => {
      btn.onclick = () => openZoneConfigModal(btn.getAttribute('data-zone-id'));
    });

    grid.querySelectorAll('.zone-task-cb').forEach(cb => {
      cb.onchange = async () => {
        const zoneId = cb.getAttribute('data-zone-id');
        const taskId = cb.getAttribute('data-task-id');
        await SanctuaryService.updateZone(zoneId, { toggleTaskId: taskId });
        currentZones = await SanctuaryService.getZones();
        renderZonesAndFleet();
        renderProtocolChecklist();
      };
    });
  }

  if (tbody) {
    tbody.innerHTML = currentZones.map(renderFleetRow).join('');

    tbody.querySelectorAll('.boost-zone-btn').forEach(btn => {
      btn.onclick = async () => {
        const zoneId = btn.getAttribute('data-boost-zone');
        await SanctuaryService.updateZone(zoneId, { fanSpeed: 100, purifierMode: 'Boost 100%' });
        currentZones = await SanctuaryService.getZones();
        renderZonesAndFleet();
        showToast('Zone purifier boosted to 100%.', 'success');
      };
    });
  }
}

function renderProtocolChecklist() {
  const listEl = document.getElementById('master-protocol-list');
  if (!listEl) return;

  const allTasks = [];
  currentZones.forEach(z => {
    (z.checklist || []).forEach(t => {
      allTasks.push({ ...t, zoneId: z.zone_id, zoneName: z.name });
    });
  });

  const filtered = activeProtocolFilter === 'all'
    ? allTasks
    : allTasks.filter(t => t.category === activeProtocolFilter);

  if (filtered.length === 0) {
    listEl.innerHTML = '<div class="text-xs text-outline p-4 text-center">No protocol tasks in this category.</div>';
    return;
  }

  listEl.innerHTML = filtered.map(t => `
    <div class="flex items-center justify-between p-2.5 rounded-xl bg-surface-container-low text-xs gap-2">
      <label class="flex items-center gap-2.5 cursor-pointer flex-1">
        <input type="checkbox" class="master-task-cb accent-primary w-4 h-4 rounded" data-zone-id="${escapeHtml(t.zoneId)}" data-task-id="${escapeHtml(t.id)}" ${t.done ? 'checked' : ''} />
        <div>
          <div class="${t.done ? 'line-through text-outline' : 'text-on-surface font-medium'}">${escapeHtml(t.label)}</div>
          <div class="text-[10px] text-outline">${escapeHtml(t.zoneName)} • ${escapeHtml(t.category)}</div>
        </div>
      </label>
      <button type="button" data-flush-zone="${escapeHtml(t.zoneId)}" class="mini-flush-btn px-2 py-1 rounded-lg bg-surface-container-high text-primary hover:bg-primary-container hover:text-white text-[10px] font-semibold">
        Flush
      </button>
    </div>
  `).join('');

  listEl.querySelectorAll('.master-task-cb').forEach(cb => {
    cb.onchange = async () => {
      await SanctuaryService.updateZone(cb.getAttribute('data-zone-id'), { toggleTaskId: cb.getAttribute('data-task-id') });
      currentZones = await SanctuaryService.getZones();
      renderZonesAndFleet();
      renderProtocolChecklist();
    };
  });

  listEl.querySelectorAll('.mini-flush-btn').forEach(btn => {
    btn.onclick = async () => {
      const zId = btn.getAttribute('data-flush-zone');
      await SanctuaryService.updateZone(zId, { fanSpeed: 85, purifierMode: 'CO2 Flush' });
      currentZones = await SanctuaryService.getZones();
      renderZonesAndFleet();
      showToast('Triggered 3-minute mechanical air flush in selected zone.', 'success');
    };
  });
}

function openZoneConfigModal(zoneId) {
  const zone = currentZones.find(z => z.zone_id === zoneId);
  if (!zone) return;

  showModal({
    title: `Configure ${zone.name} Purifier`,
    content: `
      <div class="flex flex-col gap-4">
        <div>
          <label for="modal-zone-mode" class="block text-xs font-semibold uppercase text-outline mb-1">Operating Mode</label>
          <select id="modal-zone-mode" class="w-full bg-surface-container-low border border-outline-variant/60 rounded-xl p-2.5 text-sm text-on-surface">
            ${['Auto-Eco', 'Whisper Silent', 'Active Eco', 'Turbo Extract', 'Boost 100%'].map(m =>
              `<option value="${m}" ${zone.purifier_mode === m ? 'selected' : ''}>${m}</option>`
            ).join('')}
          </select>
        </div>
        <div>
          <label for="modal-zone-fan" class="block text-xs font-semibold uppercase text-outline mb-1">
            Fan Speed: <span id="modal-fan-val" class="text-primary">${zone.fan_speed}%</span>
          </label>
          <input type="range" id="modal-zone-fan" min="10" max="100" step="5" value="${zone.fan_speed}" class="w-full accent-primary" />
        </div>
      </div>
    `,
    confirmText: 'Save Zone Config',
    onConfirm: async () => {
      const mode = document.getElementById('modal-zone-mode')?.value || zone.purifier_mode;
      const speed = Number(document.getElementById('modal-zone-fan')?.value || zone.fan_speed);
      await SanctuaryService.updateZone(zoneId, { purifierMode: mode, fanSpeed: speed });
      currentZones = await SanctuaryService.getZones();
      renderZonesAndFleet();
      showToast(`${zone.name} updated to ${mode} (${speed}%).`, 'success');
    }
  });

  const slider = document.getElementById('modal-zone-fan');
  const label = document.getElementById('modal-fan-val');
  if (slider && label) {
    slider.oninput = () => { label.textContent = `${slider.value}%`; };
  }
}
