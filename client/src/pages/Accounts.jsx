import React, { useEffect, useState } from 'react';
import api from '../services/api';

export default function Accounts(){
  const [accounts, setAccounts] = useState([]);
  const [form, setForm] = useState({ code:'', name:'', type:'asset'});

  useEffect(()=>{ fetchAccounts(); },[]);

  async function fetchAccounts(){
    const token = localStorage.getItem('token');
    const res = await api.get('/finance/accounts', { headers: { Authorization: `Bearer ${token}` } });
    setAccounts(res.data.accounts || []);
  }

  async function handleCreate(e){
    e.preventDefault();
    const token = localStorage.getItem('token');
    await api.post('/finance/accounts', form, { headers: { Authorization: `Bearer ${token}` } });
    setForm({ code:'', name:'', type:'asset' });
    fetchAccounts();
  }

  return (
    <div>
      <h2>Accounts</h2>
      <form onSubmit={handleCreate}>
        <input placeholder="Code" value={form.code} onChange={e=>setForm({...form,code:e.target.value})} />
        <input placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
        <select value={form.type} onChange={e=>setForm({...form,type:e.target.value})}>
          <option value="asset">Asset</option>
          <option value="liability">Liability</option>
          <option value="revenue">Revenue</option>
          <option value="expense">Expense</option>
        </select>
        <button type="submit">Create</button>
      </form>
      <table>
        <thead><tr><th>Code</th><th>Name</th><th>Type</th><th>Balance</th></tr></thead>
        <tbody>{accounts.map(a=> <tr key={a.id}><td>{a.code}</td><td>{a.name}</td><td>{a.type}</td><td>{a.balance}</td></tr>)}</tbody>
      </table>
    </div>
  );
}
