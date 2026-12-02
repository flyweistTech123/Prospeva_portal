import React from 'react';
import ModuleSearch from '../../components/shared/ModuleSearch';

const ConnectivityView = () => {
  return (
    <div className="max-w-[1400px] mx-auto pb-16">
      <ModuleSearch />

      {/* Header Section */}
      <div className="mb-8">
        <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Business Continuity</p>
        <h1 className="text-3xl font-normal text-slate-800 mb-2">Connectivity & secure synchronization</h1>
        <p className="text-sm text-slate-500 max-w-3xl">
          Preview how approved work will be protected during an outage. No money movement is submitted from this prototype.
        </p>
      </div>

      {/* Connection Status Banner */}
      <div className="bg-[#f0fdf4] border border-green-200 rounded-xl p-6 mb-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-green-600 shrink-0">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
          </div>
          <div>
            <p className="text-[10px] font-bold text-green-700 uppercase tracking-widest mb-1">Current Status</p>
            <p className="text-lg font-semibold text-slate-800">Browser connection available</p>
            <p className="text-xs text-slate-500 mt-1">Shared Prospeva backend, ledger and provider synchronization are not connected yet.</p>
          </div>
        </div>
        <span className="bg-green-200 text-green-800 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest shrink-0">Demo</span>
      </div>

      {/* Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        {[
          { title: 'Prepare payments', desc: 'Save drafts with currency, payee and approval context.', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
          { title: 'Queue operational records', desc: 'Preserve original timestamps for approved non-financial records.', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
          { title: 'Agent-assisted support', desc: 'Locate an agent or call support for approved cash services.', icon: 'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z' },
          { title: 'Reconcile after reconnect', desc: 'Detect duplicates, stale codes and conflicting changes.', icon: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15' },
        ].map((action, i) => (
          <div key={i} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 bg-blue-50 text-[#0a4bcc] rounded-lg flex items-center justify-center shrink-0">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={action.icon} /></svg>
              </div>
              <p className="text-sm font-semibold text-slate-700">{action.title}</p>
            </div>
            <p className="text-xs text-slate-500">{action.desc}</p>
          </div>
        ))}
      </div>

      {/* Queue Table */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 mb-8">
        <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Device Queue</p>
        <h2 className="text-xl font-normal text-slate-800 mb-6">Waiting for synchronization</h2>
        
        <div className="divide-y divide-slate-100">
          {[
            { title: 'Supplier payment', id: 'PAY-20491 · Waiting for connection' },
            { title: 'Reconciliation note', id: 'REC-88412 · Saved locally' },
          ].map((item, i) => (
            <div key={i} className="flex flex-col md:flex-row md:items-center justify-between py-4 gap-4">
              <div className="flex items-center gap-4">
                 <svg className="w-5 h-5 text-[#d97706] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                 <div>
                   <p className="text-sm font-semibold text-slate-800">{item.title}</p>
                   <p className="text-xs text-slate-500 mt-0.5">{item.id}</p>
                 </div>
              </div>
              <div className="flex items-center gap-4 ml-9 md:ml-0">
                <span className="text-[10px] font-bold text-[#b45309] uppercase tracking-widest">Not completed</span>
                <button className="px-3 py-1.5 bg-slate-50 border border-slate-200 text-slate-600 text-xs font-medium rounded-lg hover:bg-slate-100 transition-colors">
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Completion Policy Banner */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 bg-green-50 text-green-600 rounded-full flex items-center justify-center shrink-0">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
          </div>
          <div>
            <h3 className="text-base font-semibold text-slate-800 mb-1">Completion is server-authoritative</h3>
            <p className="text-sm text-slate-500">
              USD and SMS availability depends on the organization, user permission and mobile network. High-risk approvals and bulk releases always require an authenticated online session.
            </p>
          </div>
        </div>
        <button className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors whitespace-nowrap">
          View policy
        </button>
      </div>

      {/* Bottom Info Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
        <div>
          <p className="text-[10px] font-bold text-[#0a4bcc] uppercase tracking-widest mb-2">Connected Workspace</p>
          <p className="text-sm font-semibold text-slate-800 mb-1">One identity · multiple independent organizations</p>
          <p className="text-xs text-slate-500">The active organization ID scopes every balance, record, permission and audit event.</p>
        </div>
        <div className="md:border-l md:border-slate-100 md:pl-6">
          <p className="text-[10px] font-bold text-[#0a4bcc] uppercase tracking-widest mb-2">Shared Transaction States</p>
          <p className="text-sm font-semibold text-slate-800 mb-1">Draft · Pending approval · Submitted · Processing · Completed · Failed · Reversed</p>
          <p className="text-xs text-slate-500">Settlement and reconciliation appear as separate operational states after completion.</p>
        </div>
        <div className="md:border-l md:border-slate-100 md:pl-6">
          <p className="text-[10px] font-bold text-[#0a4bcc] uppercase tracking-widest mb-2">Before Money Moves</p>
          <p className="text-sm font-semibold text-slate-800 mb-1">Rail · FX rate · Prospeva fee · Partner fee · Total debit · Recipient amount · Settlement estimate</p>
          <p className="text-xs text-slate-500">The same disclosure standard applies across mobile, Business, Employer and Admin review.</p>
        </div>
      </div>

    </div>
  );
};

export default ConnectivityView;