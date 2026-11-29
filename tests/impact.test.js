import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createApp } from '../server/server.js';
import { getDb, closeDb } from '../server/db/database.js';

describe('Mitigation Ledger & Environmental Impact Suite', () => {
  let app;
  let authCookie;

  before(async () => {
    process.env.NODE_ENV = 'test';
    process.env.DB_PATH = ':memory:';
    app = createApp();

    const signupRes = await request(app)
      .post('/api/auth/signup')
      .send({
        name: 'Elena Vance',
        email: 'elena.vance@airaware.test',
        password: 'Password123',
        countryCode: 'IN',
        cityId: 'in-mumbai'
      });
    authCookie = signupRes.headers['set-cookie'];
  });

  after(() => {
    closeDb();
  });

  it('retrieves user mitigation ledger summary with zero initial or seeded actions', async () => {
    const res = await request(app)
      .get('/api/impact')
      .set('Cookie', authCookie);

    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.body.success, true);
    assert.ok(typeof res.body.stats === 'object');
    assert.ok(Array.isArray(res.body.records));
  });

  it('logs distinct environmental mitigation actions with proper atmospheric credit calculations', async () => {
    // 1. Log metro commute shift
    const commuteRes = await request(app)
      .post('/api/impact')
      .set('Cookie', authCookie)
      .send({
        actionType: 'commute',
        actionTitle: 'Shifted to Metro Rapid Transit',
        cityName: 'Mumbai'
      });

    assert.strictEqual(commuteRes.status, 201);
    assert.strictEqual(commuteRes.body.success, true);
    assert.strictEqual(commuteRes.body.record.action_type, 'commute');
    assert.ok(commuteRes.body.record.co2_kg > 0);
    assert.ok(commuteRes.body.record.pm25_ug > 0);
    assert.ok(commuteRes.body.record.clean_air_liters > 0);
    assert.strictEqual(commuteRes.body.record.points, 150);

    // 2. Log building envelope purge
    const purgeRes = await request(app)
      .post('/api/impact')
      .set('Cookie', authCookie)
      .send({
        actionType: 'purge',
        actionTitle: 'Cross-Ventilation Window Flush',
        cityName: 'Mumbai'
      });

    assert.strictEqual(purgeRes.status, 201);
    assert.strictEqual(purgeRes.body.record.action_type, 'purge');
    assert.strictEqual(purgeRes.body.record.points, 120);
  });

  it('rejects invalid action types with 400 Bad Request', async () => {
    const res = await request(app)
      .post('/api/impact')
      .set('Cookie', authCookie)
      .send({
        actionType: 'invalid-polluting-action',
        actionTitle: 'Test',
        cityName: 'Mumbai'
      });

    assert.strictEqual(res.status, 400);
    assert.strictEqual(res.body.success, false);
  });

  it('exports valid, properly formatted CSV file with required atmospheric headers', async () => {
    const res = await request(app)
      .get('/api/impact/export')
      .set('Cookie', authCookie);

    assert.strictEqual(res.status, 200);
    assert.ok(res.headers['content-type'].includes('text/csv'));
    assert.ok(res.headers['content-disposition'].includes('airaware-mitigation-ledger'));

    const csvContent = res.text;
    assert.ok(csvContent.includes('ID,Timestamp,Action,Type,City,CO2_Avoided_kg,PM25_Spared_ug,Clean_Air_Liters,Points'));
    assert.ok(csvContent.includes('Shifted to Metro Rapid Transit'));
  });
});
