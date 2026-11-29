import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createApp } from '../server/server.js';
import { getDb, closeDb } from '../server/db/database.js';

describe('Sanctuary Zones & Community Challenges Suite', () => {
  let app;
  let authCookie;

  before(async () => {
    process.env.NODE_ENV = 'test';
    process.env.DB_PATH = ':memory:';
    app = createApp();

    const signupRes = await request(app)
      .post('/api/auth/signup')
      .send({
        name: 'Sanctuary Tester',
        email: 'sanctuary.tester@airaware.test',
        password: 'Password123',
        countryCode: 'IN',
        cityId: 'in-mumbai'
      });
    assert.strictEqual(signupRes.status, 201);
    authCookie = signupRes.headers['set-cookie'];
  });

  after(() => {
    closeDb();
  });

  it('retrieves seeded indoor sanctuary zones with initial microclimate telemetry', async () => {
    const res = await request(app)
      .get('/api/sanctuary')
      .set('Cookie', authCookie);

    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.body.success, true);
    assert.ok(Array.isArray(res.body.zones));
    assert.strictEqual(res.body.zones.length, 4, 'Expected 4 default sanctuary zones');

    const livingRoom = res.body.zones.find(z => z.zone_id === 'living-room');
    assert.ok(livingRoom !== undefined);
    assert.ok(Array.isArray(livingRoom.checklist));
    assert.ok(livingRoom.checklist.length > 0);
  });

  it('updates zone fan speed, purifier mode, and toggles maintenance task', async () => {
    const updateRes = await request(app)
      .patch('/api/sanctuary/zone/living-room')
      .set('Cookie', authCookie)
      .send({
        fanSpeed: 75,
        purifierMode: 'Active Clean',
        toggleTaskId: 'lr-3'
      });

    assert.strictEqual(updateRes.status, 200);
    assert.strictEqual(updateRes.body.success, true);
    assert.strictEqual(updateRes.body.zone.fan_speed, 75);
    assert.strictEqual(updateRes.body.zone.purifier_mode, 'Active Clean');

    const toggledTask = updateRes.body.zone.checklist.find(t => t.id === 'lr-3');
    assert.strictEqual(toggledTask.done, true);
  });

  it('triggers and deactivates building envelope purge mode across all zones', async () => {
    // 1. Activate Purge (100% speed on all scrubbers)
    const purgeOnRes = await request(app)
      .post('/api/sanctuary/purge')
      .set('Cookie', authCookie)
      .send({ active: true });

    assert.strictEqual(purgeOnRes.status, 200);
    assert.strictEqual(purgeOnRes.body.purgeActive, true);

    const checkOn = await request(app)
      .get('/api/sanctuary')
      .set('Cookie', authCookie);
    assert.ok(checkOn.body.zones.every(z => z.fan_speed === 100));

    // 2. Deactivate Purge (return to eco speed)
    const purgeOffRes = await request(app)
      .post('/api/sanctuary/purge')
      .set('Cookie', authCookie)
      .send({ active: false });

    assert.strictEqual(purgeOffRes.status, 200);
    assert.strictEqual(purgeOffRes.body.purgeActive, false);
  });

  it('handles community challenges listing, member joining, and pact creation', async () => {
    // 1. Get challenges & leaderboard
    const commRes = await request(app)
      .get('/api/community')
      .set('Cookie', authCookie);

    assert.strictEqual(commRes.status, 200);
    assert.strictEqual(commRes.body.success, true);
    assert.ok(Array.isArray(commRes.body.challenges));
    assert.ok(Array.isArray(commRes.body.leaderboard));

    const challengeId = commRes.body.challenges[0].id;

    // 2. Toggle join state
    const joinRes = await request(app)
      .post(`/api/community/join/${challengeId}`)
      .set('Cookie', authCookie);

    assert.strictEqual(joinRes.status, 200);
    assert.strictEqual(typeof joinRes.body.joined, 'boolean');

    // 3. Create a community clean-air pact
    const createPactRes = await request(app)
      .post('/api/community/pacts')
      .set('Cookie', authCookie)
      .send({
        title: 'Zero Vehicle Idling Near Daycare Zones',
        category: 'Child Health',
        description: 'Pledge to turn off vehicle engines within 200m of schools and playgrounds.',
        targetCount: 300,
        district: 'Mumbai Metro'
      });

    assert.strictEqual(createPactRes.status, 201);
    assert.strictEqual(createPactRes.body.success, true);
    assert.ok(createPactRes.body.id > 0);
  });
});
