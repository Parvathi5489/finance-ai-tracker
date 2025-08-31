import React from 'react';

export default function SummaryCards({ summary }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="p-4 rounded-2xl shadow bg-white dark:bg-gray-800">
        <h3 className="text-sm text-gray-500">Income</h3>
        <p className="text-2xl font-semibold">${summary.income?.toFixed(2) || 0}</p>
      </div>
      <div className="p-4 rounded-2xl shadow bg-white dark:bg-gray-800">
        <h3 className="text-sm text-gray-500">Expenses</h3>
        <p className="text-2xl font-semibold">${summary.expenses?.toFixed(2) || 0}</p>
      </div>
      <div className="p-4 rounded-2xl shadow bg-white dark:bg-gray-800">
        <h3 className="text-sm text-gray-500">Savings</h3>
        <p className="text-2xl font-semibold">${summary.savings?.toFixed(2) || 0}</p>
      </div>
    </div>
  );
}
