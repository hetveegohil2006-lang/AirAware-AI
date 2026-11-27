// Login & Country Selection Modal Component
import { LocationService } from '../services/locationService.js';
import { showToast } from '../utils/toast.js';

export function openLoginModal(onSuccess = null) {
  let modalContainer = document.getElementById('login-modal-container');
  if (!modalContainer) {
    modalContainer = document.createElement('div');
    modalContainer.id = 'login-modal-container';
    modalContainer.className = 'fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in';
    document.body.appendChild(modalContainer);
  }

  const { country: currentCountry, city: currentCity } = LocationService.getCurrentLocation();
  const countries = LocationService.countries;

  const savedUser = JSON.parse(localStorage.getItem('airaware_user') || '{"name":"Dr. Aris Vance","email":"aris.vance@deeporbital.org"}');

  modalContainer.innerHTML = `
    <div class="relative w-full max-w-md bg-[#131722] border border-outline-variant/30 rounded-2xl shadow-2xl p-6 overflow-hidden">
      <!-- Glow ambient backdrop -->
      <div class="absolute -top-24 -right-24 w-48 h-48 bg-primary/20 rounded-full blur-3xl pointer-events-none"></div>

      <!-- Header -->
      <div class="flex items-center justify-between pb-4 border-b border-outline-variant/20">
        <div class="flex items-center gap-2.5">
          <img src="/assets/logo.png" alt="AirAware AI" class="h-7 w-auto object-contain" onerror="this.src='/assets/logo.svg'" />
          <div>
            <h2 class="font-headline-sm text-base font-bold text-white tracking-tight">AirAware <span class="text-primary">AI</span></h2>
            <p class="text-[11px] text-outline">Global Atmospheric Observatory</p>
          </div>
        </div>
        <button id="close-login-btn" class="p-1.5 rounded-lg text-outline hover:text-white hover:bg-surface-container-high transition-colors">
          <span class="material-symbols-outlined text-lg">close</span>
        </button>
      </div>

      <!-- Content Form -->
      <form id="login-form" class="flex flex-col gap-4 mt-4">
        <div>
          <label class="block text-xs font-semibold text-outline uppercase tracking-wider mb-1">Atmospheric Researcher</label>
          <input type="text" id="login-name-input" value="${savedUser.name}" required
            class="w-full bg-surface-container border border-outline-variant/40 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-primary transition-colors"
            placeholder="Your name or callsign" />
        </div>

        <!-- Searchable Country Dropdown -->
        <div>
          <label class="block text-xs font-semibold text-outline uppercase tracking-wider mb-1 flex items-center justify-between">
            <span>Primary Country</span>
            <span class="text-[10px] text-primary lowercase">locale auto-detected</span>
          </label>
          <div class="relative">
            <select id="login-country-select"
              class="w-full bg-surface-container border border-outline-variant/40 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-primary transition-colors cursor-pointer appearance-none">
              ${countries.map(c => `
                <option value="${c.code}" ${c.code === currentCountry.code ? 'selected' : ''}>
                  ${c.flag} ${c.name}
                </option>
              `).join('')}
            </select>
            <span class="material-symbols-outlined absolute right-3 top-3 text-sm text-outline pointer-events-none">expand_more</span>
          </div>
        </div>

        <!-- City Dropdown -->
        <div>
          <label class="block text-xs font-semibold text-outline uppercase tracking-wider mb-1">Observatory Base City</label>
          <div class="relative">
            <select id="login-city-select"
              class="w-full bg-surface-container border border-outline-variant/40 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-primary transition-colors cursor-pointer appearance-none">
              <!-- Populated dynamically based on country -->
            </select>
            <span class="material-symbols-outlined absolute right-3 top-3 text-sm text-outline pointer-events-none">expand_more</span>
          </div>
        </div>

        <div class="p-3 rounded-xl bg-surface-container/60 border border-primary/20 flex items-center gap-2.5 text-xs text-on-surface-variant">
          <span class="material-symbols-outlined text-primary text-base">public</span>
          <span>Location context will automatically personalize your <strong>AirMap</strong>, <strong>AI Advisor</strong>, and <strong>Daily Planner</strong>.</span>
        </div>

        <!-- Action Button -->
        <button type="submit"
          class="w-full mt-2 py-3 px-4 rounded-xl bg-primary-container text-white font-semibold text-sm hover:brightness-110 shadow-lg shadow-indigo-500/25 transition-all flex items-center justify-center gap-2">
          <span>Enter Atmospheric Observatory</span>
          <span class="material-symbols-outlined text-sm">arrow_forward</span>
        </button>
      </form>
    </div>
  `;

  // Function to populate cities
  const countrySelect = modalContainer.querySelector('#login-country-select');
  const citySelect = modalContainer.querySelector('#login-city-select');

  const updateCityOptions = (countryCode) => {
    const country = countries.find(c => c.code === countryCode) || countries[0];
    citySelect.innerHTML = country.cities.map(c => `
      <option value="${c.id}" ${c.id === currentCity.id ? 'selected' : ''}>
        ${c.name} (AQI ${c.aqi} • ${c.status})
      </option>
    `).join('');
  };

  updateCityOptions(countrySelect.value);

  countrySelect.onchange = () => {
    updateCityOptions(countrySelect.value);
  };

  const close = () => {
    modalContainer.remove();
  };

  modalContainer.querySelector('#close-login-btn').onclick = close;
  modalContainer.onclick = (e) => {
    if (e.target === modalContainer) close();
  };

  modalContainer.querySelector('#login-form').onsubmit = (e) => {
    e.preventDefault();
    const name = modalContainer.querySelector('#login-name-input').value.trim();
    const countryCode = countrySelect.value;
    const cityId = citySelect.value;

    localStorage.setItem('airaware_user', JSON.stringify({ name, email: `${name.toLowerCase().replace(/\s+/g, '.')}@deeporbital.org` }));
    LocationService.setCountry(countryCode);
    LocationService.setCity(cityId);

    showToast(`Welcome ${name}! Observatory set to ${LocationService.currentCity.name}, ${LocationService.currentCountry.name}.`, 'success');
    close();

    if (onSuccess) onSuccess();
  };
}
