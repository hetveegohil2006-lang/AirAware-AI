// Sidebar Navigation Component
export function renderSidebar(currentPath = 'overview') {
  const navItems = [
    { path: 'overview', name: 'Overview', icon: 'dashboard' },
    { path: 'airmap', name: 'AirMap', icon: 'map' },
    { path: 'ai-advisor', name: 'AI Advisor', icon: 'neurology' },
    { path: 'indoor-intelligence', name: 'Indoor Intelligence', icon: 'sensor_door' },
    { path: 'daily-planner', name: 'Daily Planner', icon: 'calendar_today' },
    { path: 'my-impact', name: 'My Impact', icon: 'energy_savings_leaf' },
    { path: 'community', name: 'Community', icon: 'groups' },
    { path: 'settings', name: 'Settings & Personalization', icon: 'tune' }
  ];

  const navHtml = navItems.map(item => {
    const isActive = item.path === currentPath;
    return `
      <a href="#${item.path}" data-path="${item.path}" aria-current="${isActive ? 'page' : 'false'}"
        class="nav-link group flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all ${isActive ? 'active' : 'text-on-surface-variant'}">
        <span class="material-symbols-outlined text-xl transition-transform group-hover:scale-110 nav-icon text-primary">${item.icon}</span>
        <span class="font-body-md text-sm font-semibold tracking-wide transition-colors">${item.name}</span>
        ${isActive ? '<span class="ml-auto w-1.5 h-1.5 rounded-full bg-primary"></span>' : ''}
      </a>
    `;
  }).join('');

  return `
    <div class="flex flex-col">
      <!-- Logo Branding -->
      <div class="p-5 flex flex-col gap-2">
        <div class="flex items-center gap-3">
          <img alt="AirAware AI Logo" class="h-8 w-8 object-contain" src="/assets/logo.svg">
          <span class="font-headline-sm text-lg font-bold tracking-tight text-on-surface">AirAware <span class="text-primary">AI</span></span>
          <button id="sidebar-close-btn" aria-label="Close navigation menu" class="lg:hidden ml-auto p-1.5 rounded-lg text-outline hover:text-on-surface">
            <span class="material-symbols-outlined">close</span>
          </button>
        </div>
        <div class="inline-flex items-center gap-1.5 self-start px-2.5 py-0.5 rounded-full bg-surface-container-high/80 mt-1">
          <span class="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
          <span class="font-label-sm text-[11px] uppercase tracking-wider text-secondary">Atmospheric Intelligence v2.4</span>
        </div>
      </div>

      <!-- Observatory Matrix Section -->
      <div class="px-4 py-1">
        <div class="px-2 py-1 font-label-sm text-[11px] text-outline uppercase tracking-wider font-semibold">Observatory Matrix</div>
      </div>

      <!-- Navigation Links -->
      <nav class="flex flex-col gap-1 px-3" id="sidebar-nav">
        ${navHtml}
      </nav>
    </div>

    <!-- System Telemetry Status Footer -->
    <div class="p-4">
      <div class="p-3.5 rounded-2xl bg-surface-container/80 backdrop-blur-xl flex flex-col gap-2 border border-outline-variant/40">
        <div class="flex items-center justify-between">
          <span class="font-label-sm text-xs text-outline uppercase font-medium">Data Pipeline</span>
          <span class="inline-flex items-center gap-1 font-label-sm text-xs text-primary">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>Active
          </span>
        </div>
        <div class="w-full bg-surface-container-highest rounded-full h-1 overflow-hidden">
          <div class="bg-primary-container h-1 rounded-full w-full"></div>
        </div>
        <div class="flex items-center justify-between text-outline font-label-sm text-[11px] pt-0.5">
          <span>Open-Meteo + OSM</span>
          <span class="text-emerald-400 font-semibold">Gemini Ready</span>
        </div>
      </div>
    </div>
  `;
}
