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
