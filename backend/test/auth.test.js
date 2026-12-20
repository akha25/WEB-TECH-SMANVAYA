const { after, before, test } = require('node:test');
const assert = require('node:assert/strict');
const { randomBytes } = require('node:crypto');

process.env.JWT_SECRET = randomBytes(48).toString('base64url');
process.env.DB_DIALECT = 'sqlite';
process.env.DB_STORAGE = ':memory:';

const app = require('../server');
const sequelize = require('../src/utils/db');
let server;
let base;
let session;

before(async () => {
  await sequelize.sync();
  server = await new Promise((resolve) => {
    const listener = app.listen(0, '127.0.0.1', () => resolve(listener));
  });
  base = `http://127.0.0.1:${server.address().port}/api`;
});

after(async () => {
  if (server) await new Promise((resolve) => server.close(resolve));
  await sequelize.close();
});

const credentials = { email: 'member@example.test', password: 'test-password-eight' };

const request = (path, { method = 'GET', body, token } = {}) =>
  fetch(base + path, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: JSON.stringify(body),
  });

test('registration creates an ordinary member without returning password material', async () => {
  const response = await request('/auth/register', {
    method: 'POST',
    body: { ...credentials, name: 'Test Member' },
  });
  assert.equal(response.status, 201);
  session = await response.json();
  assert.equal(session.user.role, 'user');
  assert.equal(Object.hasOwn(session.user, 'password'), false);
  assert.equal(typeof session.token, 'string');
});

test('member data requires a session and admin routes require an admin role', async () => {
  assert.equal((await request('/auth/me')).status, 401);
  assert.equal((await request('/admin/users', { token: session.token })).status, 403);
  const response = await request('/auth/me', { token: session.token });
  assert.equal(response.status, 200);
  assert.equal(Object.hasOwn(await response.json(), 'password'), false);
});

test('login returns a safe profile and profile edits persist', async () => {
  const login = await request('/auth/login', { method: 'POST', body: credentials });
  assert.equal(login.status, 200);
  assert.equal(Object.hasOwn((await login.json()).user, 'password'), false);
  const edited = await request('/auth/profile', {
    method: 'PATCH', body: { name: 'Updated Member' }, token: session.token,
  });
  assert.equal(edited.status, 200);
  const profile = await (await request('/auth/me', { token: session.token })).json();
  assert.equal(profile.name, 'Updated Member');
  assert.equal(Object.hasOwn(profile, 'password'), false);
});

test('daily logs reject invalid data, survive overlapping saves, and stay account-scoped', async () => {
  const { HealthLog } = require('../src/models');
  const date = '2026-04-30';
  const save = (fields) => request('/health/log', {
    method: 'POST', body: { date, ...fields }, token: session.token,
  });
  assert.equal((await save({ date: '2026-02-30', steps: 100 })).status, 400);
  assert.equal((await save({ sleep: -1 })).status, 400);
  const responses = await Promise.all([save({ steps: 1500 }), save({ water: 1.5 })]);
  assert.deepEqual(responses.map((response) => response.status).sort(), [200, 201]);
  assert.equal((await save({ steps: 1500 })).status, 200);
  const count = await HealthLog.count({ where: { userId: session.user.id, date } });
  assert.equal(count, 1);
  const logs = await (await request('/health/logs', { token: session.token })).json();
  assert.equal(logs[0].steps, 1500);
  assert.equal(logs[0].water, 1.5);
  const other = await request('/auth/register', {
    method: 'POST', body: { ...credentials, email: 'other@example.test', name: 'Other Member' },
  });
  assert.equal(other.status, 201);
  const { token } = await other.json();
  assert.deepEqual(await (await request('/health/logs', { token })).json(), []);
});
