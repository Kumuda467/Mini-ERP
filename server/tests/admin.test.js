const request = require('supertest');
const bcrypt = require('bcryptjs');
const { initDb, getDb } = require('../config/db');

let server;

beforeAll(async () => {
  process.env.USE_SQLITE = 'true';
  await initDb();
  const db = getDb();
  // seed roles
  await db('roles').insert([{ name: 'Admin' }, { name: 'Project Manager' }]);
  // create admin user
  const pw = await bcrypt.hash('adminpass', 10);
  await db('users').insert({ username: 'admintest', email: 'admintest@example.com', password_hash: pw, role_id: 1 });
  // create built-in admin username to protect
  const pw0 = await bcrypt.hash('builtin', 10);
  await db('users').insert({ username: 'admin', email: 'admin@example.com', password_hash: pw0, role_id: 1 });
  // create non-admin user
  const pw2 = await bcrypt.hash('userpass', 10);
  await db('users').insert({ username: 'usertest', email: 'usertest@example.com', password_hash: pw2, role_id: 2 });

  server = require('../index');
});

afterAll(async () => {
  const db = getDb();
  await db.destroy();
  server && server.close && server.close();
});

test('admin roles endpoint requires auth', async () => {
  const res = await request('http://localhost:5000').get('/api/admin/roles');
  expect(res.statusCode).toBe(401);
});

test('admin can list roles and users', async () => {
  // login as admin
  const login = await request('http://localhost:5000').post('/api/auth/login').send({ email: 'admintest@example.com', password: 'adminpass' });
  expect(login.statusCode).toBe(200);
  const token = login.body.token;

  const roles = await request('http://localhost:5000').get('/api/admin/roles').set('Authorization', `Bearer ${token}`);
  expect(roles.statusCode).toBe(200);
  expect(Array.isArray(roles.body.roles)).toBe(true);

  const users = await request('http://localhost:5000').get('/api/admin/users').set('Authorization', `Bearer ${token}`);
  expect(users.statusCode).toBe(200);
  expect(Array.isArray(users.body.users)).toBe(true);
});

test('non-admin is forbidden from admin endpoints', async () => {
  const login = await request('http://localhost:5000').post('/api/auth/login').send({ email: 'usertest@example.com', password: 'userpass' });
  expect(login.statusCode).toBe(200);
  const token = login.body.token;

  const res = await request('http://localhost:5000').get('/api/admin/roles').set('Authorization', `Bearer ${token}`);
  expect(res.statusCode).toBe(403);
});

test('admin cannot delete built-in admin username but can delete others', async () => {
  const login = await request('http://localhost:5000').post('/api/auth/login').send({ email: 'admintest@example.com', password: 'adminpass' });
  const token = login.body.token;

  // find the built-in admin id
  const users = await request('http://localhost:5000').get('/api/admin/users').set('Authorization', `Bearer ${token}`);
  const builtin = users.body.users.find(u => u.username === 'admin');
  expect(builtin).toBeDefined();

  const delRes = await request('http://localhost:5000').delete(`/api/admin/users/${builtin.id}`).set('Authorization', `Bearer ${token}`);
  expect(delRes.statusCode).toBe(400);

  // delete regular user
  const user = users.body.users.find(u => u.username === 'usertest');
  const del2 = await request('http://localhost:5000').delete(`/api/admin/users/${user.id}`).set('Authorization', `Bearer ${token}`);
  expect(del2.statusCode).toBe(200);
});
