import React from "react";
import Skeleton from "react-loading-skeleton";

const MoneyMovementChart = ({ days = [], totals = {}, loading }) => {
  if (loading) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 h-full flex flex-col">
        <div className="flex justify-between items-start mb-6">
          <div>
            <Skeleton width={70} height={12} style={{ marginBottom: 8 }} />
            <Skeleton width={180} height={28} />
          </div>
          <Skeleton width={24} height={24} />
        </div>

        <div className="flex items-end justify-between gap-2 min-h-[150px]">
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="flex flex-col items-center gap-2 flex-1">
              <Skeleton containerClassName="flex-1 w-full" height={96} borderRadius={4} />
              <Skeleton width={20} height={12} />
            </div>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-slate-100 flex justify-between">
          <div>
            <Skeleton width={60} height={12} style={{ marginBottom: 8 }} />
            <Skeleton width={110} height={14} />
          </div>
          <div className="text-right">
            <Skeleton width={60} height={12} style={{ marginBottom: 8 }} />
            <Skeleton width={110} height={14} />
          </div>
        </div>
      </div>
    );
  }

  const max = Math.max(1, ...days.map((d) => Math.max(d.credits || 0, d.debits || 0)));
  const hasMovement = days.some((d) => (d.credits || 0) + (d.debits || 0) > 0);

  const currencyNote = totals?.currencyNote || "USD equivalent";
  const moneyIn = totals?.moneyInUsd ?? 0;
  const moneyOut = totals?.moneyOutUsd ?? 0;

  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 h-full flex flex-col">
      <div className="flex justify-between items-start mb-6">
        <div>
          <p className="text-xs font-bold text-green-600 uppercase tracking-widest">7-Day View</p>
          <h2 className="text-2xl font-normal text-slate-800">Money movement</h2>
        </div>
        <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      </div>

      {hasMovement ? (
        <div className="flex-1 flex items-end justify-between gap-2 mt-4 min-h-[150px]">
          {days.map((d) => {
            const creditsH = ((d.credits || 0) / max) * 100;
            const debitsH = ((d.debits || 0) / max) * 100;
            return (
              <div key={d._id} className="flex flex-col items-center gap-2 flex-1">
                <div className="flex items-end gap-1 w-full h-full">
                  <div
                    className="flex-1 bg-[#109c48] rounded-t-sm relative group"
                    style={{ height: `${Math.max(creditsH, 2)}%` }}
                  >
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      +{Number(d.credits || 0).toFixed(2)}
                    </div>
                  </div>
                  <div
                    className="flex-1 bg-red-400 rounded-t-sm relative group"
                    style={{ height: `${Math.max(debitsH, 2)}%` }}
                  >
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      -{Number(d.debits || 0).toFixed(2)}
                    </div>
                  </div>
                </div>
                <span className="text-xs text-slate-400">{d.weekday}</span>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center min-h-[150px] text-center">
          <p className="text-sm font-medium text-slate-600">No movement yet</p>
          <p className="text-xs text-slate-400 mt-1">Your credits and debits will appear here.</p>
        </div>
      )}

      <div className="mt-6 pt-4 border-t border-slate-100 flex justify-between">
        <div>
          <p className="text-xs text-slate-500 mb-1">Money in</p>
          <p className="text-sm font-semibold text-green-600">
            +{Number(moneyIn).toLocaleString()} {currencyNote}
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs text-slate-500 mb-1">Money out</p>
          <p className="text-sm font-semibold text-red-500">
            -{Number(moneyOut).toLocaleString()} {currencyNote}
          </p>
        </div>
      </div>
    </div>
  );
};

export default MoneyMovementChart;