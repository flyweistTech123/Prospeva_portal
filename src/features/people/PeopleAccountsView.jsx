import React, { useState } from 'react';
import ModuleSearch from '../../components/shared/ModuleSearch';
import Modal from '../../components/UI/Modal'; 

const PeopleAccountsView = () => {
  const [activeTab, setActiveTab] = useState('Directory');
  const [activeModal, setActiveModal] = useState(null); // Tracks which modal is open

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
        <button 
          onClick={() => setActiveModal('addRecord')}
          className="flex items-center gap-2 bg-[#0a4bcc] hover:bg-[#083da8] text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors shrink-0 shadow-sm"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
          Add record
        </button>
      </div>

      {/* Top Info Cards - Now Clickable */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div 
          onClick={() => setActiveModal('organization')}
          className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm cursor-pointer hover:border-[#0a4bcc] transition-colors group"
        >
          <p className="text-[10px] font-bold text-[#0a4bcc] uppercase tracking-widest mb-2">Active Organization</p>
          <p className="text-lg font-bold text-slate-800 group-hover:text-[#0a4bcc] transition-colors">Stop & Shop</p>
          <p className="text-xs text-slate-500 mt-1">MRC-LBR-2081</p>
        </div>
        <div 
          onClick={() => setActiveModal('workspace')}
          className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm cursor-pointer hover:border-[#0a4bcc] transition-colors group"
        >
          <p className="text-[10px] font-bold text-[#0a4bcc] uppercase tracking-widest mb-2">Workspace Type</p>
          <p className="text-lg font-bold text-slate-800 group-hover:text-[#0a4bcc] transition-colors">Merchant</p>
          <p className="text-xs text-slate-500 mt-1">Independent data boundary</p>
        </div>
        <div 
          onClick={() => setActiveModal('prototype')}
          className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm cursor-pointer hover:border-[#0a4bcc] transition-colors group"
        >
          <p className="text-[10px] font-bold text-[#0a4bcc] uppercase tracking-widest mb-2">Shared Record Status</p>
          <p className="text-lg font-bold text-slate-800 group-hover:text-[#0a4bcc] transition-colors">Prototype mapping</p>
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

      {/* --- MODALS --- */}

      {/* 1. Add Record Modal */}
      <Modal
        isOpen={activeModal === 'addRecord'}
        onClose={() => setActiveModal(null)}
        title="Add New Record"
        subtitle="Create a new customer or staff record."
      >
        <div className="space-y-4 py-2">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Record Type</label>
            <select className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-[#0a4bcc] bg-white">
              <option>Customer</option>
              <option>Staff Member</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Full Name</label>
            <input type="text" placeholder="e.g. Jane Doe" className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-[#0a4bcc]" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Role</label>
            <input type="text" placeholder="e.g. Repeat buyer, Manager" className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-[#0a4bcc]" />
          </div>
        </div>
        <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-slate-200">
          <button onClick={() => setActiveModal(null)} className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50">Cancel</button>
          <button onClick={() => setActiveModal(null)} className="px-4 py-2 bg-[#0a4bcc] text-white rounded-lg text-sm font-medium hover:bg-[#083da8]">Save Record</button>
        </div>
      </Modal>

      {/* 2. Organization Modal */}
      <Modal
        isOpen={activeModal === 'organization'}
        onClose={() => setActiveModal(null)}
        title="Active Organization"
        subtitle="Details about the current workspace."
      >
        <div className="py-6 space-y-4">
          <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
            <p className="text-xs text-slate-500 mb-1">Organization Name</p>
            <p className="text-lg font-bold text-slate-800">Stop & Shop</p>
          </div>
          <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
            <p className="text-xs text-slate-500 mb-1">Merchant Code</p>
            <p className="text-sm font-mono text-slate-800">MRC-LBR-2081</p>
          </div>
          <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
            <p className="text-xs text-slate-500 mb-1">Verification Status</p>
            <p className="text-sm font-semibold text-green-600">Verified Merchant</p>
          </div>
        </div>
      </Modal>

      {/* 3. Workspace Modal */}
      <Modal
        isOpen={activeModal === 'workspace'}
        onClose={() => setActiveModal(null)}
        title="Workspace Type"
        subtitle="Configuration for this environment."
      >
        <div className="py-6 space-y-4 text-slate-600">
          <p>This is a <strong>Merchant</strong> workspace.</p>
          <p className="text-sm">Data boundaries are enforced. Your personal accounts are kept entirely separate from your business operations.</p>
        </div>
      </Modal>

      {/* 4. Prototype Mapping Modal */}
      <Modal
        isOpen={activeModal === 'prototype'}
        onClose={() => setActiveModal(null)}
        title="Shared Record Status"
        subtitle="Current backend synchronization state."
      >
        <div className="py-6 text-center">
          <div className="w-16 h-16 bg-amber-50 text-amber-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
          </div>
          <h3 className="text-lg font-bold text-slate-800 mb-2">Prototype Mapping</h3>
          <p className="text-sm text-slate-500">The shared backend is not connected yet. All records shown here are demo data.</p>
        </div>
      </Modal>

    </div>
  );
};

export default PeopleAccountsView;