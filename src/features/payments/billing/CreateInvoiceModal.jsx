// src/features/payments/billing/CreateInvoiceModal.jsx
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import InlineError from "../../../components/UI/InlineError";
import Modal from "../../../components/UI/Modal";
import {
  createInvoice,
  resetCreateInvoiceState,
} from "../billing/billingSlice";
import { selectCreateInvoiceState } from "../billing/billingSelectors";

const initialForm = {
  currency: "LRD",
  amount: "",
  payerName: "",
  dueDate: "",
  reviewedDetails: false,
};

const CreateInvoiceModal = ({ open, onClose }) => {
  const dispatch = useDispatch();
  const create = useSelector(selectCreateInvoiceState);
  const [form, setForm] = useState(initialForm);

  const submitting = create.status === "pending";

  // Reset form + slice state when modal opens
  useEffect(() => {
    if (open) {
      setForm(initialForm);
      dispatch(resetCreateInvoiceState());
    }
  }, [open, dispatch]);

  // Close on successful creation
  useEffect(() => {
    if (open && create.status === "fulfilled") {
      onClose();
    }
  }, [open, create.status, onClose]);

  if (!open) return null;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await dispatch(
        createInvoice({
          currency: form.currency,
          amount: Number(form.amount),
          payerName: form.payerName.trim(),
          dueDate: form.dueDate,
          reviewedDetails: form.reviewedDetails,
        }),
      ).unwrap();
      toast.success("Invoice submitted for approval.");
    } catch (error) {
      toast.error(error?.message || "Unable to create invoice.");
    }
  };

  const canSubmit =
    form.amount > 0 &&
    form.payerName.trim() &&
    form.dueDate &&
    form.reviewedDetails &&
    !submitting;

  const handleClose = () => {
    if (!submitting) onClose();
  };

  return (
    <Modal
      isOpen={open}
      onClose={handleClose}
      title="Create invoice"
      subtitle="Issue a new invoice to a payer."
      maxWidth="max-w-md"
    >
        {create.status === "rejected" && (
          <div className="mb-4">
            <InlineError message={create.error?.message} />
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Payer name
            </label>
            <input
              type="text"
              name="payerName"
              value={form.payerName}
              onChange={handleChange}
              required
              placeholder="e.g. Postman Test Customer"
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-[#0a4bcc]"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Amount
              </label>
              <input
                type="number"
                name="amount"
                value={form.amount}
                onChange={handleChange}
                required
                min="1"
                step="0.01"
                placeholder="10000"
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-[#0a4bcc]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Currency
              </label>
              <select
                name="currency"
                value={form.currency}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-[#0a4bcc]"
              >
                <option value="LRD">LRD</option>
                <option value="USD">USD</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Due date
            </label>
            <input
              type="date"
              name="dueDate"
              value={form.dueDate}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-[#0a4bcc]"
            />
          </div>

          <label className="flex items-start gap-2 cursor-pointer">
            <input
              type="checkbox"
              name="reviewedDetails"
              checked={form.reviewedDetails}
              onChange={handleChange}
              className="mt-0.5 accent-[#0a4bcc]"
            />
            <span className="text-xs text-slate-600">
              I have reviewed the payer details and billing information.
            </span>
          </label>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={handleClose}
              disabled={submitting}
              className="px-4 py-2 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100 disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!canSubmit}
              className="px-5 py-2 rounded-lg text-sm font-medium text-white bg-[#0a4bcc] hover:bg-[#083da8] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? "Creating…" : "Create invoice"}
            </button>
          </div>
        </form>
    </Modal>
  );
};

export default CreateInvoiceModal;