import React, { useState } from 'react';
import ModuleSearch from '../../components/shared/ModuleSearch';

const PeopleAccountsView = () => {
  const [activeTab, setActiveTab] = useState('Directory');

  const tabs = ['Directory', 'Staff', 'Wallets & accounts', 'Related records', 'Audit'];

  const customers = [
    { 
      initials: 'KE', 
      name: 'Kelvin Freeman', 
      role: 'Customer', 
      id: 'CUS-10482', 
      status: 'Verified', 
      statusColor: 'bg-green-50 text-green-700' 
    },
    { 
      initials: 'MA', 
      name: 'Martha Kallon', 
      role: 'Repeat buyer', 
      id: 'CUS-10483', 
      status: 'Verified', 
      statusColor: 'bg-green-50 text-green-700' 
    },
    { 
      initials: 'JA', 
      name: 'James Doe', 
      role: 'Pay-on-account customer', 
      id: 'CUS-10484', 
      status: 'Review', 
      statusColor: 'bg-[#fffbeb] text-[#b45309]' 
    },
  ];

  return (
    <div className="max-w-[1400px] mx-auto pb-16">
      
      <ModuleSearch />

      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Organization Directory</p>
          <h1 className="text-3xl font-normal text-slate-800 mb-2">Customers</h1>
          <p className="text-sm text-slate-500 max-w-2xl">
            Records are scoped to Stop & Shop. Personal identity and organization membership remain separate.
          </p>
        </div>
        <button className="flex items-center gap-2 bg-[#0a4bcc] hover:bg-[#083da8] text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors shrink-0 shadow-sm">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
          Add record
        </button>
      </div>

      {/* Top Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <p className="text-[10px] font-bold text-[#0a4bcc] uppercase tracking-widest mb-2">Active Organization</p>
          <p className="text-lg font-bold text-slate-800">Stop & Shop</p>
          <p className="text-xs text-slate-500 mt-1">MRC-LBR-2081</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <p className="text-[10px] font-bold text-[#0a4bcc] uppercase tracking-widest mb-2">Workspace Type</p>
          <p className="text-lg font-bold text-slate-800">Merchant</p>
          <p className="text-xs text-slate-500 mt-1">Independent data boundary</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <p className="text-[10px] font-bold text-[#0a4bcc] uppercase tracking-widest mb-2">Shared Record Status</p>
          <p className="text-lg font-bold text-slate-800">Prototype mapping</p>
          <p className="text-xs text-slate-500 mt-1">Backend not connected</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex overflow-x-auto bg-white border border-slate-200 rounded-xl p-1 mb-6 shadow-sm hide-scrollbar">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2.5 text-sm font-medium rounded-lg whitespace-nowrap transition-colors ${
              activeTab === tab 
                ? 'bg-slate-100 text-slate-800' 
                : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Main Directory Card */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
        
        {/* Card Header & Search */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Demo Directory</p>
            <h2 className="text-xl font-normal text-slate-800">Customers</h2>
          </div>
          <div className="relative w-full md:w-72">
            <svg className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            <input 
              type="text" 
              placeholder="Search by name or record ID" 
              className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-[#0a4bcc]"
            />
          </div>
        </div>

        {/* Customer List */}
        <div className="divide-y divide-slate-100">
          {customers.map((customer, i) => (
            <div key={i} className="flex items-center justify-between py-4 hover:bg-slate-50 transition-colors cursor-pointer group px-2 rounded-lg">
              
              {/* Avatar & Name */}
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-blue-50 text-[#0a4bcc] rounded-lg flex items-center justify-center text-xs font-bold shrink-0">
                  {customer.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">{customer.name}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{customer.role}</p>
                </div>
              </div>

              {/* Right Side: ID, Status, Chevron */}
              <div className="flex items-center gap-6">
                <span className="text-xs text-slate-400 font-mono hidden md:block">
                  {customer.id}
                </span>
                <span className={`px-3 py-1 text-[11px] font-bold rounded-full ${customer.statusColor} w-20 text-center`}>
                  {customer.status}
                </span>
                <svg className="w-4 h-4 text-slate-300 group-hover:text-[#0a4bcc] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
              </div>

            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default PeopleAccountsView;