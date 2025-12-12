const { initDb, getDb } = require('../config/db');
const bcrypt = require('bcryptjs');

initDb().then(async () => {
  const db = getDb();

  // roles
  const roles = ['Admin', 'Finance Manager', 'Project Manager'];
  for (const name of roles) {
    const exists = await db('roles').where({ name }).first();
    if (!exists) await db('roles').insert({ name });
  }

  // admin user
  const admin = await db('users').where({ username: 'admin' }).first();
  if (!admin) {
    const role = await db('roles').where({ name: 'Admin' }).first();
    const password_hash = await bcrypt.hash('adminpass', 10);
    await db('users').insert({ username: 'admin', email: 'admin@example.com', password_hash, role_id: role.id });
    console.log('Created admin user: admin / adminpass');
  }

  // sample project
  const project = await db('projects').where({ name: 'Demo Project' }).first();
  if (!project) {
    await db('projects').insert({ name: 'Demo Project', budget: 100000, spent: 20000, progress: 20 });
  }

  // sample invoice
  const inv = await db('invoices').where({ number: 'INV-1001' }).first();
  if (!inv) {
    const proj = await db('projects').where({ name: 'Demo Project' }).first();
    await db('invoices').insert({ project_id: proj.id, number: 'INV-1001', amount: 15000, due_date: new Date(), status: 'pending' });
  }

  // finance seeds
  await require('../seeds/002_finance_seed').seed(db);

  console.log('Seeding complete');
  process.exit(0);
}).catch(err => {
  console.error(err);
  process.exit(1);
});