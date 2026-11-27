// Personalized Daily Planner Page (Location-Aware)
import { LocationService } from '../services/locationService.js';
import { showToast } from '../utils/toast.js';
import { showModal } from '../utils/modal.js';

export function renderDailyPlanner() {
  const { city, country } = LocationService.getCurrentLocation();

  return `
    <div class="relative w-full flex-1 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-surface-container/40 via-surface-container-lowest to-surface-container-lowest overflow-y-auto px-4 md:px-8 py-6">
      
      <!-- Top Planner Header -->
      <div class="mb-6 p-5 rounded-2xl bg-surface-container/70 border border-outline-variant/30 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div class="flex items-center gap-2">
            <span class="text-xl">${country.flag}</span>
            <span class="text-xs uppercase font-bold tracking-wider text-secondary">${country.name} • ${city.name} Observatory</span>
          </div>
          <h2 class="font-headline-sm text-lg md:text-xl font-bold text-white mt-0.5">
            Atmospheric Daily Planner & Routine Shifting — ${city.name}
          </h2>
          <p class="text-xs md:text-sm text-on-surface-variant mt-1">
            Dynamic hourly exposure protection customized for ${city.name}'s diurnal inversion patterns.
          </p>
        </div>

        <div class="flex items-center gap-2">
          <button id="auto-reschedule-btn" class="px-4 py-2 rounded-xl bg-primary-container text-white text-xs font-semibold hover:brightness-110 shadow-lg shadow-indigo-500/20 transition-all flex items-center gap-1.5">
            <span class="material-symbols-outlined text-sm">bolt</span>
            <span>1-Click Auto-Reschedule</span>
          </button>
          <button id="sync-cal-btn" class="px-3 py-2 rounded-xl bg-surface-container-high text-xs text-outline hover:text-white transition-colors flex items-center gap-1">
            <span class="material-symbols-outlined text-sm">sync</span>
            <span>Sync Calendar</span>
          </button>
        </div>
      </div>

      <!-- Household Profile Tabs -->
      <div class="flex items-center gap-2 mb-6 overflow-x-auto pb-1">
        <button class="planner-profile-tab px-4 py-2 rounded-xl bg-primary-container text-white text-xs font-semibold flex items-center gap-1.5" data-profile="all">
          <span class="material-symbols-outlined text-sm">groups</span> All Household
        </button>
        <button class="planner-profile-tab px-4 py-2 rounded-xl bg-surface-container text-outline hover:text-white text-xs font-medium flex items-center gap-1.5" data-profile="elena">
          <span class="material-symbols-outlined text-sm">person</span> Elena (Solo)
        </button>
        <button class="planner-profile-tab px-4 py-2 rounded-xl bg-surface-container text-outline hover:text-white text-xs font-medium flex items-center gap-1.5" data-profile="leo">
          <span class="material-symbols-outlined text-sm">child_care</span> Leo (Pediatric Asthma)
        </button>
        <button class="planner-profile-tab px-4 py-2 rounded-xl bg-surface-container text-outline hover:text-white text-xs font-medium flex items-center gap-1.5" data-profile="mark">
          <span class="material-symbols-outlined text-sm">directions_bike</span> Mark (Transit)
        </button>
      </div>

      <!-- Schedule Timeline Cards -->
      <div class="space-y-3.5">
        
        <!-- Event 1: Morning Exercise -->
        <div class="p-4 rounded-2xl bg-surface-container/70 border border-outline-variant/30 shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <div class="flex items-start gap-3">
            <div class="p-2.5 rounded-xl bg-surface-container-high text-primary shrink-0 mt-0.5">
              <span class="material-symbols-outlined">fitness_center</span>
            </div>
            <div>
              <div class="flex items-center gap-2">
                <span class="text-xs font-bold text-primary">07:00 - 08:00</span>
                <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-400">Shifted to Indoor Gym</span>
              </div>
              <h3 class="text-sm font-bold text-white mt-0.5">Morning Aerobic Routine</h3>
              <p class="text-xs text-on-surface-variant mt-1">
                ${city.name} morning inversion particulate spike averted (${city.name} street AQI ${city.aqi} vs Indoor Sanctuary AQI 12).
              </p>
            </div>
          </div>
          <span class="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-400 self-end md:self-auto">Risk Averted</span>
        </div>

        <!-- Event 2: Commute -->
        <div class="p-4 rounded-2xl bg-surface-container/70 border border-outline-variant/30 shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <div class="flex items-start gap-3">
            <div class="p-2.5 rounded-xl bg-surface-container-high text-secondary shrink-0 mt-0.5">
              <span class="material-symbols-outlined">directions_subway</span>
            </div>
            <div>
              <div class="flex items-center gap-2">
                <span class="text-xs font-bold text-secondary">08:30 - 09:15</span>
                <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-400">Optimal Route</span>
              </div>
              <h3 class="text-sm font-bold text-white mt-0.5">Low-Exposure Commute: ${city.commuteClean}</h3>
              <p class="text-xs text-on-surface-variant mt-1">
                Avoiding ${city.commuteDirty} reduces toxic ultrafine particulate exposure by 72%.
              </p>
            </div>
          </div>
          <span class="px-3 py-1 rounded-full text-xs font-bold bg-primary/20 text-primary self-end md:self-auto">Certified Route</span>
        </div>

        <!-- Event 3: Pre-Ventilation Window -->
        <div class="p-4 rounded-2xl bg-surface-container/70 border border-outline-variant/30 shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <div class="flex items-start gap-3">
            <div class="p-2.5 rounded-xl bg-surface-container-high text-emerald-400 shrink-0 mt-0.5">
              <span class="material-symbols-outlined">cyclone</span>
            </div>
            <div>
              <div class="flex items-center gap-2">
                <span class="text-xs font-bold text-emerald-400">16:30 - 17:15</span>
                <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-400">Clean Air Window</span>
              </div>
              <h3 class="text-sm font-bold text-white mt-0.5">Pre-Ventilation Building Envelope Purge</h3>
              <p class="text-xs text-on-surface-variant mt-1">
                Peak atmospheric dispersion window across ${city.name}. Air quality drops to optimal AQI ${Math.round(city.aqi * 0.7)}.
              </p>
            </div>
          </div>
          <span class="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-400 self-end md:self-auto">Prime Window</span>
        </div>

        <!-- Event 4: Outdoor Recreation -->
        <div class="p-4 rounded-2xl bg-surface-container/70 border border-outline-variant/30 shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <div class="flex items-start gap-3">
            <div class="p-2.5 rounded-xl bg-surface-container-high text-amber-400 shrink-0 mt-0.5">
              <span class="material-symbols-outlined">park</span>
            </div>
            <div>
              <div class="flex items-center gap-2">
                <span class="text-xs font-bold text-amber-400">17:45 - 18:45</span>
                <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-primary/20 text-primary">Family Outdoor</span>
              </div>
              <h3 class="text-sm font-bold text-white mt-0.5">Family Walk: ${city.recreationSpot}</h3>
              <p class="text-xs text-on-surface-variant mt-1">
                Canopy microclimate provides pristine clean air pocket in ${city.name} before evening thermal inversion.
              </p>
            </div>
          </div>
          <span class="px-3 py-1 rounded-full text-xs font-bold bg-primary/20 text-primary self-end md:self-auto">Recommended</span>
        </div>
      </div>
    </div>
  `;
}

