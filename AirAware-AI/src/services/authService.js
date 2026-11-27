// Authentication & Session Management Service (Architecture ready for Firebase/Supabase)
import { LocationService } from './locationService.js';

export const AuthService = {
  // Initial default demo accounts
  defaultAccounts: [
    {
      id: 'usr_001',
      name: 'Dr. Aris Vance',
      email: 'aris.vance@deeporbital.org',
      password: 'Password123',
      countryCode: 'IN',
      cityId: 'in-mumbai',
      createdAt: '2026-01-15'
    },
    {
      id: 'usr_002',
      name: 'Elena Vance',
      email: 'elena.vance@airaware.ai',
      password: 'Password123',
      countryCode: 'GB',
      cityId: 'gb-london',
      createdAt: '2026-02-10'
    }
  ],

  getAccounts() {
    const stored = localStorage.getItem('airaware_accounts');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        console.error('Error parsing accounts from localStorage', e);
      }
    }
    // Seed default accounts
    localStorage.setItem('airaware_accounts', JSON.stringify(this.defaultAccounts));
    return this.defaultAccounts;
  },

  getCurrentUser() {
    const session = localStorage.getItem('airaware_session');
    if (!session) return null;
    try {
      return JSON.parse(session);
    } catch (e) {
      console.error('Error reading session', e);
      return null;
    }
  },

  isAuthenticated() {
    return this.getCurrentUser() !== null;
  },

  async login({ email, password, rememberMe = true }) {
    // Simulated async network delay
    await new Promise(r => setTimeout(r, 450));

    const cleanEmail = email.trim().toLowerCase();
    const accounts = this.getAccounts();

    // Check against registered accounts
    const found = accounts.find(a => a.email.toLowerCase() === cleanEmail);

    if (!found) {
      // In demo mode, if user enters any valid email with demo password 'Password123' or any password >= 6 chars, let them in or ask to sign up
      return {
        success: false,
        error: 'No account registered with this email. Please check your credentials or click Sign Up to create an account.'
      };
    }

    if (found.password !== password) {
      return {
        success: false,
        error: 'Incorrect password. (Demo password: Password123)'
      };
    }

    // Set session
    const sessionUser = {
      id: found.id,
      name: found.name,
      email: found.email,
      countryCode: found.countryCode,
      cityId: found.cityId,
      rememberMe
    };

    localStorage.setItem('airaware_session', JSON.stringify(sessionUser));
    localStorage.setItem('airaware_user', JSON.stringify({ name: found.name, email: found.email }));

    // Synchronize location context
    if (found.countryCode) LocationService.setCountry(found.countryCode);
    if (found.cityId) LocationService.setCity(found.cityId);

    return { success: true, user: sessionUser };
  },

  async signUp({ name, email, password, countryCode, cityId }) {
    await new Promise(r => setTimeout(r, 550));

    const cleanEmail = email.trim().toLowerCase();
    const accounts = this.getAccounts();

    if (accounts.some(a => a.email.toLowerCase() === cleanEmail)) {
      return {
        success: false,
        error: 'An account with this email address already exists. Please login instead.'
      };
    }

    const newUser = {
      id: 'usr_' + Date.now(),
      name: name.trim(),
      email: cleanEmail,
      password: password,
      countryCode: countryCode || 'IN',
      cityId: cityId || 'in-mumbai',
      createdAt: new Date().toISOString().split('T')[0]
    };

    accounts.push(newUser);
    localStorage.setItem('airaware_accounts', JSON.stringify(accounts));

    // Auto login after signup
    const sessionUser = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      countryCode: newUser.countryCode,
      cityId: newUser.cityId,
      rememberMe: true
    };

    localStorage.setItem('airaware_session', JSON.stringify(sessionUser));
    localStorage.setItem('airaware_user', JSON.stringify({ name: newUser.name, email: newUser.email }));

    // Synchronize location context
    LocationService.setCountry(newUser.countryCode);
    LocationService.setCity(newUser.cityId);

    return { success: true, user: sessionUser };
  },

  logout() {
    localStorage.removeItem('airaware_session');
  },

  async forgotPassword(email) {
    await new Promise(r => setTimeout(r, 350));
    const cleanEmail = email.trim().toLowerCase();
    const accounts = this.getAccounts();
    const exists = accounts.some(a => a.email.toLowerCase() === cleanEmail);

    return {
      success: true,
      exists,
      message: exists 
        ? `Demo simulation: In production, a secure password reset link would be dispatched to ${email}. For this demo, your password remains: Password123`
        : `No registered account found for ${email}. You can create a new account in seconds.`
    };
  }
};
