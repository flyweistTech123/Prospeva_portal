import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import Skeleton from "react-loading-skeleton";
import ModuleSearch from "../../components/shared/ModuleSearch";
import Modal from "../../components/UI/Modal";
import InlineError from "../../components/UI/InlineError";
import {
  clearConnectionReadiness,
  fetchConnectionAuditLog,
  fetchConnectionReadiness,
  fetchConnectionRecords,
  fetchConnections,
  requestConnection,
  toggleConnectionRecord,
} from "./connectionsSlice";

const statusColor = (status) => {
  if (status === "Disabled" || status === "Not configured") return "text-slate-500";
  if (status?.includes("Pending")) return "text-amber-700";
  if (status?.includes("required") || status?.includes("pending")) return "text-amber-600";
  if (status === "Connected") return "text-green-700";
  return "text-slate-600";
};

const ConnectionsView = () => {
  const dispatch = useDispatch();
  const connections = useSelector((state) => state.connections.connections);
  const records = useSelector((state) => state.connections.records);
  const readiness = useSelector((state) => state.connections.readiness);
  const audit = useSelector((state) => state.connections.audit);
  const action = useSelector((state) => state.connections.action);

  const [requestOpen, setRequestOpen] = useState(false);
  const [auditOpen, setAuditOpen] = useState(false);
  const [selectedKey, setSelectedKey] = useState("");
  const [requestForm, setRequestForm] = useState({ key: "", note: "" });

  useEffect(() => {
    dispatch(fetchConnections());
    dispatch(fetchConnectionRecords());
  }, [dispatch]);

  const connectionList = connections.data?.connections || [];
  const recordList = records.data?.docs || [];

  const openRequest = (key = "") => {
    setRequestForm({ key, note: "" });
    setRequestOpen(true);
  };

  const submitRequest = async () => {
    if (!requestForm.key) return;
    try {
      const result = await dispatch(requestConnection({
        key: requestForm.key,
        note: requestForm.note.trim(),
      })).unwrap();
      toast.success(result.approvalReference
        ? `Request ${result.approvalReference} submitted for approval.`
        : "Connection request submitted.");
      setRequestOpen(false);
    } catch (error) {
      toast.error(error?.message || "Unable to request connection.");
    }
  };

  const openReadiness = (key) => {
    setSelectedKey(key);
    dispatch(fetchConnectionReadiness(key));
  };

  const openAudit = () => {
    setAuditOpen(true);
    dispatch(fetchConnectionAuditLog());
  };

  const toggleRecord = async (record) => {
    try {
      const result = await dispatch(toggleConnectionRecord({
        id: record._id,
        enabled: !record.enabled,
      })).unwrap();
      toast.success(result?.message || `${record.title} ${record.enabled ? "disabled" : "enabled"}.`);
    } catch (error) {
      toast.error(error?.message || `Unable to update ${record.title}.`);
    }
  };

  return (
    <div className="max-w-[1400px] mx-auto pb-16">
      <ModuleSearch />

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">
            Financial Connections
          </p>
          <h1 className="text-3xl font-normal text-slate-800 mb-2">
            {connections.data?.heading || "Connect the tools your organization uses"}
          </h1>
          <p className="text-sm text-slate-500 max-w-3xl">
            {connections.data?.note || "Connection readiness is controlled centrally."}
          </p>
        </div>
        <button
          type="button"
          onClick={() => openRequest()}
          className="flex items-center gap-2 bg-[#0a4bcc] hover:bg-[#083da8] text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors shrink-0 shadow-sm"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
          </svg>
          Request connection
        </button>
      </div>

      {connections.status === "rejected" && (
        <div className="mb-6">
          <InlineError
            message={connections.error?.message}
            onRetry={() => dispatch(fetchConnections())}
          />
        </div>
      )}

      {connections.status === "pending" && !connections.data ? (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 mb-8">
          <Skeleton height={180} /><Skeleton height={180} />
          <Skeleton height={180} /><Skeleton height={180} />
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 mb-8">
          {connectionList.map((connection) => (
            <div key={connection.key} className="bg-[#fffbeb] border border-[#fef3c7] rounded-xl p-5 flex flex-col md:flex-row md:items-start justify-between gap-4 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-[#0a4bcc] shrink-0">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 010 5.656l-3 3a4 4 0 11-5.656-5.656l1.5-1.5m5.656-5.656a4 4 0 015.656 0l1.5 1.5a4 4 0 010 5.656l-1.5 1.5" />
                  </svg>
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h3 className="text-lg font-bold text-slate-800">{connection.label}</h3>
                    <span className="bg-white text-[#0a4bcc] text-[10px] font-bold px-2 py-0.5 rounded-full border border-blue-100">
                      {connection.category}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600">{connection.description}</p>
                </div>
              </div>
              <div className="flex flex-row md:flex-col items-center md:items-end justify-between gap-3 shrink-0">
                <span className={`text-[11px] font-medium ${statusColor(connection.status)}`}>
                  {connection.status}
                </span>
                <button
                  type="button"
                  onClick={() => openReadiness(connection.key)}
                  className="bg-white border border-[#0a4bcc] text-[#0a4bcc] px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-blue-50 transition-colors"
                >
                  View readiness
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {recordList.length > 0 && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 mb-6 shadow-sm">
          <div className="mb-5">
            <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Configuration</p>
            <h2 className="text-xl font-normal text-slate-800">Connection availability</h2>
          </div>
          <div className="divide-y divide-slate-100">
            {recordList.map((record) => (
              <div key={record._id} className="py-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-slate-800">{record.title}</p>
                  <p className="text-xs text-slate-500 mt-1">{record.subtitle}</p>
                  <p className="text-xs text-slate-600 mt-1">{record.columns?.category}</p>
                </div>
                <label className="flex items-center gap-2 text-xs font-medium text-slate-600">
                  <span>{record.enabled ? "Enabled" : "Disabled"}</span>
                  <input
                    type="checkbox"
                    checked={Boolean(record.enabled)}
                    onChange={() => toggleRecord(record)}
                    disabled={action.status === "pending"}
                    className="h-4 w-4 accent-[#0a4bcc]"
                  />
                </label>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-[#f0fdf4] text-[#16a34a] rounded-full flex items-center justify-center shrink-0">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-800 mb-1">
              {connections.data?.governance?.title || "Connection governance"}
            </h3>
            <p className="text-sm text-slate-500">
              {connections.data?.governance?.note || "New connections require maker-checker approval."}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={openAudit}
          className="bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors whitespace-nowrap"
        >
          View audit log
        </button>
      </div>

      <Modal
        isOpen={requestOpen}
        onClose={() => setRequestOpen(false)}
        title="Request connection"
        subtitle="Submit a connection for maker-checker approval."
        maxWidth="max-w-md"
      >
        {action.status === "rejected" && (
          <div className="mb-4"><InlineError message={action.error?.message} /></div>
        )}
        <div className="space-y-4">
          <label className="block">
            <span className="block text-xs font-medium text-slate-600 mb-1">Connection</span>
            <select
              value={requestForm.key}
              onChange={(event) => setRequestForm({ ...requestForm, key: event.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white"
            >
              <option value="">Select connection</option>
              {connectionList.map((connection) => (
                <option key={connection.key} value={connection.key}>{connection.label}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="block text-xs font-medium text-slate-600 mb-1">Request note</span>
            <textarea
              value={requestForm.note}
              onChange={(event) => setRequestForm({ ...requestForm, note: event.target.value })}
              rows={3}
              placeholder="e.g. Sync invoices to Xero"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
            />
          </label>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setRequestOpen(false)} className="px-4 py-2 text-sm text-slate-600">Cancel</button>
            <button
              type="button"
              onClick={submitRequest}
              disabled={!requestForm.key || action.status === "pending"}
              className="px-5 py-2 text-sm font-medium text-white bg-[#0a4bcc] rounded-lg disabled:opacity-50"
            >
              {action.status === "pending" ? "Submitting…" : "Submit request"}
            </button>
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={Boolean(selectedKey)}
        onClose={() => {
          setSelectedKey("");
          dispatch(clearConnectionReadiness());
        }}
        title="Connection readiness"
        subtitle={readiness.data?.connection?.label || ""}
        maxWidth="max-w-lg"
      >
        {readiness.status === "pending" && <Skeleton height={180} />}
        {readiness.status === "rejected" && (
          <InlineError message={readiness.error?.message} />
        )}
        {readiness.status === "fulfilled" && readiness.data && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-slate-200 p-4">
                <p className="text-xs text-slate-500">Readiness</p>
                <p className="mt-1 text-sm font-semibold text-slate-800">{readiness.data.connection.readiness}</p>
              </div>
              <div className="rounded-lg border border-slate-200 p-4">
                <p className="text-xs text-slate-500">Ready</p>
                <p className={`mt-1 text-sm font-semibold ${readiness.data.ready ? "text-green-700" : "text-amber-700"}`}>
                  {readiness.data.ready ? "Yes" : "No"}
                </p>
              </div>
            </div>
            <div className="divide-y divide-slate-100 rounded-lg border border-slate-200 px-4">
              {(readiness.data.checks || []).map((check) => (
                <div key={check.requirement} className="py-3 flex items-center justify-between gap-4">
                  <p className="text-sm text-slate-700">{check.requirement}</p>
                  <span className={`text-xs font-bold ${check.met ? "text-green-700" : "text-amber-700"}`}>
                    {check.met ? "Met" : "Required"}
                  </span>
                </div>
              ))}
            </div>
            {readiness.data.canRequest && (
              <button
                type="button"
                onClick={() => {
                  setSelectedKey("");
                  dispatch(clearConnectionReadiness());
                  openRequest(readiness.data.connection.key);
                }}
                className="w-full px-4 py-2.5 bg-[#0a4bcc] text-white rounded-lg text-sm font-medium"
              >
                Request this connection
              </button>
            )}
          </div>
        )}
      </Modal>

      <Modal
        isOpen={auditOpen}
        onClose={() => setAuditOpen(false)}
        title="Connection audit log"
        subtitle="Permanent record of connection requests."
        maxWidth="max-w-2xl"
      >
        {audit.status === "pending" && <Skeleton height={160} />}
        {audit.status === "rejected" && (
          <InlineError message={audit.error?.message} onRetry={() => dispatch(fetchConnectionAuditLog())} />
        )}
        {audit.status === "fulfilled" && (
          <div className="divide-y divide-slate-100">
            {(audit.data?.docs || []).length === 0 ? (
              <p className="py-8 text-center text-sm text-slate-500">No connection activity found.</p>
            ) : (
              audit.data.docs.map((log) => (
                <div key={log._id} className="py-4 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-slate-800">{log.action}</p>
                    <p className="mt-1 text-xs text-slate-500">{log.detail} · {log.entityId}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs text-slate-700">{log.actor}</p>
                    <p className="mt-1 text-xs text-slate-500">{new Date(log.at).toLocaleString()}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default ConnectionsView;
