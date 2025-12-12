const { getDb } = require('../config/db');
const { logAudit } = require('../middleware/audit');

async function listUsers(req, res){
  const db = getDb();
  const users = await db('users').select('id','username','email','role_id');
  res.json({ users });
}

async function listRoles(req, res){
  const db = getDb();
  const roles = await db('roles').select('id','name').orderBy('id');
  res.json({ roles });
}
async function updateUser(req, res){
  const db = getDb();
  const id = Number(req.params.id);
  await db('users').where({ id }).update(req.body);
  await logAudit(req.user.userId, 'update_user', { userId: id });
  res.json({ ok: true });
}

async function deleteUser(req, res){
  const db = getDb();
  const id = Number(req.params.id);
  const user = await db('users').where({ id }).first();
  if(!user) return res.status(404).json({ error: 'Not found' });
  // protect built-in admin account
  if(user.username === 'admin') return res.status(400).json({ error: 'Cannot delete built-in admin' });
  await db('users').where({ id }).del();
  await logAudit(req.user.userId, 'delete_user', { userId: id });
  res.json({ ok: true });
}

async function listAuditLogs(req, res){
  const db = getDb();
  const logs = await db('audit_logs').select('*').orderBy('created_at','desc').limit(200);
  res.json({ logs });
}

module.exports = { listUsers, listRoles, updateUser, deleteUser, listAuditLogs };
