import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createApp } from '../server/server.js';
import { closeDb } from '../server/db/database.js';

describe('Authentication & Security Hardening Suite', () => {
  let app;

  before(async () => {
    process.env.NODE_ENV = 'test';
    process.env.DB_PATH = ':memory:';
    app = createApp();
  });

  after(() => {
    closeDb();
  });

  it('sets secure HttpOnly and SameSite cookie attributes on signin', async () => {
    const signupRes = await request(app)
      .post('/api/auth/signup')
      .send({
        name: 'Sec Auditor',
        email: 'sec.auditor@airaware.test',
        password: 'Password123',
        countryCode: 'IN',
        cityId: 'in-mumbai'
      });

    assert.strictEqual(signupRes.status, 201);
    const cookieHeader = signupRes.headers['set-cookie']?.[0] || '';
    assert.ok(cookieHeader.includes('airaware_token='));
    assert.ok(cookieHeader.toLowerCase().includes('httponly'));
    assert.ok(cookieHeader.toLowerCase().includes('samesite=lax'));
  });

  it('rejects SQL injection attempts in login email and password fields', async () => {
    const sqlInjectionRes = await request(app)
      .post('/api/auth/login')
      .send({
        email: "' OR 1=1 --",
        password: "' OR 'a'='a"
      });

    // Fails schema validation or returns 401 Unauthorized, never 200 or 500
    assert.ok([400, 401].includes(sqlInjectionRes.status));
    assert.strictEqual(sqlInjectionRes.body.success, false);
  });

  it('rejects tampered or malformed JWT token cookies', async () => {
    const tamperedRes = await request(app)
      .get('/api/auth/me')
      .set('Cookie', ['airaware_token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.tampered.signature']);

    assert.strictEqual(tamperedRes.status, 401);
    assert.strictEqual(tamperedRes.body.success, false);
    assert.ok(tamperedRes.body.error.toLowerCase().includes('invalid') || tamperedRes.body.error.toLowerCase().includes('token'));
  });

  it('enforces input validation rules on user registration', async () => {
    // 1. Weak/short password (< 8 chars)
    const shortPwdRes = await request(app)
      .post('/api/auth/signup')
      .send({
        name: 'Short Pwd',
        email: 'short@airaware.test',
        password: '123',
        countryCode: 'IN',
        cityId: 'in-mumbai'
      });
    assert.strictEqual(shortPwdRes.status, 400);

    // 2. Invalid country code length
    const badCountryRes = await request(app)
      .post('/api/auth/signup')
      .send({
        name: 'Bad Country',
        email: 'badcountry@airaware.test',
        password: 'Password123',
        countryCode: 'INDIA', // Must be 2 chars ISO
        cityId: 'in-mumbai'
      });
    assert.strictEqual(badCountryRes.status, 400);
  });

  it('validates coordinate boundaries on air-quality endpoint', async () => {
    // Lat > 90 or Lon > 180 should be rejected cleanly
    const invalidLatRes = await request(app)
      .get('/api/air-quality?lat=999&lon=0');

    assert.strictEqual(invalidLatRes.status, 400);
    assert.strictEqual(invalidLatRes.body.success, false);
  });
});
