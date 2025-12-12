import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';

function Login(){
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const { login } = useContext(AuthContext);

  async function handleSubmit(e){
    e.preventDefault();
    try{
      const res = await api.post('/auth/login', { email, password });
      login(res.data.user, res.data.token);
      alert('Logged in');
    }catch(err){
      alert('Login failed');
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="email" />
      <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="password" />
      <button type="submit">Login</button>
    </form>
  );
}

export default Login;