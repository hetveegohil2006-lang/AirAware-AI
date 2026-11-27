// Top Header Component with Global Country Switcher & Logout
import { LocationService } from '../services/locationService.js';
import { AuthService } from '../services/authService.js';

export function renderHeader() {
  const { country, city } = LocationService.getCurrentLocation();
  const countries = LocationService.countries;
  const currentUser = AuthService.getCurrentUser() || { name: 'Dr. Aris Vance', email: 'aris.vance@deeporbital.org' };

  const aqiColorClass = city.aqi <= 50 ? 'text-emerald-400' : (city.aqi <= 100 ? 'text-amber-400' : 'text-rose-400');

  return `
    <div class="flex items-center gap-2 md:gap-4">
      <!-- Mobile Menu Button -->
      <button id="mobile-menu-btn" class="lg:hidden p-2 rounded-xl text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors">
        <span class="material-symbols-outlined text-2xl">menu</span>
      </button>

      <!-- Global Country & City Switcher Dropdown -->
      <div class="relative">
        <button id="district-picker-btn" class="flex items-center gap-2 bg-surface-container-low px-3 py-1.5 md:py-2 rounded-xl border border-outline-variant/30 hover:border-primary/50 transition-colors text-left">
          <span class="text-xl md:text-2xl">${country.flag}</span>
          <div class="flex flex-col">
            <span class="font-label-sm text-[10px] text-outline leading-tight uppercase font-semibold flex items-center gap-1">
              <span>${country.name}</span>
              <span class="text-primary font-normal">• ${city.name}</span>
            </span>
            <span class="font-body-md text-xs md:text-sm font-semibold text-on-surface flex items-center gap-1">
              <span id="active-station-display" class="truncate max-w-[140px] md:max-w-[220px]">${city.station}</span>
              <span class="material-symbols-outlined text-sm text-outline">expand_more</span>
            </span>
          </div>
        </button>

        <!-- Global Location Quick Menu Dropdown -->
        <div id="district-dropdown" class="hidden absolute top-full left-0 mt-2 w-84 md:w-96 bg-surface-container border border-outline-variant/40 rounded-2xl shadow-2xl p-3 z-50 backdrop-blur-2xl">
          <div class="flex items-center justify-between pb-2 mb-2 border-b border-outline-variant/20">
            <span class="text-xs font-bold uppercase text-outline">Global Atmospheric Observatories</span>
            <a href="#settings" class="text-xs text-primary hover:underline flex items-center gap-1">
              <span class="material-symbols-outlined text-sm">settings</span>
              <span>Manage Location</span>
            </a>
          </div>

          <!-- Country selector in dropdown -->
          <div class="mb-2">
            <label class="block text-[10px] text-outline uppercase font-semibold mb-1">Select Country</label>
            <div class="grid grid-cols-2 gap-1.5 max-h-36 overflow-y-auto pr-1">
              ${countries.map(c => `
                <button data-country="${c.code}" class="country-switch-btn flex items-center gap-1.5 p-1.5 rounded-lg text-xs hover:bg-surface-container-high transition-colors text-left ${c.code === country.code ? 'bg-primary-container/30 border border-primary/40 text-white' : 'text-on-surface-variant'}">
                  <span class="text-base">${c.flag}</span>
                  <span class="truncate font-medium">${c.name}</span>
                </button>
              `).join('')}
            </div>
          </div>

          <!-- City list for selected country -->
          <div>
            <label class="block text-[10px] text-outline uppercase font-semibold mb-1">Cities in ${country.name}</label>
            <div class="flex flex-col gap-1 max-h-40 overflow-y-auto pr-1">
              ${country.cities.map(cty => `
                <button data-city="${cty.id}" class="city-switch-btn flex items-center justify-between p-2 rounded-lg hover:bg-surface-container-high transition-colors text-left ${cty.id === city.id ? 'bg-surface-container-highest border border-primary/50' : ''}">
                  <div>
                    <div class="text-xs font-semibold text-white">${cty.name}</div>
                    <div class="text-[10px] text-outline">${cty.station}</div>
                  </div>
                  <span class="px-2 py-0.5 rounded text-[10px] font-bold ${cty.aqi <= 50 ? 'bg-emerald-500/20 text-emerald-400' : (cty.aqi <= 100 ? 'bg-amber-500/20 text-amber-400' : 'bg-rose-500/20 text-rose-400')}">
                    AQI ${cty.aqi}
                  </span>
                </button>
              `).join('')}
            </div>
          </div>
        </div>
      </div>

      <!-- Real-Time Satellite Telemetry Status -->
      <div class="hidden xl:flex items-center gap-2.5 pl-3 border-l border-outline-variant/30">
        <div class="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
        <div class="flex flex-col">
          <span class="font-label-sm text-[11px] text-secondary font-medium uppercase">DeepOrbital Global Satellite Mesh</span>
          <span class="font-body-sm text-xs text-outline">Real-time telemetry stream active</span>
        </div>
      </div>
    </div>

    <!-- Right Header Tools -->
    <div class="flex items-center gap-2 md:gap-3">
      <!-- Clean Air Index Badge -->
      <div class="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container-high/80 border border-outline-variant/30">
        <span class="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#4ade80]"></span>
        <span class="font-label-md text-xs text-on-surface font-semibold">Clean Air Index: <span id="header-aqi-display" class="${aqiColorClass} font-bold">${city.status} (AQI ${city.aqi})</span></span>
      </div>

      <!-- Theme Toggle -->
      <button id="theme-toggle-btn" class="p-2 rounded-xl text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors" title="Toggle Theme">
        <span class="material-symbols-outlined text-xl">dark_mode</span>
      </button>

      <!-- Notifications Bell -->
      <div class="relative">
        <button id="notifications-btn" class="relative p-2 rounded-xl text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors" title="Notifications">
          <span class="material-symbols-outlined text-2xl">notifications</span>
          <span class="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full shadow-[0_0_8px_#8B7CF6]"></span>
        </button>

        <div id="notifications-drawer" class="hidden absolute right-0 top-full mt-2 w-80 bg-surface-container border border-outline-variant/40 rounded-xl shadow-2xl p-3 z-50 backdrop-blur-xl">
          <div class="flex items-center justify-between pb-2 border-b border-outline-variant/30">
            <span class="text-xs font-bold uppercase text-white">${city.name} Atmospheric Alerts</span>
            <span class="text-[10px] text-primary cursor-pointer hover:underline" id="clear-notifications-btn">Mark All Read</span>
          </div>
          <div class="flex flex-col gap-2 mt-2">
            <div class="p-2.5 rounded-lg bg-surface-container-low border border-primary/20 text-xs">
              <div class="flex items-center gap-1.5 font-semibold text-primary">
                <span class="material-symbols-outlined text-sm">air</span> Optimal Air Window: 16:30
              </div>
              <div class="text-[11px] text-on-surface-variant mt-1">Recommended window for household ventilation in ${city.name}.</div>
            </div>
            <div class="p-2.5 rounded-lg bg-surface-container-low border border-outline-variant/20 text-xs">
              <div class="flex items-center gap-1.5 font-semibold text-amber-400">
                <span class="material-symbols-outlined text-sm">warning</span> Microclimate Advisory
              </div>
              <div class="text-[11px] text-on-surface-variant mt-1">${city.advisory}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- User Profile & Logout Dropdown -->
      <div class="relative flex items-center gap-2 pl-2 border-l border-outline-variant/30">
        <div class="flex items-center gap-2 cursor-pointer" id="header-user-profile" title="View Profile">
          <div class="relative">
            <img alt="Profile" class="w-8 h-8 md:w-9 md:h-9 rounded-full object-cover ring-2 ring-primary/40" src="/assets/avatar.png" onerror="this.src='/assets/avatar.png'">
            <span class="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-surface"></span>
          </div>
          <div class="hidden lg:flex flex-col text-left">
            <span class="font-body-md text-xs font-semibold text-on-surface leading-tight">${currentUser.name}</span>
            <span class="font-label-sm text-[10px] text-outline leading-tight">${city.name} Node</span>
          </div>
        </div>

        <!-- Logout Button in Header -->
        <button id="header-logout-btn" class="p-1.5 rounded-lg text-outline hover:text-rose-400 hover:bg-rose-500/10 transition-colors ml-1" title="Sign Out">
          <span class="material-symbols-outlined text-lg">logout</span>
        </button>
      </div>
    </div>
  `;
}
