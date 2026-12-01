import React from 'react';

const MoneyMovementChart = () => {
  // Dummy data height percentages for the bars
  const bars = [40, 75, 55, 90, 65, 95, 70]; 
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 h-full flex flex-col">
      <div className="flex justify-between items-start mb-6">
        <div>
          <p className="text-xs font-bold text-green-600 uppercase tracking-widest">7-Day View</p>
          <h2 className="text-2xl font-normal text-slate-800">Money movement</h2>
        </div>
        <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
      </div>

      {/* Chart Area */}
      <div className="flex-1 flex items-end justify-between gap-2 mt-4 min-h-[150px]">
        {bars.map((height, i) => (
          <div key={i} className="flex flex-col items-center gap-2 flex-1">
            <div className="w-full bg-[#0a4bcc] rounded-t-sm relative group" style={{ height: `${height}%` }}>
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                ${height * 10}
              </div>
            </div>
            <span className="text-xs text-slate-400">{days[i]}</span>
          </div>
        ))}
      </div>

      {/* Footer stats */}
      <div className="mt-6 pt-4 border-t border-slate-100 flex justify-between">
        <div>
          <p className="text-xs text-slate-500 mb-1">Money in</p>
          <p className="text-sm font-semibold text-green-600">+48,250 USD</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-slate-500 mb-1">Money out</p>
          <p className="text-sm font-semibold text-red-500">-21,840 USD</p>
        </div>
      </div>
    </div>
  );
};

export default MoneyMovementChart;