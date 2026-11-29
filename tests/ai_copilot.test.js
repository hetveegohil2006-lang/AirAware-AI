import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createApp } from '../server/server.js';
import { getDb, closeDb } from '../server/db/database.js';
import { AICopilotService } from '../src/services/aiCopilotService.js';
import { LocationService } from '../src/services/locationService.js';

describe('AI Copilot & Advisor Suite', () => {
  let app;
  let authCookie;
  let testUserId;

  before(async () => {
    process.env.NODE_ENV = 'test';
    process.env.DB_PATH = ':memory:';
    app = createApp();

    // Mock localStorage for LocationService in Node environment
    const store = new Map();
    globalThis.localStorage = {
      getItem: (k) => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => store.set(k, String(v)),
      removeItem: (k) => store.delete(k)
    };
    LocationService.init();

    const signupRes = await request(app)
      .post('/api/auth/signup')
      .send({
        name: 'Copilot Tester',
        email: 'copilot.tester@airaware.test',
        password: 'Password123',
        countryCode: 'IN',
        cityId: 'in-mumbai'
      });
    authCookie = signupRes.headers['set-cookie'];
    testUserId = signupRes.body.user.id;
  });

  after(() => {
    closeDb();
  });

  it('generates contextual suggested prompts containing primary exposure reduction prompt', () => {
    LocationService.setCity('in-mumbai', { silent: true });
    const prompts = AICopilotService.getSuggestedPrompts();
    assert.ok(Array.isArray(prompts));
    assert.ok(prompts.length >= 4);
    assert.strictEqual(prompts[0], 'How can I reduce my exposure to air pollution today?');
    assert.ok(prompts.some(p => p.includes('Mumbai')));
  });

  it('rejects empty or whitespace-only chat prompt messages with 400 Bad Request', async () => {
    const res = await request(app)
      .post('/api/chat')
      .set('Cookie', authCookie)
      .send({
        message: '   '
      });

    assert.strictEqual(res.status, 400);
    assert.strictEqual(res.body.success, false);
    assert.ok(res.body.error.toLowerCase().includes('message'));
  });

  it('rejects overly long chat messages (> 1000 characters) to prevent abuse', async () => {
    const hugeMessage = 'Air pollution query '.repeat(60); // > 1100 chars
    const res = await request(app)
      .post('/api/chat')
      .set('Cookie', authCookie)
      .send({
        message: hugeMessage
      });

    assert.strictEqual(res.status, 400);
    assert.strictEqual(res.body.success, false);
    assert.ok(res.body.error.toLowerCase().includes('too long'));
  });

  it('manages chat history retrieval and deletion cleanly', async () => {
    const db = getDb();
    // Insert test messages directly into user chat table
    const insert = db.prepare('INSERT INTO chat_messages (user_id, role, text, city_name) VALUES (?, ?, ?, ?)');
    insert.run(testUserId, 'user', 'What is PM2.5 in Mumbai?', 'Mumbai');
    insert.run(testUserId, 'model', 'PM2.5 refers to fine inhalable particles under 2.5 microns.', 'Mumbai');

    // Retrieve history
    const getRes = await request(app)
      .get('/api/chat/history')
      .set('Cookie', authCookie);

    assert.strictEqual(getRes.status, 200);
    assert.strictEqual(getRes.body.success, true);
    assert.ok(getRes.body.messages.length >= 2);
    assert.strictEqual(getRes.body.messages[0].role, 'user');

    // Clear history
    const deleteRes = await request(app)
      .delete('/api/chat')
      .set('Cookie', authCookie);

    assert.strictEqual(deleteRes.status, 200);
    assert.strictEqual(deleteRes.body.success, true);

    // Verify history is empty
    const verifyRes = await request(app)
      .get('/api/chat/history')
      .set('Cookie', authCookie);

    assert.strictEqual(verifyRes.body.messages.length, 0);
  });
});
