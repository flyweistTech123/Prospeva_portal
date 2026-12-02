import React from 'react';
import ModuleSearch from '../../components/shared/ModuleSearch';

const DeveloperApiView = () => {
  const webhooks = [
    { event: 'payments.completed', url: 'https://api.stopshop.lr/prospeva/payments' },
    { event: 'settlements.posted', url: 'https://api.stopshop.lr/prospeva/settlements' },
    { event: 'refunds.updated', url: 'https://api.stopshop.lr/prospeva/refunds' },
    { event: 'identity.updated', url: 'https://api.stopshop.lr/prospeva/identity' },
  ];

  const apiLogs = [
    { method: 'POST', path: '/v1/payments', status: '201', time: '182 ms' },
    { method: 'GET', path: '/v1/settlements', status: '200', time: '94 ms' },
    { method: 'POST', path: '/v1/paylinks', status: '201', time: '221 ms' },
  ];

  return (
    <div className="max-w-[1400px] mx-auto pb-16">
      <ModuleSearch />

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Developer & Integration Center</p>
          <h1 className="text-3xl font-normal text-slate-800 mb-2">Connect your financial tools</h1>
          <p className="text-sm text-slate-500 max-w-2xl">
            Use scoped credentials, signed webhooks and a sandbox before requesting production access.
          </p>
        </div>
        <button className="flex items-center gap-2 bg-[#0a4bcc] hover:bg-[#083da8] text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors shrink-0 shadow-sm">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
          Read API guide
        </button>
      </div>

      {/* Environment Banner */}
      <div className="bg-[#f0f5ff] border border-[#dbeafe] rounded-xl p-6 mb-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-[#0a4bcc] shrink-0">
             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>
          </div>
          <div>
            <p className="text-[10px] font-bold text-[#0a4bcc] uppercase tracking-widest mb-1">Environment</p>
            <p className="text-lg font-semibold text-slate-800">Sandbox</p>
            <p className="text-xs text-slate-500 font-mono mt-1">prospeva_test_••••••••••••48</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="bg-white border border-slate-200 rounded-lg p-1 flex">
            <button className="px-4 py-1.5 bg-[#f0f5ff] text-[#0a4bcc] text-sm font-medium rounded-md">Sandbox</button>
            <button className="px-4 py-1.5 text-slate-400 text-sm font-medium">Production locked</button>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">
             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" /></svg> Copy key
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">
             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg> Rotate
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Webhooks */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <div>
              <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Webhooks</p>
              <h2 className="text-xl font-normal text-slate-800">Event delivery</h2>
            </div>
            <a href="#" className="text-sm text-[#0a4bcc] font-medium hover:underline">Add endpoint</a>
          </div>
          
          <div className="space-y-4">
            {webhooks.map((wh, i) => (
              <div key={i} className="flex items-center gap-3 py-2 border-b border-slate-50 last:border-0">
                <svg className="w-5 h-5 text-[#0a4bcc] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-800">{wh.event}</p>
                  <p className="text-xs text-slate-500 truncate">{wh.url}</p>
                </div>
                <svg className="w-4 h-4 text-slate-300 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
              </div>
            ))}
          </div>
        </div>

        {/* API Health */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
          <div className="mb-6">
            <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">API Health</p>
            <h2 className="text-xl font-normal text-slate-800">Recent requests</h2>
          </div>

          <div className="grid grid-cols-3 gap-2 mb-6">
            <div className="bg-slate-50 rounded-lg p-3">
              <p className="text-[10px] text-slate-500 mb-1">Success rate</p>
              <p className="text-sm font-bold text-slate-800">99.98%</p>
            </div>
            <div className="bg-slate-50 rounded-lg p-3">
              <p className="text-[10px] text-slate-500 mb-1">Median latency</p>
              <p className="text-sm font-bold text-slate-800">184 ms</p>
            </div>
            <div className="bg-slate-50 rounded-lg p-3">
              <p className="text-[10px] text-slate-500 mb-1">Requests today</p>
              <p className="text-sm font-bold text-slate-800">12,842</p>
            </div>
          </div>

          <div className="space-y-3 mb-6">
            {apiLogs.map((log, i) => (
              <div key={i} className="flex items-center justify-between text-xs font-mono border-b border-slate-50 pb-2 last:border-0 last:pb-0">
                <div className="flex items-center gap-2">
                   <span className={`${log.method === 'POST' ? 'text-green-600' : 'text-[#0a4bcc]'} w-10 font-bold`}>{log.method}</span>
                   <span className="text-slate-700">{log.path}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-green-600 font-bold">{log.status}</span>
                  <span className="text-slate-400 w-12 text-right">{log.time}</span>
                </div>
              </div>
            ))}
          </div>

          <button className="bg-[#0a4bcc] hover:bg-[#083da8] text-white px-5 py-2 rounded-lg text-sm font-medium transition-colors">
            Export logs
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeveloperApiView;