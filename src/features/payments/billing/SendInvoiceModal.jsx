import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import Modal from "../../../components/UI/Modal";
import InlineError from "../../../components/UI/InlineError";
import { resetBillingOperationState, sendInvoice } from "./billingSlice";
import { selectSendInvoiceState } from "./billingSelectors";

const SendInvoiceModal = ({ open, onClose }) => {
  const dispatch = useDispatch();
  const send = useSelector(selectSendInvoiceState);
  const [form, setForm] = useState({
    currency: "USD",
    amount: "",
    payerName: "",
    reviewedDetails: false,
  });

  useEffect(() => {
    if (open) {
      dispatch(resetBillingOperationState());
      setForm({ currency: "USD", amount: "", payerName: "", reviewedDetails: false });
    }
  }, [open, dispatch]);

  useEffect(() => {
    if (open && send.status === "fulfilled") {
      toast.success("Invoice submitted for maker-checker approval.");
      onClose();
    }
  }, [open, send.status, onClose]);

  if (!open) return null;

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await dispatch(sendInvoice({
        currency: form.currency,
        amount: Number(form.amount),
        payerName: form.payerName.trim(),
        reviewedDetails: form.reviewedDetails,
      })).unwrap();
    } catch (error) {
      toast.error(error?.message || "Unable to send invoice.");
    }
  };

  const canSubmit =
    form.amount > 0 &&
    form.payerName.trim() &&
    form.reviewedDetails &&
    send.status !== "pending";

  return (
    <Modal isOpen={open} onClose={onClose} title="Send invoice" subtitle="Submit an invoice for maker-checker approval." maxWidth="max-w-md">
      {send.status === "rejected" && (
        <div className="mb-4"><InlineError message={send.error?.message} /></div>
      )}
      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block">
          <span className="block text-xs font-medium text-slate-600 mb-1">Payer name</span>
          <input
            value={form.payerName}
            onChange={(event) => setForm({ ...form, payerName: event.target.value })}
            required
            placeholder="Postman Test Customer"
            className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-[#0a4bcc]"
          />
        </label>
        <div className="grid grid-cols-2 gap-4">
          <label className="block">
            <span className="block text-xs font-medium text-slate-600 mb-1">Amount</span>
            <input
              type="number"
              min="0.01"
              step="0.01"
              value={form.amount}
              onChange={(event) => setForm({ ...form, amount: event.target.value })}
              required
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-[#0a4bcc]"
            />
          </label>
          <label className="block">
            <span className="block text-xs font-medium text-slate-600 mb-1">Currency</span>
            <select
              value={form.currency}
              onChange={(event) => setForm({ ...form, currency: event.target.value })}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-[#0a4bcc]"
            >
              <option value="LRD">LRD</option>
              <option value="USD">USD</option>
            </select>
          </label>
        </div>
        <label className="flex items-start gap-2 text-xs text-slate-600">
          <input
            type="checkbox"
            checked={form.reviewedDetails}
            onChange={(event) => setForm({ ...form, reviewedDetails: event.target.checked })}
            className="mt-0.5 accent-[#0a4bcc]"
          />
          I have reviewed the payer and invoice details.
        </label>
        <div className="flex justify-end gap-2 pt-2">
          <button type="button" onClick={onClose} className="px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-lg">Cancel</button>
          <button type="submit" disabled={!canSubmit} className="px-5 py-2 text-sm font-medium text-white bg-[#0a4bcc] rounded-lg disabled:opacity-50">
            {send.status === "pending" ? "Submitting…" : "Send invoice"}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default SendInvoiceModal;
