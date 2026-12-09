import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Skeleton from "react-loading-skeleton";
import toast from "react-hot-toast";
import ModuleSearch from "../../components/shared/ModuleSearch";
import { exportTransactions, fetchTransactions } from "./transactionsSlice";

const STATUSES = ["All", "Pending", "Settled", "Failed", "Refunded"];

const TransactionsView = () => {
  const dispatch = useDispatch();
  const list = useSelector((state) => state.transactions.list);
  const exportStatus = useSelector((state) => state.transactions.exportStatus);
  const exportError = useSelector((state) => state.transactions.exportError);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      dispatch(fetchTransactions({ search, status, sort: "date", page, limit }));
    }, search ? 300 : 0);
    return () => window.clearTimeout(timer);
  }, [dispatch, search, status, page, limit]);

  const data = list.data || {};
  const transactions = data.docs || [];
  const totalPages = data.totalPages || 1;

  const handleExport = async () => {
    try {
      await dispatch(exportTransactions(status)).unwrap();
      toast.success("Transactions CSV downloaded.");
    } catch (error) {
      toast.error(error?.message || "Unable to export transactions.");
    }
  };

  return (
    <div className="max-w-[1400px] mx-auto pb-16">
      <ModuleSearch />
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Activity</p>
          <h1 className="text-3xl font-normal text-slate-800 mb-2">Transactions</h1>
          <p className="text-sm text-slate-500">Search, filter, inspect, and export your transaction history.</p>
        </div>
        <button
          onClick={handleExport}
          disabled={exportStatus === "pending"}
          className="px-4 py-2.5 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
        >
          {exportStatus === "pending" ? "Preparing export..." : "Export CSV"}
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-5 md:p-6">
        <div className="flex flex-col md:flex-row gap-3 mb-5">
          <input
            type="search"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(1);
            }}
            placeholder="Search reference, name or description"
            className="flex-1 px-3 py-2.5 border border-slate-300 rounded-lg text-sm"
          />
          <select value={status} onChange={(event) => { setStatus(event.target.value); setPage(1); }} className="px-3 py-2.5 border border-slate-300 rounded-lg text-sm bg-white">
            {STATUSES.map((item) => <option key={item} value={item}>{item === "All" ? "All statuses" : item}</option>)}
          </select>
          <select value={limit} onChange={(event) => { setLimit(Number(event.target.value)); setPage(1); }} className="px-3 py-2.5 border border-slate-300 rounded-lg text-sm bg-white" aria-label="Rows per page">
            {[5, 10, 20, 50].map((size) => <option key={size} value={size}>{size} rows</option>)}
          </select>
        </div>

        {exportError && <p role="alert" className="text-sm text-red-600 mb-4">{exportError.message}</p>}
        {list.status === "rejected" && (
          <div className="flex items-center justify-between gap-4 py-8">
            <p role="alert" className="text-sm text-red-600">{list.error?.message || "Unable to load transactions."}</p>
            <button onClick={() => dispatch(fetchTransactions({ search, status, sort: "date", page, limit }))} className="px-4 py-2 bg-[#0a4bcc] text-white rounded-lg text-sm">Retry</button>
          </div>
        )}
        {list.status === "pending" && !list.data ? (
          <div className="space-y-3">{[0, 1, 2, 3, 4].map((item) => <Skeleton key={item} height={48} />)}</div>
        ) : list.status !== "rejected" && transactions.length === 0 ? (
          <p className="py-12 text-center text-sm text-slate-500">No transactions found.</p>
        ) : list.status !== "rejected" ? (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="p-3 font-semibold">Reference</th>
                    <th className="p-3 font-semibold">Name</th>
                    <th className="p-3 font-semibold">Description</th>
                    <th className="p-3 font-semibold">Direction</th>
                    <th className="p-3 font-semibold">Amount</th>
                    <th className="p-3 font-semibold">Method</th>
                    <th className="p-3 font-semibold">Status</th>
                    <th className="p-3 font-semibold">Date</th>
                    <th className="p-3 font-semibold"></th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((transaction) => (
                    <tr key={transaction.id || transaction._id || transaction.reference} className="border-t border-slate-100 hover:bg-slate-50">
                      <td className="p-3 text-sm font-mono text-slate-700">{transaction.reference}</td>
                      <td className="p-3 text-sm text-slate-700">{transaction.name || transaction.counterpartyName || "—"}</td>
                      <td className="p-3 text-sm text-slate-500">{transaction.description || "—"}</td>
                      <td className="p-3 text-sm text-slate-600">{transaction.direction}</td>
                      <td className="p-3 text-sm font-medium text-slate-800">{Number(transaction.amount).toLocaleString(undefined, { minimumFractionDigits: 2 })} {transaction.currency}</td>
                      <td className="p-3 text-sm text-slate-600">{transaction.method}</td>
                      <td className="p-3"><span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-slate-100 text-slate-700">{transaction.status}</span></td>
                      <td className="p-3 text-xs text-slate-500 whitespace-nowrap">{transaction.createdAt ? new Date(transaction.createdAt).toLocaleDateString() : "—"}</td>
                      <td className="p-3"><Link to={`/overview/transactions/${transaction.id || transaction._id}`} className="text-sm text-[#0a4bcc] hover:underline">View</Link></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-5 text-sm text-slate-500">
              <span>{data.totalDocs ?? transactions.length} transactions</span>
              <div className="flex items-center gap-3">
                <button disabled={page <= 1 || list.status === "pending"} onClick={() => setPage((current) => current - 1)} className="px-3 py-1.5 border border-slate-200 rounded disabled:opacity-40">Previous</button>
                <span>Page {data.page || page} of {totalPages}</span>
                <button disabled={page >= totalPages || list.status === "pending"} onClick={() => setPage((current) => current + 1)} className="px-3 py-1.5 border border-slate-200 rounded disabled:opacity-40">Next</button>
              </div>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
};

export default TransactionsView;
