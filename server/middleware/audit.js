const { getDb } = require('../config/db');

async function logAudit(userId, action, metadata){
  const db = getDb();
  await db('audit_logs').insert({ user_id: userId, action, metadata: JSON.stringify(metadata || {}) });
}

module.exports = { logAudit };
