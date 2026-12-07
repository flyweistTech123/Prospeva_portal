import React, { useCallback, useEffect, useMemo, useState } from "react";
import Skeleton from "react-loading-skeleton";
import ModuleSearch from "../../components/shared/ModuleSearch";
import { request } from "../../services/apiClient";

const ReconciliationView = () => {
  const [records, setRecords] = useState([]);
  const [status, setStatus] = useState("pending");
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const loadRecords = useCallback(async () => {
    const response = await request("/vendor/portal/module/reconciliation/records");
    return response.data?.docs || [];
  }, []);

  useEffect(() => {
    let active = true;
    loadRecords()
      .then((items) => {
        if (active) {
          setRecords(items);
          setError("");
          setStatus("fulfilled");
        }
      })
      .catch((requestError) => {
        if (active) {
          setError(requestError.message || "Unable to load reconciliation records.");
          setStatus("rejected");
        }
      });
    return () => { active = false; };
  }, [loadRecords]);

  const refreshRecords = () => {
    setStatus("pending");
    setError("");
    loadRecords()
      .then((items) => {
        setRecords(items);
        setStatus("fulfilled");
      })
      .catch((requestError) => {
        setError(requestError.message || "Unable to load reconciliation records.");
        setStatus("rejected");
      });
  };

  const filteredRecords = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return records;
    return records.filter((record) =>
      `${record.reference} ${record.title} ${record.subtitle} ${record.status}`.toLowerCase().includes(term),
    );
  }, [records, search]);

  const openCount = records.filter((record) => record.status === "Open").length;
  const otherCount = records.length - openCount;

  return (
    <div className="max-w-[1400px] mx-auto pb-16">
      <ModuleSearch />
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Reconciliation Workspace</p>
          <h1 className="text-3xl font-normal text-slate-800 mb-2">Match every movement to the ledger</h1>
          <p className="text-sm text-slate-500 max-w-3xl">Review unmatched reconciliation records for your organization.</p>
        </div>
        <button onClick={refreshRecords} disabled={status === "pending"} className="px-4 py-2 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50">
          {status === "pending" ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        {[
          ["Total records", records.length],
          ["Open exceptions", openCount],
          ["Other statuses", otherCount],
        ].map(([label, value]) => (
          <div key={label} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
            <p className="text-xs text-slate-500">{label}</p>
            {status === "pending" && records.length === 0 ? <Skeleton width={65} height={28} /> : <p className="text-2xl font-semibold text-slate-800 mt-2">{value}</p>}
          </div>
        ))}
      </div>

      <section className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
          <div>
            <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Needs review</p>
            <h2 className="text-xl font-normal text-slate-800">Unmatched and exception items</h2>
          </div>
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search reference, source or issue" className="w-full sm:w-80 px-3 py-2 border border-slate-300 rounded-lg text-sm" />
        </div>

        {error ? (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-6">
            <p role="alert" className="text-sm text-red-600">{error}</p>
            <button onClick={refreshRecords} className="self-start px-4 py-2 bg-[#0a4bcc] text-white rounded-lg text-sm font-medium">Retry</button>
          </div>
        ) : status === "pending" && records.length === 0 ? (
          <div className="space-y-4">{[0, 1, 2].map((item) => <Skeleton key={item} height={68} />)}</div>
        ) : filteredRecords.length === 0 ? (
          <p className="py-12 text-center text-sm text-slate-500">{records.length ? "No records match your search." : "No reconciliation records."}</p>
        ) : (
          <div className="divide-y divide-slate-100">
            {filteredRecords.map((record) => (
              <div key={record._id} className="flex flex-col md:flex-row md:items-center justify-between py-4 gap-4">
                <div className="flex items-start gap-4">
                  <svg className="w-5 h-5 mt-0.5 text-amber-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1"><span className="text-[10px] text-slate-400 font-mono">{record.reference}</span><span className="text-xs text-slate-500">{record.title}</span></div>
                    <p className="text-sm font-semibold text-slate-800">{record.subtitle || "Reconciliation item"}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between md:justify-end gap-6 md:gap-10">
                  <span className="text-sm font-semibold text-slate-800">{record.columns?.amount == null ? "—" : `${Number(record.columns.amount).toLocaleString()} ${record.columns.currency || ""}`}</span>
                  <span className={`text-[11px] font-medium px-2.5 py-1 rounded ${record.status === "Open" ? "text-amber-700 bg-amber-50" : "text-green-700 bg-green-50"}`}>{record.status}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default ReconciliationView;
