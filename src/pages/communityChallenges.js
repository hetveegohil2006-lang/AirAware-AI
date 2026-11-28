// Community Clean Air Challenges (Backed by SQLite Challenges, Joins & Real User Leaderboard Points)
import { CommunityService } from '../services/communityService.js';
import { LocationService } from '../services/locationService.js';
import { showToast } from '../utils/toast.js';
import { showModal } from '../utils/modal.js';
import { escapeHtml } from '../utils/sanitize.js';

let communityState = { challenges: [], leaderboard: [] };
let districtFilter = 'All';

export function renderCommunityChallenges() {
  const { city, country } = LocationService.getCurrentLocation();

  return `
    <div class="relative w-full flex-1 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-surface-container-high/30 via-surface-container-lowest to-surface-container-lowest overflow-y-auto px-4 md:px-8 py-6">
      <div class="flex flex-col w-full gap-6">
        <section class="flex flex-col gap-4">
          <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div class="flex flex-col gap-1 max-w-2xl">
              <div class="flex items-center gap-2 text-xs uppercase text-primary font-semibold">
                <span>Collective Action Hub</span>
                <span>•</span>
                <span class="text-outline">${country.flag} ${escapeHtml(city.name)}, ${escapeHtml(country.name)}</span>
              </div>
              <h1 class="font-headline-lg text-headline-lg text-on-surface">Community Clean-Air Challenges</h1>
              <p class="text-sm text-on-surface-variant">Join regional initiatives and track your household's collective impact (Community totals include demo baseline + live user joins).</p>
            </div>
            <div class="flex flex-wrap items-center gap-2.5">
              <button id="district-filter-btn" class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-surface-container border border-outline-variant/50 text-xs font-semibold text-on-surface hover:border-primary/40">
                <span class="material-symbols-outlined text-base text-primary">tune</span>
                <span>Filter: <span id="active-district-label">All</span></span>
              </button>
              <button id="create-pact-btn" class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary-container text-white text-xs font-semibold shadow-lg hover:brightness-110">
                <span class="material-symbols-outlined text-base">add_circle</span>
                <span>Create Neighborhood Pact</span>
              </button>
            </div>
          </div>
        </section>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div class="lg:col-span-8 flex flex-col gap-4">
            <div class="flex items-center justify-between">
              <h2 class="font-headline-md text-lg font-bold text-on-surface">Active Challenges</h2>
              <span id="challenges-count-label" class="text-xs text-outline uppercase font-semibold">Loading...</span>
            </div>
            <div id="challenges-list" class="flex flex-col gap-4"></div>
          </div>

          <div class="lg:col-span-4 flex flex-col gap-6">
            <section class="rounded-2xl bg-surface-container/90 border border-outline-variant/40 p-5 flex flex-col gap-4 shadow-md">
              <div class="flex items-center justify-between">
                <div>
                  <span class="text-[11px] uppercase text-primary font-semibold">Rankings</span>
                  <h2 class="text-base font-bold text-on-surface">Steward Leaderboard</h2>
                </div>
                <span class="material-symbols-outlined text-primary text-2xl">leaderboard</span>
              </div>
              <div id="community-leaderboard-list" class="flex flex-col gap-2"></div>
            </section>
          </div>
        </div>
      </div>
    </div>
  `;
}

export async function initCommunityChallenges() {
  await reloadCommunity();

  const filterBtn = document.getElementById('district-filter-btn');
  const filterLabel = document.getElementById('active-district-label');
  if (filterBtn && filterLabel) {
    const modes = ['All', 'Global', 'Metro District'];
    filterBtn.onclick = () => {
      const nextIdx = (modes.indexOf(districtFilter) + 1) % modes.length;
      districtFilter = modes[nextIdx];
      filterLabel.textContent = districtFilter;
      renderChallengesAndBoard();
    };
  }

  const createBtn = document.getElementById('create-pact-btn');
  if (createBtn) {
    createBtn.onclick = () => {
      const { city } = LocationService.getCurrentLocation();
      showModal({
        title: 'Establish Clean-Air Neighborhood Pact',
        content: `
          <div class="flex flex-col gap-3">
            <div>
              <label for="pact-title" class="block text-xs font-semibold uppercase text-outline mb-1">Pact Title</label>
              <input type="text" id="pact-title" placeholder="e.g. ${escapeHtml(city.name)} Zero-Idling School Zone" class="w-full bg-surface-container-low p-2.5 rounded-xl border border-outline-variant/60 text-sm text-on-surface" />
            </div>
            <div>
              <label for="pact-desc" class="block text-xs font-semibold uppercase text-outline mb-1">Description</label>
              <textarea id="pact-desc" rows="2" placeholder="Describe the shared clean-air goal..." class="w-full bg-surface-container-low p-2.5 rounded-xl border border-outline-variant/60 text-sm text-on-surface"></textarea>
            </div>
            <div>
              <label for="pact-target" class="block text-xs font-semibold uppercase text-outline mb-1">Participant Goal</label>
              <input type="number" id="pact-target" value="250" min="10" max="10000" class="w-full bg-surface-container-low p-2.5 rounded-xl border border-outline-variant/60 text-sm text-on-surface" />
            </div>
          </div>
        `,
        confirmText: 'Launch Pact',
        onConfirm: async () => {
          const title = document.getElementById('pact-title')?.value.trim();
          const description = document.getElementById('pact-desc')?.value.trim();
          const targetCount = Number(document.getElementById('pact-target')?.value || 250);
          if (!title || title.length < 3 || !description || description.length < 5) {
            showToast('Please enter a valid title and description.', 'warning');
            return false;
          }
          await CommunityService.createPact({ title, description, targetCount, district: city.name });
          await reloadCommunity();
          showToast('Neighborhood Pact launched and persisted!', 'success');
        }
      });
    };
  }
}

