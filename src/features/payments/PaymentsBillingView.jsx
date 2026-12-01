import React from 'react';
import ModuleSearch from '../../components/shared/ModuleSearch';

const PaymentsBillingView = () => {
  const invoices = [
    { id: 'INV-8421', name: 'Martha K.', detail: 'Due Sep 12', amount: '32,000 LRD', status: 'Open', color: 'bg-amber-50 text-amber-700 border-amber-200' },
    { id: 'INV-8420', name: 'Samuel T.', detail: 'Paid today', amount: '150.00 USD', status: 'Paid', color: 'bg-green-50 text-green-700 border-green-200' },
    { id: 'INV-8419', name: 'Hawa S.', detail: 'Overdue 3 days', amount: '18,500 LRD', status: 'Overdue', color: 'bg-red-50 text-red-700 border-red-200' },
    { id: 'INV-8418', name: 'James Doe', detail: 'Due Sep 18', amount: '85.00 USD', status: 'Open', color: 'bg-amber-50 text-amber-700 border-amber-200' },
  ];

  return (
    <div className="max-w-[1400px] mx-auto pb-16">
      
      <ModuleSearch />

      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Invoice & Billing Engine</p>
          <h1 className="text-3xl font-normal text-slate-800 mb-2">Sales invoices</h1>
          <p className="text-sm text-slate-500 max-w-2xl">
            Create, schedule and collect merchant payments with LRD or USD settlement.
          </p>
        </div>
        <button className="flex items-center gap-2 bg-[#0a4bcc] hover:bg-[#083da8] text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors shrink-0 shadow-sm">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
          Create invoice
        </button>
      </div>

      {/* Feature Banner */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm mb-6 flex flex-col md:flex-row justify-between divide-y md:divide-y-0 md:divide-x divide-slate-100">
        <div className="flex items-start gap-4 pb-4 md:pb-0 md:pr-8 flex-1">
          <svg className="w-6 h-6 text-[#0a4bcc] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
          <div>
            <h3 className="text-sm font-semibold text-slate-800">Recurring billing</h3>
            <p className="text-xs text-slate-500 mt-1">Automatically issue the next approved request</p>
          </div>
        </div>
        <div className="flex items-start gap-4 py-4 md:py-0 md:px-8 flex-1">
          <svg className="w-6 h-6 text-[#0a4bcc] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>
          <div>
            <h3 className="text-sm font-semibold text-slate-800">Partial payments</h3>
            <p className="text-xs text-slate-500 mt-1">Accept approved instalments against a balance</p>
          </div>
        </div>
        <div className="flex items-start gap-4 pt-4 md:pt-0 md:pl-8 flex-1">
          <svg className="w-6 h-6 text-[#0a4bcc] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
          <div>
            <h3 className="text-sm font-semibold text-slate-800">SMS reminders</h3>
            <p className="text-xs text-slate-500 mt-1">Send before due date and after missed payment</p>
          </div>
        </div>
      </div>

      {/* Invoices List Card */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 mb-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Demo Receivables</p>
            <h2 className="text-xl font-normal text-slate-800">Invoices and schedules</h2>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 border border-slate-200 rounded-lg text-slate-500 hover:bg-slate-50">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>
            </button>
            <select className="border border-slate-200 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 focus:outline-none">
              <option>All</option>
              <option>Open</option>
              <option>Paid</option>
              <option>Overdue</option>
            </select>
          </div>
        </div>

        {/* Invoice Rows */}
        <div className="divide-y divide-slate-100">
          {invoices.map((inv, i) => (
            <div key={i} className="flex items-center justify-between py-4 hover:bg-slate-50 transition-colors cursor-pointer group px-2 rounded-lg">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-blue-50 text-[#0a4bcc] rounded-lg flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400 font-mono">{inv.id}</span>
                    <span className="text-sm font-semibold text-slate-800">{inv.name}</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">{inv.detail}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-6">
                <span className="text-sm font-medium text-slate-700">{inv.amount}</span>
                <span className={`px-2.5 py-1 text-[11px] font-bold rounded-md border ${inv.color} w-20 text-center`}>
                  {inv.status}
                </span>
                <svg className="w-4 h-4 text-slate-300 group-hover:text-[#0a4bcc]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Stats Row */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm grid grid-cols-2 md:grid-cols-4 gap-4 divide-x divide-slate-100">
        <div className="px-4">
          <p className="text-xs text-slate-500 mb-2">Outstanding</p>
          <p className="text-xl font-bold text-slate-800">485,500 LRD</p>
        </div>
        <div className="px-4">
          <p className="text-xs text-slate-500 mb-2">Collected this month</p>
          <p className="text-xl font-bold text-slate-800">78%</p>
        </div>
        <div className="px-4">
          <p className="text-xs text-slate-500 mb-2">Overdue</p>
          <p className="text-xl font-bold text-red-600">42,500 LRD</p>
        </div>
        <div className="px-4">
          <p className="text-xs text-slate-500 mb-2">Next automated run</p>
          <p className="text-xl font-bold text-slate-800">Sep 12 · 8:00 AM</p>
        </div>
      </div>

    </div>
  );
};

export default PaymentsBillingView;