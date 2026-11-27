// User Profile, Personalization & Settings Page with Global Location Personalization & Logout
import { LocationService } from '../services/locationService.js';
import { ProfileService } from '../services/profileService.js';
import { AuthService } from '../services/authService.js';
import { showToast } from '../utils/toast.js';
import { showModal } from '../utils/modal.js';

export function renderProfileSettings() {
  const { country, city } = LocationService.getCurrentLocation();
  const countries = LocationService.countries;
  const user = AuthService.getCurrentUser() || { name: 'Dr. Aris Vance', email: 'aris.vance@deeporbital.org' };

  return `
    <div class="relative w-full flex-1 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-surface-container/40 via-surface-container-lowest to-surface-container-lowest overflow-y-auto px-4 md:px-8 py-6">
      
      <!-- Top Title -->
      <div class="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h2 class="font-headline-sm text-xl font-bold text-white">User Profile & Atmospheric Settings</h2>
          <p class="text-xs text-outline mt-0.5">Manage global observatory location, account profile, and respiratory sensitivity thresholds</p>
        </div>
        <div class="flex items-center gap-2">
          <button id="save-settings-btn" class="px-4 py-2 rounded-xl bg-primary-container text-white text-xs font-semibold hover:brightness-110 shadow-lg shadow-indigo-500/20 transition-all flex items-center gap-1.5">
            <span class="material-symbols-outlined text-sm">save</span>
            <span>Save Preferences</span>
          </button>
          <button id="profile-logout-btn" class="px-3.5 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-400 text-xs font-semibold transition-all flex items-center gap-1.5">
            <span class="material-symbols-outlined text-sm">logout</span>
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      <!-- 1. Dedicated Global Location Section -->
      <div class="mb-6 p-5 rounded-2xl bg-surface-container/80 border border-primary/30 shadow-xl">
        <div class="flex items-center justify-between pb-3 mb-4 border-b border-outline-variant/20">
          <div class="flex items-center gap-2.5">
            <div class="p-2 rounded-xl bg-primary/20 text-primary">
              <span class="material-symbols-outlined text-xl">public</span>
            </div>
            <div>
              <h3 class="text-sm md:text-base font-bold text-white">Global Atmospheric Location & Country Setting</h3>
              <p class="text-xs text-outline">Adapts AirMap, AI Advisor, Dashboard and Daily Planner globally</p>
            </div>
          </div>
          <span class="px-3 py-1 rounded-full text-xs font-bold bg-primary/20 text-primary border border-primary/30">
            Active: ${country.flag} ${country.name}
          </span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <!-- Country Selector -->
          <div>
            <label class="block text-xs font-semibold text-outline uppercase tracking-wider mb-1.5">Country Selection</label>
            <div class="relative">
              <select id="profile-country-select" class="w-full bg-surface-container-low border border-outline-variant/40 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-primary cursor-pointer appearance-none">
                ${countries.map(c => `
                  <option value="${c.code}" ${c.code === country.code ? 'selected' : ''}>
                    ${c.flag} ${c.name}
                  </option>
                `).join('')}
              </select>
              <span class="material-symbols-outlined absolute right-3 top-3 text-sm text-outline pointer-events-none">expand_more</span>
            </div>
          </div>

          <!-- City Selector -->
          <div>
            <label class="block text-xs font-semibold text-outline uppercase tracking-wider mb-1.5">Observatory City</label>
            <div class="relative">
              <select id="profile-city-select" class="w-full bg-surface-container-low border border-outline-variant/40 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-primary cursor-pointer appearance-none">
                <!-- Populated dynamically -->
              </select>
              <span class="material-symbols-outlined absolute right-3 top-3 text-sm text-outline pointer-events-none">expand_more</span>
            </div>
          </div>
        </div>

        <!-- Current Location Summary & Telemetry Info -->
        <div class="mt-4 p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/20 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div class="flex items-center gap-3">
            <span class="text-2xl">${country.flag}</span>
            <div>
              <div class="font-bold text-white" id="profile-location-summary">${city.name}, ${country.name}</div>
              <div class="text-outline text-[11px]" id="profile-location-station">${city.station} • Coordinates: [${city.coords.join(', ')}]</div>
            </div>
          </div>
          <button id="update-location-btn" class="px-4 py-2 rounded-xl bg-primary-container text-white text-xs font-semibold hover:brightness-110 shadow-md transition-all flex items-center gap-1.5">
            <span class="material-symbols-outlined text-sm">my_location</span>
            <span>Update Global Location</span>
          </button>
        </div>
      </div>

      <!-- 2. Household Profile & Sensitivities -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        
        <div class="p-5 rounded-2xl bg-surface-container/70 border border-outline-variant/30 shadow-xl">
          <div class="flex items-center gap-3 pb-3 mb-4 border-b border-outline-variant/20">
            <img src="/assets/avatar.png" alt="User" class="w-12 h-12 rounded-xl object-cover ring-2 ring-primary/40" onerror="this.src='/assets/avatar.png'" />
            <div>
              <h3 class="text-sm font-bold text-white">${user.name}</h3>
              <p class="text-xs text-outline">${user.email}</p>
            </div>
          </div>

          <div class="space-y-3">
            <div>
              <label class="block text-xs font-semibold text-outline uppercase mb-1">Display Name</label>
              <input type="text" id="profile-name-input" value="${user.name}" class="w-full bg-surface-container-low border border-outline-variant/40 rounded-xl px-3 py-2 text-sm text-white" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-outline uppercase mb-1">Email Account</label>
              <input type="text" readonly value="${user.email}" class="w-full bg-surface-container-low/50 border border-outline-variant/30 rounded-xl px-3 py-2 text-sm text-outline cursor-not-allowed" />
            </div>
          </div>
        </div>

        <!-- Respiratory Sensitivity Matrix -->
        <div class="p-5 rounded-2xl bg-surface-container/70 border border-outline-variant/30 shadow-xl">
          <h3 class="text-sm font-bold text-white mb-1 flex items-center gap-2">
            <span class="material-symbols-outlined text-primary text-base">vital_signs</span>
            <span>Household Respiratory Sensitivities</span>
          </h3>
          <p class="text-xs text-outline mb-4">Triggers autonomous warnings when localized AQI exceeds threshold</p>

          <div class="space-y-3 text-xs">
            <label class="flex items-center justify-between p-2.5 rounded-xl bg-surface-container-low cursor-pointer">
              <span>Leo Pediatric Asthma Sensitivity</span>
              <input type="checkbox" checked class="accent-primary w-4 h-4 rounded" />
            </label>
            <label class="flex items-center justify-between p-2.5 rounded-xl bg-surface-container-low cursor-pointer">
              <span>Ground-Level Ozone Peak Alerts</span>
              <input type="checkbox" checked class="accent-primary w-4 h-4 rounded" />
            </label>
            <label class="flex items-center justify-between p-2.5 rounded-xl bg-surface-container-low cursor-pointer">
              <span>Nocturnal Thermal Inversion Warning</span>
              <input type="checkbox" checked class="accent-primary w-4 h-4 rounded" />
            </label>
            <label class="flex items-center justify-between p-2.5 rounded-xl bg-surface-container-low cursor-pointer">
              <span>Fine Mineral & Desert Dust Detection</span>
              <input type="checkbox" checked class="accent-primary w-4 h-4 rounded" />
            </label>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function initProfileSettings() {
  const countrySelect = document.getElementById('profile-country-select');
  const citySelect = document.getElementById('profile-city-select');
  const updateLocBtn = document.getElementById('update-location-btn');
  const saveBtn = document.getElementById('save-settings-btn');
  const logoutBtn = document.getElementById('profile-logout-btn');

  const { country, city } = LocationService.getCurrentLocation();
  const countries = LocationService.countries;

  const populateCities = (countryCode) => {
    const c = countries.find(item => item.code === countryCode) || countries[0];
    if (citySelect) {
      citySelect.innerHTML = c.cities.map(cty => `
        <option value="${cty.id}" ${cty.id === city.id ? 'selected' : ''}>
          ${cty.name} (AQI ${cty.aqi} • ${cty.status})
        </option>
      `).join('');
    }
  };

  if (countrySelect) {
    populateCities(countrySelect.value);

    countrySelect.onchange = () => {
      populateCities(countrySelect.value);
    };
  }

  if (updateLocBtn) {
    updateLocBtn.onclick = () => {
      const countryCode = countrySelect.value;
      const cityId = citySelect.value;

      LocationService.setCountry(countryCode);
      LocationService.setCity(cityId);

      const updated = LocationService.getCurrentLocation();
      const summary = document.getElementById('profile-location-summary');
      if (summary) summary.innerText = `${updated.city.name}, ${updated.country.name}`;

      const stationEl = document.getElementById('profile-location-station');
      if (stationEl) stationEl.innerText = `${updated.city.station} • Coordinates: [${updated.city.coords.join(', ')}]`;

      showToast(`Global Observatory successfully updated to ${updated.country.flag} ${updated.city.name}, ${updated.country.name}!`, 'success');
    };
  }

  if (saveBtn) {
    saveBtn.onclick = () => {
      const nameInput = document.getElementById('profile-name-input');
      if (nameInput) {
        const name = nameInput.value.trim() || 'Dr. Aris Vance';
        const user = AuthService.getCurrentUser() || {};
        user.name = name;
        localStorage.setItem('airaware_session', JSON.stringify(user));
        localStorage.setItem('airaware_user', JSON.stringify({ name, email: user.email }));
      }
      showToast('Profile and environmental preferences saved securely.', 'success');
    };
  }

  if (logoutBtn) {
    logoutBtn.onclick = () => {
      AuthService.logout();
      showToast('Signed out of Atmospheric Observatory.', 'info');
      setTimeout(() => {
        window.location.hash = '#login';
      }, 200);
    };
  }
}
