import React from "react";
import Modal from "../../components/UI/Modal";

const Row = ({ label, value, mono = false }) => (
  <div className="flex items-start justify-between gap-4 py-2.5 border-b border-slate-100 last:border-0">
    <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">{label}</span>
    <span className={`text-sm text-slate-800 text-right ${mono ? "font-mono" : ""}`}>{value}</span>
  </div>
);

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

const TransactionDetailModal = ({ isOpen, onClose, transaction }) => {
  if (!transaction) return null;
  const tx = transaction;
  const statusClass = STATUS_STYLES[tx.status] || "text-slate-700 bg-slate-100 border border-slate-200";
  const fees = (tx.routing?.prosperaFee || 0) + (tx.routing?.partnerFee || 0);
  const sign = tx.direction === "Credit" ? "+" : "-";

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Transaction ${tx.reference}`}
      subtitle={tx.description}
      maxWidth="max-w-xl"
    >
      {/* Amount header */}
      <div className="rounded-xl bg-slate-50 border border-slate-200 p-5 mb-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
            {tx.direction}
          </span>
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-md ${statusClass}`}>
            {tx.status}
          </span>
        </div>
        <p className="text-3xl font-semibold text-slate-800">
          {sign}{Number(tx.amount).toFixed(2)} {tx.currency}
        </p>
        <p className="text-xs text-slate-500 mt-1">{formatDate(tx.createdAt)}</p>
      </div>

      {/* Counterparty */}
      <div className="mb-4">
        <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-2">
          Counterparty
        </p>
        <Row label="Name" value={tx.counterpartyName || "—"} />
        <Row label="Type" value={tx.counterpartyType || "—"} />
      </div>

      {/* Transaction */}
      <div className="mb-4">
        <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-2">
          Transaction
        </p>
        <Row label="Reference" value={tx.reference} mono />
        <Row label="ID" value={tx._id} mono />
        <Row label="Method" value={tx.method} />
        <Row label="Currency" value={tx.currency} />
        <Row label="Amount" value={Number(tx.amount).toFixed(2)} mono />
      </div>

      {/* Routing & fees */}
      <div className="mb-2">
        <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-2">
          Routing & fees
        </p>
        <Row label="Prospeva fee" value={Number(tx.routing?.prosperaFee || 0).toFixed(2)} mono />
        <Row label="Partner fee" value={Number(tx.routing?.partnerFee || 0).toFixed(2)} mono />
        <Row label="Total fees" value={Number(fees).toFixed(2)} mono />
      </div>

      <div className="flex justify-end gap-2 mt-6 pt-4 border-t border-slate-200">
        <button
          onClick={onClose}
          className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50"
        >
          Close
        </button>
      </div>
    </Modal>
  );
};

export default TransactionDetailModal;