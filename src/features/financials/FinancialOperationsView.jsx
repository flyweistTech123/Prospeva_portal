import React from 'react';
import ModuleSearch from '../../components/shared/ModuleSearch';

const FinancialOperationsView = () => {
  return (
    <div className="max-w-[1400px] mx-auto pb-16">
      
      <ModuleSearch />

      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Financial Operations Center</p>
          <h1 className="text-3xl font-normal text-slate-800 mb-2">Cash, wallets and settlement position</h1>
          <p className="text-sm text-slate-500 max-w-2xl">
            A prototype operating view of Stop & Shop. Production balances and settlement positions will come from the shared backend.
          </p>
        </div>
        <button className="flex items-center gap-2 bg-[#0a4bcc] hover:bg-[#083da8] text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors shrink-0 shadow-sm">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
          Move funds
        </button>
      </div>

      {/* Top Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {[
          { title: 'Prospeva LRD wallet', value: '4,850,000 LRD', sub: 'Demo balance', icon: 'M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z' },
          { title: 'Prospeva USD wallet', value: '125,420 USD', sub: 'Demo balance', icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
          { title: 'Partner bank', value: 'Not available', sub: 'Integration pending', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' },
          { title: 'Mobile money settlement', value: 'Not available', sub: 'Provider disabled', icon: 'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z' }
        ].map((stat, i) => (
          <div key={i} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex items-center justify-between cursor-pointer hover:border-[#0a4bcc] transition-colors group">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-blue-50 text-[#0a4bcc] rounded-lg flex items-center justify-center shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={stat.icon} /></svg>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">{stat.title}</p>
                <p className="text-lg font-bold text-slate-800">{stat.value}</p>
                <p className="text-[10px] text-slate-400">{stat.sub}</p>
              </div>
            </div>
            <svg className="w-4 h-4 text-slate-300 group-hover:text-[#0a4bcc]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
          </div>
        ))}
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-6">
        
        {/* 14-Day Forecast */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
          <div className="flex justify-between items-start mb-6">
            <div>
              <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">14-Day Forecast</p>
              <h2 className="text-xl font-normal text-slate-800">Expected cash position</h2>
            </div>
            <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
          </div>

          {/* Metric Boxes */}
          <div className="grid grid-cols-4 gap-2 mb-6">
            <div className="bg-slate-50 p-3 rounded-lg">
              <p className="text-[10px] text-slate-500 mb-1">Today</p>
              <p className="text-sm font-bold text-slate-800">5.18M LRD</p>
              <p className="text-[10px] text-slate-500">equivalent</p>
            </div>
            <div className="bg-[#f0fdf4] p-3 rounded-lg">
              <p className="text-[10px] text-green-700 mb-1">Expected collections</p>
              <p className="text-sm font-bold text-green-700">+1.42M LRD</p>
            </div>
            <div className="bg-[#fef2f2] p-3 rounded-lg">
              <p className="text-[10px] text-red-700 mb-1">Scheduled payouts</p>
              <p className="text-sm font-bold text-red-700">-860K LRD</p>
            </div>
            <div className="bg-slate-50 p-3 rounded-lg">
              <p className="text-[10px] text-slate-500 mb-1">Projected</p>
              <p className="text-sm font-bold text-slate-800">5.74M LRD</p>
            </div>
          </div>

          {/* Chart Bars */}
          <div className="flex items-end justify-between gap-2 h-24">
            {[40, 55, 45, 75, 85, 95, 90].map((h, i) => (
              <div key={i} className="w-full bg-[#0a4bcc] rounded-t-sm" style={{ height: `${h}%` }}></div>
            ))}
          </div>
        </div>

        {/* Rail Economics */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col">
          <div className="flex justify-between items-start mb-6">
            <div>
              <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Rail Economics</p>
              <h2 className="text-xl font-normal text-slate-800">Fees and settlement</h2>
            </div>
            <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>
          </div>

          <div className="flex-1 flex flex-col justify-center divide-y divide-slate-100">
            {[
              { name: 'IIPS / NEPS', status: 'Integration pending' },
              { name: 'PAPSS', status: 'Certification required' },
              { name: 'Onafriq', status: 'Certification required' },
              { name: 'External cards', status: 'Not configured' },
            ].map((rail, i) => (
              <div key={i} className="flex justify-between items-center py-3">
                <p className="text-sm font-medium text-slate-700">{rail.name}</p>
                <div className="flex items-center gap-4">
                  <span className="text-xs text-green-600">Demo estimate</span>
                  <span className="text-[11px] text-slate-400 w-32 text-right">{rail.status}</span>
                  <svg className="w-4 h-4 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Stats Row */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm grid grid-cols-2 md:grid-cols-4 gap-4 divide-x divide-slate-100">
        <div className="px-4">
          <p className="text-xs text-slate-500 mb-2">Reserved funds</p>
          <p className="text-xl font-bold text-slate-800">240,000 LRD</p>
        </div>
        <div className="px-4">
          <p className="text-xs text-slate-500 mb-2">Pending settlements</p>
          <p className="text-xl font-bold text-slate-800">3 · 18,450 USD</p>
        </div>
        <div className="px-4">
          <p className="text-xs text-slate-500 mb-2">Expected today</p>
          <p className="text-xl font-bold text-slate-800">685,000 LRD</p>
        </div>
        <div className="px-4">
          <p className="text-xs text-slate-500 mb-2">Unreconciled</p>
          <p className="text-xl font-bold text-red-600">7 items</p>
        </div>
      </div>

    </div>
  );
};

export default FinancialOperationsView;