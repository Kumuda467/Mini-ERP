import axios from 'axios';

const api = axios.create({ baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api' });

export async function login(email, password){
  const res = await api.post('/auth/login', { email, password });
  return res.data;
}

export async function fetchDashboard(token){
  const res = await api.get('/dashboard', { headers: { Authorization: `Bearer ${token}` } });
  return res.data;
}

export async function fetchAdminUsers(token){
  const res = await api.get('/admin/users', { headers: { Authorization: `Bearer ${token}` } });
  return res.data;
}

export async function fetchRoles(token){
  const res = await api.get('/admin/roles', { headers: { Authorization: `Bearer ${token}` } });
  return res.data;
}

export async function updateUser(token, id, payload){
  const res = await api.put(`/admin/users/${id}`, payload, { headers: { Authorization: `Bearer ${token}` } });
  return res.data;
}

export async function deleteUser(token, id){
  const res = await api.delete(`/admin/users/${id}`, { headers: { Authorization: `Bearer ${token}` } });
  return res.data;
}

export async function fetchAuditLogs(token){
  const res = await api.get('/admin/audit_logs', { headers: { Authorization: `Bearer ${token}` } });
  return res.data;
}
export default api;