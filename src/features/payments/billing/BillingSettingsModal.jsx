import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import Modal from "../../../components/UI/Modal";
import InlineError from "../../../components/UI/InlineError";
import { fetchBillingSettings, updateBillingSettings } from "./billingSlice";
import { selectBillingSettingsState } from "./billingSelectors";

const BillingSettingsModal = ({ open, onClose }) => {
  const dispatch = useDispatch();
  const settings = useSelector(selectBillingSettingsState);
  const [form, setForm] = useState({
    recurringBilling: false,
    partialPayments: false,
    smsReminders: false,
    reminderDaysBefore: 3,
  });

  useEffect(() => {
    if (open) dispatch(fetchBillingSettings());
  }, [open, dispatch]);

  useEffect(() => {
    if (settings.status === "fulfilled" && settings.data) {
      const items = settings.data.data || settings.data;
      const values = Array.isArray(items)
        ? Object.fromEntries(items.map((item) => [item.key, item.enabled]))
        : settings.data;
      setForm({
        recurringBilling: Boolean(values.recurringBilling),
        partialPayments: Boolean(values.partialPayments),
        smsReminders: Boolean(values.smsReminders),
        reminderDaysBefore: settings.data.reminderDaysBefore ?? 3,
      });
    }
  }, [settings.status, settings.data]);

  if (!open) return null;

  const save = async () => {
    try {
      await dispatch(updateBillingSettings({
        recurringBilling: form.recurringBilling,
        partialPayments: form.partialPayments,
        smsReminders: form.smsReminders,
        reminderDaysBefore: Number(form.reminderDaysBefore),
      })).unwrap();
      toast.success("Billing settings saved.");
      onClose();
    } catch (error) {
      toast.error(error?.message || "Unable to save billing settings.");
    }
  };

  return (
    <Modal isOpen={open} onClose={onClose} title="Billing settings" subtitle="Control recurring invoices, partial payments and SMS reminders." maxWidth="max-w-md">
      {settings.status === "pending" && <p className="text-sm text-slate-500">Loading settings…</p>}
      {settings.status === "rejected" && (
        <div className="mb-4">
          <InlineError message={settings.error?.message} onRetry={() => dispatch(fetchBillingSettings())} />
        </div>
      )}
      {settings.status !== "pending" && (
        <div className="space-y-4">
          {[
            ["recurringBilling", "Recurring billing", "Automatically issue the next approved request"],
            ["partialPayments", "Partial payments", "Accept approved installments against a balance"],
            ["smsReminders", "SMS reminders", "Send before the due date and after missed payment"],
          ].map(([key, title, detail]) => (
            <label key={key} className="flex items-start justify-between gap-4 rounded-lg border border-slate-200 p-4">
              <span>
                <span className="block text-sm font-semibold text-slate-800">{title}</span>
                <span className="block mt-1 text-xs text-slate-500">{detail}</span>
              </span>
              <input
                type="checkbox"
                checked={form[key]}
                onChange={(event) => setForm({ ...form, [key]: event.target.checked })}
                className="mt-1 accent-[#0a4bcc]"
              />
            </label>
          ))}
          <label className="block">
            <span className="block text-xs font-medium text-slate-600 mb-1">Reminder days before due date</span>
            <input
              type="number"
              min="0"
              max="365"
              value={form.reminderDaysBefore}
              onChange={(event) => setForm({ ...form, reminderDaysBefore: event.target.value })}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
            />
          </label>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-lg">Cancel</button>
            <button type="button" onClick={save} className="px-5 py-2 text-sm font-medium text-white bg-[#0a4bcc] rounded-lg">Save settings</button>
          </div>
        </div>
      )}
    </Modal>
  );
};

export default BillingSettingsModal;
