// src/features/payments/PaymentsBillingView.jsx
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Skeleton from "react-loading-skeleton";
import ModuleSearch from "../../components/shared/ModuleSearch";
import InlineError from "../../components/UI/InlineError";
import { fetchInvoices, fetchInvoiceStats } from "../payments/billing/billingSlice";
import { selectInvoices, selectInvoiceStats } from "../payments/billing/billingSelectors";
import { formatMoney, formatDate, statusBadge } from "../payments//billing/billingFormatters";
import CreateInvoiceModal from "../payments/billing/CreateInvoiceModal";
import SendInvoiceModal from "./billing/SendInvoiceModal";
import InvoiceDetailModal from "./billing/InvoiceDetailModal";
import BillingSettingsModal from "./billing/BillingSettingsModal";
const PaymentsBillingView = () => {
  const dispatch = useDispatch();
  const invoices = useSelector(selectInvoices);
  const stats = useSelector(selectInvoiceStats);
  const [createOpen, setCreateOpen] = useState(false);
  const [sendOpen, setSendOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [selectedInvoiceId, setSelectedInvoiceId] = useState(null);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [status, setStatus] = useState("");

  // 1. Debounce search input
  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search.trim()), 350);
    return () => clearTimeout(t);
  }, [search]);

  // 2. Fetch invoices when search or status changes
  useEffect(() => {
    dispatch(fetchInvoices({ search: debouncedSearch, status, page: 1, limit: 50 }));
  }, [dispatch, debouncedSearch, status]);

  // 3. Fetch stats on mount
  useEffect(() => {
    if (stats.status === "idle") dispatch(fetchInvoiceStats());
  }, [dispatch, stats.status]);

  const docs = invoices.data?.docs || [];
  const totalDocs = invoices.data?.totalDocs ?? docs.length;
  const loadingList = invoices.status === "pending" && !invoices.data;

  return (
    <div className="max-w-[1400px] mx-auto pb-16">
      <ModuleSearch />

      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">
            Invoice & Billing Engine
          </p>
          <h1 className="text-3xl font-normal text-slate-800 mb-2">Sales invoices</h1>
          <p className="text-sm text-slate-500 max-w-2xl">
            Create, schedule and collect merchant payments with LRD or USD settlement.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setSettingsOpen(true)}
            className="px-4 py-2.5 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Billing settings
          </button>
          <button
            onClick={() => setSendOpen(true)}
            className="px-4 py-2.5 border border-[#0a4bcc] rounded-lg text-sm font-medium text-[#0a4bcc] hover:bg-blue-50"
          >
            Send invoice
          </button>
          <button
            onClick={() => setCreateOpen(true)}
            className="flex items-center gap-2 bg-[#0a4bcc] hover:bg-[#083da8] text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors shrink-0 shadow-sm"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
            </svg>
            Create invoice
          </button>
        </div>
      </div>

      {/* Feature Banner (Static) */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm mb-6 flex flex-col md:flex-row justify-between divide-y md:divide-y-0 md:divide-x divide-slate-100">
        <div className="flex items-start gap-4 pb-4 md:pb-0 md:pr-8 flex-1">
          <svg className="w-6 h-6 text-[#0a4bcc] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <div>
            <h3 className="text-sm font-semibold text-slate-800">Recurring billing</h3>
            <p className="text-xs text-slate-500 mt-1">Automatically issue the next approved request</p>
          </div>
        </div>
        <div className="flex items-start gap-4 py-4 md:py-0 md:px-8 flex-1">
          <svg className="w-6 h-6 text-[#0a4bcc] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
          </svg>
          <div>
            <h3 className="text-sm font-semibold text-slate-800">Partial payments</h3>
            <p className="text-xs text-slate-500 mt-1">Accept approved instalments against a balance</p>
          </div>
        </div>
        <div className="flex items-start gap-4 pt-4 md:pt-0 md:pl-8 flex-1">
          <svg className="w-6 h-6 text-[#0a4bcc] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          <div>
            <h3 className="text-sm font-semibold text-slate-800">SMS reminders</h3>
            <p className="text-xs text-slate-500 mt-1">Send before due date and after missed payment</p>
          </div>
        </div>
      </div>

      {/* Invoices List Card */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 mb-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">
              Receivables
            </p>
            <h2 className="text-xl font-normal text-slate-800">
              Invoices and schedules
              {!loadingList && <span className="text-sm text-slate-500 font-normal ml-2">({totalDocs})</span>}
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="Search invoice or payer…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-[#0a4bcc]"
            />
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="border border-slate-200 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 focus:outline-none"
            >
              <option value="">All</option>
              <option value="Open">Open</option>
              <option value="Paid">Paid</option>
              <option value="Overdue">Overdue</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        {/* Error State */}
        {invoices.status === "rejected" && docs.length === 0 ? (
          <InlineError
            message={invoices.error?.message}
            onRetry={() => dispatch(fetchInvoices({ search: debouncedSearch, status }))}
          />
        ) : loadingList ? (
          /* Skeleton Loading State */
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex items-center justify-between py-4">
                <div className="flex items-center gap-4">
                  <Skeleton width={40} height={40} borderRadius={8} />
                  <div>
                    <Skeleton width={160} height={14} style={{ marginBottom: 6 }} />
                    <Skeleton width={120} height={12} />
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <Skeleton width={90} height={14} />
                  <Skeleton width={80} height={24} borderRadius={6} />
                </div>
              </div>
            ))}
          </div>
        ) : docs.length === 0 ? (
          /* Empty State */
          <div className="py-12 text-center text-sm text-slate-500">
            {debouncedSearch || status ? "No invoices match your filters." : "No invoices yet."}
          </div>
        ) : (
          /* Real Data Rows */
          <div className="divide-y divide-slate-100">
            {docs.map((inv) => (
              <div
                key={inv._id}
                onClick={() => setSelectedInvoiceId(inv._id)}
                className="flex items-center justify-between py-4 hover:bg-slate-50 transition-colors cursor-pointer group px-2 rounded-lg"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-blue-50 text-[#0a4bcc] rounded-lg flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-400 font-mono">{inv.invoiceNumber}</span>
                      <span className="text-sm font-semibold text-slate-800">{inv.payerName}</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {/* API provides the dynamic dueLabel, e.g. "Overdue 83 days" */}
                      {inv.dueLabel || `Due ${formatDate(inv.dueDate)}`}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <span className="text-sm font-medium text-slate-700">
                    {formatMoney(inv.amount, inv.currency)}
                  </span>
                  <span className={`px-2.5 py-1 text-[11px] font-bold rounded-md border ${statusBadge(inv.status)} w-20 text-center`}>
                    {inv.status}
                  </span>
                  <svg className="w-4 h-4 text-slate-300 group-hover:text-[#0a4bcc]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Stats Row */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm grid grid-cols-2 md:grid-cols-4 gap-4 divide-x divide-slate-100">
        <div className="px-4">
          <p className="text-xs text-slate-500 mb-2">Outstanding</p>
          {stats.status === "pending" && !stats.data ? (
            <Skeleton width={100} height={22} />
          ) : (
            <p className="text-xl font-bold text-slate-800">
              {formatMoney(stats.data?.outstandingLrd, "LRD")}
            </p>
          )}
        </div>
        <div className="px-4">
          <p className="text-xs text-slate-500 mb-2">Collected this month</p>
          {stats.status === "pending" && !stats.data ? (
            <Skeleton width={80} height={22} />
          ) : (
            <p className="text-xl font-bold text-slate-800">
              {stats.data?.collectedThisMonthPercent ?? 0}%
            </p>
          )}
        </div>
        <div className="px-4">
          <p className="text-xs text-slate-500 mb-2">Overdue</p>
          {stats.status === "pending" && !stats.data ? (
            <Skeleton width={100} height={22} />
          ) : (
            <p className="text-xl font-bold text-red-600">
              {formatMoney(stats.data?.overdueLrd, "LRD")}
            </p>
          )}
        </div>
        <div className="px-4">
          <p className="text-xs text-slate-500 mb-2">Next automated run</p>
          {stats.status === "pending" && !stats.data ? (
            <Skeleton width={120} height={22} />
          ) : (
            <p className="text-xl font-bold text-slate-800">
              {stats.data?.nextAutomatedRun === "Not scheduled"
                ? "Not scheduled"
                : `${formatDate(stats.data?.nextAutomatedRunAt)} · 8:00 AM`}
            </p>
          )}
        </div>
      </div>

      {/* Non-blocking warning if stats fetch failed but we still have data */}
      {stats.status === "rejected" && (
        <div className="mt-3">
          <InlineError
            message={`Stats unavailable: ${stats.error?.message}`}
            onRetry={() => dispatch(fetchInvoiceStats())}
            compact
          />
        </div>
      )}
      <CreateInvoiceModal open={createOpen} onClose={() => setCreateOpen(false)} />
      <SendInvoiceModal open={sendOpen} onClose={() => setSendOpen(false)} />
      <BillingSettingsModal open={settingsOpen} onClose={() => setSettingsOpen(false)} />
      <InvoiceDetailModal invoiceId={selectedInvoiceId} onClose={() => setSelectedInvoiceId(null)} />
    </div>
  );
};

export default PaymentsBillingView;