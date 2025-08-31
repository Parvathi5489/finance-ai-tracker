import React, { useEffect, useState } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid } from 'recharts';
import api from '../api';

export default function Charts() {
  const [categories, setCategories] = useState([]);
  const [trends, setTrends] = useState([]);

  useEffect(() => {
    api.get('/api/analytics/categories').then(r => setCategories(r.data));
    api.get('/api/analytics/trends').then(r => setTrends(r.data));
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="p-4 rounded-2xl shadow bg-white dark:bg-gray-800">
        <h3 className="mb-2 font-semibold">Spending by Category</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={categories} dataKey="total" nameKey="category" outerRadius={100} label />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="p-4 rounded-2xl shadow bg-white dark:bg-gray-800">
        <h3 className="mb-2 font-semibold">Monthly Trends</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trends}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="total" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