async function reloadCommunity() {
  communityState = await CommunityService.getCommunityData();
  renderChallengesAndBoard();
}

function renderChallengesAndBoard() {
  const listEl = document.getElementById('challenges-list');
  const countEl = document.getElementById('challenges-count-label');
  const boardEl = document.getElementById('community-leaderboard-list');

  const filtered = districtFilter === 'All'
    ? communityState.challenges
    : communityState.challenges.filter(c => c.district.toLowerCase().includes(districtFilter.toLowerCase()));

  if (countEl) countEl.textContent = `${filtered.length} Active Protocols`;

  if (listEl) {
    listEl.innerHTML = filtered.map(c => `
      <article class="rounded-2xl bg-surface-container/90 border border-outline-variant/40 p-5 flex flex-col gap-4 shadow-md">
        <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div>
            <div class="flex items-center gap-2 mb-1">
              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-primary/15 text-primary uppercase">${escapeHtml(c.category)}</span>
              <span class="text-xs text-outline">${escapeHtml(c.district)} • ${c.days_left}d left</span>
            </div>
            <h3 class="font-headline-sm text-base font-bold text-on-surface">${escapeHtml(c.title)}</h3>
            <p class="text-xs text-on-surface-variant mt-1">${escapeHtml(c.description)}</p>
          </div>
          <button type="button" data-challenge-id="${c.id}" class="challenge-join-btn shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${c.joined ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-primary-container text-white'}">
            <span class="material-symbols-outlined text-base">${c.joined ? 'check_circle' : 'add'}</span>
            <span>${c.joined ? 'Joined' : 'Join Challenge'}</span>
          </button>
        </div>

        <div class="flex flex-col gap-1.5">
          <div class="flex items-center justify-between text-xs">
            <span class="text-on-surface-variant"><strong class="text-on-surface">${c.participants}</strong> / ${c.target_count} participants</span>
            <span class="text-primary font-semibold">${c.progressPct}%</span>
          </div>
          <div class="w-full h-2 rounded-full bg-surface-container-highest overflow-hidden">
            <div class="h-full rounded-full bg-primary-container transition-all duration-300" style="width: ${c.progressPct}%"></div>
          </div>
        </div>

        <div class="text-xs text-outline flex items-center gap-1.5">
          <span class="material-symbols-outlined text-sm text-primary">military_tech</span>
          <span>Reward: ${escapeHtml(c.reward)}</span>
        </div>
      </article>
    `).join('');

    listEl.querySelectorAll('.challenge-join-btn').forEach(btn => {
      btn.onclick = async () => {
        const id = Number(btn.getAttribute('data-challenge-id'));
        const res = await CommunityService.toggleJoin(id);
        await reloadCommunity();
        showToast(res.joined ? 'Joined challenge!' : 'Left challenge.', res.joined ? 'success' : 'info');
      };
    });
  }

  if (boardEl) {
    boardEl.innerHTML = (communityState.leaderboard || []).map(row => `
      <div class="flex items-center justify-between p-3 rounded-xl ${row.isSelf ? 'bg-primary-container/20 border border-primary/40' : 'bg-surface-container-low'}">
        <div class="flex items-center gap-3 min-w-0">
          <span class="text-sm font-bold ${row.isSelf ? 'text-primary' : 'text-outline'} w-6">#${row.rank}</span>
          <div class="min-w-0">
            <div class="text-xs font-semibold text-on-surface truncate">${escapeHtml(row.name)}</div>
            <div class="text-[10px] text-outline">${row.actions} logged actions</div>
          </div>
        </div>
        <span class="text-xs font-bold text-on-surface shrink-0">${row.points.toLocaleString()} pts</span>
      </div>
    `).join('');
  }
}
