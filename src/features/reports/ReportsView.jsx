import React, { useState } from 'react';
import ModuleSearch from '../../components/shared/ModuleSearch';

const ReportsView = () => {
  const [activeTab, setActiveTab] = useState('Report library');

  const reports = [
    { title: 'Sales & refunds', desc: 'Updated with demo data · USD and LRD shown separately', status: 'Ready', color: 'bg-green-50 text-green-700' },
    { title: 'Settlement summary', desc: 'Updated with demo data · USD and LRD shown separately', status: 'Scheduled', color: 'bg-blue-50 text-[#0a4bcc]' },
    { title: 'Merchant financing requests', desc: 'Updated with demo data · USD and LRD shown separately', status: 'Available', color: 'bg-green-50 text-green-700' },
    { title: 'Fees & contribution', desc: 'Updated with demo data · USD and LRD shown separately', status: 'Available', color: 'bg-green-50 text-green-700' },
    { title: 'Customer activity', desc: 'Updated with demo data · USD and LRD shown separately', status: 'Available', color: 'bg-green-50 text-green-700' },
  ];

  return (
    <div className="max-w-[1400px] mx-auto pb-16">
      <ModuleSearch />

      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Merchant Reporting</p>
          <h1 className="text-3xl font-normal text-slate-800 mb-2">Reports, exports and audit evidence</h1>
          <p className="text-sm text-slate-500 max-w-2xl">
            Generate role-specific reports for Stop & Shop. Demo reports are clearly separated from future backend records.
          </p>
        </div>
        <button className="flex items-center gap-2 bg-[#0a4bcc] hover:bg-[#083da8] text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors shrink-0 shadow-sm">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
          Create custom report
        </button>
      </div>

      {/* Top Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        {[
          { title: 'Reports Ready', value: '12', sub: 'Demo datasets', icon: 'M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
          { title: 'Scheduled', value: '4', sub: 'Email delivery', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
          { title: 'Audit Exports', value: '3', sub: 'Permission controlled', icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z' },
          { title: 'Data Source', value: 'Prototype', sub: 'Backend not connected', icon: 'M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4zm0 5c0 2.21 3.582 4 8 4s8-1.79 8-4' },
        ].map((stat, i) => (
          <div key={i} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold text-[#0a4bcc] uppercase tracking-widest mb-1">{stat.title}</p>
              <p className="text-2xl font-bold text-slate-800">{stat.value}</p>
              <p className="text-xs text-slate-500 mt-1">{stat.sub}</p>
            </div>
            <div className="w-10 h-10 bg-blue-50 text-[#0a4bcc] rounded-lg flex items-center justify-center shrink-0">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={stat.icon} /></svg>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex overflow-x-auto bg-white border border-slate-200 rounded-xl p-1 mb-6 shadow-sm hide-scrollbar">
        {['Report library', 'Scheduled', 'Export history'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-2.5 text-sm font-medium rounded-lg whitespace-nowrap transition-colors ${
              activeTab === tab 
                ? 'bg-slate-100 text-slate-800' 
                : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Main Reports Card */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
        <div className="mb-6">
          <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Role-Specific Reports</p>
          <h2 className="text-xl font-normal text-slate-800">Merchant report library</h2>
        </div>

        <div className="divide-y divide-slate-100">
          {reports.map((report, i) => (
            <div key={i} className="flex items-center justify-between py-5 hover:bg-slate-50 transition-colors cursor-pointer group px-2 rounded-lg">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-blue-50 text-[#0a4bcc] rounded-lg flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                </div>
                <div>
                  <p className="text-base font-semibold text-slate-800">{report.title}</p>
                  <p className="text-xs text-slate-500 mt-1">{report.desc}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-6">
                <span className={`px-3 py-1 text-[11px] font-bold rounded-full ${report.color} w-24 text-center`}>
                  {report.status}
                </span>
                <svg className="w-5 h-5 text-slate-300 group-hover:text-[#0a4bcc] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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

export default ReportsView;