const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { getDb } = require('../config/db');

const register = async (req, res) => {
  const db = getDb();
  const { username, email, password, role } = req.body;
  if (!username || !email || !password) return res.status(400).json({ error: 'Missing fields' });
  const exists = await db('users').where({ email }).first();
  if (exists) return res.status(400).json({ error: 'User exists' });
  const roleObj = await db('roles').where({ name: role || 'Project Manager' }).first();
  const password_hash = await bcrypt.hash(password, 10);
  const [id] = await db('users').insert({ username, email, password_hash, role_id: roleObj.id }).returning('id');
  res.json({ id, username, email });
};

const login = async (req, res) => {
  const db = getDb();
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Missing fields' });
  const user = await db('users').where({ email }).first();
  if (!user) return res.status(400).json({ error: 'Invalid credentials' });
  const ok = await bcrypt.compare(password, user.password_hash);
  if (!ok) return res.status(400).json({ error: 'Invalid credentials' });
  const role = await db('roles').where({ id: user.role_id }).first();
  const token = jwt.sign({ userId: user.id, role: role.name }, process.env.JWT_SECRET || 'keyboardcat', { expiresIn: '8h' });
  res.json({ token, user: { id: user.id, username: user.username, role: role.name } });
};

module.exports = { register, login };
