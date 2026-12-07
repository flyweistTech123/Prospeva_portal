import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Skeleton from "react-loading-skeleton";
import ModuleSearch from "../../components/shared/ModuleSearch";

import { useFinancialOverview } from "./hooks/useFinancialOverview";
import { formatMoney, formatCompact } from "./financialFormatters";
import { fetchFinancialModuleRecords, fetchFinancialModuleSummary } from "./financialsSlice";
import MoveFundsModal from "./MoveFundsModal";
import Modal from "../../components/ui/Modal";

// Updated StatCard to accept onClick
const StatCard = ({ title, value, sub, icon, loading, onClick }) => (
  <div 
    onClick={onClick}
    className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex items-center justify-between cursor-pointer hover:border-[#0a4bcc] transition-colors group"
  >
    <div className="flex items-center gap-4">
      <div className="w-10 h-10 bg-blue-50 text-[#0a4bcc] rounded-lg flex items-center justify-center shrink-0">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={icon} />
        </svg>
      </div>
      <div>
        <p className="text-xs text-slate-500 mb-1">{title}</p>
        {loading ? (
          <>
            <Skeleton width={120} height={20} style={{ marginBottom: 4 }} />
            <Skeleton width={80} height={10} />
          </>
        ) : (
          <>
            <p className="text-lg font-bold text-slate-800">{value}</p>
            <p className="text-[10px] text-slate-400">{sub}</p>
          </>
        )}
      </div>
    </div>
    <svg className="w-4 h-4 text-slate-300 group-hover:text-[#0a4bcc]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
    </svg>
  </div>
);

const FinancialOperationsView = () => {
  const dispatch = useDispatch();
  const moduleSummary = useSelector((state) => state.financials.moduleSummary);
  const moduleRecords = useSelector((state) => state.financials.moduleRecords);
  const { data, loading, error, refetch } = useFinancialOverview();
  
  // Single state to manage which modal is currently open
  const [activeModal, setActiveModal] = useState(null);

  useEffect(() => {
    if (moduleSummary.status === "idle") dispatch(fetchFinancialModuleSummary());
    if (moduleRecords.status === "idle") dispatch(fetchFinancialModuleRecords());
  }, [dispatch, moduleSummary.status, moduleRecords.status]);

  if (error) {
    return (
      <div className="max-w-[1400px] mx-auto py-16 text-center">
        <p className="text-slate-700 mb-2">Couldn't load financial operations.</p>
        <p className="text-sm text-slate-500 mb-6">{error}</p>
        <button
          onClick={refetch}
          className="px-4 py-2 bg-[#0a4bcc] text-white rounded-lg text-sm font-medium"
        >
          Retry
        </button>
      </div>
    );
  }

  const wallets = data?.wallets || {};
  const bank = data?.partnerBank || {};
  const mm = data?.mobileMoneySettlement || {};
  const forecast = data?.fourteenDayForecast || {};
  const summary = data?.summary || {};
  const portalRails = (moduleRecords.data?.docs || []).map((record) => ({
    key: record.reference || record._id,
    label: record.title,
    feePercent: record.columns?.feePercent,
    settlementEstimate: record.columns?.settlementEstimate,
    status: record.status,
  }));
  const rails = portalRails.length ? portalRails : data?.railEconomics || [];
  const pending = data?.pendingSettlements || [];

  const series = forecast.series || [];
  const maxSeries = Math.max(1, ...series.map((s) => s.projectedLrd || 0));

  return (
    <div className="max-w-[1400px] mx-auto pb-16">
      <ModuleSearch />

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">
            Financial Operations Center
          </p>
          <h1 className="text-3xl font-normal text-slate-800 mb-2">
            {loading ? <Skeleton width={400} height={32} /> : moduleSummary.data?.title || data?.heading}
          </h1>
          <p className="text-sm text-slate-500 max-w-2xl">
            {moduleSummary.data?.subtitle || "Live balances, settlement positions, and rail economics for your workspace."}
          </p>
        </div>
        <button
          onClick={() => setActiveModal("moveFunds")}
          className="flex items-center gap-2 bg-[#0a4bcc] hover:bg-[#083da8] text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors shrink-0 shadow-sm"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
          </svg>
          Move funds
        </button>
      </div>

      {moduleSummary.data?.metrics?.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          {moduleSummary.data.metrics.map((metric) => (
            <div key={metric.label} className="bg-white border border-slate-200 rounded-xl px-4 py-3">
              <p className="text-xs text-slate-500">{metric.label}</p>
              <p className="text-lg font-semibold text-slate-800 mt-1">{metric.value}</p>
            </div>
          ))}
        </div>
      )}

      {moduleRecords.error && (
        <p role="alert" className="text-sm text-red-600 mb-4">
          Could not load rail records: {moduleRecords.error.message}
        </p>
      )}
      {moduleSummary.error && (
        <p role="alert" className="text-sm text-red-600 mb-4">
          Could not load financial module details: {moduleSummary.error.message}
        </p>
      )}

      {/* Top Stat Cards - Now Clickable */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <StatCard
          title="Prospeva LRD wallet"
          value={formatMoney(wallets.LRD, "LRD")}
          sub="Available balance"
          icon="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
          loading={loading}
          onClick={() => setActiveModal("lrdWallet")}
        />
        <StatCard
          title="Prospeva USD wallet"
          value={formatMoney(wallets.USD, "USD")}
          sub="Available balance"
          icon="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          loading={loading}
          onClick={() => setActiveModal("usdWallet")}
        />
        <StatCard
          title={bank.bankName || "Partner bank"}
          value={formatMoney(bank.balanceUSD, "USD")}
          sub={bank.isConnected ? `••• ${bank.maskedAccountNumber}` : "Not connected"}
          icon="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
          loading={loading}
          onClick={() => setActiveModal("partnerBank")}
        />
        <StatCard
          title="Mobile money settlement"
          value={formatMoney(mm.balanceLRD, "LRD")}
          sub={mm.pendingLRD ? `${formatMoney(mm.pendingLRD, "LRD")} pending` : "No pending"}
          icon="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
          loading={loading}
          onClick={() => setActiveModal("mobileMoney")}
        />
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-6">
        {/* 14-Day Forecast */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
          <div className="flex justify-between items-start mb-6">
            <div>
              <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">
                14-Day Forecast
              </p>
              <h2 className="text-xl font-normal text-slate-800">Expected cash position</h2>
            </div>
            <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-6">
            <div className="bg-slate-50 p-3 rounded-lg">
              <p className="text-[10px] text-slate-500 mb-1">Today</p>
              {loading ? <Skeleton width={70} height={16} /> : (
                <p className="text-sm font-bold text-slate-800">{formatCompact(forecast.today)}</p>
              )}
              <p className="text-[10px] text-slate-500">{forecast.currencyNote}</p>
            </div>
            <div className="bg-[#f0fdf4] p-3 rounded-lg">
              <p className="text-[10px] text-green-700 mb-1">Expected collections</p>
              {loading ? <Skeleton width={70} height={16} /> : (
                <p className="text-sm font-bold text-green-700">+{formatCompact(forecast.expectedCollections)}</p>
              )}
            </div>
            <div className="bg-[#fef2f2] p-3 rounded-lg">
              <p className="text-[10px] text-red-700 mb-1">Scheduled payouts</p>
              {loading ? <Skeleton width={70} height={16} /> : (
                <p className="text-sm font-bold text-red-700">{formatCompact(forecast.scheduledPayouts)}</p>
              )}
            </div>
            <div className="bg-slate-50 p-3 rounded-lg">
              <p className="text-[10px] text-slate-500 mb-1">Projected</p>
              {loading ? <Skeleton width={70} height={16} /> : (
                <p className="text-sm font-bold text-slate-800">{formatCompact(forecast.projected)}</p>
              )}
            </div>
          </div>

          <div className="flex items-end justify-between gap-1 h-24">
            {loading
              ? Array.from({ length: 14 }).map((_, i) => (
                  <Skeleton key={i} containerClassName="flex-1" height={80} borderRadius={4} />
                ))
              : series.map((s) => {
                  const h = ((s.projectedLrd || 0) / maxSeries) * 100;
                  return (
                    <div
                      key={s.day}
                      className="flex-1 bg-[#0a4bcc] rounded-t-sm"
                      style={{ height: `${Math.max(h, 4)}%` }}
                      title={`Day ${s.day}: ${formatMoney(s.projectedLrd, "LRD")}`}
                    />
                  );
                })}
          </div>
        </div>

        {/* Rail Economics */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col">
          <div className="flex justify-between items-start mb-6">
            <div>
              <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">
                Rail Economics
              </p>
              <h2 className="text-xl font-normal text-slate-800">Fees and settlement</h2>
            </div>
            <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
            </svg>
          </div>

          <div className="flex-1 flex flex-col divide-y divide-slate-100">
            {loading
              ? Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="py-3">
                    <Skeleton height={18} />
                  </div>
                ))
              : rails.map((rail) => (
                  <div key={rail.key} className="flex justify-between items-center py-3">
                    <p className="text-sm font-medium text-slate-700">{rail.label}</p>
                    <div className="flex items-center gap-4">
                      <span className="text-xs text-green-600">{rail.feePercent}%</span>
                      <span className="text-[11px] text-slate-400 w-32 text-right">{rail.settlementEstimate}</span>
                    </div>
                  </div>
                ))}
          </div>
        </div>
      </div>

      {/* Bottom Stats */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm grid grid-cols-2 md:grid-cols-4 gap-4 divide-x divide-slate-100">
        <div className="px-4">
          <p className="text-xs text-slate-500 mb-2">Reserved funds</p>
          {loading ? <Skeleton width={100} height={22} /> : (
            <p className="text-xl font-bold text-slate-800">{formatMoney(summary.reservedFunds, "LRD")}</p>
          )}
        </div>
        <div className="px-4">
          <p className="text-xs text-slate-500 mb-2">Pending settlements</p>
          {loading ? <Skeleton width={140} height={22} /> : (
            <p className="text-xl font-bold text-slate-800">
              {summary.pendingSettlementsCount ?? 0} · {formatMoney(summary.pendingSettlementsAmount, "USD")}
            </p>
          )}
        </div>
        <div className="px-4">
          <p className="text-xs text-slate-500 mb-2">Expected today</p>
          {loading ? <Skeleton width={100} height={22} /> : (
            <p className="text-xl font-bold text-slate-800">{formatMoney(summary.expectedTodayLrd, "LRD")}</p>
          )}
        </div>
        <div className="px-4">
          <p className="text-xs text-slate-500 mb-2">Unreconciled</p>
          {loading ? <Skeleton width={80} height={22} /> : (
            <p className="text-xl font-bold text-red-600">{summary.unreconciledCount ?? 0} items</p>
          )}
        </div>
      </div>

      {/* Pending Settlements list (small summary row) */}
      {!loading && pending.length > 0 && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm mt-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-normal text-slate-800">Pending settlements</h2>
          </div>
          <div className="divide-y divide-slate-100">
            {pending.map((tx) => (
              <div key={tx._id} className="py-3 flex justify-between items-center">
                <div>
                  <p className="text-sm font-medium text-slate-700">{tx.counterpartyName}</p>
                  <p className="text-xs text-slate-500">{tx.description}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-slate-800">
                    {tx.direction === "Credit" ? "+" : "-"}
                    {Number(tx.amount).toFixed(2)} {tx.currency}
                  </p>
                  <p className="text-[11px] text-amber-600">{tx.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* --- MODALS --- */}

      {activeModal === "moveFunds" && (
        <MoveFundsModal isOpen onClose={() => setActiveModal(null)} />
      )}

      {/* 2. Prospeva LRD Wallet Modal */}
      <Modal
        isOpen={activeModal === "lrdWallet"}
        onClose={() => setActiveModal(null)}
        title="Prospeva LRD Wallet"
        subtitle="Available balance details"
      >
        <div className="py-6 text-center text-slate-500">
          <p className="text-3xl font-bold text-slate-800 mb-2">{formatMoney(wallets.LRD, "LRD")}</p>
          <p>Recent LRD wallet activity goes here.</p>
        </div>
      </Modal>

      {/* 3. Prospeva USD Wallet Modal */}
      <Modal
        isOpen={activeModal === "usdWallet"}
        onClose={() => setActiveModal(null)}
        title="Prospeva USD Wallet"
        subtitle="Available balance details"
      >
        <div className="py-6 text-center text-slate-500">
          <p className="text-3xl font-bold text-slate-800 mb-2">{formatMoney(wallets.USD, "USD")}</p>
          <p>Recent USD wallet activity goes here.</p>
        </div>
      </Modal>

      {/* 4. Partner Bank Modal */}
      <Modal
        isOpen={activeModal === "partnerBank"}
        onClose={() => setActiveModal(null)}
        title={bank.bankName || "Partner Bank"}
        subtitle="Bank account details"
      >
        <div className="py-6 text-center text-slate-500">
          <p className="text-3xl font-bold text-slate-800 mb-2">{formatMoney(bank.balanceUSD, "USD")}</p>
          <p>Account ending in {bank.maskedAccountNumber}</p>
        </div>
      </Modal>

      {/* 5. Mobile Money Settlement Modal */}
      <Modal
        isOpen={activeModal === "mobileMoney"}
        onClose={() => setActiveModal(null)}
        title="Mobile Money Settlement"
        subtitle="Settlement account details"
      >
        <div className="py-6 text-center text-slate-500">
          <p className="text-3xl font-bold text-slate-800 mb-2">{formatMoney(mm.balanceLRD, "LRD")}</p>
          <p className="text-amber-600 mb-4">{formatMoney(mm.pendingLRD, "LRD")} pending</p>
          <p>Recent mobile money settlements go here.</p>
        </div>
      </Modal>

    </div>
  );
};

export default FinancialOperationsView;