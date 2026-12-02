import React from 'react';
import ModuleSearch from '../../components/shared/ModuleSearch';

const SupportView = () => {
  const cases = [
    { id: 'CS-3918 · Payments', title: 'Settlement pending', status: 'In progress', color: 'bg-blue-50 text-[#0a4bcc]' },
    { id: 'CS-3912 · Receipts', title: 'Customer receipt correction', status: 'Waiting for you', color: 'bg-[#fffbeb] text-[#b45309]' },
    { id: 'CS-3884 · Connections', title: 'Bank connection review', status: 'Resolved', color: 'bg-green-50 text-green-700' },
  ];

  const partners = [
    { name: 'Prospeva shared backend', status: 'Not connected', color: 'text-slate-500' },
    { name: 'IIPS / NEPS', status: 'Integration pending', color: 'text-[#b45309]' },
    { name: 'PAPSS', status: 'Certification required', color: 'text-[#b45309]' },
    { name: 'Onafriq card pay-ins', status: 'Certification required', color: 'text-[#b45309]' },
    { name: 'Orange Money', status: 'Disabled', color: 'text-green-600' },
  ];

  return (
    <div className="max-w-[1400px] mx-auto pb-16">
      <ModuleSearch />

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Operations Support Console</p>
          <h1 className="text-3xl font-normal text-slate-800 mb-2">Resolve customer and payment issues</h1>
          <p className="text-sm text-slate-500 max-w-3xl">
            Search any reference for Stop & Shop, inspect its timeline and open a case with full transaction context.
          </p>
        </div>
        <button className="flex items-center gap-2 bg-[#0a4bcc] hover:bg-[#083da8] text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors shrink-0 shadow-sm">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
          Open support case
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm mb-8 flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <svg className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          <input 
            type="text" 
            placeholder="Transaction, PayLink, invoice, phone or case reference" 
            className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-[#0a4bcc]"
          />
        </div>
        <button className="bg-[#0a4bcc] hover:bg-[#083da8] text-white px-6 py-2.5 rounded-lg text-sm font-medium transition-colors shrink-0">
          Search
        </button>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Support Queue */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
          <div className="mb-6">
            <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Active Cases</p>
            <h2 className="text-xl font-normal text-slate-800">Support queue</h2>
          </div>
          
          <div className="divide-y divide-slate-100">
            {cases.map((c, i) => (
              <div key={i} className="flex items-center justify-between py-4 hover:bg-slate-50 transition-colors cursor-pointer group px-2 rounded-lg">
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-[#0a4bcc] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  <div>
                    <p className="text-[10px] text-slate-400 font-mono mb-0.5">{c.id}</p>
                    <p className="text-sm font-semibold text-slate-800">{c.title}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-2.5 py-1 text-[10px] font-bold rounded-md ${c.color}`}>{c.status}</span>
                  <svg className="w-4 h-4 text-slate-300 group-hover:text-[#0a4bcc]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Service Health */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col">
          <div className="mb-6">
            <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Service Health</p>
            <h2 className="text-xl font-normal text-slate-800">Partner status</h2>
          </div>
          
          <div className="space-y-4 mb-8 flex-1">
            {partners.map((p, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-slate-300"></span>
                  <p className="text-sm text-slate-700">{p.name}</p>
                </div>
                <p className={`text-xs font-medium ${p.color}`}>{p.status}</p>
              </div>
            ))}
          </div>

          <div className="bg-[#f0f5ff] rounded-lg p-4 flex items-center justify-between mt-auto">
            <div className="flex items-center gap-3">
               <svg className="w-5 h-5 text-[#0a4bcc]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
               <div>
                 <p className="text-sm font-semibold text-slate-800">Escalation desk</p>
                 <p className="text-[10px] text-slate-500">Priority support for blocked settlement and customer-impacting incidents.</p>
               </div>
            </div>
            <button className="text-sm text-[#0a4bcc] font-semibold hover:underline shrink-0">Escalate</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupportView;