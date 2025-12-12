const { initDb, getDb } = require('../config/db');

initDb().then(async () => {
  const db = getDb();
  console.log('Running migrations...');
  await db.migrate.latest();
  console.log('Migrations complete');
  process.exit(0);
}).catch(err => {
  console.error(err);
  process.exit(1);
});
