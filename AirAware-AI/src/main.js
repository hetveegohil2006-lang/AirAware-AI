// Main Application Entry Point with Authentication Guards & Location Personalization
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
import { AtmosphericService } from './services/atmosphericService.js';
import { LocationService } from './services/locationService.js';
import { showToast } from './utils/toast.js';

// Route registry
const routes = {
  'login': { title: 'Sign In', render: renderLogin, init: initLogin, isAuth: true },
  'signup': { title: 'Create Account', render: renderSignup, init: initSignup, isAuth: true },
  'overview': { title: 'Atmospheric Intelligence Dashboard', render: renderDashboard, init: initDashboard },
  'airmap': { title: 'AirMap / Atmospheric Heatmap', render: renderAirMap, init: initAirMap },
  'ai-advisor': { title: 'Atmospheric Intelligence Copilot', render: renderAIAdvisor, init: initAIAdvisor },
  'indoor-intelligence': { title: 'Indoor Intelligence & Sanctuary', render: renderIndoorSanctuary, init: initIndoorSanctuary },
  'daily-planner': { title: 'Atmospheric Daily Planner', render: renderDailyPlanner, init: initDailyPlanner },
  'my-impact': { title: 'Atmospheric Mitigation Ledger', render: renderMyImpact, init: initMyImpact },
  'community': { title: 'Community Clean Air Challenges', render: renderCommunityChallenges, init: initCommunityChallenges },
  'settings': { title: 'User Profile & Settings', render: renderProfileSettings, init: initProfileSettings }
};

let currentRoute = 'overview';

function getRouteFromHash() {
  const hash = window.location.hash.replace('#', '').trim();
  return routes[hash] ? hash : 'overview';
}

function navigateTo(route) {
  // Authentication Guard (Requirement 4 & 5)
  const isAuth = AuthService.isAuthenticated();
  const targetIsAuthRoute = route === 'login' || route === 'signup';

  if (!isAuth && !targetIsAuthRoute) {
    // Unauthenticated user attempting to access protected application
    route = 'login';
    window.location.hash = '#login';
  } else if (isAuth && targetIsAuthRoute) {
    // Authenticated user already logged in, redirect to dashboard
    route = 'overview';
    window.location.hash = '#overview';
  }

  if (!routes[route]) route = 'overview';
  currentRoute = route;
  window.location.hash = `#${route}`;

  const isAuthView = routes[route].isAuth;
  document.body.classList.toggle('auth-mode', Boolean(isAuthView));

  const { city, country } = LocationService.getCurrentLocation();
  document.title = `${routes[route].title} • AirAware AI`;

  if (!isAuthView) {
    // Render standard shell sidebar & header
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

  // Render main page content
  const mainEl = document.getElementById('app-main');
  if (mainEl) {
    mainEl.innerHTML = routes[route].render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    if (routes[route].init) {
      routes[route].init();
    }
  }

  closeMobileMenu();
}

function refreshCurrentView() {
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
    if (routes[currentRoute].init) {
      routes[currentRoute].init();
    }
  }
}

function wireSidebarEvents() {
  const sidebarEl = document.getElementById('app-sidebar');
  if (!sidebarEl) return;

  sidebarEl.querySelectorAll('a[data-path]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const path = link.getAttribute('data-path');
      navigateTo(path);
    });
  });

  const closeBtn = document.getElementById('sidebar-close-btn');
  if (closeBtn) closeBtn.onclick = closeMobileMenu;
}

