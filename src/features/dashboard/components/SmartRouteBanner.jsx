import React from "react";
import Skeleton from "react-loading-skeleton";

const STATUS_STYLES = {
  READY: "bg-green-100 text-green-700",
  PENDING: "bg-amber-100 text-amber-700",
  OFFLINE: "bg-slate-200 text-slate-600",
};

const SmartRouteBanner = ({ smartRoute, loading }) => {
  if (loading) {
    return (
      <div className="mt-6">
        <Skeleton height={88} borderRadius={12} />
      </div>
    );
  }

  if (!smartRoute) return null;
  const statusClass = STATUS_STYLES[smartRoute.status] || STATUS_STYLES.OFFLINE;

  return (
    <div className="mt-6 bg-[#f0fdf4] border border-[#dcfce7] rounded-xl p-4 md:p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 bg-white rounded-lg shadow-sm border border-green-100 flex items-center justify-center shrink-0 text-[#0a4bcc]">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <p className="text-[10px] font-bold text-green-700 uppercase tracking-widest">
              {smartRoute.label}
            </p>
            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${statusClass}`}>
              {smartRoute.status}
            </span>
          </div>
          <p className="text-sm font-semibold text-slate-800">{smartRoute.note}</p>
        </div>
      </div>
      <button className="flex items-center gap-2 text-sm font-medium text-[#0a4bcc] hover:underline whitespace-nowrap">
        View routing <span aria-hidden="true">&rarr;</span>
      </button>
    </div>
  );
};

export default SmartRouteBanner;