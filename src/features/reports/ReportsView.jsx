import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import Skeleton from "react-loading-skeleton";
import ModuleSearch from "../../components/shared/ModuleSearch";
import Modal from "../../components/UI/Modal";
import InlineError from "../../components/UI/InlineError";
import { downloadFile } from "../../services/apiClient";
import {
  clearGeneratedReport,
  clearReportOperation,
  createCustomReport,
  createScheduledReport,
  deleteCustomReport,
  deleteScheduledReport,
  fetchCustomReports,
  fetchReportExports,
  fetchReportLibrary,
  fetchReportsOverview,
  fetchScheduledReports,
  generateReport,
  updateScheduledReport,
} from "./reportsSlice";

const TABS = ["Report library", "Scheduled", "Export history"];
const AUDIT_REPORT = { key: "auditLog", title: "Audit export", status: "Available", note: "Permission-controlled audit evidence" };

const ReportsView = () => {
  const dispatch = useDispatch();
  const { overview, library, exports: exportHistory, scheduled, custom, operation, generated } =
    useSelector((state) => state.reports);
  const [activeTab, setActiveTab] = useState(TABS[0]);
  const [generateFormat, setGenerateFormat] = useState("CSV");
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [customOpen, setCustomOpen] = useState(false);
  const [scheduleForm, setScheduleForm] = useState({
    reportKey: "",
    frequency: "Weekly",
    format: "CSV",
    recipients: "",
  });
  const [customForm, setCustomForm] = useState({ name: "", baseReport: "" });
  const [downloadingId, setDownloadingId] = useState(null);

  useEffect(() => {
    if (overview.status === "idle") dispatch(fetchReportsOverview());
    if (library.status === "idle") dispatch(fetchReportLibrary());
    if (custom.status === "idle") dispatch(fetchCustomReports());
  }, [dispatch, overview.status, library.status, custom.status]);

  useEffect(() => {
    if (activeTab === "Scheduled" && scheduled.status === "idle") {
      dispatch(fetchScheduledReports());
    }
    if (activeTab === "Export history" && exportHistory.status === "idle") {
      dispatch(fetchReportExports());
    }
  }, [activeTab, dispatch, scheduled.status, exportHistory.status]);

  const reports = useMemo(() => {
    const availableReports = library.data?.reports || [];
    return [...availableReports, AUDIT_REPORT];
  }, [library.data]);

  const getReportTitle = (key) => reports.find((report) => report.key === key)?.title || key;

  const handleGenerate = async (reportKey) => {
    try {
      await dispatch(generateReport({ reportKey, format: generateFormat })).unwrap();
      toast.success("Report generated.");
    } catch (error) {
      toast.error(error?.message || "Unable to generate report.");
    }
  };

  const handleDownload = async (exportId, title, format) => {
    setDownloadingId(exportId);
    try {
      const safeTitle = (title || "report").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
      await downloadFile(
        `/vendor/reports/exports/${encodeURIComponent(exportId)}/download`,
        `${safeTitle || "report"}.${(format || "csv").toLowerCase()}`,
      );
    } catch (error) {
      toast.error(error?.message || "Unable to download export.");
    } finally {
      setDownloadingId(null);
    }
  };

  const openSchedule = (reportKey = "") => {
    dispatch(clearReportOperation());
    setScheduleForm({ reportKey, frequency: "Weekly", format: "CSV", recipients: "" });
    setScheduleOpen(true);
  };

  const submitSchedule = async (event) => {
    event.preventDefault();
    const recipients = scheduleForm.recipients.split(",").map((email) => email.trim()).filter(Boolean);
    try {
      await dispatch(createScheduledReport({
        reportKey: scheduleForm.reportKey,
        frequency: scheduleForm.frequency,
        format: scheduleForm.format,
        recipients,
      })).unwrap();
      toast.success("Report schedule created.");
      setScheduleOpen(false);
    } catch (error) {
      toast.error(error?.message || "Unable to schedule report.");
    }
  };

  const openCustom = () => {
    dispatch(clearReportOperation());
    setCustomForm({ name: "", baseReport: library.data?.reports?.[0]?.key || "" });
    setCustomOpen(true);
  };

  const submitCustom = async (event) => {
    event.preventDefault();
    try {
      await dispatch(createCustomReport({
        name: customForm.name.trim(),
        baseReport: customForm.baseReport,
        columns: [],
      })).unwrap();
      toast.success("Custom report created.");
      setCustomOpen(false);
    } catch (error) {
      toast.error(error?.message || "Unable to create custom report.");
    }
  };

  const toggleSchedule = async (item) => {
    try {
      await dispatch(updateScheduledReport({ id: item.id, enabled: !item.enabled })).unwrap();
      toast.success(`Schedule ${item.enabled ? "paused" : "enabled"}.`);
    } catch (error) {
      toast.error(error?.message || "Unable to update schedule.");
    }
  };

  const removeSchedule = async (item) => {
    if (!window.confirm(`Remove the ${item.title} schedule?`)) return;
    try {
      await dispatch(deleteScheduledReport(item.id)).unwrap();
      toast.success("Schedule removed.");
    } catch (error) {
      toast.error(error?.message || "Unable to remove schedule.");
    }
  };

  const removeCustom = async (item) => {
    if (!window.confirm(`Delete custom report "${item.name}"?`)) return;
    try {
      await dispatch(deleteCustomReport(item.id)).unwrap();
      toast.success("Custom report deleted.");
    } catch (error) {
      toast.error(error?.message || "Unable to delete custom report.");
    }
  };

  const stats = overview.data?.stats || {};
  const schedules = Array.isArray(scheduled.data) ? scheduled.data : scheduled.data?.docs || [];
  const customReports = Array.isArray(custom.data) ? custom.data : custom.data?.docs || [];
  const exports = exportHistory.data?.docs || [];

  return (
    <div className="max-w-[1400px] mx-auto pb-16">
      <ModuleSearch />

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">
            {overview.data?.kind || "Merchant reporting"}
          </p>
          <h1 className="text-3xl font-normal text-slate-800 mb-2">
            {overview.data?.heading || "Reports, exports and audit evidence"}
          </h1>
          <p className="text-sm text-slate-500 max-w-2xl">
            {overview.data?.subtitle || "Generate and manage organization reports."}
          </p>
        </div>
        <button
          type="button"
          onClick={openCustom}
          className="flex items-center gap-2 bg-[#0a4bcc] hover:bg-[#083da8] text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors shrink-0 shadow-sm"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
          </svg>
          Create custom report
        </button>
      </div>

      {overview.status === "rejected" && (
        <div className="mb-6">
          <InlineError message={overview.error?.message} onRetry={() => dispatch(fetchReportsOverview())} />
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        {[
          ["Reports ready", stats.reportsReady, "Available in library"],
          ["Scheduled", stats.scheduled, "Automated delivery"],
          ["Audit exports", stats.auditExports, "Permission controlled"],
          ["Data source", overview.data?.dataSource?.label, overview.data?.dataSource?.note],
        ].map(([label, value, note]) => (
          <div key={label} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
            <p className="text-[10px] font-bold text-[#0a4bcc] uppercase tracking-widest mb-1">{label}</p>
            {overview.status === "pending" && !overview.data ? (
              <Skeleton width={100} height={28} />
            ) : (
              <p className="text-2xl font-bold text-slate-800">{value ?? "—"}</p>
            )}
            <p className="text-xs text-slate-500 mt-1">{note || ""}</p>
          </div>
        ))}
      </div>

      <div className="flex overflow-x-auto bg-white border border-slate-200 rounded-xl p-1 mb-6 shadow-sm hide-scrollbar">
        {TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-2.5 text-sm font-medium rounded-lg whitespace-nowrap transition-colors ${
              activeTab === tab ? "bg-slate-100 text-slate-800" : "text-slate-500 hover:text-slate-700 hover:bg-slate-50"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === "Report library" && (
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Role-specific reports</p>
              <h2 className="text-xl font-normal text-slate-800">{library.data?.heading || "Merchant report library"}</h2>
            </div>
            <label className="text-xs text-slate-600">
              Generate format
              <select
                value={generateFormat}
                onChange={(event) => setGenerateFormat(event.target.value)}
                className="ml-2 px-3 py-2 border border-slate-200 rounded-lg text-sm bg-white"
              >
                <option value="CSV">CSV</option>
                <option value="JSON">JSON</option>
              </select>
            </label>
          </div>

          {library.status === "rejected" && (
            <div className="mb-4"><InlineError message={library.error?.message} onRetry={() => dispatch(fetchReportLibrary())} /></div>
          )}
          {library.status === "pending" && !library.data ? (
            <div className="space-y-4">{[1, 2, 3].map((item) => <Skeleton key={item} height={72} />)}</div>
          ) : (
            <div className="divide-y divide-slate-100">
              {reports.map((report) => (
                <div key={report.key} className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-5 px-2">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-blue-50 text-[#0a4bcc] rounded-lg flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-base font-semibold text-slate-800">{report.title}</p>
                      <p className="text-xs text-slate-500 mt-1">{report.note}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="px-3 py-1 text-[11px] font-bold rounded-full bg-green-50 text-green-700">{report.status || "Available"}</span>
                    <button
                      type="button"
                      onClick={() => handleGenerate(report.key)}
                      disabled={generated.status === "pending"}
                      className="px-3 py-2 border border-[#0a4bcc] text-[#0a4bcc] rounded-lg text-xs font-semibold hover:bg-blue-50 disabled:opacity-50"
                    >
                      {generated.status === "pending" ? "Generating…" : "Generate"}
                    </button>
                    <button
                      type="button"
                      onClick={() => openSchedule(report.key)}
                      className="px-3 py-2 border border-slate-200 text-slate-700 rounded-lg text-xs font-semibold hover:bg-slate-50"
                    >
                      Schedule
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-8 border-t border-slate-100 pt-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Custom reports</p>
                <h3 className="text-lg font-medium text-slate-800">Your report definitions</h3>
              </div>
              {custom.status === "rejected" && (
                <button type="button" onClick={() => dispatch(fetchCustomReports())} className="text-sm text-[#0a4bcc]">Retry</button>
              )}
            </div>
            {custom.status === "pending" && !custom.data ? (
              <Skeleton height={60} />
            ) : customReports.length === 0 ? (
              <p className="text-sm text-slate-500 py-4">No custom reports yet.</p>
            ) : (
              <div className="divide-y divide-slate-100">
                {customReports.map((item) => (
                  <div key={item.id} className="py-3 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{item.name}</p>
                      <p className="mt-1 text-xs text-slate-500">Based on {getReportTitle(item.baseReport)}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeCustom(item)}
                      disabled={operation.status === "pending"}
                      className="text-xs font-medium text-red-700 hover:underline disabled:opacity-50"
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === "Scheduled" && (
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Automated delivery</p>
              <h2 className="text-xl font-normal text-slate-800">Scheduled reports</h2>
            </div>
            <button type="button" onClick={() => openSchedule()} className="px-4 py-2 bg-[#0a4bcc] text-white rounded-lg text-sm font-medium">New schedule</button>
          </div>
          {scheduled.status === "rejected" && (
            <div className="mb-4"><InlineError message={scheduled.error?.message} onRetry={() => dispatch(fetchScheduledReports())} /></div>
          )}
          {scheduled.status === "pending" && !scheduled.data ? (
            <div className="space-y-3"><Skeleton height={70} /><Skeleton height={70} /></div>
          ) : schedules.length === 0 ? (
            <p className="py-10 text-center text-sm text-slate-500">No reports scheduled.</p>
          ) : (
            <div className="divide-y divide-slate-100">
              {schedules.map((item) => (
                <div key={item.id} className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-slate-800">{item.title || getReportTitle(item.reportKey)}</p>
                    <p className="mt-1 text-xs text-slate-500">{item.frequency} · {item.format} · {(item.recipients || []).join(", ")}</p>
                    <p className="mt-1 text-xs text-slate-500">Next run: {item.nextRunAt ? new Date(item.nextRunAt).toLocaleString() : "Not scheduled"}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <label className="flex items-center gap-2 text-xs text-slate-600">
                      <input type="checkbox" checked={Boolean(item.enabled)} onChange={() => toggleSchedule(item)} disabled={operation.status === "pending"} className="accent-[#0a4bcc]" />
                      {item.enabled ? "Enabled" : "Paused"}
                    </label>
                    <button type="button" onClick={() => removeSchedule(item)} disabled={operation.status === "pending"} className="text-xs font-medium text-red-700 hover:underline disabled:opacity-50">Remove</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === "Export history" && (
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
          <div className="mb-6">
            <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Generated files</p>
            <h2 className="text-xl font-normal text-slate-800">Export history</h2>
          </div>
          {exportHistory.status === "rejected" && (
            <div className="mb-4"><InlineError message={exportHistory.error?.message} onRetry={() => dispatch(fetchReportExports())} /></div>
          )}
          {exportHistory.status === "pending" && !exportHistory.data ? (
            <div className="space-y-3"><Skeleton height={70} /><Skeleton height={70} /></div>
          ) : exports.length === 0 ? (
            <p className="py-10 text-center text-sm text-slate-500">No exports generated yet.</p>
          ) : (
            <div className="divide-y divide-slate-100">
              {exports.map((item) => (
                <div key={item.id} className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-slate-800">{item.title}</p>
                    <p className="mt-1 text-xs text-slate-500">{item.format} · {item.rowCount} rows · {item.status}</p>
                    <p className="mt-1 text-xs text-slate-500">{item.generatedBy} · {item.createdAt ? new Date(item.createdAt).toLocaleString() : ""}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDownload(item.id, item.title, item.format)}
                    disabled={downloadingId === item.id || item.status !== "Ready"}
                    className="px-4 py-2 border border-[#0a4bcc] text-[#0a4bcc] rounded-lg text-sm font-medium hover:bg-blue-50 disabled:opacity-50"
                  >
                    {downloadingId === item.id ? "Downloading…" : "Download"}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <Modal isOpen={scheduleOpen} onClose={() => setScheduleOpen(false)} title="Schedule report" subtitle="Choose the report, delivery frequency and recipients." maxWidth="max-w-lg">
        {operation.status === "rejected" && <div className="mb-4"><InlineError message={operation.error?.message} /></div>}
        <form onSubmit={submitSchedule} className="space-y-4">
          <label className="block text-xs font-medium text-slate-600">
            Report
            <select required value={scheduleForm.reportKey} onChange={(event) => setScheduleForm({ ...scheduleForm, reportKey: event.target.value })} className="mt-1 w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-white">
              <option value="">Select a report</option>
              {reports.map((report) => <option key={report.key} value={report.key}>{report.title}</option>)}
            </select>
          </label>
          <div className="grid grid-cols-2 gap-4">
            <label className="block text-xs font-medium text-slate-600">
              Frequency
              <select value={scheduleForm.frequency} onChange={(event) => setScheduleForm({ ...scheduleForm, frequency: event.target.value })} className="mt-1 w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-white">
                <option>Daily</option><option>Weekly</option><option>Monthly</option>
              </select>
            </label>
            <label className="block text-xs font-medium text-slate-600">
              Format
              <select value={scheduleForm.format} onChange={(event) => setScheduleForm({ ...scheduleForm, format: event.target.value })} className="mt-1 w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-white">
                <option>CSV</option><option>JSON</option>
              </select>
            </label>
          </div>
          <label className="block text-xs font-medium text-slate-600">
            Email recipients
            <input required type="text" value={scheduleForm.recipients} onChange={(event) => setScheduleForm({ ...scheduleForm, recipients: event.target.value })} placeholder="finance@example.com, ops@example.com" className="mt-1 w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" />
            <span className="mt-1 block font-normal text-slate-500">Separate multiple addresses with commas.</span>
          </label>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setScheduleOpen(false)} className="px-4 py-2 text-sm text-slate-600">Cancel</button>
            <button type="submit" disabled={!scheduleForm.reportKey || !scheduleForm.recipients.trim() || operation.status === "pending"} className="px-5 py-2 text-sm font-medium text-white bg-[#0a4bcc] rounded-lg disabled:opacity-50">
              {operation.status === "pending" ? "Saving…" : "Create schedule"}
            </button>
          </div>
        </form>
      </Modal>

      <Modal isOpen={customOpen} onClose={() => setCustomOpen(false)} title="Create custom report" subtitle="Save a reusable report definition." maxWidth="max-w-md">
        {operation.status === "rejected" && <div className="mb-4"><InlineError message={operation.error?.message} /></div>}
        <form onSubmit={submitCustom} className="space-y-4">
          <label className="block text-xs font-medium text-slate-600">
            Report name
            <input required value={customForm.name} onChange={(event) => setCustomForm({ ...customForm, name: event.target.value })} className="mt-1 w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" placeholder="Monthly sales review" />
          </label>
          <label className="block text-xs font-medium text-slate-600">
            Base report
            <select required value={customForm.baseReport} onChange={(event) => setCustomForm({ ...customForm, baseReport: event.target.value })} className="mt-1 w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-white">
              {reports.map((report) => <option key={report.key} value={report.key}>{report.title}</option>)}
            </select>
            <span className="mt-1 block font-normal text-slate-500">The server applies the base report’s default columns.</span>
          </label>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setCustomOpen(false)} className="px-4 py-2 text-sm text-slate-600">Cancel</button>
            <button type="submit" disabled={!customForm.name.trim() || operation.status === "pending"} className="px-5 py-2 text-sm font-medium text-white bg-[#0a4bcc] rounded-lg disabled:opacity-50">
              {operation.status === "pending" ? "Creating…" : "Create report"}
            </button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={generated.status === "fulfilled" && Boolean(generated.data)}
        onClose={() => dispatch(clearGeneratedReport())}
        title={generated.data?.title || "Report preview"}
        subtitle={`${generated.data?.format || ""} · ${generated.data?.rowCount ?? 0} rows${generated.data?.truncated ? " · Preview truncated" : ""}`}
        maxWidth="max-w-5xl"
      >
        {generated.data && (
          <div className="space-y-4">
            {generated.data.preview?.length ? (
              <div className="overflow-x-auto border border-slate-200 rounded-lg">
                <table className="min-w-full text-left text-sm">
                  <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                    <tr>{(generated.data.columns || []).map((column) => <th key={column.key} className="px-3 py-2 font-semibold">{column.label}</th>)}</tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {generated.data.preview.map((row, index) => (
                      <tr key={row.id || row.reference || index}>
                        {(generated.data.columns || []).map((column) => <td key={column.key} className="px-3 py-2 text-slate-700 whitespace-nowrap">{String(row[column.key] ?? "—")}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="py-8 text-center text-sm text-slate-500">Report generated; there are no preview rows.</p>
            )}
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => handleDownload(generated.data.exportId, generated.data.title, generated.data.format)}
                disabled={!generated.data.exportId || downloadingId === generated.data.exportId}
                className="px-4 py-2 bg-[#0a4bcc] text-white rounded-lg text-sm font-medium disabled:opacity-50"
              >
                {downloadingId === generated.data.exportId ? "Downloading…" : "Download report"}
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default ReportsView;
