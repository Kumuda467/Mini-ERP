const knex = require('knex');
let db;

function initDb() {
  const useSqlite = process.env.USE_SQLITE === 'true' || !process.env.DATABASE_URL;
  const config = useSqlite
    ? {
        client: 'sqlite3',
        connection: { filename: process.env.SQLITE_FILE || './dev.sqlite3' },
        useNullAsDefault: true,
        migrations: { directory: __dirname + '/../migrations' },
        seeds: { directory: __dirname + '/../seeds' }
      }
    : {
        client: 'pg',
        connection: process.env.DATABASE_URL || 'postgres://postgres:password@localhost:5432/mini_erp',
        migrations: { directory: __dirname + '/../migrations' },
        seeds: { directory: __dirname + '/../seeds' }
      };

  db = knex(config);
  return Promise.resolve();
}

function getDb() {
  if (!db) throw new Error('DB not initialized');
  return db;
}

module.exports = { initDb, getDb };
