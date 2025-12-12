import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts';

function FinanceDashboard(){
  const [data, setData] = useState([]);
  useEffect(()=>{ fetchData(); },[]);
  async function fetchData(){
    const token = localStorage.getItem('token');
    try{
      const res = await api.get('/finance/financials/cashflow', { headers: { Authorization: `Bearer ${token}` } });
      const rows = res.data.cashflow || [];
      setData(rows.map(r=>({ month: new Date(r.month).toLocaleDateString(), total: Number(r.total) })));
    }catch(e){ console.error(e); }
  }

  return (
    <div>
      <h2>Financial Dashboard</h2>
      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="total" stroke="#8884d8" />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div>Budget vs Actual (TODO)</div>
    </div>
  );
}

export default FinanceDashboard;