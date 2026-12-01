import React from 'react';

const RecentTransactions = () => {
  const transactions = [
    { name: 'James Doe', desc: 'Pay from Salary', amount: '+85.00 USD', status: 'Pending', color: 'text-green-600 bg-green-50' },
    { name: 'Kelvin F.', desc: 'Card sale · Main store', amount: '+50.00 USD', status: 'Settled', color: 'text-green-600 bg-green-50' },
    { name: 'Martha K.', desc: 'PayLink · Rice order', amount: '+100.00 USD', status: 'Settled', color: 'text-green-600 bg-green-50' },
  ];

  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 h-full">
      <div className="flex justify-between items-center mb-6">
        <div>
          <p className="text-xs font-bold text-green-600 uppercase tracking-widest">Demo Activity</p>
          <h2 className="text-2xl font-normal text-slate-800">Recent transactions</h2>
        </div>
        <a href="#" className="text-sm text-[#0a4bcc] font-medium hover:underline">View all</a>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <input type="text" placeholder="Search records" className="px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-[#0a4bcc]" />
        <select className="px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 focus:outline-none"><option>Status: All</option></select>
        <select className="px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 focus:outline-none"><option>Sort: Name</option></select>
        <button className="px-3 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">Export filtered</button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 text-sm text-slate-500">
              <th className="p-3 w-10"><input type="checkbox" className="rounded" /></th>
              <th className="p-3 font-semibold">Name</th>
              <th className="p-3 font-semibold">Description</th>
              <th className="p-3 font-semibold">Amount</th>
              <th className="p-3 font-semibold">Status</th>
              <th className="p-3 font-semibold">Details</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx, i) => (
              <tr key={i} className="border-b border-slate-100 hover:bg-slate-50">
                <td className="p-3"><input type="checkbox" className="rounded" /></td>
                <td className="p-3 text-sm text-slate-700">{tx.name}</td>
                <td className="p-3 text-sm text-slate-500">{tx.desc}</td>
                <td className="p-3 text-sm font-medium text-slate-700">{tx.amount}</td>
                <td className="p-3">
                  <span className={`px-2.5 py-1 text-xs font-semibold rounded-md ${tx.color}`}>{tx.status}</span>
                </td>
                <td className="p-3 text-sm text-[#0a4bcc] cursor-pointer hover:underline">View</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {/* Pagination */}
      <div className="flex items-center justify-between mt-6 text-sm text-slate-500">
         <p>3 matching sample records</p>
         <div className="flex items-center gap-2">
            <span>Rows</span>
            <select className="border border-slate-200 rounded px-2 py-1"><option>5</option></select>
            <button className="px-3 py-1 border border-slate-200 rounded text-slate-400">Previous</button>
            <span>Page 1 of 1</span>
            <button className="px-3 py-1 border border-slate-200 rounded text-slate-400">Next</button>
         </div>
      </div>
    </div>
  );
};

export default RecentTransactions;