// User Profile, Location & Personalization Settings (Synced with SQLite Database)
import { LocationService } from '../services/locationService.js';
import { ProfileService } from '../services/profileService.js';
import { AuthService } from '../services/authService.js';
import { showToast } from '../utils/toast.js';
import { escapeHtml } from '../utils/sanitize.js';

export function renderProfileSettings() {
  const { country, city } = LocationService.getCurrentLocation();
  const countries = LocationService.countries;
  const user = AuthService.getCurrentUser() || { name: 'User', email: '', preferences: {} };
  const prefs = user.preferences || {};

  return `
    <div class="relative w-full flex-1 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-surface-container-high/30 via-surface-container-lowest to-surface-container-lowest overflow-y-auto px-4 md:px-8 py-6">
      <div class="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h2 class="font-headline-sm text-xl font-bold text-on-surface">User Profile &amp; Atmospheric Settings</h2>
          <p class="text-xs text-outline mt-0.5">Changes save directly to your account database and update the entire app</p>
        </div>
        <div class="flex items-center gap-2">
          <button id="save-settings-btn" class="px-4 py-2 rounded-xl bg-primary-container text-white text-xs font-semibold hover:brightness-110 shadow-lg transition-all flex items-center gap-1.5">
            <span class="material-symbols-outlined text-sm">save</span>
            <span>Save All Preferences</span>
          </button>
          <button id="profile-logout-btn" class="px-3.5 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-400 text-xs font-semibold transition-all flex items-center gap-1.5">
            <span class="material-symbols-outlined text-sm">logout</span>
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      <!-- Global Location Card -->
      <div class="mb-6 p-5 rounded-2xl bg-surface-container/90 border border-primary/30 shadow-lg">
        <div class="flex items-center justify-between pb-3 mb-4 border-b border-outline-variant/30">
          <div class="flex items-center gap-2.5">
            <div class="p-2 rounded-xl bg-primary/15 text-primary">
              <span class="material-symbols-outlined text-xl">public</span>
            </div>
            <div>
              <h3 class="text-sm md:text-base font-bold text-on-surface">Global Atmospheric Location</h3>
              <p class="text-xs text-outline">Adapts AirMap, AI Advisor, Dashboard and Daily Planner globally</p>
            </div>
          </div>
          <span class="px-3 py-1 rounded-full text-xs font-bold bg-primary/15 text-primary">
            Active: ${country.flag} ${escapeHtml(country.name)}
          </span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label for="profile-country-select" class="block text-xs font-semibold text-outline uppercase tracking-wider mb-1.5">Country</label>
            <select id="profile-country-select" class="w-full bg-surface-container-low border border-outline-variant/60 rounded-xl px-3.5 py-2.5 text-sm text-on-surface cursor-pointer">
              ${countries.map(c => `<option value="${c.code}" ${c.code === country.code ? 'selected' : ''}>${c.flag} ${escapeHtml(c.name)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label for="profile-city-select" class="block text-xs font-semibold text-outline uppercase tracking-wider mb-1.5">City</label>
            <select id="profile-city-select" class="w-full bg-surface-container-low border border-outline-variant/60 rounded-xl px-3.5 py-2.5 text-sm text-on-surface cursor-pointer"></select>
          </div>
        </div>
      </div>

      <!-- Profile + Sensitivities Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="p-5 rounded-2xl bg-surface-container/90 border border-outline-variant/40 shadow-md">
          <div class="flex items-center gap-3 pb-3 mb-4 border-b border-outline-variant/30">
            <img src="/assets/avatar.png" alt="Profile avatar" class="w-12 h-12 rounded-xl object-cover ring-2 ring-primary/40" onerror="this.src='/assets/avatar.svg'" />
            <div>
              <h3 class="text-sm font-bold text-on-surface">${escapeHtml(user.name)}</h3>
              <p class="text-xs text-outline">${escapeHtml(user.email)}</p>
            </div>
          </div>

          <div class="space-y-3">
            <div>
              <label for="profile-name-input" class="block text-xs font-semibold text-outline uppercase mb-1">Display Name</label>
              <input type="text" id="profile-name-input" value="${escapeHtml(user.name)}" class="w-full bg-surface-container-low border border-outline-variant/60 rounded-xl px-3 py-2 text-sm text-on-surface" />
            </div>
            <div>
              <label for="profile-theme-select" class="block text-xs font-semibold text-outline uppercase mb-1">Appearance Theme</label>
              <select id="profile-theme-select" class="w-full bg-surface-container-low border border-outline-variant/60 rounded-xl px-3 py-2 text-sm text-on-surface">
                <option value="dark" ${(prefs.theme || 'dark') === 'dark' ? 'selected' : ''}>Atmospheric Dark</option>
                <option value="light" ${prefs.theme === 'light' ? 'selected' : ''}>Nordic Light</option>
              </select>
            </div>
            <div>
              <label for="profile-autonomy-select" class="block text-xs font-semibold text-outline uppercase mb-1">AI Copilot Advice Style</label>
              <select id="profile-autonomy-select" class="w-full bg-surface-container-low border border-outline-variant/60 rounded-xl px-3 py-2 text-sm text-on-surface">
                ${['Conservative', 'Balanced', 'Proactive'].map(opt => `<option value="${opt}" ${(prefs.copilot_autonomy || 'Proactive') === opt ? 'selected' : ''}>${opt}</option>`).join('')}
              </select>
            </div>
          </div>
        </div>

        <div class="p-5 rounded-2xl bg-surface-container/90 border border-outline-variant/40 shadow-md">
          <h3 class="text-sm font-bold text-on-surface mb-1 flex items-center gap-2">
            <span class="material-symbols-outlined text-primary text-base">vital_signs</span>
            <span>Respiratory Sensitivity &amp; Alert Thresholds</span>
          </h3>
          <p class="text-xs text-outline mb-4">Also included as context when asking the Gemini AI Advisor</p>

          <div class="space-y-3 text-xs">
            <div>
              <label for="pref-pm25-threshold" class="flex justify-between font-semibold text-outline uppercase mb-1">
                <span>PM2.5 Alert Threshold</span>
                <span id="pref-pm25-label" class="text-primary">${prefs.pm25_threshold ?? 25} µg/m³</span>
              </label>
              <input type="range" id="pref-pm25-threshold" min="10" max="100" step="5" value="${prefs.pm25_threshold ?? 25}" class="w-full accent-primary" />
            </div>
            <label for="pref-ozone" class="flex items-center justify-between p-2.5 rounded-xl bg-surface-container-low cursor-pointer">
              <span class="text-on-surface">Ground-Level Ozone Peak Alerts</span>
              <input id="pref-ozone" type="checkbox" ${prefs.ozone_alerts !== 0 ? 'checked' : ''} class="accent-primary w-4 h-4 rounded" />
            </label>
            <label for="pref-inversion" class="flex items-center justify-between p-2.5 rounded-xl bg-surface-container-low cursor-pointer">
              <span class="text-on-surface">Cold-Air Thermal Inversion Alerts</span>
              <input id="pref-inversion" type="checkbox" ${prefs.cold_inversion_alerts !== 0 ? 'checked' : ''} class="accent-primary w-4 h-4 rounded" />
            </label>
            <label for="pref-pollen" class="flex items-center justify-between p-2.5 rounded-xl bg-surface-container-low cursor-pointer">
              <span class="text-on-surface">Pollen &amp; Allergen Advisories</span>
              <input id="pref-pollen" type="checkbox" ${prefs.pollen_allergies !== 0 ? 'checked' : ''} class="accent-primary w-4 h-4 rounded" />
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
  const saveBtn = document.getElementById('save-settings-btn');
  const logoutBtn = document.getElementById('profile-logout-btn');
  const pm25Slider = document.getElementById('pref-pm25-threshold');
  const pm25Label = document.getElementById('pref-pm25-label');

  const { city } = LocationService.getCurrentLocation();
  const countries = LocationService.countries;

  const populateCities = (countryCode) => {
    const c = countries.find(item => item.code === countryCode) || countries[0];
    if (citySelect) {
      citySelect.innerHTML = c.cities.map(cty => `
        <option value="${cty.id}" ${cty.id === city.id ? 'selected' : ''}>${escapeHtml(cty.name)}</option>
      `).join('');
    }
  };

  if (countrySelect) {
    populateCities(countrySelect.value);
    countrySelect.onchange = () => populateCities(countrySelect.value);
  }

  if (pm25Slider && pm25Label) {
    pm25Slider.oninput = () => { pm25Label.textContent = `${pm25Slider.value} µg/m³`; };
  }

  if (saveBtn) {
    saveBtn.onclick = async () => {
      const name = document.getElementById('profile-name-input')?.value.trim();
      const countryCode = countrySelect?.value;
      const cityId = citySelect?.value;
      const theme = document.getElementById('profile-theme-select')?.value || 'dark';
      const copilot_autonomy = document.getElementById('profile-autonomy-select')?.value || 'Proactive';

      try {
        await ProfileService.updateProfile({
          name,
          countryCode,
          cityId,
          preferences: {
            pm25_threshold: Number(pm25Slider?.value || 25),
            ozone_alerts: Boolean(document.getElementById('pref-ozone')?.checked),
            cold_inversion_alerts: Boolean(document.getElementById('pref-inversion')?.checked),
            pollen_allergies: Boolean(document.getElementById('pref-pollen')?.checked),
            copilot_autonomy,
            theme
          }
        });
        LocationService.notify();
        showToast('Profile, location, and settings saved to database!', 'success');
      } catch (err) {
        showToast(err.message, 'error');
      }
    };
  }

  if (logoutBtn) {
    logoutBtn.onclick = async () => {
      await AuthService.logout();
      showToast('Signed out of Atmospheric Observatory.', 'info');
      window.location.hash = '#login';
    };
  }
}
