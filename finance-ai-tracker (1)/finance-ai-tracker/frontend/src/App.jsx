import React, { useEffect, useState } from 'react';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import api from './api';

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) api.get('/auth/profile').then(r => setUser(r.data.user)).catch(()=>localStorage.removeItem('token'));
  }, []);

  function onLogout() {
    localStorage.removeItem('token');
    setUser(null);
  }

  if (!user) return <Login onLogin={setUser} />;
  return <Dashboard user={user} onLogout={onLogout} />;
}
