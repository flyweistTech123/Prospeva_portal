import React, { useState, useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import Skeleton from "react-loading-skeleton";
import { toast } from "react-hot-toast";
import ModuleSearch from "../../components/shared/ModuleSearch";
import Modal from "../../components/ui/Modal";
import { 
  fetchApprovals, approveRequest, rejectRequest 
} from "./approvalsSlice";
import { 
  selectApprovalsList, selectApprovalActionStatus 
} from "./approvalsSelectors";

const ApprovalsView = () => {
  const dispatch = useDispatch();
  const approvals = useSelector(selectApprovalsList);
  const actionStatus = useSelector(selectApprovalActionStatus);
  
  const [searchTerm, setSearchTerm] = useState("");
  const [activeRequest, setActiveRequest] = useState(null); // Request currently being viewed
  const [note, setNote] = useState("");

  // Fetch on mount
  useEffect(() => {
    if (approvals.status === "idle") {
      dispatch(fetchApprovals());
    }
  }, [dispatch, approvals.status]);

  // Filter based on search term
  const filteredDocs = useMemo(() => {
    const docs = approvals.data?.docs || [];
    if (!searchTerm) return docs;
    const term = searchTerm.toLowerCase();
    return docs.filter(
      (doc) =>
        doc.title?.toLowerCase().includes(term) ||
        doc.counterpartyName?.toLowerCase().includes(term) ||
        doc.reference?.toLowerCase().includes(term) ||
        doc.status?.toLowerCase().includes(term)
    );
  }, [approvals.data, searchTerm]);

  const handleExport = () => {
    // Standard way to handle file downloads from protected endpoints
    const baseUrl = "https://mr-prospera-backend-kza5.onrender.com/api/v1/vendor";
    window.open(`${baseUrl}/approvals/export?status=Approved`, "_blank");
    toast.success("Exporting requests...");
  };

  const handleApprove = () => {
    if (!activeRequest) return;
    dispatch(approveRequest({ id: activeRequest._id, note })).then((res) => {
      if (!res.error) setActiveRequest(null); // Close modal on success
    });
  };

  const handleReject = () => {
    if (!activeRequest) return;
    dispatch(rejectRequest({ id: activeRequest._id, note })).then((res) => {
      if (!res.error) setActiveRequest(null); // Close modal on success
    });
  };

  const formatAmount = (amount, currency) => {
    return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(amount);
  };

  return (
    <div className="max-w-[1400px] mx-auto pb-16">
      <ModuleSearch />

      {/* Main Content Area */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 md:p-8 shadow-sm mt-4">
        
        {/* Header */}
        <div className="mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h2 className="text-2xl font-normal text-slate-800 mb-2">Saved requests and independent demo review</h2>
            <p className="text-sm text-slate-500 max-w-4xl">
              Browser-local records only. Reviewer selection demonstrates separation of duties; it does not authenticate an officer or provide MFA.
            </p>
          </div>
          {!approvals.loading && approvals.data?.pendingCount > 0 && (
            <div className="bg-amber-50 text-amber-700 px-4 py-2 rounded-lg font-medium text-sm border border-amber-200 shrink-0">
              {approvals.data.pendingCount} Pending Approval{approvals.data.pendingCount !== 1 ? "s" : ""}
            </div>
          )}
        </div>

        {/* Search & Action Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <input 
            type="text" 
            placeholder="Search reference, action or status" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 px-4 py-3 border border-slate-300 rounded-lg text-sm text-slate-700 focus:outline-none focus:border-[#0a4bcc] focus:ring-1 focus:ring-[#0a4bcc] transition-all"
          />
          <button 
            onClick={handleExport}
            className="px-6 py-3 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap bg-white"
          >
            Export requests
          </button>
        </div>

        {/* Data Table / List */}
        {approvals.status === "pending" && !approvals.data ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} height={80} borderRadius={12} />
            ))}
          </div>
        ) : filteredDocs.length === 0 ? (
          <div className="py-12 flex flex-col items-center justify-center text-slate-500">
             <p className="text-sm font-medium">No matching saved requests.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500 bg-slate-50">
                  <th className="p-3 font-semibold rounded-tl-lg">Request / Type</th>
                  <th className="p-3 font-semibold">Counterparty</th>
                  <th className="p-3 font-semibold">Amount</th>
                  <th className="p-3 font-semibold">Status</th>
                  <th className="p-3 font-semibold rounded-tr-lg text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredDocs.map((req) => (
                  <tr 
                    key={req._id} 
                    className="border-b border-slate-100 hover:bg-slate-50 transition-colors cursor-pointer"
                    onClick={() => {
                      setActiveRequest(req);
                      setNote(""); // Reset note on open
                    }}
                  >
                    <td className="p-3">
                      <p className="text-sm font-semibold text-slate-800">{req.title}</p>
                      <p className="text-xs text-slate-500">{req.reference || req._id.slice(-6)}</p>
                    </td>
                    <td className="p-3 text-sm text-slate-700">{req.counterpartyName || "N/A"}</td>
                    <td className="p-3 text-sm font-medium text-slate-800">
                      {formatAmount(req.amount, req.currency)}
                    </td>
                    <td className="p-3">
                      <span className={`px-2.5 py-1 text-[11px] font-bold rounded-md ${
                        req.status === 'Pending' ? 'bg-amber-50 text-amber-700' : 
                        req.status === 'Approved' ? 'bg-green-50 text-green-700' : 
                        'bg-red-50 text-red-700'
                      }`}>
                        {req.status}
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      <button className="text-sm text-[#0a4bcc] font-medium hover:underline">
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Review Modal */}
      <Modal
        isOpen={!!activeRequest}
        onClose={() => setActiveRequest(null)}
        title="Review Request"
        subtitle={`Submitted by ${activeRequest?.submittedBy || "System"}`}
        maxWidth="max-w-lg"
      >
        {activeRequest && (
          <div className="space-y-4 py-2">
            {/* Request Details */}
            <div className="bg-slate-50 rounded-lg p-4 border border-slate-200 space-y-3">
              <div className="flex justify-between">
                <span className="text-xs text-slate-500 uppercase tracking-wider">Action</span>
                <span className="text-sm font-semibold text-slate-800">{activeRequest.title}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-xs text-slate-500 uppercase tracking-wider">Amount</span>
                <span className="text-sm font-bold text-slate-800">{formatAmount(activeRequest.amount, activeRequest.currency)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-xs text-slate-500 uppercase tracking-wider">From</span>
                <span className="text-sm text-slate-800">{activeRequest.from}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-xs text-slate-500 uppercase tracking-wider">Recipient</span>
                <span className="text-sm text-slate-800">{activeRequest.counterpartyName || "N/A"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-xs text-slate-500 uppercase tracking-wider">Rail</span>
                <span className="text-sm text-slate-800">{activeRequest.route?.paymentRail}</span>
              </div>
            </div>

            {/* Note Field */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Review Note (Optional)
              </label>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Add a note for the audit trail..."
                rows={3}
                className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-[#0a4bcc] resize-none"
              />
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-3 pt-4 border-t border-slate-200 mt-6">
              <button 
                onClick={() => setActiveRequest(null)}
                className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50"
              >
                Cancel
              </button>
              <button 
                onClick={handleReject}
                disabled={actionStatus === "pending"}
                className="px-4 py-2 bg-red-50 text-red-700 border border-red-200 rounded-lg text-sm font-medium hover:bg-red-100 disabled:opacity-50"
              >
                Reject
              </button>
              <button 
                onClick={handleApprove}
                disabled={actionStatus === "pending"}
                className="px-4 py-2 bg-[#0a4bcc] text-white rounded-lg text-sm font-medium hover:bg-[#083da8] disabled:opacity-50"
              >
                {actionStatus === "pending" ? "Processing..." : "Approve"}
              </button>
            </div>
          </div>
        )}
      </Modal>

    </div>
  );
};

export default ApprovalsView;