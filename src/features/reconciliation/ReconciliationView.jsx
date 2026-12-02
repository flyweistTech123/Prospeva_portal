import React from 'react';
import ModuleSearch from '../../components/shared/ModuleSearch';

const ReconciliationView = () => {
  return (
    <div className="max-w-[1400px] mx-auto pb-16">
      <ModuleSearch />

      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Reconciliation Workspace</p>
          <h1 className="text-3xl font-normal text-slate-800 mb-2">Match every movement to the ledger</h1>
          <p className="text-sm text-slate-500 max-w-3xl">
            Reconcile Stop & Shop across Prospeva, banks, mobile money, cards, PAPSS and Onafriq.
          </p>
        </div>
        <button className="flex items-center gap-2 bg-[#0a4bcc] hover:bg-[#083da8] text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors shrink-0 shadow-sm">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
          Import statement
        </button>
      </div>

      {/* Top Progress Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        {[
          { title: 'Prospeva ledger', percent: '100%', records: '16,492 records', width: '100%' },
          { title: 'Partner bank', percent: '98.7%', records: '1,242 records', width: '98.7%' },
          { title: 'Mobile money', percent: '99.2%', records: '824 records', width: '99.2%' },
          { title: 'Card settlements', percent: '97.8%', records: '486 records', width: '97.8%' },
        ].map((item, i) => (
          <div key={i} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5 text-[#0a4bcc]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                <p className="text-xs font-semibold text-slate-700">{item.title}</p>
              </div>
              <span className="text-sm font-bold text-green-600">{item.percent}</span>
            </div>
            
            {/* Progress Bar */}
            <div className="w-full bg-slate-100 rounded-full h-1.5 mb-2">
              <div className="bg-green-500 h-1.5 rounded-full" style={{ width: item.width }}></div>
            </div>
            
            <p className="text-[10px] text-slate-500">{item.records}</p>
          </div>
        ))}
      </div>

      {/* Main Exception Card */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
        <div className="mb-6">
          <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Needs Review</p>
          <h2 className="text-xl font-normal text-slate-800">Unmatched and exception items</h2>
        </div>

        <div className="divide-y divide-slate-100">
          {[
            { code: 'RC-1294', source: 'Partner bank', issue: 'Missing reference', amount: '25,000 USD' },
            { code: 'RC-1295', source: 'Orange Money', issue: 'Amount variance', amount: '18,500 LRD' },
            { code: 'RC-1296', source: 'External card', issue: 'Settlement delayed', amount: '85.00 USD' },
          ].map((item, i) => (
            <div key={i} className="flex flex-col md:flex-row md:items-center justify-between py-4 hover:bg-slate-50 transition-colors px-2 rounded-lg gap-4">
              
              {/* Left Side */}
              <div className="flex items-start gap-4 flex-1">
                <div className="mt-0.5 shrink-0">
                  <svg className="w-5 h-5 text-[#d97706]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-[10px] text-slate-400 font-mono">{item.code}</span>
                    <span className="text-xs text-slate-500">{item.source}</span>
                  </div>
                  <p className="text-sm font-semibold text-slate-800">{item.issue}</p>
                </div>
              </div>

              {/* Right Side */}
              <div className="flex items-center gap-6 md:gap-12 ml-9 md:ml-0">
                <span className="text-sm font-semibold text-slate-800">{item.amount}</span>
                <span className="text-[11px] text-[#b45309] font-medium">Open</span>
                <button className="flex items-center gap-1.5 px-3 py-1.5 border border-slate-300 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>
                  Match
                </button>
              </div>

            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ReconciliationView;