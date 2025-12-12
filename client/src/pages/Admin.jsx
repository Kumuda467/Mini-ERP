import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { fetchAdminUsers, fetchRoles, updateUser, deleteUser, fetchAuditLogs } from '../services/api';

function Admin(){
  const { token } = useContext(AuthContext);
  const [users, setUsers] = useState([]);
  const [roles, setRoles] = useState([]);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!token) return;
    setLoading(true);
    Promise.all([fetchAdminUsers(token), fetchRoles(token), fetchAuditLogs(token)])
      .then(([uRes, rRes, lRes]) => {
        setUsers(uRes.users || []);
        setRoles(rRes.roles || []);
        setLogs(lRes.logs || []);
      })
      .catch(err => setError(err.message || 'Failed to load'))
      .finally(() => setLoading(false));
  }, [token]);

  const handleRoleChange = async (userId, newRoleId) => {
    try {
      await updateUser(token, userId, { role_id: Number(newRoleId) });
      setUsers(users.map(u => u.id === userId ? { ...u, role_id: Number(newRoleId) } : u));
    } catch (err) {
      setError(err.message || 'Update failed');
    }
  };

  const handleDelete = async (userId) => {
    if (!window.confirm('Delete user?')) return;
    try {
      await deleteUser(token, userId);
      setUsers(users.filter(u => u.id !== userId));
    } catch (err) {
      setError(err.message || 'Delete failed');
    }
  };

  const roleName = (id) => {
    const r = roles.find(x => x.id === id);
    return r ? r.name : String(id);
  };

  return (
    <div>
      <h2>System Administration</h2>
      {error && <div style={{ color: 'red' }}>{error}</div>}
      {loading && <div>Loading...</div>}

      <section>
        <h3>Users</h3>
        <table border="1" cellPadding="6">
          <thead>
            <tr><th>ID</th><th>Username</th><th>Email</th><th>Role</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.username}</td>
                <td>{u.email}</td>
                <td>
                  <select value={u.role_id || ''} onChange={(e) => handleRoleChange(u.id, e.target.value)}>
                    <option value="">(none)</option>
                    {roles.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
                  </select>
                </td>
                <td>
                  <button onClick={() => handleDelete(u.id)} disabled={u.username === 'admin'}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section style={{ marginTop: 20 }}>
        <h3>Audit Logs</h3>
        <div style={{ maxHeight: 300, overflow: 'auto', border: '1px solid #ddd', padding: 8 }}>
          {logs.length === 0 && <div>No audit logs</div>}
          {logs.map(l => (
            <div key={l.id} style={{ padding: 6, borderBottom: '1px solid #eee' }}>
              <div><strong>{l.action}</strong> by user #{l.user_id} at {new Date(l.created_at).toLocaleString()}</div>
              <div style={{ fontSize: 12, color: '#555' }}>{JSON.stringify(l.metadata)}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Admin;