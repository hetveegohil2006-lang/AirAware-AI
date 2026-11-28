// Personalized Daily Planner (SQLite Persisted + Working Filters + Location-Aware)
import { LocationService } from '../services/locationService.js';
import { PlannerService } from '../services/plannerService.js';
import { showToast } from '../utils/toast.js';
import { showModal } from '../utils/modal.js';
import { escapeHtml } from '../utils/sanitize.js';

let plannerEvents = [];
let activeProfile = 'all';

export function renderDailyPlanner() {
  const { city, country } = LocationService.getCurrentLocation();

  return `
    <div class="relative w-full flex-1 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-surface-container-high/30 via-surface-container-lowest to-surface-container-lowest overflow-y-auto px-4 md:px-8 py-6">
      <div class="mb-6 p-5 rounded-2xl bg-surface-container/90 border border-outline-variant/40 shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div class="flex items-center gap-2">
            <span class="text-xl">${country.flag}</span>
            <span class="text-xs uppercase font-bold tracking-wider text-secondary">${escapeHtml(country.name)} • ${escapeHtml(city.name)} Observatory</span>
          </div>
          <h2 class="font-headline-sm text-lg md:text-xl font-bold text-on-surface mt-0.5">
            Atmospheric Daily Planner — ${escapeHtml(city.name)}
          </h2>
          <p class="text-xs md:text-sm text-on-surface-variant mt-1">
            Schedule activities around air-quality windows. Recommended corridor: <strong>${escapeHtml(city.commuteClean)}</strong> • Canopy: <strong>${escapeHtml(city.recreationSpot)}</strong>.
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <button id="add-planner-event-btn" class="px-3.5 py-2 rounded-xl bg-surface-container-high border border-outline-variant/40 text-xs font-semibold text-on-surface hover:border-primary/50 flex items-center gap-1">
            <span class="material-symbols-outlined text-sm text-primary">add</span>
            <span>Add Activity</span>
          </button>
          <button id="auto-reschedule-btn" class="px-4 py-2 rounded-xl bg-primary-container text-white text-xs font-semibold hover:brightness-110 shadow-lg shadow-indigo-500/20 transition-all flex items-center gap-1.5">
            <span class="material-symbols-outlined text-sm">bolt</span>
            <span>Auto-Shift Peak Hours</span>
          </button>
        </div>
      </div>

      <div class="flex items-center gap-2 mb-6 overflow-x-auto pb-1">
        <button class="planner-profile-tab px-4 py-2 rounded-xl bg-primary-container text-white text-xs font-semibold flex items-center gap-1.5 shrink-0" data-profile="all">
          <span class="material-symbols-outlined text-sm">groups</span> All Household
        </button>
        <button class="planner-profile-tab px-4 py-2 rounded-xl bg-surface-container border border-outline-variant/40 text-outline hover:text-on-surface text-xs font-medium flex items-center gap-1.5 shrink-0" data-profile="elena">
          <span class="material-symbols-outlined text-sm">person</span> Elena (Solo)
        </button>
        <button class="planner-profile-tab px-4 py-2 rounded-xl bg-surface-container border border-outline-variant/40 text-outline hover:text-on-surface text-xs font-medium flex items-center gap-1.5 shrink-0" data-profile="leo">
          <span class="material-symbols-outlined text-sm">child_care</span> Leo (Asthma Guard)
        </button>
        <button class="planner-profile-tab px-4 py-2 rounded-xl bg-surface-container border border-outline-variant/40 text-outline hover:text-on-surface text-xs font-medium flex items-center gap-1.5 shrink-0" data-profile="mark">
          <span class="material-symbols-outlined text-sm">directions_bike</span> Mark (Transit)
        </button>
      </div>

      <div id="planner-events-list" class="space-y-3.5">
        <div class="text-xs text-outline p-4">Loading schedule...</div>
      </div>
    </div>
  `;
}