export function initDailyPlanner() {
  document.querySelectorAll('.planner-profile-tab').forEach(tab => {
    tab.onclick = () => {
      document.querySelectorAll('.planner-profile-tab').forEach(t => {
        t.classList.remove('bg-primary-container', 'text-white', 'font-semibold');
        t.classList.add('bg-surface-container', 'text-outline');
      });
      tab.classList.add('bg-primary-container', 'text-white', 'font-semibold');
      tab.classList.remove('bg-surface-container', 'text-outline');
      showToast(`Filtered schedule for: ${tab.innerText.trim()}`, 'info');
    };
  });

  const autoBtn = document.getElementById('auto-reschedule-btn');
  if (autoBtn) {
    autoBtn.onclick = () => {
      const { city } = LocationService.getCurrentLocation();
      showToast(`Autonomous Copilot synchronized schedule with ${city.name}'s diurnal inversion cycle!`, 'success');
    };
  }

  const syncBtn = document.getElementById('sync-cal-btn');
  if (syncBtn) {
    syncBtn.onclick = () => {
      const { city } = LocationService.getCurrentLocation();
      showModal({
        title: `Calendar Sync (${city.name})`,
        content: `
          <div class="flex flex-col gap-3">
            <p class="text-sm">AirAware AI synchronizes your outdoor events with real-time satellite predictions for ${city.name}.</p>
            <div class="p-3 bg-surface-container rounded-xl flex items-center gap-2.5">
              <span class="material-symbols-outlined text-primary text-xl">event_available</span>
              <div class="text-xs">
                <div class="font-bold text-white">Google Calendar & Outlook Synced</div>
                <div class="text-outline">4 protective shifts published for today</div>
              </div>
            </div>
          </div>
        `,
        confirmText: 'Sync Now',
        onConfirm: () => {
          showToast('Calendar updated with protective clean air alerts.', 'success');
        }
      });
    };
  }
}
