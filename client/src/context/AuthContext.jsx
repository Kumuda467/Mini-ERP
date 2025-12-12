import React, { createContext, useState } from 'react';

export const AuthContext = createContext();

export function AuthProvider({ children }){
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));

  function login(u, t){
    setUser(u); setToken(t); localStorage.setItem('token', t);
  }
  function logout(){ setUser(null); setToken(null); localStorage.removeItem('token'); }

  return <AuthContext.Provider value={{ user, token, login, logout }}>{children}</AuthContext.Provider>;
}