export async function initDailyPlanner() {
  plannerEvents = await PlannerService.getEvents();
  renderPlannerList();

  document.querySelectorAll('.planner-profile-tab').forEach(tab => {
    tab.onclick = () => {
      activeProfile = tab.getAttribute('data-profile') || 'all';
      document.querySelectorAll('.planner-profile-tab').forEach(t => {
        t.classList.remove('bg-primary-container', 'text-white', 'font-semibold');
        t.classList.add('bg-surface-container', 'text-outline');
      });
      tab.classList.add('bg-primary-container', 'text-white', 'font-semibold');
      tab.classList.remove('bg-surface-container', 'text-outline');
      renderPlannerList();
    };
  });

  const autoBtn = document.getElementById('auto-reschedule-btn');
  if (autoBtn) {
    autoBtn.onclick = async () => {
      const res = await PlannerService.autoReschedule();
      plannerEvents = res.events || plannerEvents;
      renderPlannerList();
      showToast(res.shiftedCount > 0 ? `Shifted ${res.shiftedCount} morning event(s) away from peak rush pollution.` : 'All morning events are already protected.', 'success');
    };
  }

  const addBtn = document.getElementById('add-planner-event-btn');
  if (addBtn) {
    addBtn.onclick = () => {
      showModal({
        title: 'Add Atmospheric Schedule Activity',
        content: `
          <div class="flex flex-col gap-3">
            <div>
              <label for="new-ev-title" class="block text-xs font-semibold uppercase text-outline mb-1">Activity Title</label>
              <input type="text" id="new-ev-title" placeholder="e.g. Evening Park Jog" class="w-full bg-surface-container-low border border-outline-variant/60 rounded-xl p-2.5 text-sm text-on-surface" />
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label for="new-ev-time" class="block text-xs font-semibold uppercase text-outline mb-1">Time Window</label>
                <input type="text" id="new-ev-time" value="17:00 - 18:00" class="w-full bg-surface-container-low border border-outline-variant/60 rounded-xl p-2.5 text-sm text-on-surface" />
              </div>
              <div>
                <label for="new-ev-profile" class="block text-xs font-semibold uppercase text-outline mb-1">Member</label>
                <select id="new-ev-profile" class="w-full bg-surface-container-low border border-outline-variant/60 rounded-xl p-2.5 text-sm text-on-surface">
                  <option value="all">All Household</option>
                  <option value="elena">Elena</option>
                  <option value="leo">Leo</option>
                  <option value="mark">Mark</option>
                </select>
              </div>
            </div>
          </div>
        `,
        confirmText: 'Save Activity',
        onConfirm: async () => {
          const title = document.getElementById('new-ev-title')?.value.trim();
          const time_range = document.getElementById('new-ev-time')?.value.trim() || '17:00 - 18:00';
          const profile_tag = document.getElementById('new-ev-profile')?.value || 'all';
          if (!title) {
            showToast('Please enter an activity title.', 'warning');
            return false;
          }
          await PlannerService.createEvent({ title, time_range, profile_tag, category: 'Custom' });
          plannerEvents = await PlannerService.getEvents();
          renderPlannerList();
          showToast('Activity added to your schedule!', 'success');
        }
      });
    };
  }
}

function renderPlannerList() {
  const container = document.getElementById('planner-events-list');
  if (!container) return;

  const { city } = LocationService.getCurrentLocation();
  const visible = activeProfile === 'all'
    ? plannerEvents
    : plannerEvents.filter(e => e.profile_tag === activeProfile || e.profile_tag === 'all');

  if (visible.length === 0) {
    container.innerHTML = '<div class="p-6 rounded-2xl bg-surface-container text-center text-xs text-outline">No activities scheduled for this household profile.</div>';
    return;
  }

  container.innerHTML = visible.map(ev => {
    const contextTitle = ev.category === 'Commute' ? `${ev.title} (${city.commuteClean})`
      : (ev.category === 'Family Recreation' ? `${ev.title} — ${city.recreationSpot}` : ev.title);

    return `
      <div class="p-4 rounded-2xl bg-surface-container/90 border border-outline-variant/40 shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <label class="flex items-start gap-3 cursor-pointer flex-1">
          <input type="checkbox" class="planner-ev-cb accent-primary w-4 h-4 rounded mt-1 shrink-0" data-ev-id="${ev.id}" ${ev.completed ? 'checked' : ''} />
          <div>
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-xs font-bold text-primary">${escapeHtml(ev.time_range)}</span>
              <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-primary/15 text-primary uppercase">${escapeHtml(ev.status)}</span>
              <span class="px-2 py-0.5 rounded text-[10px] bg-surface-container-high text-outline uppercase">${escapeHtml(ev.profile_tag)}</span>
            </div>
            <h3 class="text-sm font-bold mt-0.5 ${ev.completed ? 'line-through text-outline' : 'text-on-surface'}">${escapeHtml(contextTitle)}</h3>
            <p class="text-xs text-on-surface-variant mt-1">${escapeHtml(ev.reason)}</p>
          </div>
        </label>
        <span class="px-3 py-1 rounded-full text-xs font-bold ${ev.completed ? 'bg-emerald-500/20 text-emerald-400' : 'bg-surface-container-high text-on-surface-variant'} self-end md:self-auto shrink-0">
          ${ev.completed ? 'Completed' : escapeHtml(ev.category)}
        </span>
      </div>
    `;
  }).join('');

  container.querySelectorAll('.planner-ev-cb').forEach(cb => {
    cb.onchange = async () => {
      const id = Number(cb.getAttribute('data-ev-id'));
      await PlannerService.toggleComplete(id);
      plannerEvents = await PlannerService.getEvents();
      renderPlannerList();
    };
  });
}
