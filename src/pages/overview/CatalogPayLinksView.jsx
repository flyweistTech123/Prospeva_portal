import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import ModuleSearch from '../../components/shared/ModuleSearch';
import Modal from '../../components/UI/Modal'; 

function CatalogPayLinksView() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const activities = [
    { id: 'MER-8421', name: 'Kelvin F.', desc: 'Card sale · Main store', amount: '+50.00 USD', status: 'Settled', color: 'bg-green-50 text-green-700' },
    { id: 'MER-8422', name: 'Martha K.', desc: 'PayLink · Rice order', amount: '+100.00 USD', status: 'Settled', color: 'bg-green-50 text-green-700' },
    { id: 'MER-8423', name: 'James Doe', desc: 'Pay from Salary', amount: '+85.00 USD', status: 'Pending', color: 'bg-green-50 text-green-700' },
  ];

  return (
    <div className="max-w-[1400px] mx-auto pb-16">
      <ModuleSearch />

      {/* Back Button */}
      <Link to="/overview" className="inline-flex items-center gap-1 text-sm font-semibold text-[#0a4bcc] hover:underline mb-6">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
        Overview
      </Link>

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Merchant Workspace</p>
          <h1 className="text-3xl font-normal text-slate-800 mb-2">Catalog PayLinks</h1>
          <p className="text-sm text-slate-500 max-w-2xl">
            Price and share products. Records and permissions are scoped to Stop & Shop (MRC-LBR-2081).
          </p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-[#0a4bcc] hover:bg-[#083da8] text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors shrink-0 shadow-sm"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
          Open catalog paylinks workflow
        </button>
      </div>

      {/* Top Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex items-center gap-4">
          <div className="w-10 h-10 bg-blue-50 text-[#0a4bcc] rounded-lg flex items-center justify-center shrink-0">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Current Position</p>
            <p className="text-xl font-bold text-slate-800">46 items</p>
            <p className="text-[11px] text-slate-500">Demo organization data</p>
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex items-center gap-4">
          <div className="w-10 h-10 bg-blue-50 text-[#0a4bcc] rounded-lg flex items-center justify-center shrink-0">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Workspace</p>
            <p className="text-xl font-bold text-slate-800">Merchant</p>
            <p className="text-[11px] text-slate-500">Stop & Shop</p>
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex items-center gap-4">
          <div className="w-10 h-10 bg-blue-50 text-[#0a4bcc] rounded-lg flex items-center justify-center shrink-0">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Control</p>
            <p className="text-xl font-bold text-slate-800">Demo scope</p>
            <p className="text-[11px] text-slate-500">Review before execution</p>
          </div>
        </div>
      </div>

      {/* Activity List */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm mb-6 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <div>
            <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Related Records</p>
            <h2 className="text-xl font-normal text-slate-800">Catalog PayLinks activity</h2>
          </div>
          <button className="flex items-center gap-1 text-sm font-medium text-[#0a4bcc]">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>
            Filters
          </button>
        </div>
        <div className="divide-y divide-slate-100">
          {activities.map((act) => (
            <div key={act.id} className="flex items-center justify-between p-6 hover:bg-slate-50 transition-colors cursor-pointer group">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-[10px] text-slate-400 font-mono">{act.id}</span>
                  <span className="text-sm font-semibold text-slate-800">{act.name}</span>
                </div>
                <p className="text-xs text-slate-500">{act.desc}</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-slate-700">{act.amount}</span>
                <span className={`px-2.5 py-1 text-[11px] font-bold rounded-md ${act.color}`}>
                  {act.status}
                </span>
                <svg className="w-4 h-4 text-slate-300 group-hover:text-[#0a4bcc]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Card */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 bg-green-50 text-green-600 rounded-lg flex items-center justify-center shrink-0">
             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-800">Organization scope preview</h3>
            <p className="text-sm text-slate-500 mt-1 max-w-2xl">
              This module uses MRC-LBR-2081 as its active scope. Production actions will require the shared backend, permission checks and immutable audit records.
            </p>
          </div>
        </div>
        <button className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors shrink-0">
          View audit
        </button>
      </div>

      {/* Workflow Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Catalog PayLinks Workflow"
        subtitle="Create a new PayLink"
      >
        <div className="py-6">
          <p className="text-sm text-slate-600 mb-4">This is where the workflow form will go.</p>
          <div className="flex justify-end gap-3 mt-8">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50"
            >
              Cancel
            </button>
            <button 
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 bg-[#0a4bcc] text-white rounded-lg text-sm font-medium hover:bg-[#083da8]"
            >
              Continue
            </button>
          </div>
        </div>
      </Modal>

    </div>
  );
}

export default CatalogPayLinksView;