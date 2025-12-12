import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Dashboard(){
  const [kpis, setKpis] = useState(null);
  useEffect(()=>{
    async function fetchData(){
      const token = localStorage.getItem('token');
      try{
        const res = await axios.get('/api/dashboard', { headers: { Authorization: `Bearer ${token}` } });
        setKpis(res.data.kpis);
      }catch(err){
        console.error(err);
      }
    }
    fetchData();
  },[]);

  if(!kpis) return <div>Loading...</div>;

  return (
    <div>
      <h2>Dashboard</h2>
      <div>Projects: {kpis.projects}</div>
      <div>Invoices: {kpis.invoices}</div>
      <div>Expenses: {kpis.expenses}</div>
    </div>
  );
}

export default Dashboard;