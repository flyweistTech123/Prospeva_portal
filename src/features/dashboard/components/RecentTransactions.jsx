import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Skeleton from "react-loading-skeleton";
import TransactionDetailModal from "../../transactions/TransactionDetailModal";
import { exportTransactions } from "../../transactions/transactionsSlice";

const STATUS_STYLES = {
  Settled: "text-green-600 bg-green-50",
  Pending: "text-amber-600 bg-amber-50",
  Failed: "text-red-600 bg-red-50",
  Refunded: "text-slate-600 bg-slate-100",
};

const RecentTransactions = ({ transactions = [], loading }) => {
  const dispatch = useDispatch();
  const exportStatus = useSelector((state) => state.transactions.exportStatus);
  const exportError = useSelector((state) => state.transactions.exportError);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [active, setActive] = useState(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return transactions.filter((tx) => {
      const matchesSearch =
        !q ||
        tx.counterpartyName?.toLowerCase().includes(q) ||
        tx.description?.toLowerCase().includes(q) ||
        tx.reference?.toLowerCase().includes(q);
      const matchesStatus = status === "All" || tx.status === status;
      return matchesSearch && matchesStatus;
    });
  }, [transactions, search, status]);

  if (loading) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 h-full">
        <div className="flex justify-between items-center mb-6">
          <div>
            <Skeleton width={70} height={12} style={{ marginBottom: 8 }} />
            <Skeleton width={200} height={28} />
          </div>
          <Skeleton width={60} height={14} />
        </div>
        <div className="flex flex-wrap gap-3 mb-6">
          <Skeleton width={180} height={36} borderRadius={8} />
          <Skeleton width={130} height={36} borderRadius={8} />
          <Skeleton width={130} height={36} borderRadius={8} />
        </div>
        <div className="space-y-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-4">
              <Skeleton width={16} height={16} />
              <Skeleton containerClassName="flex-1" height={14} />
              <Skeleton width={140} height={14} />
              <Skeleton width={80} height={14} />
              <Skeleton width={80} height={22} borderRadius={6} />
              <Skeleton width={36} height={14} />
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between mt-6">
          <Skeleton width={180} height={14} />
          <Skeleton width={180} height={28} />
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 h-full">
        <div className="flex justify-between items-center mb-6">
          <div>
            <p className="text-xs font-bold text-green-600 uppercase tracking-widest">
              Activity
            </p>
            <h2 className="text-2xl font-normal text-slate-800">Recent transactions</h2>
          </div>
      
<Link to="/overview/transactions" className="text-sm text-[#0a4bcc] font-medium hover:underline">
  View all transactions →
</Link>
        </div>

        <div className="flex flex-wrap gap-3 mb-6">
          <input
            type="text"
            placeholder="Search records"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-[#0a4bcc]"
          />
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 focus:outline-none"
          >
            <option value="All">Status: All</option>
            <option value="Settled">Settled</option>
            <option value="Pending">Pending</option>
            <option value="Failed">Failed</option>
            <option value="Refunded">Refunded</option>
          </select>
          <button
            onClick={() => dispatch(exportTransactions(status))}
            disabled={exportStatus === "pending"}
            className="px-3 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
          >
            {exportStatus === "pending" ? "Preparing..." : "Export by status"}
          </button>
        </div>
        {exportError && <p role="alert" className="text-sm text-red-600 mb-3">{exportError.message}</p>}

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-sm text-slate-500">
                <th className="p-3 w-10"><input type="checkbox" className="rounded" /></th>
                <th className="p-3 font-semibold">Name</th>
                <th className="p-3 font-semibold">Description</th>
                <th className="p-3 font-semibold">Amount</th>
                <th className="p-3 font-semibold">Status</th>
                <th className="p-3 font-semibold">Details</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-6 text-center text-sm text-slate-500">
                    No matching transactions.
                  </td>
                </tr>
              ) : (
                filtered.map((tx) => {
                  const sign = tx.direction === "Credit" ? "+" : "-";
                  const statusClass = STATUS_STYLES[tx.status] || "text-slate-600 bg-slate-100";
                  return (
                    <tr key={tx._id || tx.reference} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="p-3"><input type="checkbox" className="rounded" /></td>
                      <td className="p-3 text-sm text-slate-700">{tx.counterpartyName}</td>
                      <td className="p-3 text-sm text-slate-500">{tx.description}</td>
                      <td className="p-3 text-sm font-medium text-slate-700">
                        {sign}{Number(tx.amount).toFixed(2)} {tx.currency}
                      </td>
                      <td className="p-3">
                        <span className={`px-2.5 py-1 text-xs font-semibold rounded-md ${statusClass}`}>
                          {tx.status}
                        </span>
                      </td>
                      <td
                        className="p-3 text-sm text-[#0a4bcc] cursor-pointer hover:underline"
                        onClick={() => setActive(tx)}                // 👈 changed
                      >
                        View
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between mt-6 text-sm text-slate-500">
          <p>{filtered.length} matching transaction{filtered.length === 1 ? "" : "s"}</p>
          <div className="flex items-center gap-2">
            <span>Rows</span>
            <select className="border border-slate-200 rounded px-2 py-1"><option>5</option></select>
            <button className="px-3 py-1 border border-slate-200 rounded text-slate-400">Previous</button>
            <span>Page 1 of 1</span>
            <button className="px-3 py-1 border border-slate-200 rounded text-slate-400">Next</button>
          </div>
        </div>
      </div>

      {/* 👇 modal */}
      <TransactionDetailModal
        isOpen={!!active}
        onClose={() => setActive(null)}
        transaction={active}
      />
    </>
  );
};

export default RecentTransactions;