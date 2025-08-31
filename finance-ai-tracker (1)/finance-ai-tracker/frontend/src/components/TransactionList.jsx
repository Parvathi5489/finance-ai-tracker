import React from 'react';

export default function TransactionList({ items, onEdit, onDelete }) {
  return (
    <div className="rounded-2xl shadow bg-white dark:bg-gray-800 overflow-hidden">
      <table className="w-full text-left">
        <thead className="bg-gray-100 dark:bg-gray-700">
          <tr>
            <th className="p-3">Date</th>
            <th className="p-3">Description</th>
            <th className="p-3">Category</th>
            <th className="p-3">Type</th>
            <th className="p-3">Amount</th>
            <th className="p-3"></th>
          </tr>
        </thead>
        <tbody>
          {items.map(tx => (
            <tr key={tx._id} className="border-t border-gray-100 dark:border-gray-700">
              <td className="p-3">{new Date(tx.date).toLocaleDateString()}</td>
              <td className="p-3">{tx.description}</td>
              <td className="p-3">{tx.category}</td>
              <td className="p-3">{tx.type}</td>
              <td className="p-3">${tx.amount.toFixed(2)}</td>
              <td className="p-3 space-x-2">
                <button onClick={() => onEdit(tx)} className="px-3 py-1 rounded-lg bg-blue-600 text-white">Edit</button>
                <button onClick={() => onDelete(tx)} className="px-3 py-1 rounded-lg bg-red-600 text-white">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
