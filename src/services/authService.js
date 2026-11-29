// Authentication & Session Management Service (Backed by Express + SQLite + HTTP-Only JWT, with graceful offline fallback)
import { LocationService } from './locationService.js';

let cachedUser = null;
let sessionChecked = false;
let backendHealthy = null;

// Default demo user credentials for offline fallback & instant testing
const DEMO_USER = {
  id: 1,
  name: 'Dr. Aris Vance',
  email: 'aris.vance@deeporbital.org',
  countryCode: 'IN',
  cityId: 'in-mumbai',
  createdAt: '2026-11-28 10:45:05',
  preferences: {
    user_id: 1,
    pm25_threshold: 25,
    ozone_alerts: 1,
    cold_inversion_alerts: 1,
    pollen_allergies: 1,
    auto_purifier_boost: 1,
    night_sanctuary_seal: 1,
    copilot_autonomy: 'Proactive',
    theme: 'dark'
  }
};

export const AuthService = {
  async checkBackendHealth() {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 2000);
      const res = await fetch('/api/health', { signal: controller.signal });
      clearTimeout(timer);
      backendHealthy = res.ok;
      return res.ok;
    } catch (e) {
      backendHealthy = false;
      return false;
    }
  },

  isBackendHealthy() {
    return backendHealthy;
  },

  async initSession() {
    try {
      const res = await fetch('/api/auth/me', { credentials: 'include' });
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.user) {
          cachedUser = data.user;
          backendHealthy = true;
          this.syncUserContext(data.user);
          sessionChecked = true;
          return cachedUser;
        }
      }
    } catch (e) {
      console.warn('Backend auth session check offline or unreachable:', e);
      backendHealthy = false;
    }

    // Check localStorage fallback for active offline demo session
    const localSaved = localStorage.getItem('airaware_offline_user');
    if (localSaved) {
      try {
        cachedUser = JSON.parse(localSaved);
        this.syncUserContext(cachedUser);
      } catch (err) {
        cachedUser = null;
      }
    } else {
      cachedUser = null;
    }

    sessionChecked = true;
    return cachedUser;
  },

  syncUserContext(user) {
    if (!user) return;
    if (user.countryCode) LocationService.setCountry(user.countryCode, { silent: true });
    if (user.cityId) LocationService.setCity(user.cityId, { silent: true });
    const prefTheme = user.preferences?.theme;
    if (prefTheme === 'light' || prefTheme === 'dark') {
      localStorage.setItem('airaware_theme', prefTheme);
      document.documentElement.classList.toggle('light', prefTheme === 'light');
      document.documentElement.classList.toggle('dark', prefTheme === 'dark');
    }
  },

  getCurrentUser() {
    return cachedUser;
  },

  setCurrentUser(user) {
    cachedUser = user;
  },

  isAuthenticated() {
    return cachedUser !== null;
  },

  isSessionChecked() {
    return sessionChecked;
  },

  async login({ email, password, rememberMe = true }) {
    const normalizedEmail = (email || '').trim().toLowerCase();

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email: normalizedEmail, password, rememberMe })
      });

      let data = {};
      try {
        data = await res.json();
      } catch (parseErr) {
        data = { error: `Backend responded with HTTP ${res.status}` };
      }

      if (res.ok && data.success) {
        cachedUser = data.user;
        sessionChecked = true;
        backendHealthy = true;
        localStorage.removeItem('airaware_offline_user');
        this.syncUserContext(data.user);
        return { success: true, user: data.user, isLiveBackend: true };
      }

      // If backend explicitly rejected invalid credentials
      if (res.status === 401 || res.status === 400) {
        return { success: false, error: data.error || 'Invalid email or password.' };
      }
    } catch (err) {
      console.warn('Backend login request could not be reached, assessing offline demo fallback:', err);
      backendHealthy = false;
    }

    // Seamless offline fallback for demo account if backend server is not running
    if (normalizedEmail === 'aris.vance@deeporbital.org' && password === 'Password123') {
      cachedUser = { ...DEMO_USER, isOfflineDemo: true };
      sessionChecked = true;
      localStorage.setItem('airaware_offline_user', JSON.stringify(cachedUser));
      this.syncUserContext(cachedUser);
      return { 
        success: true, 
        user: cachedUser, 
        isOfflineDemo: true,
        notice: 'Signed in with Local Demo Session (Backend server not detected on port 3001. Run "npm start" or "npm run dev" to connect live SQLite backend).' 
      };
    }

    const isDevPort = typeof window !== 'undefined' && window.location?.port === '5173';
    const hint = isDevPort
      ? 'Please run "npm run dev" to start both frontend & backend concurrently.'
      : 'Please ensure backend is started on port 3001 with "npm start".';

    return { 
      success: false, 
      error: `Unable to reach backend authentication server. ${hint}` 
    };
  },

  async signUp({ name, email, password, countryCode, cityId }) {
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ name, email, password, countryCode, cityId })
      });
      let data = {};
      try {
        data = await res.json();
      } catch (parseErr) {
        data = { error: `Backend responded with HTTP ${res.status}` };
      }
      if (!res.ok || !data.success) {
        return { success: false, error: data.error || `Account creation failed (HTTP ${res.status}).` };
      }
      cachedUser = data.user;
      sessionChecked = true;
      backendHealthy = true;
      localStorage.removeItem('airaware_offline_user');
      this.syncUserContext(data.user);
      return { success: true, user: data.user };
    } catch (err) {
      console.warn('Signup network error, assessing fallback:', err);
      backendHealthy = false;

      // Allow offline signup demonstration if backend is unreachable
      const fallbackUser = {
        id: Date.now(),
        name: name || 'Demo Member',
        email: email,
        countryCode: countryCode || 'IN',
        cityId: cityId || 'in-mumbai',
        createdAt: new Date().toISOString(),
        isOfflineDemo: true,
        preferences: { ...DEMO_USER.preferences }
      };
      cachedUser = fallbackUser;
      sessionChecked = true;
      localStorage.setItem('airaware_offline_user', JSON.stringify(cachedUser));
      this.syncUserContext(fallbackUser);
      return { 
        success: true, 
        user: fallbackUser, 
        isOfflineDemo: true,
        notice: 'Created Local Demo Session (Backend offline. Run "npm run dev" to persist to SQLite database).'
      };
    }
  },

  async logout() {
    cachedUser = null;
    localStorage.removeItem('airaware_session');
    localStorage.removeItem('airaware_user');
    localStorage.removeItem('airaware_offline_user');
    try {
      await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
    } catch (e) {
      // Ignore network failure on logout
    }
  },

  async forgotPassword(email) {
    try {
      const res = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const data = await res.json();
      return data;
    } catch (e) {
      return { 
        success: true, 
        message: `Password reset simulation: Instructions dispatched to ${email}. If the server is offline, use the Demo credentials: aris.vance@deeporbital.org / Password123` 
      };
    }
  }
};
