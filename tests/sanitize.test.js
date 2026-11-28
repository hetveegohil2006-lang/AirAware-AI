import { describe, it, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { escapeHtml } from '../src/utils/sanitize.js';
import { LocationService } from '../src/services/locationService.js';

describe('Security Sanitization Utilities', () => {
  it('escapes HTML and script injection payloads cleanly', () => {
    const payload = `<img src=x onerror="alert('xss')"> & 'quote'`;
    const escaped = escapeHtml(payload);
    assert.ok(!escaped.includes('<'));
    assert.ok(!escaped.includes('>'));
    assert.ok(escaped.includes('&lt;img'));
    assert.ok(escaped.includes('&amp;'));
    assert.ok(escaped.includes('&quot;'));
    assert.ok(escaped.includes('&#39;'));
  });

  it('handles nullish inputs without throwing', () => {
    assert.strictEqual(escapeHtml(null), '');
    assert.strictEqual(escapeHtml(undefined), '');
  });
});

describe('LocationService State Management', () => {
  beforeEach(() => {
    const store = new Map();
    globalThis.localStorage = {
      getItem: (k) => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => store.set(k, String(v)),
      removeItem: (k) => store.delete(k)
    };
    LocationService.init();
  });

  it('defaults and switches across global countries and cities cleanly', () => {
    LocationService.setCountry('GB', { silent: true });
    let current = LocationService.getCurrentLocation();
    assert.strictEqual(current.country.code, 'GB');
    assert.strictEqual(current.city.name, 'London');

    LocationService.setCity('gb-manchester', { silent: true });
    current = LocationService.getCurrentLocation();
    assert.strictEqual(current.city.id, 'gb-manchester');
    assert.strictEqual(current.city.name, 'Manchester');
  });
});
