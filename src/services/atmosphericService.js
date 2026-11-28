// Atmospheric Telemetry Service (Live Open-Meteo Air Quality & Weather + Fallback)
import { LocationService } from './locationService.js';

const liveCache = new Map();

export const AtmosphericService = {
  getFallbackStation() {
    const loc = LocationService.getCurrentLocation();
    const city = loc.city;
    const country = loc.country;
    return {
      id: city.id,
      name: `${country.flag} ${city.name} • ${city.station}`,
      district: `${city.name}, ${city.state || country.name}`,
      country: country.name,
      countryCode: country.code,
      countryFlag: country.flag,
      aqi: city.aqi,
      status: city.status,
      isLive: false,
      source: 'Simulated Demo Fallback',
      metrics: {
        pm25: city.pm25,
        pm10: city.pm10,
        o3: city.o3,
        no2: city.no2,
        co: city.co,
        so2: city.so2,
        tvoc: city.tvoc
      },
      microclimate: {
        temp: city.temp,
        humidity: city.humidity,
        pressure: city.pressure,
        windSpeed: city.wind,
        inversionRisk: city.inversionRisk
      },
      advisory: city.advisory,
      commuteClean: city.commuteClean,
      commuteDirty: city.commuteDirty,
      recreationSpot: city.recreationSpot,
      hourly: this.getFallbackForecast(city.aqi, city.pm25)
    };
  },

  get activeStation() {
    const loc = LocationService.getCurrentLocation();
    return liveCache.get(loc.city.id) || this.getFallbackStation();
  },

  async fetchLiveConditions(cityObj = null) {
    const loc = LocationService.getCurrentLocation();
    const city = cityObj || loc.city;
    const country = loc.country;

    const existing = liveCache.get(city.id);
    if (existing && existing.isLive && Date.now() - existing.cachedAt < 5 * 60 * 1000) {
      return existing;
    }

    const fallback = this.getFallbackStation();
    try {
      const [lat, lon] = city.coords;
      const res = await fetch(`/api/air-quality?lat=${lat}&lon=${lon}`);
      if (!res.ok) return fallback;
      const data = await res.json();
      if (!data.success || !data.isLive) return fallback;

      const merged = {
        ...fallback,
        aqi: data.current.aqi,
        status: data.current.status,
        isLive: true,
        source: data.source,
        fetchedAt: data.fetchedAt,
        cachedAt: Date.now(),
        metrics: {
          pm25: data.current.pm25,
          pm10: data.current.pm10,
          o3: data.current.o3,
          no2: data.current.no2,
          co: data.current.co,
          so2: data.current.so2,
          tvoc: city.tvoc
        },
        microclimate: {
          temp: data.current.temp,
          humidity: data.current.humidity,
          pressure: data.current.pressure,
          windSpeed: data.current.wind,
          inversionRisk: data.current.aqi > 100 ? 'Elevated Surface Concentration' : city.inversionRisk
        },
        hourly: data.hourly && data.hourly.length > 0 ? data.hourly : fallback.hourly
      };

      liveCache.set(city.id, merged);
      return merged;
    } catch (e) {
      return fallback;
    }
  },

  getFallbackForecast(baseAqi, basePm25) {
    return [
      { time: '00:00', aqi: Math.max(10, Math.round(baseAqi * 0.7)), pm25: +(basePm25 * 0.7).toFixed(1), label: 'Simulated' },
      { time: '04:00', aqi: Math.max(10, Math.round(baseAqi * 0.8)), pm25: +(basePm25 * 0.8).toFixed(1), label: 'Simulated' },
      { time: '08:00', aqi: Math.round(baseAqi * 1.35), pm25: +(basePm25 * 1.4).toFixed(1), label: 'Simulated' },
      { time: '12:00', aqi: Math.round(baseAqi * 0.95), pm25: +(basePm25 * 0.95).toFixed(1), label: 'Simulated' },
      { time: '16:00', aqi: Math.round(baseAqi * 0.75), pm25: +(basePm25 * 0.75).toFixed(1), label: 'Simulated' },
      { time: '20:00', aqi: Math.round(baseAqi * 1.2), pm25: +(basePm25 * 1.2).toFixed(1), label: 'Simulated' },
      { time: '23:00', aqi: Math.round(baseAqi * 0.9), pm25: +(basePm25 * 0.9).toFixed(1), label: 'Simulated' }
    ];
  }
};
