import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Skeleton from "react-loading-skeleton";
import { clearTransaction, fetchTransaction } from "../../features/transactions/transactionsSlice";

const Row = ({ label, value, mono = false }) => (
  <div className="flex items-start justify-between gap-4 py-3 border-b border-slate-100 last:border-0">
    <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">{label}</span>
    <span className={`text-sm text-slate-800 text-right ${mono ? "font-mono" : ""}`}>{value ?? "—"}</span>
  </div>
);

const Card = ({ title, children }) => (
  <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-5 mb-5">
    <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-3">{title}</p>
    {children}
  </div>
);

const TransactionDetailPage = () => {
  const { transactionId } = useParams();
  const dispatch = useDispatch();
  const detail = useSelector((state) => state.transactions.detail);

  useEffect(() => {
    dispatch(fetchTransaction(transactionId));
    return () => dispatch(clearTransaction());
  }, [dispatch, transactionId]);

  if (detail.status === "pending" || detail.status === "idle") {
    return (
      <div className="max-w-[900px] mx-auto pb-16">
        <Skeleton width={140} height={14} style={{ marginBottom: 16 }} />
        <Skeleton height={140} borderRadius={12} style={{ marginBottom: 20 }} />
        <Skeleton height={240} borderRadius={12} />
      </div>
    );
  }

  if (detail.status === "rejected") {
    return (
      <div className="max-w-[900px] mx-auto py-16 text-center">
        <p className="text-slate-700 mb-2">Couldn’t load transaction.</p>
        <p role="alert" className="text-sm text-red-600 mb-6">{detail.error?.message}</p>
        <button onClick={() => dispatch(fetchTransaction(transactionId))} className="px-4 py-2 bg-[#0a4bcc] text-white rounded-lg text-sm font-medium">Retry</button>
      </div>
    );
  }

  const tx = detail.data;
  if (!tx) return null;
  const fees = Number(tx.routing?.prosperaFee || 0) + Number(tx.routing?.partnerFee || 0);
  const sign = tx.direction === "Credit" ? "+" : "-";

  return (
    <div className="max-w-[900px] mx-auto pb-16">
      <Link to="/overview/transactions" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-[#0a4bcc] mb-6">← Back to transactions</Link>
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-1">
          <h1 className="text-2xl font-normal text-slate-800">Transaction {tx.reference}</h1>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-md text-slate-700 bg-slate-100">{tx.status}</span>
        </div>
        <p className="text-sm text-slate-500">{tx.description}</p>
      </div>
      <div className="rounded-xl bg-gradient-to-br from-slate-50 to-white border border-slate-200 p-6 mb-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">{tx.direction}</span>
          <span className="text-xs text-slate-400">{tx.createdAt ? new Date(tx.createdAt).toLocaleString() : "—"}</span>
        </div>
        <p className="text-4xl font-semibold text-slate-800">{sign}{Number(tx.amount).toFixed(2)} {tx.currency}</p>
      </div>
      <Card title="Counterparty">
        <Row label="Name" value={tx.name || tx.counterpartyName} />
        <Row label="Type" value={tx.counterpartyType} />
      </Card>
      <Card title="Transaction">
        <Row label="Reference" value={tx.reference} mono />
        <Row label="ID" value={tx.id || tx._id || transactionId} mono />
        <Row label="Method" value={tx.method} />
        <Row label="Direction" value={tx.direction} />
        <Row label="Currency" value={tx.currency} />
        <Row label="Amount" value={Number(tx.amount).toFixed(2)} mono />
      </Card>
      <Card title="Routing & fees">
        <Row label="Prospeva fee" value={Number(tx.routing?.prosperaFee || 0).toFixed(2)} mono />
        <Row label="Partner fee" value={Number(tx.routing?.partnerFee || 0).toFixed(2)} mono />
        <Row label="Total fees" value={fees.toFixed(2)} mono />
      </Card>
    </div>
  );
};

export default TransactionDetailPage;
