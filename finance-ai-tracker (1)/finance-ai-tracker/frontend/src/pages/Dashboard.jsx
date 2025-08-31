import React, { useEffect, useState } from 'react';
import api from '../api';
import SummaryCards from '../components/SummaryCards';
import Charts from '../components/Charts';
import TransactionList from '../components/TransactionList';

export default function Dashboard({ user, onLogout }) {
  const [items, setItems] = useState([]);
  const [summary, setSummary] = useState({});
  const [text, setText] = useState('');
  const [draft, setDraft] = useState(null);
  const [dark, setDark] = useState(false);

  const load = async () => {
    const [tx, sum] = await Promise.all([
      api.get('/api/transactions'),
      api.get('/api/analytics/summary'),
    ]);
    setItems(tx.data);
    setSummary(sum.data);
  };

  useEffect(() => { load(); }, []);

  async function parseText() {
    const { data } = await api.post('/api/transactions/parse', { text });
    setDraft(data);
  }

  async function saveDraft() {
    const { data } = await api.post('/api/transactions', draft);
    setDraft(null);
    setText('');
    await load();
  }

  async function onEdit(tx) {
    const newAmount = parseFloat(prompt('New amount', tx.amount));
    if (!isFinite(newAmount)) return;
    await api.put(`/api/transactions/${tx._id}`, { amount: newAmount });
    await load();
  }

  async function onDelete(tx) {
    if (!confirm('Delete transaction?')) return;
    await api.delete(`/api/transactions/${tx._id}`);
    await load();
  }

  return (
    <div className={dark ? 'dark' : ''}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        <header className="flex justify-between items-center p-4">
          <div className="font-semibold">Welcome, {user?.name}</div>
          <div className="space-x-2">
            <button onClick={() => setDark(!dark)} className="px-3 py-1 rounded-xl shadow bg-gray-200 dark:bg-gray-700">Toggle {dark ? 'Light' : 'Dark'}</button>
            <button onClick={onLogout} className="px-3 py-1 rounded-xl shadow bg-red-600 text-white">Sign out</button>
          </div>
        </header>

        <main className="container mx-auto p-4 space-y-6">
          <SummaryCards summary={summary} />
          <div className="rounded-2xl shadow bg-white dark:bg-gray-800 p-4">
            <h3 className="font-semibold mb-2">Smart Transaction Entry</h3>
            <div className="flex gap-2">
              <input value={text} onChange={e=>setText(e.target.value)} placeholder='e.g., "Coffee at Starbucks $6.50"' className="flex-1 px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-700" />
              <button onClick={parseText} className="px-3 py-2 rounded-xl bg-blue-600 text-white">Parse</button>
            </div>

            {draft && (
              <div className="mt-4 p-4 rounded-xl bg-blue-50 dark:bg-blue-900/30">
                <div className="font-semibold mb-2">Confirm parsed transaction</div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                  <div><span className="text-gray-500">Amount:</span> ${draft.amount}</div>
                  <div><span className="text-gray-500">Category:</span> {draft.category}</div>
                  <div><span className="text-gray-500">Type:</span> {draft.type}</div>
                  <div><span className="text-gray-500">Confidence:</span> {(draft.confidence*100).toFixed(0)}%</div>
                </div>
                <div className="mt-2"><span className="text-gray-500">Description:</span> {draft.description}</div>
                <button onClick={saveDraft} className="mt-3 px-3 py-2 rounded-xl bg-green-600 text-white">Save</button>
              </div>
            )}
          </div>

          <Charts />
          <TransactionList items={items} onEdit={onEdit} onDelete={onDelete} />
        </main>
      </div>
    </div>
  );
}
