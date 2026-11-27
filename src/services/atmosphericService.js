// Atmospheric Telemetry & Sensor Mesh Service (Bound to LocationService)
import { LocationService } from './locationService.js';

export const AtmosphericService = {
  get activeStation() {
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
      syncedAt: '2m ago via DeepOrbital Array',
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
        windDir: city.wind,
        inversionRisk: city.inversionRisk
      },
      advisory: city.advisory,
      commuteClean: city.commuteClean,
      commuteDirty: city.commuteDirty,
      recreationSpot: city.recreationSpot
    };
  },

  get24HourForecast() {
    const loc = LocationService.getCurrentLocation();
    const baseAqi = loc.city.aqi;
    const basePm25 = loc.city.pm25;

    return [
      { time: '00:00', aqi: Math.max(10, Math.round(baseAqi * 0.7)), pm25: +(basePm25 * 0.7).toFixed(1), label: 'Night Settling' },
      { time: '02:00', aqi: Math.max(10, Math.round(baseAqi * 0.75)), pm25: +(basePm25 * 0.75).toFixed(1), label: 'Night Settling' },
      { time: '04:00', aqi: Math.max(10, Math.round(baseAqi * 0.8)), pm25: +(basePm25 * 0.8).toFixed(1), label: 'Pre-Dawn Inversion' },
      { time: '06:00', aqi: Math.round(baseAqi * 1.25), pm25: +(basePm25 * 1.3).toFixed(1), label: 'Morning Peak' },
      { time: '08:00', aqi: Math.round(baseAqi * 1.45), pm25: +(basePm25 * 1.5).toFixed(1), label: 'Commute Rush' },
      { time: '10:00', aqi: Math.round(baseAqi * 1.2), pm25: +(basePm25 * 1.2).toFixed(1), label: 'Mid-Morning' },
      { time: '12:00', aqi: Math.round(baseAqi * 0.95), pm25: +(basePm25 * 0.95).toFixed(1), label: 'Solar Dispersion' },
      { time: '14:00', aqi: Math.round(baseAqi * 0.85), pm25: +(basePm25 * 0.85).toFixed(1), label: 'Atmospheric Clearing' },
      { time: '16:00', aqi: Math.round(baseAqi * 0.75), pm25: +(basePm25 * 0.75).toFixed(1), label: 'Ventilation Window' },
      { time: '16:30', aqi: Math.round(baseAqi * 0.7), pm25: +(basePm25 * 0.7).toFixed(1), label: 'Optimal Window' },
      { time: '18:00', aqi: Math.round(baseAqi * 1.15), pm25: +(basePm25 * 1.15).toFixed(1), label: 'Evening Peak' },
      { time: '20:00', aqi: Math.round(baseAqi * 1.3), pm25: +(basePm25 * 1.3).toFixed(1), label: 'Thermal Trapping' },
      { time: '22:00', aqi: Math.round(baseAqi * 0.95), pm25: +(basePm25 * 0.95).toFixed(1), label: 'Night Flow' }
    ];
  }
};
