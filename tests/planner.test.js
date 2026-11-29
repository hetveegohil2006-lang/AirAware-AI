import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createApp } from '../server/server.js';
import { getDb, closeDb } from '../server/db/database.js';

describe('Atmospheric Daily Planner Suite', () => {
  let app;
  let authCookie;

  before(async () => {
    process.env.NODE_ENV = 'test';
    process.env.DB_PATH = ':memory:';
    app = createApp();

    const signupRes = await request(app)
      .post('/api/auth/signup')
      .send({
        name: 'Dr. Planner Tester',
        email: 'planner.tester@airaware.test',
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

  it('retrieves seeded atmospheric daily planner events for the user', async () => {
    const res = await request(app)
      .get('/api/planner')
      .set('Cookie', authCookie);

    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.body.success, true);
    assert.ok(Array.isArray(res.body.events));
    assert.ok(res.body.events.length >= 5);

    // Verify profile tags are valid
    const tags = res.body.events.map(e => e.profile_tag);
    assert.ok(tags.includes('elena') || tags.includes('all'));
  });

  it('rejects invalid planner event payloads with validation errors', async () => {
    const res = await request(app)
      .post('/api/planner')
      .set('Cookie', authCookie)
      .send({
        time_range: '10', // Too short
        title: '',        // Empty title
        profile_tag: 'invalid-tag'
      });

    assert.strictEqual(res.status, 400);
    assert.strictEqual(res.body.success, false);
  });

  it('creates, retrieves, toggles completion, and deletes a custom planner event', async () => {
    // 1. Create event
    const createRes = await request(app)
      .post('/api/planner')
      .set('Cookie', authCookie)
      .send({
        time_range: '14:00 - 15:00',
        title: 'Botanical Canopy Work Session',
        category: 'Work',
        profile_tag: 'elena',
        reason: 'Low ozone microclimate buffer'
      });

    assert.strictEqual(createRes.status, 201);
    assert.strictEqual(createRes.body.success, true);
    const eventId = createRes.body.event.id;
    assert.strictEqual(createRes.body.event.title, 'Botanical Canopy Work Session');
    assert.strictEqual(createRes.body.event.completed, 0);

    // 2. Toggle completion
    const toggleRes = await request(app)
      .patch(`/api/planner/${eventId}/toggle`)
      .set('Cookie', authCookie);

    assert.strictEqual(toggleRes.status, 200);
    assert.strictEqual(toggleRes.body.completed, true);

    // 3. Delete event
    const deleteRes = await request(app)
      .delete(`/api/planner/${eventId}`)
      .set('Cookie', authCookie);

    assert.strictEqual(deleteRes.status, 200);
    assert.strictEqual(deleteRes.body.success, true);
  });

  it('executes auto-reschedule algorithm to shift high-exposure morning routines', async () => {
    const res = await request(app)
      .post('/api/planner/auto-reschedule')
      .set('Cookie', authCookie);

    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.body.success, true);
    assert.ok(typeof res.body.shiftedCount === 'number');
    assert.ok(Array.isArray(res.body.events));

    // Check that shifted events have 'Shifted' status
    const shifted = res.body.events.find(e => e.status === 'Shifted');
    assert.ok(shifted !== undefined);
  });
});
