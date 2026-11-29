// Main Application Entry Point with Server-Verified Auth Guard & Leak-Free Event Management
import './styles/global.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/responsive.css';

import { renderSidebar } from './components/sidebar.js';
import { renderHeader } from './components/header.js';

import { renderLogin, initLogin } from './pages/login.js';
import { renderSignup, initSignup } from './pages/signup.js';
import { renderDashboard, initDashboard } from './pages/dashboard.js';
import { renderAirMap, initAirMap } from './pages/airmap.js';
import { renderAIAdvisor, initAIAdvisor } from './pages/aiAdvisor.js';
import { renderIndoorSanctuary, initIndoorSanctuary } from './pages/indoorSanctuary.js';
import { renderDailyPlanner, initDailyPlanner } from './pages/dailyPlanner.js';
import { renderCommunityChallenges, initCommunityChallenges } from './pages/communityChallenges.js';
import { renderMyImpact, initMyImpact } from './pages/myImpact.js';
import { renderProfileSettings, initProfileSettings } from './pages/profileSettings.js';

import { AuthService } from './services/authService.js';
import { LocationService } from './services/locationService.js';
import { ProfileService } from './services/profileService.js';
import { showToast } from './utils/toast.js';

const routes = {
  'login': { title: 'Sign In', render: renderLogin, init: initLogin, isAuth: true },
  'signup': { title: 'Create Account', render: renderSignup, init: initSignup, isAuth: true },
  'overview': { title: 'Atmospheric Intelligence Dashboard', render: renderDashboard, init: initDashboard },
  'airmap': { title: 'AirMap / Global Heatmap', render: renderAirMap, init: initAirMap },
  'ai-advisor': { title: 'AI Advisor Copilot', render: renderAIAdvisor, init: initAIAdvisor },
  'indoor-intelligence': { title: 'Indoor Intelligence & Sanctuary', render: renderIndoorSanctuary, init: initIndoorSanctuary },
  'daily-planner': { title: 'Atmospheric Daily Planner', render: renderDailyPlanner, init: initDailyPlanner },
  'my-impact': { title: 'Mitigation Ledger', render: renderMyImpact, init: initMyImpact },
  'community': { title: 'Community Challenges', render: renderCommunityChallenges, init: initCommunityChallenges },
  'settings': { title: 'Profile & Settings', render: renderProfileSettings, init: initProfileSettings }
};

let currentRoute = 'overview';

function getRouteFromHash() {
  const hash = window.location.hash.replace('#', '').trim();
  return routes[hash] ? hash : 'overview';
}

function navigateTo(route) {
  const isAuth = AuthService.isAuthenticated();
  const targetIsAuthRoute = route === 'login' || route === 'signup';

  if (!isAuth && !targetIsAuthRoute) {
    route = 'login';
    window.location.hash = '#login';
  } else if (isAuth && targetIsAuthRoute) {
    route = 'overview';
    window.location.hash = '#overview';
  }

  if (!routes[route]) route = 'overview';
  currentRoute = route;
  if (window.location.hash !== `#${route}`) {
    window.location.hash = `#${route}`;
  }

  const isAuthView = Boolean(routes[route].isAuth);
  document.body.classList.toggle('auth-mode', isAuthView);

  const { city, country } = LocationService.getCurrentLocation();
  document.title = isAuthView ? `${routes[route].title} | AirAware AI` : `${routes[route].title} • ${city.name}, ${country.name} | AirAware AI`;

  if (!isAuthView) {
    const sidebarEl = document.getElementById('app-sidebar');
    if (sidebarEl) {
      sidebarEl.innerHTML = renderSidebar(route);
      wireSidebarEvents();
    }

    const headerEl = document.getElementById('app-header');
    if (headerEl) {
      headerEl.innerHTML = renderHeader();
      wireHeaderEvents();
    }
  }

  const mainEl = document.getElementById('app-main');
  if (mainEl) {
    mainEl.innerHTML = routes[route].render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (routes[route].init) routes[route].init();
  }

  closeMobileMenu();
}

function refreshCurrentView() {
  if (!AuthService.isAuthenticated()) return;
  const isAuthView = routes[currentRoute]?.isAuth;
  if (!isAuthView) {
    const headerEl = document.getElementById('app-header');
    if (headerEl) {
      headerEl.innerHTML = renderHeader();
      wireHeaderEvents();
    }
  }

  const mainEl = document.getElementById('app-main');
  if (mainEl && routes[currentRoute]) {
    mainEl.innerHTML = routes[currentRoute].render();
    if (routes[currentRoute].init) routes[currentRoute].init();
  }
}

function wireSidebarEvents() {
  const sidebarEl = document.getElementById('app-sidebar');
  if (!sidebarEl) return;

  sidebarEl.querySelectorAll('a[data-path]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      navigateTo(link.getAttribute('data-path'));
    });
  });

  const closeBtn = document.getElementById('sidebar-close-btn');
  if (closeBtn) closeBtn.onclick = closeMobileMenu;
}

function wireHeaderEvents() {
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  if (mobileMenuBtn) mobileMenuBtn.onclick = openMobileMenu;

  const overlay = document.getElementById('mobile-overlay');
  if (overlay) overlay.onclick = closeMobileMenu;

  const logoutBtn = document.getElementById('header-logout-btn');
  if (logoutBtn) {
    logoutBtn.onclick = async () => {
      await AuthService.logout();
      showToast('Signed out of Atmospheric Observatory.', 'info');
      navigateTo('login');
    };
  }

  const districtBtn = document.getElementById('district-picker-btn');
  const districtDropdown = document.getElementById('district-dropdown');
  if (districtBtn && districtDropdown) {
    districtBtn.onclick = (e) => {
      e.stopPropagation();
      const willShow = districtDropdown.classList.contains('hidden');
      districtDropdown.classList.toggle('hidden');
      districtBtn.setAttribute('aria-expanded', String(willShow));
    };

    districtDropdown.querySelectorAll('.country-switch-btn').forEach(btn => {
      btn.onclick = async (e) => {
        e.stopPropagation();
        const code = btn.getAttribute('data-country');
        const loc = LocationService.setCountry(code);
        if (AuthService.isAuthenticated()) {
          ProfileService.updateProfile({ countryCode: loc.country.code, cityId: loc.city.id }).catch(() => {});
        }
      };
    });

    districtDropdown.querySelectorAll('.city-switch-btn').forEach(btn => {
      btn.onclick = async (e) => {
        e.stopPropagation();
        const cityId = btn.getAttribute('data-city');
        const loc = LocationService.setCity(cityId);
        districtDropdown.classList.add('hidden');
        if (AuthService.isAuthenticated()) {
          ProfileService.updateProfile({ countryCode: loc.country.code, cityId: loc.city.id }).catch(() => {});
        }
      };
    });
  }

  const notifBtn = document.getElementById('notifications-btn');
  const notifDrawer = document.getElementById('notifications-drawer');
  if (notifBtn && notifDrawer) {
    notifBtn.onclick = (e) => {
      e.stopPropagation();
      const willShow = notifDrawer.classList.contains('hidden');
      notifDrawer.classList.toggle('hidden');
      notifBtn.setAttribute('aria-expanded', String(willShow));
    };

    const clearBtn = document.getElementById('clear-notifications-btn');
    if (clearBtn) {
      clearBtn.onclick = () => {
        showToast('All advisories acknowledged.', 'info');
        notifDrawer.classList.add('hidden');
      };
    }
  }

  const themeBtn = document.getElementById('theme-toggle-btn');
  if (themeBtn) {
    themeBtn.onclick = () => {
      const isDark = document.documentElement.classList.contains('dark');
      const nextTheme = isDark ? 'light' : 'dark';
      document.documentElement.classList.toggle('dark', !isDark);
      document.documentElement.classList.toggle('light', isDark);
      themeBtn.querySelector('.material-symbols-outlined').innerText = isDark ? 'light_mode' : 'dark_mode';
      localStorage.setItem('airaware_theme', nextTheme);
      if (AuthService.isAuthenticated()) {
        ProfileService.updateProfile({ preferences: { theme: nextTheme } }).catch(() => {});
      }
      refreshCurrentView();
      showToast(`Switched to ${isDark ? 'Nordic Light' : 'Atmospheric Dark'} Theme`, 'info');
    };
  }

  const profileEl = document.getElementById('header-user-profile');
  if (profileEl) {
    profileEl.onclick = () => navigateTo('settings');
  }
}

function openMobileMenu() {
  document.getElementById('app-sidebar')?.classList.add('open');
  document.getElementById('mobile-overlay')?.classList.add('active');
}

function closeMobileMenu() {
  document.getElementById('app-sidebar')?.classList.remove('open');
  document.getElementById('mobile-overlay')?.classList.remove('active');
}

// Single global outside-click handler (prevents listener accumulation across route switches)
document.addEventListener('click', () => {
  const districtDropdown = document.getElementById('district-dropdown');
  const districtBtn = document.getElementById('district-picker-btn');
  if (districtDropdown && !districtDropdown.classList.contains('hidden')) {
    districtDropdown.classList.add('hidden');
    districtBtn?.setAttribute('aria-expanded', 'false');
  }

  const notifDrawer = document.getElementById('notifications-drawer');
  const notifBtn = document.getElementById('notifications-btn');
  if (notifDrawer && !notifDrawer.classList.contains('hidden')) {
    notifDrawer.classList.add('hidden');
    notifBtn?.setAttribute('aria-expanded', 'false');
  }
});

document.addEventListener('DOMContentLoaded', async () => {
  const savedTheme = localStorage.getItem('airaware_theme') || 'dark';
  document.documentElement.classList.toggle('light', savedTheme === 'light');
  document.documentElement.classList.toggle('dark', savedTheme !== 'light');

  // Verify existing HTTP-only JWT cookie session on backend before routing
  await AuthService.initSession();

  LocationService.subscribe(() => {
    // Prevent disrupting active Leaflet AirMap view during node inspection
    if (currentRoute === 'airmap' && document.getElementById('leaflet-airmap')) {
      const headerEl = document.getElementById('app-header');
      if (headerEl) {
        headerEl.innerHTML = renderHeader();
        wireHeaderEvents();
      }
      return;
    }
    refreshCurrentView();
  });

  window.addEventListener('hashchange', () => {
    const route = getRouteFromHash();
    if (route !== currentRoute) navigateTo(route);
  });

  navigateTo(getRouteFromHash());
});
