import React, { useCallback, useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import Skeleton from "react-loading-skeleton";
import ModuleSearch from "../../components/shared/ModuleSearch";
import {
  actOnReconciliationRecord,
  fetchLedgerTransactions,
  fetchReconciliationException,
  fetchReconciliationExceptions,
  fetchReconciliationImports,
  fetchReconciliationRecords,
  fetchReconciliationSummary,
  importReconciliationStatement,
  matchReconciliationException,
  reopenReconciliationException,
} from "./reconciliationService";

const formatAmount = (amount, currency) =>
  `${Number(amount ?? 0).toLocaleString()}${currency ? ` ${currency}` : ""}`;

const formatDate = (date) =>
  date
    ? new Date(date).toLocaleString("en-US", {
        dateStyle: "medium",
        timeStyle: "short",
      })
    : "—";

const parseCsv = (text) => {
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;

  for (let index = 0; index < text.length; index += 1) {
    const character = text[index];
    if (character === '"' && quoted && text[index + 1] === '"') {
      cell += '"';
      index += 1;
    } else if (character === '"') {
      quoted = !quoted;
    } else if (character === "," && !quoted) {
      row.push(cell.trim());
      cell = "";
    } else if ((character === "\n" || character === "\r") && !quoted) {
      if (character === "\r" && text[index + 1] === "\n") index += 1;
      row.push(cell.trim());
      if (row.some(Boolean)) rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += character;
    }
  }
  if (quoted) throw new Error("The CSV contains an unclosed quoted field.");
  row.push(cell.trim());
  if (row.some(Boolean)) rows.push(row);
  if (rows.length < 2) throw new Error("The CSV must include a header and at least one data row.");

  const headers = rows[0].map((header) => header.trim().toLowerCase());
  const referenceIndex = headers.findIndex((header) =>
    ["reference", "ref", "transactionreference"].includes(header.replace(/[\s_-]/g, "")),
  );
  const amountIndex = headers.indexOf("amount");
  const currencyIndex = headers.indexOf("currency");
  if (referenceIndex < 0 || amountIndex < 0 || currencyIndex < 0) {
    throw new Error("CSV headers must include reference, amount, and currency.");
  }

  return rows.slice(1).map((cells, index) => {
    const amount = Number(cells[amountIndex]);
    const reference = cells[referenceIndex];
    const currency = cells[currencyIndex]?.toUpperCase();
    if (!reference || !Number.isFinite(amount) || !currency) {
      throw new Error(`CSV row ${index + 2} has an invalid reference, amount, or currency.`);
    }
    return { reference, amount, currency };
  });
};

const ReconciliationView = () => {
  const [summary, setSummary] = useState(null);
  const [exceptions, setExceptions] = useState([]);
  const [imports, setImports] = useState([]);
  const [records, setRecords] = useState([]);
  const [statusFilter, setStatusFilter] = useState("Open");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [detail, setDetail] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [ledgerTransactions, setLedgerTransactions] = useState([]);
  const [ledgerLoading, setLedgerLoading] = useState(false);
  const [ledgerError, setLedgerError] = useState("");
  const [selectedTransaction, setSelectedTransaction] = useState("");
  const [acceptVariance, setAcceptVariance] = useState(false);
  const [matchNote, setMatchNote] = useState("");
  const [reopenReason, setReopenReason] = useState("");
  const [actionLoading, setActionLoading] = useState(false);
  const [actionError, setActionError] = useState("");
  const [actionSuccess, setActionSuccess] = useState("");
  const [source, setSource] = useState("Partner bank");
  const [statementFile, setStatementFile] = useState(null);
  const [statementRows, setStatementRows] = useState([]);
  const [importError, setImportError] = useState("");
  const [importLoading, setImportLoading] = useState(false);
  const [importResult, setImportResult] = useState(null);
  const [recordActionId, setRecordActionId] = useState("");
  const [recordActionError, setRecordActionError] = useState("");

  const loadData = useCallback(async (filter = statusFilter) => {
    setLoading(true);
    setError("");
    try {
      const results = await Promise.all([
        fetchReconciliationSummary(),
        fetchReconciliationExceptions(filter),
        fetchReconciliationImports(),
        fetchReconciliationRecords(),
      ]);
      setSummary(results[0]);
      setExceptions(results[1]?.docs || []);
      setImports(results[2]?.docs || []);
      setRecords(results[3]?.docs || []);
    } catch (requestError) {
      setError(requestError.message || "Unable to load reconciliation data.");
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => {
    let active = true;
    Promise.all([
      fetchReconciliationSummary(),
      fetchReconciliationExceptions(statusFilter),
      fetchReconciliationImports(),
      fetchReconciliationRecords(),
    ])
      .then((results) => {
        if (!active) return;
        setSummary(results[0]);
        setExceptions(results[1]?.docs || []);
        setImports(results[2]?.docs || []);
        setRecords(results[3]?.docs || []);
        setLoading(false);
      })
      .catch((requestError) => {
        if (!active) return;
        setError(requestError.message || "Unable to load reconciliation data.");
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [statusFilter]);

  const refresh = async () => {
    try {
      await loadData();
    } catch (requestError) {
      setError(requestError.message || "Unable to load reconciliation data.");
      setLoading(false);
    }
  };

  const visibleExceptions = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return exceptions;
    return exceptions.filter((item) =>
      `${item.reference} ${item.source} ${item.sourceGroup} ${item.issue} ${item.status}`
        .toLowerCase()
        .includes(term),
    );
  }, [exceptions, search]);

  const openException = async (id) => {
    setDetail(null);
    setDetailLoading(true);
    setLedgerTransactions([]);
    setLedgerError("");
    setActionError("");
    setActionSuccess("");
    setSelectedTransaction("");
    setAcceptVariance(false);
    setMatchNote("");
    setReopenReason("");
    try {
      setDetail(await fetchReconciliationException(id));
    } catch (requestError) {
      setActionError(requestError.message || "Unable to load exception details.");
    } finally {
      setDetailLoading(false);
    }
  };

  const loadLedgerTransactions = async () => {
    if (!detail?.currency) return;
    setLedgerLoading(true);
    setLedgerError("");
    try {
      const result = await fetchLedgerTransactions(detail.currency);
      setLedgerTransactions(result?.docs || []);
    } catch (requestError) {
      setLedgerError(requestError.message || "Unable to load ledger transactions.");
    } finally {
      setLedgerLoading(false);
    }
  };

  const handleMatch = async (event) => {
    event.preventDefault();
    if (!detail || !selectedTransaction) return;
    setActionLoading(true);
    setActionError("");
    setActionSuccess("");
    try {
      const updated = await matchReconciliationException(detail.id, {
        transactionReference: selectedTransaction,
        acceptVariance,
        ...(matchNote.trim() ? { note: matchNote.trim() } : {}),
      });
      setDetail(updated);
      setActionSuccess("Matched to the ledger.");
      toast.success("Exception matched to the ledger.");
      await loadData();
    } catch (requestError) {
      const message = requestError.message || "Unable to match this exception.";
      setActionError(message);
      toast.error(message);
    } finally {
      setActionLoading(false);
    }
  };

  const handleReopen = async (event) => {
    event.preventDefault();
    if (!detail || !reopenReason.trim()) return;
    setActionLoading(true);
    setActionError("");
    setActionSuccess("");
    try {
      const updated = await reopenReconciliationException(detail.id, reopenReason.trim());
      setDetail(updated);
      setActionSuccess("Exception reopened.");
      toast.success("Exception reopened.");
      await loadData();
    } catch (requestError) {
      const message = requestError.message || "Unable to reopen this exception.";
      setActionError(message);
      toast.error(message);
    } finally {
      setActionLoading(false);
    }
  };

  const handleRecordMatch = async (record) => {
    setRecordActionId(record._id);
    setRecordActionError("");
    try {
      await actOnReconciliationRecord(record._id, {
        action: "Match",
        newStatus: "Matched",
      });
      toast.success("Reconciliation record marked as matched.");
      await loadData();
    } catch (requestError) {
      const message = requestError.message || "Unable to update this reconciliation record.";
      setRecordActionError(message);
      toast.error(message);
    } finally {
      setRecordActionId("");
    }
  };

  const handleFile = async (file) => {
    setStatementFile(file || null);
    setStatementRows([]);
    setImportResult(null);
    setImportError("");
    if (!file) return;
    try {
      setStatementRows(parseCsv(await file.text()));
    } catch (parseError) {
      setImportError(parseError.message || "Unable to read this CSV file.");
    }
  };

  const handleImport = async (event) => {
    event.preventDefault();
    if (!statementFile || statementRows.length === 0) return;
    setImportLoading(true);
    setImportError("");
    setImportResult(null);
    try {
      const result = await importReconciliationStatement({
        source,
        fileName: statementFile.name,
        rows: statementRows,
      });
      setImportResult(result);
      toast.success(
        result?.message ||
        `Statement imported: ${result.matched ?? 0} matched, ${result.exceptions ?? 0} exceptions.`,
      );
      await loadData();
    } catch (requestError) {
      const message = requestError.message || "Unable to import this statement.";
      setImportError(message);
      toast.error(message);
    } finally {
      setImportLoading(false);
    }
  };

  const handleDetailClose = () => {
    setDetail(null);
    setActionError("");
    setActionSuccess("");
  };

  return (
    <div className="mx-auto max-w-[1400px] pb-16">
      <ModuleSearch />
      <div className="mb-8 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <div>
          <p className="mb-1 text-xs font-bold uppercase tracking-widest text-green-600">Reconciliation Workspace</p>
          <h1 className="mb-2 text-3xl font-normal text-slate-800">
            {summary?.heading || "Match every movement to the ledger"}
          </h1>
          <p className="max-w-3xl text-sm text-slate-500">
            {summary?.subtitle || "Reconcile your ledger, bank, mobile money, and card settlements."}
          </p>
        </div>
        <button
          type="button"
          onClick={refresh}
          disabled={loading}
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
        >
          {loading ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {error && (
        <div className="mb-5 flex items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50 p-4">
          <p role="alert" className="text-sm text-red-700">{error}</p>
          <button type="button" onClick={refresh} className="text-sm font-semibold text-red-700">Retry</button>
        </div>
      )}

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          ["Open exceptions", summary?.openExceptions],
          ["Matched exceptions", summary?.matchedExceptions],
          ["Last statement import", summary?.lastImport ? formatDate(summary.lastImport) : "No imports"],
        ].map(([label, value]) => (
          <div key={label} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs text-slate-500">{label}</p>
            {loading && value == null ? <Skeleton width={100} height={28} /> : (
              <p className="mt-2 text-xl font-semibold text-slate-800">{value ?? "—"}</p>
            )}
          </div>
        ))}
      </div>

      <section className="mb-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5">
          <p className="mb-1 text-xs font-bold uppercase tracking-widest text-green-600">Sources</p>
          <h2 className="text-xl font-normal text-slate-800">Reconciliation coverage</h2>
        </div>
        {loading && !summary ? <Skeleton height={80} /> : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {(summary?.sources || []).map((item) => (
              <div key={item.key} className="rounded-lg bg-slate-50 p-4">
                <p className="text-sm font-medium text-slate-700">{item.label}</p>
                <p className="mt-2 text-xs text-slate-500">{item.records} records</p>
                <p className="mt-1 text-sm font-semibold text-slate-800">
                  {item.matchRate == null ? "No match data" : `${item.matchRate}% match rate`}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="mb-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-1 text-xs font-bold uppercase tracking-widest text-green-600">Exceptions</p>
            <h2 className="text-xl font-normal text-slate-800">Review and match ledger items</h2>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <select
              value={statusFilter}
              onChange={(event) => {
                setLoading(true);
                setStatusFilter(event.target.value);
              }}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
              aria-label="Filter exceptions by status"
            >
              <option>Open</option>
              <option>Matched</option>
              <option>All</option>
            </select>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search reference, source or issue"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm sm:w-64"
            />
          </div>
        </div>

        {loading && exceptions.length === 0 ? <div className="space-y-3"><Skeleton height={64} /><Skeleton height={64} /></div> : (
          visibleExceptions.length === 0 ? (
            <p className="py-10 text-center text-sm text-slate-500">
              {exceptions.length ? "No exceptions match your search." : "No exceptions for this status."}
            </p>
          ) : (
            <div className="divide-y divide-slate-100">
              {visibleExceptions.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => openException(item.id)}
                  className="flex w-full flex-col justify-between gap-3 py-4 text-left hover:bg-slate-50 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="mb-1 flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[10px] text-slate-400">{item.reference}</span>
                      <span className="text-xs text-slate-500">{item.sourceGroup}</span>
                    </div>
                    <p className="text-sm font-semibold text-slate-800">{item.issue}</p>
                    <p className="text-xs text-slate-500">{item.source}</p>
                  </div>
                  <div className="flex items-center justify-between gap-5 sm:justify-end">
                    <span className="text-sm font-semibold text-slate-800">{formatAmount(item.amount, item.currency)}</span>
                    <span className={`rounded px-2.5 py-1 text-[11px] font-medium ${item.status === "Open" ? "bg-amber-50 text-amber-700" : "bg-green-50 text-green-700"}`}>
                      {item.status}
                    </span>
                    <span className="text-xs font-medium text-[#0a4bcc]">Details</span>
                  </div>
                </button>
              ))
            }
            </div>
          )
        )}
      </section>

      <section className="mb-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5">
          <p className="mb-1 text-xs font-bold uppercase tracking-widest text-green-600">Import statement</p>
          <h2 className="text-xl font-normal text-slate-800">Upload a CSV statement</h2>
          <p className="mt-1 text-xs text-slate-500">CSV columns required: reference, amount, currency.</p>
        </div>
        <form onSubmit={handleImport} className="grid grid-cols-1 items-end gap-4 md:grid-cols-4">
          <label className="text-xs font-medium text-slate-600">
            Source
            <select
              value={source}
              onChange={(event) => setSource(event.target.value)}
              className="mt-1.5 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            >
              {(summary?.sources || []).filter((item) => item.key !== "ledger").map((item) => (
                <option key={item.key}>{item.label}</option>
              ))}
              {!(summary?.sources || []).some((item) => item.key !== "ledger") && (
                <>
                  <option>Partner bank</option>
                  <option>Mobile money</option>
                  <option>Card settlements</option>
                </>
              )}
            </select>
          </label>
          <label className="text-xs font-medium text-slate-600 md:col-span-2">
            CSV file
            <input
              type="file"
              accept=".csv,text/csv"
              onChange={(event) => handleFile(event.target.files?.[0])}
              className="mt-1 block w-full rounded-lg border border-slate-300 p-1.5 text-sm"
            />
          </label>
          <button
            type="submit"
            disabled={!statementFile || statementRows.length === 0 || importLoading}
            className="rounded-lg bg-[#0a4bcc] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#083da8] disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            {importLoading ? "Importing..." : `Import ${statementRows.length || ""} rows`}
          </button>
        </form>
        {statementFile && !importError && (
          <p className="mt-3 text-xs text-slate-500">Selected {statementFile.name}: {statementRows.length} rows ready.</p>
        )}
        {importError && <p role="alert" className="mt-3 text-sm text-red-600">{importError}</p>}
        {importResult && (
          <div className="mt-4 rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-800">
            Statement imported: {importResult.totalRows} rows, {importResult.matched} matched, {importResult.exceptions} exceptions, {importResult.duplicatesSkipped} duplicates skipped.
          </div>
        )}
      </section>

      <section className="mb-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-4">
          <p className="mb-1 text-xs font-bold uppercase tracking-widest text-green-600">Portal records</p>
          <h2 className="text-xl font-normal text-slate-800">Reconciliation queue</h2>
        </div>
        {recordActionError && <p role="alert" className="mb-3 text-sm text-red-600">{recordActionError}</p>}
        {records.length === 0 ? (
          <p className="py-6 text-sm text-slate-500">{loading ? "Loading reconciliation records..." : "No portal reconciliation records."}</p>
        ) : (
          <div className="divide-y divide-slate-100">
            {records.map((record) => (
              <div key={record._id} className="flex flex-col justify-between gap-3 py-3 sm:flex-row sm:items-center">
                <div>
                  <p className="text-sm font-medium text-slate-800">{record.title} · {record.reference}</p>
                  <p className="text-xs text-slate-500">{record.subtitle} · {formatAmount(record.columns?.amount, record.columns?.currency)}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-slate-500">{record.status}</span>
                  {record.status === "Open" && (
                    <button
                      type="button"
                      onClick={() => handleRecordMatch(record)}
                      disabled={recordActionId === record._id}
                      className="rounded-lg border border-[#0a4bcc] px-3 py-1.5 text-xs font-medium text-[#0a4bcc] disabled:opacity-50"
                    >
                      {recordActionId === record._id ? "Updating..." : "Mark matched"}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-4">
          <p className="mb-1 text-xs font-bold uppercase tracking-widest text-green-600">Statement history</p>
          <h2 className="text-xl font-normal text-slate-800">Recent imports</h2>
        </div>
        {imports.length === 0 ? (
          <p className="py-6 text-sm text-slate-500">{loading ? "Loading import history..." : "No statement imports yet."}</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-slate-200 text-xs text-slate-500">
                <tr>
                  <th className="py-2 pr-4 font-medium">File / source</th>
                  <th className="py-2 pr-4 font-medium">Rows</th>
                  <th className="py-2 pr-4 font-medium">Matched</th>
                  <th className="py-2 pr-4 font-medium">Exceptions</th>
                  <th className="py-2 pr-4 font-medium">Imported by</th>
                  <th className="py-2 font-medium">Imported at</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {imports.map((item) => (
                  <tr key={item.id}>
                    <td className="py-3 pr-4"><p className="font-medium text-slate-800">{item.fileName}</p><p className="text-xs text-slate-500">{item.source}</p></td>
                    <td className="py-3 pr-4">{item.totalRows}</td>
                    <td className="py-3 pr-4 text-green-700">{item.matched}</td>
                    <td className="py-3 pr-4 text-amber-700">{item.exceptions}</td>
                    <td className="py-3 pr-4">{item.importedBy}</td>
                    <td className="py-3">{formatDate(item.importedAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {(detailLoading || detail) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) handleDetailClose();
        }}>
          <section role="dialog" aria-modal="true" aria-labelledby="exception-detail-title" className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <p className="mb-1 text-xs font-bold uppercase tracking-widest text-green-600">Exception details</p>
                <h2 id="exception-detail-title" className="text-xl font-semibold text-slate-800">{detail?.reference || "Loading..."}</h2>
              </div>
              <button type="button" onClick={handleDetailClose} aria-label="Close exception details" className="text-2xl leading-none text-slate-400 hover:text-slate-700">×</button>
            </div>
            {detailLoading ? <Skeleton height={180} /> : detail && (
              <div className="space-y-5">
                <div className="grid grid-cols-2 gap-3 rounded-lg bg-slate-50 p-4 text-sm">
                  <span className="text-slate-500">Source</span><span className="text-right font-medium text-slate-800">{detail.source}</span>
                  <span className="text-slate-500">Issue</span><span className="text-right font-medium text-slate-800">{detail.issue}</span>
                  <span className="text-slate-500">Amount</span><span className="text-right font-medium text-slate-800">{formatAmount(detail.amount, detail.currency)}</span>
                  <span className="text-slate-500">Status</span><span className="text-right font-medium text-slate-800">{detail.status}</span>
                </div>

                {detail.status === "Open" ? (
                  <form onSubmit={handleMatch} className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-semibold text-slate-800">Ledger transactions</h3>
                      <button
                        type="button"
                        onClick={loadLedgerTransactions}
                        disabled={ledgerLoading}
                        className="text-xs font-medium text-[#0a4bcc] disabled:opacity-50"
                      >
                        {ledgerLoading ? "Loading transactions..." : "Load ledger transactions"}
                      </button>
                    </div>
                    {ledgerError && <p role="alert" className="text-sm text-red-600">{ledgerError}</p>}
                    {(() => {
                      const candidates = [...(detail.candidates || [])];
                      const knownReferences = new Set(candidates.map((candidate) => candidate.reference));
                      ledgerTransactions.forEach((transaction) => {
                        if (!knownReferences.has(transaction.reference)) {
                          candidates.push({
                            id: transaction.id,
                            reference: transaction.reference,
                            counterparty: transaction.name,
                            amount: transaction.amount,
                            currency: transaction.currency,
                            createdAt: transaction.createdAt,
                            exact:
                              Number(transaction.amount) === Number(detail.amount) &&
                              transaction.currency === detail.currency,
                          });
                        }
                      });
                      return candidates.length === 0 ? (
                        <p className="text-sm text-slate-500">No candidate transactions are available. Load ledger transactions to search by currency.</p>
                      ) : (
                        <div className="space-y-2">
                          {candidates.map((candidate) => (
                            <label key={candidate.id || candidate.reference} className="flex cursor-pointer items-start gap-3 rounded-lg border border-slate-200 p-3 hover:border-[#0a4bcc]">
                              <input type="radio" name="ledgerTransaction" value={candidate.reference} checked={selectedTransaction === candidate.reference} onChange={(event) => setSelectedTransaction(event.target.value)} className="mt-1" />
                              <span className="min-w-0 flex-1">
                                <span className="flex flex-wrap items-center justify-between gap-2">
                                  <span className="font-mono text-xs font-semibold text-slate-800">{candidate.reference}</span>
                                  {candidate.exact && <span className="rounded bg-green-50 px-2 py-0.5 text-[10px] font-medium text-green-700">Exact match</span>}
                                </span>
                                <span className="mt-1 block text-xs text-slate-500">{candidate.counterparty} · {formatAmount(candidate.amount, candidate.currency)} · {formatDate(candidate.createdAt)}</span>
                              </span>
                            </label>
                          ))}
                        </div>
                      );
                    })()}
                    <label className="flex items-center gap-2 text-sm text-slate-700">
                      <input type="checkbox" checked={acceptVariance} onChange={(event) => setAcceptVariance(event.target.checked)} />
                      Accept amount variance
                    </label>
                    <textarea value={matchNote} onChange={(event) => setMatchNote(event.target.value)} maxLength={500} placeholder="Optional matching note" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" rows={2} />
                    <button type="submit" disabled={!selectedTransaction || actionLoading} className="rounded-lg bg-[#0a4bcc] px-4 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:bg-slate-300">
                      {actionLoading ? "Matching..." : "Match to transaction"}
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handleReopen} className="space-y-3">
                    <label className="block text-sm font-medium text-slate-700">
                      Reason for reopening
                      <textarea value={reopenReason} onChange={(event) => setReopenReason(event.target.value)} required maxLength={500} className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" rows={2} />
                    </label>
                    <button type="submit" disabled={!reopenReason.trim() || actionLoading} className="rounded-lg border border-amber-500 px-4 py-2 text-sm font-medium text-amber-700 disabled:opacity-50">
                      {actionLoading ? "Reopening..." : "Reopen exception"}
                    </button>
                  </form>
                )}
                {actionError && <p role="alert" className="text-sm text-red-600">{actionError}</p>}
                {actionSuccess && <p role="status" className="text-sm text-green-700">{actionSuccess}</p>}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
};

export default ReconciliationView;
