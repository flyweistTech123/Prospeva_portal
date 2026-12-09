import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import Modal from "../../../components/UI/Modal";
import InlineError from "../../../components/UI/InlineError";
import {
  cancelInvoice,
  fetchInvoiceDetail,
  markInvoicePaid,
  remindInvoice,
  resetBillingOperationState,
} from "./billingSlice";
import { selectInvoiceDetailState, selectInvoiceActionState } from "./billingSelectors";
import { formatDate, formatMoney, statusBadge } from "./billingFormatters";

const InvoiceDetailModal = ({ invoiceId, onClose }) => {
  const dispatch = useDispatch();
  const detail = useSelector(selectInvoiceDetailState);
  const action = useSelector(selectInvoiceActionState);
  const [paymentAmount, setPaymentAmount] = useState("");
  const [cancelReason, setCancelReason] = useState("");
  const open = Boolean(invoiceId);

  useEffect(() => {
    if (invoiceId) {
      dispatch(resetBillingOperationState());
      dispatch(fetchInvoiceDetail(invoiceId));
      setPaymentAmount("");
      setCancelReason("");
    }
  }, [invoiceId, dispatch]);

  useEffect(() => {
    if (action.status === "fulfilled") toast.success(action.data?.message || "Invoice updated.");
  }, [action.status, action.data]);

  if (!open) return null;

  const invoice = detail.data;
  const busy = action.status === "pending";

  const handleMarkPaid = () => {
    dispatch(markInvoicePaid({
      invoiceId,
      amount: paymentAmount ? Number(paymentAmount) : null,
    }));
  };

  return (
    <Modal isOpen={open} onClose={onClose} title={invoice?.invoiceNumber || "Invoice details"} subtitle="Review and manage this invoice." maxWidth="max-w-xl">
      {detail.status === "pending" && <p className="text-sm text-slate-500">Loading invoice…</p>}
      {detail.status === "rejected" && <InlineError message={detail.error?.message} onRetry={() => dispatch(fetchInvoiceDetail(invoiceId))} />}
      {detail.status === "fulfilled" && invoice && (
        <div className="space-y-5">
          {action.status === "rejected" && <InlineError message={action.error?.message} />}
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-lg border border-slate-200 p-4">
              <p className="text-xs text-slate-500">Payer</p>
              <p className="mt-1 text-sm font-semibold text-slate-800">{invoice.payerName}</p>
            </div>
            <div className="rounded-lg border border-slate-200 p-4">
              <p className="text-xs text-slate-500">Status</p>
              <span className={`mt-2 inline-block px-2.5 py-1 text-[11px] font-bold rounded-md border ${statusBadge(invoice.status)}`}>{invoice.status}</span>
            </div>
            <div className="rounded-lg border border-slate-200 p-4">
              <p className="text-xs text-slate-500">Amount</p>
              <p className="mt-1 text-sm font-semibold text-slate-800">{formatMoney(invoice.amount, invoice.currency)}</p>
            </div>
            <div className="rounded-lg border border-slate-200 p-4">
              <p className="text-xs text-slate-500">Remaining</p>
              <p className="mt-1 text-sm font-semibold text-slate-800">{formatMoney(invoice.remaining, invoice.currency)}</p>
            </div>
            <div className="rounded-lg border border-slate-200 p-4">
              <p className="text-xs text-slate-500">Due date</p>
              <p className="mt-1 text-sm font-semibold text-slate-800">{formatDate(invoice.dueDate)}</p>
            </div>
            <div className="rounded-lg border border-slate-200 p-4">
              <p className="text-xs text-slate-500">Reminders sent</p>
              <p className="mt-1 text-sm font-semibold text-slate-800">{invoice.remindersSent ?? 0}</p>
            </div>
          </div>

          {invoice.status !== "Paid" && invoice.status !== "Cancelled" && (
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-lg border border-slate-200 p-4">
                <p className="text-sm font-semibold text-slate-800 mb-3">Record payment</p>
                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={paymentAmount}
                  onChange={(event) => setPaymentAmount(event.target.value)}
                  placeholder="Leave blank to mark paid"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                />
                <button
                  disabled={busy}
                  onClick={handleMarkPaid}
                  className="mt-3 w-full px-3 py-2 rounded-lg text-sm font-medium bg-green-600 text-white disabled:opacity-50"
                >
                  {paymentAmount ? "Record partial payment" : "Mark fully paid"}
                </button>
              </div>
              <div className="rounded-lg border border-slate-200 p-4">
                <p className="text-sm font-semibold text-slate-800 mb-3">More actions</p>
                <button
                  disabled={busy}
                  onClick={() => dispatch(remindInvoice(invoiceId))}
                  className="w-full px-3 py-2 rounded-lg text-sm font-medium border border-slate-300 text-slate-700 mb-2 disabled:opacity-50"
                >
                  Send reminder
                </button>
                <input
                  value={cancelReason}
                  onChange={(event) => setCancelReason(event.target.value)}
                  placeholder="Cancellation reason"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                />
                <button
                  disabled={busy || !cancelReason.trim()}
                  onClick={() => dispatch(cancelInvoice({ invoiceId, reason: cancelReason.trim() }))}
                  className="mt-2 w-full px-3 py-2 rounded-lg text-sm font-medium border border-red-200 text-red-700 disabled:opacity-50"
                >
                  Cancel invoice
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </Modal>
  );
};

export default InvoiceDetailModal;
