import { describe, it, before, after, mock } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createApp } from '../server/server.js';
import { closeDb } from '../server/db/database.js';
import { GeminiService } from '../server/services/geminiService.js';
import { AirQualityService } from '../server/services/airQualityService.js';

describe('AirAware AI Backend API', () => {
  let app;
  let agent;
  const testUser = {
    name: 'Clara Jensen',
    email: 'clara.jensen@example.org',
    password: 'StrongPassword123!',
    countryCode: 'GB',
    cityId: 'gb-london'
  };

  before(() => {
    process.env.NODE_ENV = 'test';
    process.env.DB_PATH = ':memory:';
    process.env.JWT_SECRET = 'node_test_jwt_secret_key_minimum_length_ok';
    process.env.GEMINI_API_KEY = 'node_test_placeholder_gemini_key';

    app = createApp();
    agent = request.agent(app);
  });

  after(() => {
    mock.reset();
    closeDb();
  });

  it('GET /api/health returns healthy status without leaking secrets', async () => {
    const res = await request(app).get('/api/health');
    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.body.status, 'ok');
    assert.match(res.body.service, /AirAware AI/);
    assert.strictEqual(typeof res.body.hasApiKey, 'boolean');
    assert.ok(!JSON.stringify(res.body).includes('node_test_placeholder_gemini_key'));
  });

  it('rejects unauthenticated access to protected endpoints', async () => {
    const meRes = await request(app).get('/api/auth/me');
    assert.strictEqual(meRes.status, 401);

    const plannerRes = await request(app).get('/api/planner');
    assert.strictEqual(plannerRes.status, 401);

    const chatRes = await request(app).post('/api/chat').send({ message: 'Hello' });
    assert.strictEqual(chatRes.status, 401);
  });

  it('supports signup, session persistence, logout, and login via HTTP-only cookies', async () => {
    const signupRes = await agent.post('/api/auth/signup').send(testUser);
    assert.strictEqual(signupRes.status, 201);
    assert.strictEqual(signupRes.body.success, true);
    assert.strictEqual(signupRes.body.user.email, testUser.email);
    assert.strictEqual(signupRes.body.user.countryCode, 'GB');
    assert.strictEqual(signupRes.body.user.password_hash, undefined);
    assert.ok(signupRes.headers['set-cookie']?.some(c => c.includes('HttpOnly')));

    // Duplicate email rejected cleanly
    const dupRes = await agent.post('/api/auth/signup').send(testUser);
    assert.strictEqual(dupRes.status, 409);

    // Session endpoint returns authenticated profile
    const meRes = await agent.get('/api/auth/me');
    assert.strictEqual(meRes.status, 200);
    assert.strictEqual(meRes.body.user.name, testUser.name);

    // Logout clears session cookie
    const logoutRes = await agent.post('/api/auth/logout');
    assert.strictEqual(logoutRes.status, 200);

    const unauthedRes = await agent.get('/api/auth/me');
    assert.strictEqual(unauthedRes.status, 401);

    // Invalid password fails cleanly
    const badLoginRes = await agent.post('/api/auth/login').send({ email: testUser.email, password: 'WrongPassword' });
    assert.strictEqual(badLoginRes.status, 401);

    // Valid login restores session
    const loginRes = await agent.post('/api/auth/login').send({ email: testUser.email, password: testUser.password, rememberMe: true });
    assert.strictEqual(loginRes.status, 200);
    assert.strictEqual(loginRes.body.user.email, testUser.email);
  });

  it('POST /api/auth/forgot-password never leaks credentials', async () => {
    const res = await request(app).post('/api/auth/forgot-password').send({ email: testUser.email });
    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.body.success, true);
    assert.ok(!JSON.stringify(res.body).includes(testUser.password));
  });

  it('PUT /api/profile persists user preferences and theme in SQLite', async () => {
    const res = await agent.put('/api/profile').send({
      name: 'Clara J.',
      countryCode: 'DE',
      cityId: 'de-berlin',
      preferences: {
        pm25_threshold: 20,
        copilot_autonomy: 'Balanced',
        theme: 'light'
      }
    });

    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.body.user.name, 'Clara J.');
    assert.strictEqual(res.body.user.countryCode, 'DE');
    assert.strictEqual(res.body.user.preferences.pm25_threshold, 20);
    assert.strictEqual(res.body.user.preferences.theme, 'light');
  });

  it('handles Daily Planner CRUD, completion toggling, and auto-reschedule', async () => {
    const initial = await agent.get('/api/planner');
    assert.strictEqual(initial.status, 200);
    assert.ok(Array.isArray(initial.body.events));
    assert.ok(initial.body.events.length > 0);

    const created = await agent.post('/api/planner').send({
      time_range: '08:15 - 08:45',
      title: 'Morning Cycle Loop',
      category: 'Exercise',
      profile_tag: 'all'
    });
    assert.strictEqual(created.status, 201);
    const eventId = created.body.event.id;
    assert.strictEqual(created.body.event.title, 'Morning Cycle Loop');

    const toggled = await agent.patch(`/api/planner/${eventId}/toggle`);
    assert.strictEqual(toggled.status, 200);
    assert.strictEqual(toggled.body.completed, true);

    const rescheduled = await agent.post('/api/planner/auto-reschedule');
    assert.strictEqual(rescheduled.status, 200);
    assert.strictEqual(rescheduled.body.success, true);
    const shiftedItem = rescheduled.body.events.find(e => e.id === eventId);
    assert.strictEqual(shiftedItem.status, 'Shifted');
  });

  it('logs mitigation actions, computes totals, and exports valid CSV', async () => {
    const postRes = await agent.post('/api/impact').send({
      actionType: 'ev',
      actionTitle: 'Electric Transit Shift',
      cityName: 'Berlin'
    });
    assert.strictEqual(postRes.status, 201);

    const summary = await agent.get('/api/impact');
    assert.strictEqual(summary.status, 200);
    assert.ok(summary.body.stats.actionsCount > 0);
    assert.ok(summary.body.stats.co2AvoidedKg > 0);

    const csvRes = await agent.get('/api/impact/export');
    assert.strictEqual(csvRes.status, 200);
    assert.match(csvRes.headers['content-type'], /text\/csv/);
    assert.ok(csvRes.text.includes('CO2_Avoided_kg'));
    assert.ok(csvRes.text.includes('Electric Transit Shift'));
  });

  it('supports Community challenges toggle and new pact creation', async () => {
    const listBefore = await agent.get('/api/community');
    assert.strictEqual(listBefore.status, 200);
    const firstId = listBefore.body.challenges[0].id;

    const joinRes = await agent.post(`/api/community/join/${firstId}`);
    assert.strictEqual(joinRes.status, 200);
    assert.strictEqual(typeof joinRes.body.joined, 'boolean');

    const pactRes = await agent.post('/api/community/pacts').send({
      title: 'Clean Corridor Pledge',
      category: 'Transit Pact',
      description: 'Avoid single-occupancy diesel commuting on peak ozone days.',
      targetCount: 300,
      district: 'Mitte'
    });
    assert.strictEqual(pactRes.status, 201);
    assert.strictEqual(pactRes.body.success, true);
  });

  it('supports Indoor Sanctuary zone updates and emergency purge mode', async () => {
    const zonesRes = await agent.get('/api/sanctuary');
    assert.strictEqual(zonesRes.status, 200);
    assert.ok(zonesRes.body.zones.length > 0);
    const zoneId = zonesRes.body.zones[0].zone_id;

    const patchRes = await agent.patch(`/api/sanctuary/zone/${zoneId}`).send({
      fanSpeed: 80,
      purifierMode: 'HEPA Turbo'
    });
    assert.strictEqual(patchRes.status, 200);
    assert.strictEqual(patchRes.body.zone.fan_speed, 80);

    const purgeRes = await agent.post('/api/sanctuary/purge').send({ active: true });
    assert.strictEqual(purgeRes.status, 200);
    assert.strictEqual(purgeRes.body.purgeActive, true);
  });

  it('validates AI chat prompts, persists conversation history, and clears history', async () => {
    const emptyRes = await agent.post('/api/chat').send({ message: '   ' });
    assert.strictEqual(emptyRes.status, 400);

    mock.method(GeminiService, 'generateAtmosphericAdvice', async () => ({
      reply: 'PM2.5 is elevated; consider indoor HEPA ventilation this morning.',
      modelUsed: 'gemini-3.5-flash-lite'
    }));

    const chatRes = await agent.post('/api/chat').send({
      message: 'Is it safe to jog outdoors right now?',
      locationContext: { city: 'Berlin', aqi: 82, pm25: 26.4, isLive: true }
    });

    assert.strictEqual(chatRes.status, 200);
    assert.ok(chatRes.body.reply.includes('HEPA ventilation'));
    assert.strictEqual(chatRes.body.model, 'gemini-3.5-flash-lite');

    const historyRes = await agent.get('/api/chat/history');
    assert.strictEqual(historyRes.status, 200);
    assert.strictEqual(historyRes.body.messages.length, 2);
    assert.strictEqual(historyRes.body.messages[0].role, 'user');
    assert.strictEqual(historyRes.body.messages[1].role, 'model');

    await agent.delete('/api/chat');
    const emptyHistory = await agent.get('/api/chat/history');
    assert.strictEqual(emptyHistory.body.messages.length, 0);

    // Test error classification mapping
    mock.method(GeminiService, 'generateAtmosphericAdvice', async () => {
      const err = new Error('TIMEOUT');
      err.name = 'TimeoutError';
      throw err;
    });
    const timeoutRes = await agent.post('/api/chat').send({ message: 'Hello timeout test' });
    assert.strictEqual(timeoutRes.status, 504);
    assert.ok(timeoutRes.body.error.includes('taking longer than expected'));

    mock.method(GeminiService, 'generateAtmosphericAdvice', async () => {
      throw new Error('429 resource_exhausted: You exceeded your current quota');
    });
    const quotaRes = await agent.post('/api/chat').send({ message: 'Hello quota test' });
    assert.strictEqual(quotaRes.status, 429);
    assert.ok(quotaRes.body.error.includes('quota'));
  });

  it('validates /api/air-quality and /api/geocode inputs cleanly', async () => {
    const badAq = await request(app).get('/api/air-quality?lat=999&lon=10');
    assert.strictEqual(badAq.status, 400);

    const badGeo = await request(app).get('/api/geocode?q=a');
    assert.strictEqual(badGeo.status, 400);

    mock.method(AirQualityService, 'getLiveConditions', async () => ({
      isLive: true,
      source: 'Open-Meteo Test Mock',
      current: { aqi: 42, status: 'Good', pm25: 9.2 },
      hourly: []
    }));

    const aqRes = await request(app).get('/api/air-quality?lat=52.52&lon=13.40');
    assert.strictEqual(aqRes.status, 200);
    assert.strictEqual(aqRes.body.isLive, true);
    assert.strictEqual(aqRes.body.current.aqi, 42);
  });
});
