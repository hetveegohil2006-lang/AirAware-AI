// Authentication & Session Management Service (Backed by Express + SQLite + HTTP-Only JWT)
import { LocationService } from './locationService.js';

let cachedUser = null;
let sessionChecked = false;

export const AuthService = {
  async initSession() {
    try {
      const res = await fetch('/api/auth/me', { credentials: 'include' });
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.user) {
          cachedUser = data.user;
          this.syncUserContext(data.user);
        }
      } else {
        cachedUser = null;
      }
    } catch (e) {
      console.warn('Backend auth check failed:', e);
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
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email, password, rememberMe })
      });
      let data = {};
      try {
        data = await res.json();
      } catch (parseErr) {
        data = { error: `Backend responded with HTTP ${res.status}` };
      }
      if (!res.ok || !data.success) {
        return { success: false, error: data.error || `Sign in failed (HTTP ${res.status}).` };
      }
      cachedUser = data.user;
      sessionChecked = true;
      this.syncUserContext(data.user);
      return { success: true, user: data.user };
    } catch (err) {
      console.error('Login network error:', err);
      const isDevPort = typeof window !== 'undefined' && window.location?.port === '5173';
      const hint = isDevPort
        ? 'Please ensure the backend is running (`npm run dev` or `npm run server`).'
        : 'Please check that the server is started with `npm start`.';
      return { success: false, error: `Unable to reach backend authentication server. ${hint}` };
    }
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
      this.syncUserContext(data.user);
      return { success: true, user: data.user };
    } catch (err) {
      console.error('Signup network error:', err);
      const isDevPort = typeof window !== 'undefined' && window.location?.port === '5173';
      const hint = isDevPort
        ? 'Please ensure the backend is running (`npm run dev` or `npm run server`).'
        : 'Please check that the server is started with `npm start`.';
      return { success: false, error: `Unable to reach backend server during signup. ${hint}` };
    }
  },

  async logout() {
    cachedUser = null;
    localStorage.removeItem('airaware_session');
    localStorage.removeItem('airaware_user');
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
      return { success: false, message: 'Password reset service unavailable.' };
    }
  }
};
