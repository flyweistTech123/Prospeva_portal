import React from 'react';
import ModuleSearch from '../../components/shared/ModuleSearch';

const DocumentsView = () => {
  const documents = [
    { name: 'Business registration', size: 'PDF · 1.2 MB', date: 'Verified Sep 1, 2026', status: 'Verified', statusColor: 'bg-green-50 text-green-700' },
    { name: 'Merchant operating license', size: 'PDF · 840 KB', date: 'Expires Dec 31, 2026', status: 'Verified', statusColor: 'bg-green-50 text-green-700' },
    { name: 'Settlement account letter', size: 'PDF · 420 KB', date: 'Added Aug 18, 2026', status: 'Active', statusColor: 'bg-green-50 text-green-700' },
    { name: 'Board approval mandate', size: 'PDF · 680 KB', date: 'Signed Aug 10, 2026', status: 'Active', statusColor: 'bg-green-50 text-green-700' },
  ];

  return (
    <div className="max-w-[1400px] mx-auto pb-16">
      <ModuleSearch />

      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Secure Document Vault</p>
          <h1 className="text-3xl font-normal text-slate-800 mb-2">Licenses, contracts and evidence</h1>
          <p className="text-sm text-slate-500 max-w-2xl">
            Encrypted organization documents with version history, expiry reminders and permanent access logs.
          </p>
        </div>
        <button className="flex items-center gap-2 bg-[#0a4bcc] hover:bg-[#083da8] text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors shrink-0 shadow-sm">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
          Upload document
        </button>
      </div>

      {/* Vault Status Banner */}
      <div className="bg-[#0a4bcc] rounded-xl p-6 md:p-8 mb-8 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-4">
           <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
           </div>
           <div>
             <p className="text-[10px] font-bold text-blue-200 uppercase tracking-widest mb-1">Vault Status</p>
             <p className="text-xl font-semibold text-white">All required documents are current</p>
             <p className="text-xs text-blue-200 mt-1">4 active documents · 0 expiring in 30 days</p>
           </div>
        </div>
        <svg className="w-8 h-8 text-green-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
      </div>

      {/* Document Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {documents.map((doc, i) => (
          <div key={i} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex items-center justify-between hover:border-[#0a4bcc] transition-colors group">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-blue-50 text-[#0a4bcc] rounded-lg flex items-center justify-center shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800">{doc.name}</p>
                <p className="text-xs text-slate-500 mt-0.5">{doc.size}</p>
                <p className="text-[10px] text-slate-400 mt-1">{doc.date}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <span className={`px-2.5 py-1 text-[10px] font-bold rounded-md ${doc.statusColor}`}>
                {doc.status}
              </span>
              <button className="text-slate-400 hover:text-[#0a4bcc] transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Audit Trail Footer */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
           <div className="w-8 h-8 bg-slate-50 text-slate-500 rounded-full flex items-center justify-center shrink-0">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
           </div>
           <div>
             <p className="text-sm font-semibold text-slate-800">Document audit trail</p>
             <p className="text-xs text-slate-500 mt-0.5">Every view, download, replacement and approval is attributed to an authorized Prospeva ID.</p>
           </div>
        </div>
        <button className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors whitespace-nowrap">
          View audit
        </button>
      </div>

    </div>
  );
};

export default DocumentsView;