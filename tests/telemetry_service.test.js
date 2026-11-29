import { describe, it, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { LocationService } from '../src/services/locationService.js';
import { AtmosphericService } from '../src/services/atmosphericService.js';
import { COUNTRIES } from '../src/data/locationData.js';

describe('Atmospheric Telemetry & Location Dataset Suite', () => {
  beforeEach(() => {
    const store = new Map();
    globalThis.localStorage = {
      getItem: (k) => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => store.set(k, String(v)),
      removeItem: (k) => store.delete(k)
    };
    LocationService.init();
  });

  it('validates comprehensive dataset integrity across all global countries and cities', () => {
    assert.ok(Array.isArray(COUNTRIES));
    assert.ok(COUNTRIES.length >= 8, 'Expected at least 8 major global countries in dataset');

    for (const country of COUNTRIES) {
      assert.ok(country.code && country.code.length === 2, `Invalid code: ${country.code}`);
      assert.ok(country.name && country.name.length > 2, `Invalid name: ${country.name}`);
      assert.ok(country.flag, `Missing flag for ${country.name}`);
      assert.strictEqual(country.center.length, 2, `Center coords must be [lat, lon] for ${country.name}`);
      assert.ok(Array.isArray(country.cities) && country.cities.length >= 1, `Country ${country.name} must have cities`);

      for (const city of country.cities) {
        assert.ok(city.id, `Missing city id in ${country.name}`);
        assert.ok(city.name, `Missing city name in ${country.name}`);
        assert.strictEqual(city.coords.length, 2, `City ${city.name} coords must be [lat, lon]`);
        assert.ok(city.aqi >= 0 && city.aqi <= 500, `AQI out of range for ${city.name}`);
        assert.ok(city.pm25 >= 0, `PM2.5 must be non-negative in ${city.name}`);
        assert.ok(city.station, `Missing station name in ${city.name}`);
      }
    }
  });

  it('generates consistent, well-formed atmospheric fallback telemetry', () => {
    LocationService.setCity('in-mumbai', { silent: true });
    const station = AtmosphericService.getFallbackStation();

    assert.ok(station.name.includes('Mumbai'));
    assert.strictEqual(station.isLive, false);
    assert.strictEqual(station.countryCode, 'IN');

    // Verify all 7 atmospheric metrics are present and numeric
    const { pm25, pm10, o3, no2, co, so2, tvoc } = station.metrics;
    assert.ok(pm25 > 0);
    assert.ok(pm10 > 0);
    assert.ok(o3 > 0);
    assert.ok(no2 > 0);
    assert.ok(co > 0);
    assert.ok(so2 > 0);
    assert.ok(tvoc > 0);

    // Verify microclimate details
    assert.ok(station.microclimate.temp);
    assert.ok(station.microclimate.humidity);
    assert.ok(station.microclimate.windSpeed);
    assert.ok(station.microclimate.inversionRisk);

    // Verify hourly trajectory
    assert.ok(Array.isArray(station.hourly));
    assert.strictEqual(station.hourly.length, 7);
    assert.strictEqual(station.hourly[0].time, '00:00');
    assert.strictEqual(station.hourly[station.hourly.length - 1].time, '23:00');
  });

  it('updates telemetry dynamically when switching countries and cities', () => {
    LocationService.setCountry('US', { silent: true });
    let loc = LocationService.getCurrentLocation();
    assert.strictEqual(loc.country.code, 'US');

    LocationService.setCity('us-ny', { silent: true });
    loc = LocationService.getCurrentLocation();
    assert.strictEqual(loc.city.name, 'New York City');

    const nyStation = AtmosphericService.getFallbackStation();
    assert.ok(nyStation.name.includes('New York'));
  });
});
