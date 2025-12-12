import React, { useEffect, useState } from 'react';
import api from '../services/api';

export default function Invoices(){
  const [invoices, setInvoices] = useState([]);
  const [form,setForm] = useState({ project_id:1, number:'', amount:0, currency:'USD' });

  useEffect(()=>{ fetchInvoices(); },[]);

  async function fetchInvoices(){
    const token = localStorage.getItem('token');
    const res = await api.get('/finance/invoices', { headers: { Authorization: `Bearer ${token}` } });
    setInvoices(res.data.invoices || []);
  }

  async function create(e){
    e.preventDefault();
    const token = localStorage.getItem('token');
    await api.post('/finance/invoices', form, { headers: { Authorization: `Bearer ${token}` } });
    setForm({ project_id:1, number:'', amount:0, currency:'USD' });
    fetchInvoices();
  }

  return (
    <div>
      <h2>Invoices</h2>
      <form onSubmit={create}>
        <input value={form.number} onChange={e=>setForm({...form,number:e.target.value})} placeholder="Invoice number" />
        <input type="number" value={form.amount} onChange={e=>setForm({...form,amount:Number(e.target.value)})} />
        <select value={form.currency} onChange={e=>setForm({...form,currency:e.target.value})}><option>USD</option></select>
        <button type="submit">Create</button>
      </form>
      <ul>{invoices.map(i=> <li key={i.id}>{i.number} - {i.amount} - {i.status}</li>)}</ul>
    </div>
  );
}
