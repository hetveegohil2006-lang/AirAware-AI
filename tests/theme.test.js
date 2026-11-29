import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createApp } from '../server/server.js';
import { getDb, closeDb } from '../server/db/database.js';

describe('Theme & User Profile Preferences Suite', () => {
  let app;
  let authCookie;

  before(async () => {
    process.env.NODE_ENV = 'test';
    process.env.DB_PATH = ':memory:';
    app = createApp();

    const signupRes = await request(app)
      .post('/api/auth/signup')
      .send({
        name: 'Theme Tester',
        email: 'theme.tester@airaware.test',
        password: 'Password123',
        countryCode: 'GB',
        cityId: 'gb-london'
      });
    authCookie = signupRes.headers['set-cookie'];
  });

  after(() => {
    closeDb();
  });

  it('defaults to dark theme in user preferences', async () => {
    const res = await request(app)
      .get('/api/auth/me')
      .set('Cookie', authCookie);

    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.body.user.preferences.theme, 'dark');
  });

  it('persists switching to light theme via profile update', async () => {
    const updateRes = await request(app)
      .put('/api/profile')
      .set('Cookie', authCookie)
      .send({
        preferences: {
          theme: 'light',
          pm25_threshold: 30,
          copilot_autonomy: 'Balanced'
        }
      });

    assert.strictEqual(updateRes.status, 200);
    assert.strictEqual(updateRes.body.user.preferences.theme, 'light');
    assert.strictEqual(updateRes.body.user.preferences.pm25_threshold, 30);
    assert.strictEqual(updateRes.body.user.preferences.copilot_autonomy, 'Balanced');

    // Verify persistence upon subsequent session fetch
    const fetchRes = await request(app)
      .get('/api/auth/me')
      .set('Cookie', authCookie);

    assert.strictEqual(fetchRes.body.user.preferences.theme, 'light');
  });

  it('rejects invalid theme options or out-of-range thresholds', async () => {
    const res = await request(app)
      .put('/api/profile')
      .set('Cookie', authCookie)
      .send({
        preferences: {
          theme: 'neon-cyberpunk', // Invalid
          pm25_threshold: 99999    // Out of range (max is 150)
        }
      });

    assert.strictEqual(res.status, 400);
    assert.strictEqual(res.body.success, false);
  });
});
