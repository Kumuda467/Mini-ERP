const request = require('supertest');
const { initDb, getDb } = require('../config/db');
let server;

beforeAll(async ()=>{
  process.env.USE_SQLITE = 'true';
  await initDb();
  server = require('../index');
});

afterAll(async ()=>{
  const db = getDb();
  await db.destroy();
  server && server.close && server.close();
});

test('list accounts requires auth', async ()=>{
  const res = await request('http://localhost:5000').get('/api/finance/accounts');
  expect(res.statusCode).toBe(401);
});
