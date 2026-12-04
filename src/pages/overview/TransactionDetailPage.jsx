import React from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import Skeleton from "react-loading-skeleton";
import { useOverview } from "../../features/dashboard/hooks/useOverview";

const STATUS_STYLES = {
  Settled: "text-green-700 bg-green-50 border border-green-100",
  Pending: "text-amber-700 bg-amber-50 border border-amber-100",
  Failed: "text-red-700 bg-red-50 border border-red-100",
  Refunded: "text-slate-700 bg-slate-100 border border-slate-200",
};

const formatDate = (iso) =>
  iso
    ? new Date(iso).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" })
    : "—";

const Row = ({ label, value, mono = false }) => (
  <div className="flex items-start justify-between gap-4 py-3 border-b border-slate-100 last:border-0">
    <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">{label}</span>
    <span className={`text-sm text-slate-800 text-right ${mono ? "font-mono" : ""}`}>{value}</span>
  </div>
);

const Card = ({ title, children }) => (
  <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-5 mb-5">
    <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-3">{title}</p>
    {children}
  </div>
);

const TransactionDetailPage = () => {
  const { reference } = useParams();
  const navigate = useNavigate();
  const { data, loading, error, refetch } = useOverview();

  const transactions = data?.recentTransactions || [];
  const tx = transactions.find((t) => t.reference === reference);

  if (loading) {
    return (
      <div className="max-w-[900px] mx-auto pb-16">
        <Skeleton width={140} height={14} style={{ marginBottom: 16 }} />
        <Skeleton height={140} borderRadius={12} style={{ marginBottom: 20 }} />
        <Skeleton height={240} borderRadius={12} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-[900px] mx-auto py-16 text-center">
        <p className="text-slate-700 mb-2">Couldn't load transaction.</p>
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

  if (!tx) {
    return (
      <div className="max-w-[900px] mx-auto py-16 text-center">
        <p className="text-slate-700 mb-2">Transaction not found.</p>
        <p className="text-sm text-slate-500 mb-6">Reference: {reference}</p>
        <Link
          to="/transactions"
          className="px-4 py-2 bg-[#0a4bcc] text-white rounded-lg text-sm font-medium"
        >
          Back to transactions
        </Link>
      </div>
    );
  }

  const statusClass = STATUS_STYLES[tx.status] || "text-slate-700 bg-slate-100 border border-slate-200";
  const fees = (tx.routing?.prosperaFee || 0) + (tx.routing?.partnerFee || 0);
  const sign = tx.direction === "Credit" ? "+" : "-";

  return (
    <div className="max-w-[900px] mx-auto pb-16">
      {/* Back link */}
      <Link
        to="/transactions"
        className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-[#0a4bcc] mb-6"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
        </svg>
        Back to transactions
      </Link>

      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-1">
          <h1 className="text-2xl font-normal text-slate-800">Transaction {tx.reference}</h1>
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-md ${statusClass}`}>
            {tx.status}
          </span>
        </div>
        <p className="text-sm text-slate-500">{tx.description}</p>
      </div>

      {/* Amount card */}
      <div className="rounded-xl bg-gradient-to-br from-slate-50 to-white border border-slate-200 p-6 mb-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
            {tx.direction}
          </span>
          <span className="text-xs text-slate-400">{formatDate(tx.createdAt)}</span>
        </div>
        <p className="text-4xl font-semibold text-slate-800">
          {sign}
          {Number(tx.amount).toFixed(2)} {tx.currency}
        </p>
      </div>

      {/* Counterparty */}
      <Card title="Counterparty">
        <Row label="Name" value={tx.counterpartyName || "—"} />
        <Row label="Type" value={tx.counterpartyType || "—"} />
      </Card>

      {/* Transaction */}
      <Card title="Transaction">
        <Row label="Reference" value={tx.reference} mono />
        <Row label="ID" value={tx._id} mono />
        <Row label="Method" value={tx.method} />
        <Row label="Direction" value={tx.direction} />
        <Row label="Currency" value={tx.currency} />
        <Row label="Amount" value={Number(tx.amount).toFixed(2)} mono />
      </Card>

      {/* Routing & fees */}
      <Card title="Routing & fees">
        <Row label="Prospeva fee" value={Number(tx.routing?.prosperaFee || 0).toFixed(2)} mono />
        <Row label="Partner fee" value={Number(tx.routing?.partnerFee || 0).toFixed(2)} mono />
        <Row label="Total fees" value={Number(fees).toFixed(2)} mono />
      </Card>

      {/* Actions */}
      <div className="flex justify-end gap-2 mt-6">
        <button
          onClick={() => navigate("/transactions")}
          className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50"
        >
          Back to list
        </button>
        <button
          onClick={() => navigate("/overview")}
          className="px-4 py-2 bg-[#0a4bcc] text-white rounded-lg text-sm font-medium hover:bg-[#093ea8]"
        >
          Go to overview
        </button>
      </div>
    </div>
  );
};

export default TransactionDetailPage;