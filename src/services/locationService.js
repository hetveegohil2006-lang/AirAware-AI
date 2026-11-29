// Global Location & Country Personalization Service
import { COUNTRIES } from '../data/locationData.js';

export const LocationService = {
  countries: COUNTRIES,
  currentCountry: null,
  currentCity: null,
  subscribers: [],

  // Initialize from localStorage or default to India (with browser locale fallback)
  init() {
    let saved = null;
    if (typeof localStorage !== 'undefined') {
      try {
        saved = localStorage.getItem('airaware_location');
      } catch (e) {
        // ignore localStorage access errors
      }
    }

    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const country = this.countries.find(c => c.code === parsed.countryCode);
        if (country) {
          const city = country.cities.find(c => c.id === parsed.cityId) || country.cities[0];
          this.currentCountry = country;
          this.currentCity = city;
          return;
        }
      } catch (e) {
        console.error('Error loading location from localStorage', e);
      }
    }

    // Default to India (or match browser language if applicable)
    let defaultCountryCode = 'IN';
    const navLang = (typeof navigator !== 'undefined' && navigator.language) ? navigator.language : '';
    if (navLang.includes('en-GB')) defaultCountryCode = 'GB';
    else if (navLang.includes('en-US')) defaultCountryCode = 'US';
    else if (navLang.includes('ja')) defaultCountryCode = 'JP';
    else if (navLang.includes('de')) defaultCountryCode = 'DE';
    else if (navLang.includes('fr')) defaultCountryCode = 'FR';

    const defaultCountry = this.countries.find(c => c.code === defaultCountryCode) || this.countries[0];
    this.currentCountry = defaultCountry;
    this.currentCity = defaultCountry.cities[0];
    this.save();
  },

  getCurrentLocation() {
    if (!this.currentCountry || !this.currentCity) this.init();
    return {
      country: this.currentCountry,
      city: this.currentCity,
      isSimulated: true,
      simulationLabel: 'Simulated Fallback Data (Used only if live Open-Meteo API is offline)'
    };
  },

  setCountry(countryCode, { silent = false } = {}) {
    const country = this.countries.find(c => c.code === countryCode);
    if (!country) return;
    this.currentCountry = country;
    this.currentCity = country.cities[0];
    this.save();
    if (!silent) this.notify();
    return this.getCurrentLocation();
  },

  setCity(cityId, { silent = false } = {}) {
    if (!this.currentCountry) this.init();
    const city = this.currentCountry.cities.find(c => c.id === cityId);
    if (!city) {
      for (const country of this.countries) {
        const found = country.cities.find(c => c.id === cityId);
        if (found) {
          this.currentCountry = country;
          this.currentCity = found;
          this.save();
          if (!silent) this.notify();
          return this.getCurrentLocation();
        }
      }
      return;
    }
    this.currentCity = city;
    this.save();
    if (!silent) this.notify();
    return this.getCurrentLocation();
  },

  save() {
    if (typeof localStorage === 'undefined' || !this.currentCountry || !this.currentCity) return;
    try {
      localStorage.setItem('airaware_location', JSON.stringify({
        countryCode: this.currentCountry.code,
        cityId: this.currentCity.id
      }));
    } catch (e) {
      // ignore storage quota / sandbox write errors
    }
  },

  subscribe(callback) {
    this.subscribers.push(callback);
    return () => {
      this.subscribers = this.subscribers.filter(cb => cb !== callback);
    };
  },

  notify() {
    const loc = this.getCurrentLocation();
    this.subscribers.forEach(cb => {
      try {
        cb(loc);
      } catch (err) {
        console.error('Subscriber error on location change', err);
      }
    });
  }
};

// Initialize immediately
LocationService.init();
