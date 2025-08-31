import React, { useEffect } from 'react';
import api from '../api';

export default function Login({ onLogin }) {
  useEffect(() => {
    const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
    if (!clientId || !window.google) return;
    window.google.accounts.id.initialize({
      client_id: clientId,
      callback: async (response) => {
        const { data } = await api.post('/auth/google', { idToken: response.credential });
        localStorage.setItem('token', data.token);
        onLogin(data.user);
      },
    });
    window.google.accounts.id.renderButton(document.getElementById('googleBtn'), { theme: 'outline', size: 'large' });
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="p-8 rounded-2xl shadow bg-white dark:bg-gray-800 w-full max-w-md text-center">
        <h1 className="text-2xl font-bold mb-4">Finance AI Tracker</h1>
        <p className="mb-6 text-gray-500">Sign in to continue</p>
        <div id="googleBtn" className="flex justify-center"></div>
      </div>
    </div>
  );
}
