import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Skeleton from "react-loading-skeleton";
import MoveMoneyModal from "./MoveMoneyModal";

const formatNumber = (n) =>
  new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(n ?? 0);

const StatsCards = ({ summary, pendingApprovalsCount = 0, loading }) => {
  const [isMoveMoneyOpen, setIsMoveMoneyOpen] = useState(false);
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mt-8">
        <div className="col-span-1 lg:col-span-1">
          <Skeleton height={200} borderRadius={16} />
        </div>
        <div className="col-span-1 lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[0, 1, 2].map((i) => (
            <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
              <div className="flex items-start gap-4 mb-4">
                <Skeleton width={36} height={36} borderRadius={8} />
                <Skeleton width={110} height={14} style={{ marginTop: 10 }} />
              </div>
              <Skeleton width={130} height={26} style={{ marginBottom: 12 }} />
              <Skeleton width={160} height={14} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  const usd = summary?.availableAcrossWallets?.USD ?? 0;
  const lrd = summary?.availableAcrossWallets?.LRD ?? 0;
  const receivedToday = summary?.receivedToday ?? 0;
  const changePct = summary?.receivedTodayChangePercent;
  const needsAttention = summary?.needsAttentionSettlements ?? 0;
  const customers = summary?.customersCount ?? 0;

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mt-8">
        {/* Big Green Card */}
        <div className="col-span-1 lg:col-span-1 bg-[#109c48] rounded-2xl p-6 text-white shadow-sm flex flex-col justify-between min-h-[200px]">
          <div>
            <div className="flex justify-between items-start mb-4">
              <p className="text-xs font-bold tracking-wider uppercase opacity-90">
                Available across wallets
              </p>
              <div className="bg-white/20 p-2 rounded-lg">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
            </div>
            <h2 className="text-4xl font-semibold mt-2">{formatNumber(usd)} USD</h2>
            <p className="text-sm mt-1 opacity-80">{formatNumber(lrd)} LRD</p>
          </div>
          <div className="flex justify-between items-center mt-6 pt-4 border-t border-white/20 text-sm">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-300" />
              Live balance
            </span>
            <button
              onClick={() => setIsMoveMoneyOpen(true)}
              className="font-semibold cursor-pointer flex items-center gap-1 hover:opacity-80 transition-opacity"
            >
              Move money &rarr;
            </button>
          </div>
        </div>

        {/* 3 Small White Cards */}
        <div className="col-span-1 lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Received today */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col justify-between">
            <div className="flex items-start gap-4 mb-4">
              <div className="p-2 bg-slate-50 rounded-lg text-slate-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <p className="text-sm text-slate-500 font-medium">Received today</p>
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-2">
              {formatNumber(receivedToday)} USD
            </h3>
            {changePct == null ? (
              <p className="text-sm font-medium text-slate-400">No comparison period yet</p>
            ) : (
              <p className={`text-sm font-medium ${changePct >= 0 ? "text-green-600" : "text-red-500"}`}>
                {changePct > 0 ? "+" : ""}
                {changePct}% from last period
              </p>
            )}
          </div>

          {/* Card 2: Needs attention */}
          <button
            onClick={() => navigate("/approvals")}
            className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col justify-between text-left hover:border-[#0a4bcc] hover:shadow-md transition-all group"
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-slate-50 rounded-lg text-slate-600 group-hover:bg-blue-50 group-hover:text-[#0a4bcc] transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-sm text-slate-500 font-medium">Needs attention</p>
              </div>
              {pendingApprovalsCount > 0 && (
                <span className="text-[11px] font-semibold bg-amber-50 text-amber-700 px-2 py-0.5 rounded-md whitespace-nowrap">
                  {pendingApprovalsCount} approvals
                </span>
              )}
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-2">
              {needsAttention} settlement{needsAttention === 1 ? "" : "s"}
            </h3>
            <p className="text-sm font-medium text-[#0a4bcc] flex items-center gap-1">
              Review now <span aria-hidden="true">&rarr;</span>
            </p>
          </button>

          {/* Card 3: Customers */}
          <button
            onClick={() => navigate("/people")}
            className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col justify-between text-left hover:border-[#0a4bcc] hover:shadow-md transition-all group"
          >
            <div className="flex items-start gap-4 mb-4">
              <div className="p-2 bg-slate-50 rounded-lg text-slate-600 group-hover:bg-blue-50 group-hover:text-[#0a4bcc] transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <p className="text-sm text-slate-500 font-medium">Customers</p>
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-2">
              {formatNumber(customers)} customer{customers === 1 ? "" : "s"}
            </h3>
            <p className="text-sm font-medium text-[#0a4bcc] flex items-center gap-1">
              Open directory <span aria-hidden="true">&rarr;</span>
            </p>
          </button>
        </div>
      </div>

      <MoveMoneyModal
        isOpen={isMoveMoneyOpen}
        onClose={() => setIsMoveMoneyOpen(false)}
      />
    </>
  );
};

export default StatsCards;