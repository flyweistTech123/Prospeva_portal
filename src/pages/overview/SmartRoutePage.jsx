// src/features/smartRoute/SmartRoutePage.jsx
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Skeleton from "react-loading-skeleton";
import { useSmartRoute } from "../../features/dashboard/hooks/useSmartRoute";
import { quoteSmartRoute } from "../../features/financials/financialsSlice";

const STATUS_STYLES = {
  READY: "bg-green-100 text-green-700",
  PREVIEW: "bg-blue-100 text-blue-700",
  PENDING: "bg-amber-100 text-amber-700",
  OFFLINE: "bg-slate-200 text-slate-600",
};

const AVAILABILITY_STYLES = {
  "Integration pending": "bg-slate-100 text-slate-600",
  "Certification required": "bg-amber-50 text-amber-700",
  "Not configured": "bg-slate-100 text-slate-500",
};

const SmartRoutePage = () => {
  const dispatch = useDispatch();
  const quoteState = useSelector((state) => state.financials.smartRouteQuote);
  const { data, loading, error, refetch } = useSmartRoute();
  const [amount, setAmount] = useState("");
  const [currency, setCurrency] = useState("USD");

  if (loading) {
    return (
      <div className="max-w-[1000px] mx-auto pb-16">
        <Skeleton width={120} height={14} style={{ marginBottom: 16 }} />
        <Skeleton height={60} style={{ marginBottom: 24 }} />
        <Skeleton height={280} borderRadius={12} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-[1000px] mx-auto py-16 text-center">
        <p className="text-slate-700 mb-2">Couldn't load routing details.</p>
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

  if (!data) return null;

  const statusClass = STATUS_STYLES[data.status] || STATUS_STYLES.OFFLINE;
  const rails = data.rails || [];

  return (
    <div className="max-w-[1000px] mx-auto pb-16">
      {/* Back link */}
      <Link
        to="/overview"
        className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-[#0a4bcc] mb-6"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
        </svg>
        Back to dashboard
      </Link>

      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-[#f0f5ff] text-[#0a4bcc] rounded-xl flex items-center justify-center shrink-0">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-2xl font-normal text-slate-800">{data.label}</h1>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${statusClass}`}>
                {data.status}
              </span>
            </div>
            <p className="text-sm text-slate-500">{data.note}</p>
          </div>
        </div>
      </div>

      {/* Quote contents */}
      {data.quoteContents?.length > 0 && (
        <div className="mb-6">
          <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-2">
            Every quote includes
          </p>
          <div className="flex flex-wrap gap-2">
            {data.quoteContents.map((item) => (
              <span
                key={item}
                className="text-xs font-medium bg-slate-50 border border-slate-200 text-slate-600 px-3 py-1.5 rounded-md"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      )}

      <form
        onSubmit={(event) => {
          event.preventDefault();
          dispatch(quoteSmartRoute({ amount: Number(amount), currency }));
        }}
        className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 mb-6"
      >
        <div className="flex flex-col md:flex-row md:items-end gap-3">
          <label className="flex-1 text-sm font-medium text-slate-700">
            Transfer amount
            <input
              type="number"
              min="0.01"
              step="0.01"
              required
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              className="mt-1 block w-full px-3 py-2.5 border border-slate-300 rounded-lg"
              placeholder="1000.00"
            />
          </label>
          <label className="text-sm font-medium text-slate-700">
            Currency
            <select
              value={currency}
              onChange={(event) => setCurrency(event.target.value)}
              className="mt-1 block w-full md:w-32 px-3 py-2.5 border border-slate-300 rounded-lg bg-white"
            >
              <option value="USD">USD</option>
              <option value="LRD">LRD</option>
            </select>
          </label>
          <button
            type="submit"
            disabled={quoteState.status === "pending" || !Number.isFinite(Number(amount)) || Number(amount) <= 0}
            className="px-5 py-2.5 bg-[#0a4bcc] text-white rounded-lg text-sm font-medium disabled:opacity-50"
          >
            {quoteState.status === "pending" ? "Calculating..." : "Compare routes"}
          </button>
        </div>
        {quoteState.error && <p role="alert" className="text-sm text-red-600 mt-3">{quoteState.error.message}</p>}
      </form>

      {quoteState.data && (
        <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden mb-6">
          <div className="p-5 border-b border-slate-200">
            <h2 className="text-lg font-semibold text-slate-800">Indicative route quotes</h2>
            <p className="text-sm text-amber-700 mt-1">{quoteState.data.notice}</p>
            <p className="text-xs text-slate-500 mt-1">Valid for {quoteState.data.validForSeconds} seconds. Quotes do not initiate a transfer.</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="p-3">Route</th>
                  <th className="p-3">Fee</th>
                  <th className="p-3">Recipient gets</th>
                  <th className="p-3">Settlement</th>
                  <th className="p-3">Availability</th>
                </tr>
              </thead>
              <tbody>
                {(quoteState.data.quotes || []).map((quote) => (
                  <tr key={quote.quoteId} className="border-t border-slate-100">
                    <td className="p-3 text-sm font-medium text-slate-800">
                      {quote.rail}{quote.recommended && <span className="ml-2 text-[10px] text-green-700 bg-green-50 px-2 py-1 rounded">Recommended</span>}
                    </td>
                    <td className="p-3 text-sm text-slate-700">{quote.totalFee.toFixed(2)} {quote.currency}</td>
                    <td className="p-3 text-sm text-slate-700">{quote.recipientAmount.toFixed(2)} {quote.currency}</td>
                    <td className="p-3 text-sm text-slate-600">{quote.settlementEstimate}</td>
                    <td className="p-3 text-xs text-slate-600">{quote.availability}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Rails table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-[11px] uppercase tracking-widest text-slate-500 bg-slate-50">
                <th className="p-4 font-semibold">Rail</th>
                <th className="p-4 font-semibold">Fee</th>
                <th className="p-4 font-semibold">Settlement</th>
                <th className="p-4 font-semibold">Availability</th>
              </tr>
            </thead>
            <tbody>
              {rails.length === 0 ? (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-sm text-slate-500">
                    No rails configured yet.
                  </td>
                </tr>
              ) : (
                rails.map((rail) => {
                  const availClass =
                    AVAILABILITY_STYLES[rail.availability] || "bg-slate-100 text-slate-600";
                  return (
                    <tr
                      key={rail.key}
                      className="border-b border-slate-100 last:border-0 hover:bg-slate-50"
                    >
                      <td className="p-4 text-sm font-medium text-slate-800">{rail.label}</td>
                      <td className="p-4 text-sm text-slate-700 font-mono">{rail.feePercent}%</td>
                      <td className="p-4 text-sm text-slate-600">{rail.settlementEstimate}</td>
                      <td className="p-4">
                        <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-md ${availClass}`}>
                          {rail.availability}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-[11px] text-slate-500 mt-4">
        Preview only — no external rail is active. Fees shown are indicative; production quotes will
        include the full breakdown listed above.
      </p>
    </div>
  );
};

export default SmartRoutePage;