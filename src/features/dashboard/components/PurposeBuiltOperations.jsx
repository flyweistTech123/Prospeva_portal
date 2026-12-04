import React from "react";
import Skeleton from "react-loading-skeleton";

const ICONS = {
  tapOnPhone: "M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z",
  catalogPayLinks: "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10",
  settlements: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
  customers: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z",
};

const PurposeBuiltOperations = ({ heading, cards = [], loading }) => {
  if (loading) {
    return (
      <div className="mb-8">
        <div className="flex justify-between items-end mb-5">
          <div>
            <Skeleton width={130} height={12} style={{ marginBottom: 8 }} />
            <Skeleton width={220} height={28} />
          </div>
          <Skeleton width={140} height={12} className="hidden sm:block" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="bg-white border border-slate-200 p-5 rounded-xl"
            >
              <div className="flex items-center gap-3 mb-3">
                <Skeleton width={36} height={36} borderRadius={8} />
                <Skeleton width={110} height={14} />
              </div>
              <Skeleton width={90} height={26} style={{ marginBottom: 8 }} />
              <Skeleton width={150} height={11} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mb-8">
      <div className="flex justify-between items-end mb-5">
        <div>
          <p className="text-[11px] font-bold text-green-600 uppercase tracking-widest mb-1">
            Merchant Workspace
          </p>
          <h2 className="text-2xl font-normal text-slate-800">{heading}</h2>
        </div>
        <span className="text-xs text-slate-400 font-medium hidden sm:block">
          Live organization data
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {cards.map((op) => (
          <div
            key={op.key}
            className="bg-white border border-slate-200 p-5 rounded-xl hover:shadow-md hover:border-[#0a4bcc] transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-[#f0f5ff] text-[#0a4bcc] rounded-lg">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={ICONS[op.key] || ICONS.tapOnPhone} />
                </svg>
              </div>
              <p className="text-sm font-semibold text-slate-700">{op.label}</p>
            </div>
            <p className="text-2xl font-bold text-[#0a4bcc] mb-1">
              {op.value} {op.sublabel && op.sublabel.length < 20 ? op.sublabel : ""}
            </p>
            {op.sublabel && op.sublabel.length >= 20 && (
              <p className="text-[11px] text-slate-500">{op.sublabel}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default PurposeBuiltOperations;