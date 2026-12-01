import React from 'react';

const SmartRouteBanner = () => {
  return (
    <div className="mt-6 bg-[#f0fdf4] border border-[#dcfce7] rounded-xl p-4 md:p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 bg-white rounded-lg shadow-sm border border-green-100 flex items-center justify-center shrink-0 text-[#0a4bcc]">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
        </div>
        <div>
          <p className="text-[10px] font-bold text-green-700 uppercase tracking-widest mb-1">Prospeva Smart Route</p>
          <p className="text-sm font-semibold text-slate-800">Route comparison preview—no external rail is active.</p>
          <p className="text-xs text-slate-500 mt-1">Production quotes will include a quote ID, rule versions, fees, exchange rate, recipient amount and settlement estimate.</p>
        </div>
      </div>
      <button className="flex items-center gap-2 text-sm font-medium text-[#0a4bcc] hover:underline whitespace-nowrap">
        View routing <span aria-hidden="true">&rarr;</span>
      </button>
    </div>
  );
};

export default SmartRouteBanner;