function wireHeaderEvents() {
  const headerEl = document.getElementById('app-header');
  if (!headerEl) return;

  // Mobile menu button
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  if (mobileMenuBtn) mobileMenuBtn.onclick = openMobileMenu;

  const overlay = document.getElementById('mobile-overlay');
  if (overlay) overlay.onclick = closeMobileMenu;

  // Header logout button
  const logoutBtn = document.getElementById('header-logout-btn');
  if (logoutBtn) {
    logoutBtn.onclick = () => {
      AuthService.logout();
      showToast('Signed out of Atmospheric Observatory.', 'info');
      setTimeout(() => {
        navigateTo('login');
      }, 200);
    };
  }

  // District dropdown toggle
  const districtBtn = document.getElementById('district-picker-btn');
  const districtDropdown = document.getElementById('district-dropdown');
  if (districtBtn && districtDropdown) {
    districtBtn.onclick = (e) => {
      e.stopPropagation();
      districtDropdown.classList.toggle('hidden');
    };

    districtDropdown.querySelectorAll('.country-switch-btn').forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const code = btn.getAttribute('data-country');
        LocationService.setCountry(code);
      };
    });

    districtDropdown.querySelectorAll('.city-switch-btn').forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const cityId = btn.getAttribute('data-city');
        LocationService.setCity(cityId);
        districtDropdown.classList.add('hidden');
      };
    });
  }

  // Notifications dropdown toggle
  const notifBtn = document.getElementById('notifications-btn');
  const notifDrawer = document.getElementById('notifications-drawer');
  if (notifBtn && notifDrawer) {
    notifBtn.onclick = (e) => {
      e.stopPropagation();
      notifDrawer.classList.toggle('hidden');
    };

    const clearBtn = document.getElementById('clear-notifications-btn');
    if (clearBtn) {
      clearBtn.onclick = () => {
        showToast('All atmospheric alerts marked as acknowledged.', 'info');
        notifDrawer.classList.add('hidden');
      };
    }
  }

  // Theme Toggle (Dark / Light)
  const themeBtn = document.getElementById('theme-toggle-btn');
  if (themeBtn) {
    themeBtn.onclick = () => {
      const isDark = document.documentElement.classList.contains('dark');
      if (isDark) {
        document.documentElement.classList.remove('dark');
        document.documentElement.classList.add('light');
        themeBtn.querySelector('.material-symbols-outlined').innerText = 'light_mode';
        localStorage.setItem('airaware_theme', 'light');
        showToast('Switched to Nordic Light Theme', 'info');
      } else {
        document.documentElement.classList.remove('light');
        document.documentElement.classList.add('dark');
        themeBtn.querySelector('.material-symbols-outlined').innerText = 'dark_mode';
        localStorage.setItem('airaware_theme', 'dark');
        showToast('Switched to Atmospheric Dark Theme', 'info');
      }
    };
  }

  // Profile click navigates to settings
  const profileEl = document.getElementById('header-user-profile');
  if (profileEl) {
    profileEl.onclick = () => {
      navigateTo('settings');
    };
  }

  document.addEventListener('click', () => {
    if (districtDropdown && !districtDropdown.classList.contains('hidden')) {
      districtDropdown.classList.add('hidden');
    }
    if (notifDrawer && !notifDrawer.classList.contains('hidden')) {
      notifDrawer.classList.add('hidden');
    }
  });
}

function openMobileMenu() {
  const sidebarEl = document.getElementById('app-sidebar');
  const overlay = document.getElementById('mobile-overlay');
  if (sidebarEl) sidebarEl.classList.add('open');
  if (overlay) overlay.classList.add('active');
}

function closeMobileMenu() {
  const sidebarEl = document.getElementById('app-sidebar');
  const overlay = document.getElementById('mobile-overlay');
  if (sidebarEl) sidebarEl.classList.remove('open');
  if (overlay) overlay.classList.remove('active');
}

// App Initialization
document.addEventListener('DOMContentLoaded', () => {
  // Restore saved theme
  const savedTheme = localStorage.getItem('airaware_theme') || 'dark';
  if (savedTheme === 'light') {
    document.documentElement.classList.remove('dark');
    document.documentElement.classList.add('light');
  } else {
    document.documentElement.classList.add('dark');
  }

  // Subscribe to LocationService changes across all views
  LocationService.subscribe((newLoc) => {
    refreshCurrentView();
  });

  // Handle hash change
  window.addEventListener('hashchange', () => {
    const route = getRouteFromHash();
    if (route !== currentRoute) {
      navigateTo(route);
    }
  });

  // Initial load
  navigateTo(getRouteFromHash());
});
