import React from 'react';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Accounts from './pages/Accounts';
import Invoices from './pages/Invoices';
import Admin from './pages/Admin';
import FinanceDashboard from './pages/FinanceDashboard';

import { AuthContext } from './context/AuthContext';
import { useContext } from 'react';

function App(){
  const { user } = useContext(AuthContext);
  return (
    <div>
      <h1>MINI-ERP</h1>
      {!user ? <Login /> : (
        <div>
          <nav>
            <button onClick={()=>window.location.hash='#/'}>Dashboard</button>
            <button onClick={()=>window.location.hash='#/accounts'}>Accounts</button>
            <button onClick={()=>window.location.hash='#/invoices'}>Invoices</button>
            <button onClick={()=>window.location.hash='#/finance'}>Finance</button>
            <button onClick={()=>window.location.hash='#/admin'}>Admin</button>
          </nav>
          <div>
            {window.location.hash === '#/accounts' && <Accounts />}
            {window.location.hash === '#/admin' && <Admin />}
            {window.location.hash === '#/invoices' && <Invoices />}
            {window.location.hash === '#/finance' && <FinanceDashboard />}
            {!window.location.hash && <Dashboard />}
            {window.location.hash === '#/' && <Dashboard />}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;