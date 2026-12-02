import React from 'react';
import ModuleSearch from '../../components/shared/ModuleSearch';

const ConnectionsView = () => {
  const connections = [
    { 
      title: 'Partner bank', 
      tags: ['IPS / NEPS'], 
      description: 'Cleared balance checks, settlements and automatic releases', 
      status: 'Integration pending', 
      statusColor: 'text-amber-600',
      icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4'
    },
    { 
      title: 'Orange Money', 
      tags: ['Mobile Payins'], 
      description: 'Collections, payouts and mobile-money settlement', 
      status: 'Disabled', 
      statusColor: 'text-slate-400',
      icon: 'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z'
    },
    { 
      title: 'MTN MoMo', 
      tags: ['Mobile Payins'], 
      description: 'Mobile wallet collections and disbursements', 
      status: 'Disabled', 
      statusColor: 'text-slate-400',
      icon: 'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z'
    },
    { 
      title: 'Onafriq', 
      tags: ['API suite'], 
      description: 'Cards, payouts, remittances, VAS and mobile pay-ins', 
      status: 'Certification required', 
      statusColor: 'text-amber-600',
      icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z'
    },
    { 
      title: 'PAPSS', 
      tags: ['Smart Route'], 
      description: 'African local-currency clearing and cross-border settlement', 
      status: 'Certification required', 
      statusColor: 'text-amber-600',
      icon: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15'
    },
    { 
      title: 'Accounting system', 
      tags: ['Finance tools'], 
      description: 'Sync invoices, settlements and reconciliation exports', 
      status: 'Not configured', 
      statusColor: 'text-slate-400',
      icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253'
    },
  ];

  return (
    <div className="max-w-[1400px] mx-auto pb-16">
      <ModuleSearch />

      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Financial Connections</p>
          <h1 className="text-3xl font-normal text-slate-800 mb-2">Connect the tools your organization uses</h1>
          <p className="text-sm text-slate-500 max-w-3xl">
            Connection readiness is controlled centrally. This prototype does not represent an active provider or production integration.
          </p>
        </div>
        <button className="flex items-center gap-2 bg-[#0a4bcc] hover:bg-[#083da8] text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors shrink-0 shadow-sm">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
          Request connection
        </button>
      </div>

      {/* Grid of Connections */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 mb-8">
        {connections.map((conn, i) => (
          <div key={i} className="bg-[#fffbeb] border border-[#fef3c7] rounded-xl p-5 flex flex-col md:flex-row md:items-start justify-between gap-4 hover:shadow-md transition-shadow">
            
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-[#0a4bcc] shrink-0">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={conn.icon} /></svg>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-lg font-bold text-slate-800">{conn.title}</h3>
                  {conn.tags.map((tag, idx) => (
                    <span key={idx} className="bg-white text-[#0a4bcc] text-[10px] font-bold px-2 py-0.5 rounded-full border border-blue-100">
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="text-sm text-slate-600">{conn.description}</p>
              </div>
            </div>

            <div className="flex flex-row md:flex-col items-center md:items-end justify-between gap-3 shrink-0">
              <span className={`text-[11px] font-medium ${conn.statusColor}`}>
                {conn.status}
              </span>
              <button className="bg-white border border-[#0a4bcc] text-[#0a4bcc] px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-blue-50 transition-colors">
                View readiness
              </button>
            </div>

          </div>
        ))}
      </div>

      {/* Governance Banner */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-[#f0fdf4] text-[#16a34a] rounded-full flex items-center justify-center shrink-0">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-800 mb-1">Connection governance</h3>
            <p className="text-sm text-slate-500">
              Only authorized officers can add financial connections. New connections require maker-checker approval, scoped permissions and a permanent audit record.
            </p>
          </div>
        </div>
        <button className="bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors whitespace-nowrap">
          View audit log
        </button>
      </div>
    </div>
  );
};

export default ConnectionsView;