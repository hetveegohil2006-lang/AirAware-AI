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
    const activeStyle = isActive 
      ? `style="background: linear-gradient(90deg, rgba(87, 112, 122, 0.28) 0%, rgba(87, 112, 122, 0.08) 100%); border-left: 3px solid rgb(123, 145, 156); box-shadow: rgba(87, 112, 122, 0.35) 0px 0px 16px -2px, rgba(123, 145, 156, 0.15) 0px 0px 12px inset; color: #FFFFFF;"`
      : `style="transition: 0.25s cubic-bezier(0.4, 0, 0.2, 1); border-left: 2px solid transparent;"`;

    return `
      <a href="#${item.path}" data-path="${item.path}" class="nav-link group flex items-center gap-space-md px-space-md py-2.5 rounded-xl transition-all ${isActive ? 'active' : 'text-on-surface-variant'}" ${activeStyle}>
        <span class="material-symbols-outlined text-xl transition-transform group-hover:scale-110 nav-icon" style="${isActive ? 'color: #B0CBD6; font-variation-settings: \'FILL\' 1;' : 'color: #c3c0ff;'}">${item.icon}</span>
        <span class="font-body-md text-sm font-semibold tracking-wide transition-colors ${isActive ? 'text-white' : ''}">${item.name}</span>
        ${isActive ? '<span class="ml-auto w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_#B0CBD6]"></span>' : ''}
      </a>
    `;
  }).join('');

  return `
    <div class="flex flex-col">
      <!-- Logo Branding -->
      <div class="p-space-lg p-5 flex flex-col gap-space-sm">
        <div class="flex items-center gap-3">
          <img alt="AirAware AI Logo" class="h-8 w-auto object-contain" src="/assets/logo.png" onerror="this.src='/assets/logo.svg'">
          <span class="font-headline-sm text-lg font-bold tracking-tight text-on-surface">AirAware <span class="text-primary">AI</span></span>
          <button id="sidebar-close-btn" class="lg:hidden ml-auto p-1.5 rounded-lg text-outline hover:text-white">
            <span class="material-symbols-outlined">close</span>
          </button>
        </div>
        <div class="inline-flex items-center gap-1.5 self-start px-2.5 py-0.5 rounded-full bg-surface-container-high/60 mt-1">
          <span class="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
          <span class="font-label-sm text-[11px] uppercase tracking-wider text-secondary">Atmospheric Intelligence v2.4</span>
        </div>
      </div>

      <!-- Observatory Matrix Section -->
      <div class="px-space-md px-4 py-space-xs">
        <div class="px-space-sm px-2 py-1 font-label-sm text-[11px] text-outline uppercase tracking-wider font-semibold">Observatory Matrix</div>
      </div>

      <!-- Navigation Links -->
      <nav class="flex flex-col gap-1 px-3" id="sidebar-nav">
        ${navHtml}
      </nav>
    </div>

    <!-- Sensor Health & Uptime Footer -->
    <div class="p-4">
      <div class="p-3.5 rounded-2xl bg-surface-container/60 backdrop-blur-xl flex flex-col gap-2 border border-outline-variant/20">
        <div class="flex items-center justify-between">
          <span class="font-label-sm text-xs text-outline uppercase font-medium">Sensor Health</span>
          <span class="inline-flex items-center gap-1 font-label-sm text-xs text-primary">
            <span class="w-1.5 h-1.5 rounded-full bg-primary animate-ping"></span>99.8% Online
          </span>
        </div>
        <div class="w-full bg-surface-container-highest rounded-full h-1 overflow-hidden">
          <div class="bg-primary-container h-1 rounded-full w-[99.8%]"></div>
        </div>
        <div class="flex items-center justify-between text-outline font-label-sm text-[11px] pt-0.5">
          <span>4,291 Sat Nodes</span>
          <span class="text-emerald-400">Zero Drift</span>
        </div>
      </div>
    </div>
  `;
}
