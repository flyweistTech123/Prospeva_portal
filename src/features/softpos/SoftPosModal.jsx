import React, { useState } from "react";
import toast from "react-hot-toast";
import Modal from "../../components/UI/Modal";
import InlineError from "../../components/UI/InlineError";
import { activateSoftPosSession, reviewSoftPosRoute, simulateSoftPosTap } from "./softposService";

const INITIAL_FORM = {
  currency: "LRD",
  amount: "",
  saleReference: "",
  cardSource: "Prospeva digital card",
};

const money = (amount, currency) => (
  `${new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(Number(amount || 0))} ${currency}`
);

const SoftPosModal = ({ open, onClose }) => {
  const [form, setForm] = useState(INITIAL_FORM);
  const [review, setReview] = useState(null);
  const [session, setSession] = useState(null);
  const [tapResult, setTapResult] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState("");

  const handleClose = () => {
    if (busy) return;
    setForm(INITIAL_FORM);
    setReview(null);
    setSession(null);
    setTapResult(null);
    setError("");
    onClose();
  };

  const updateForm = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setReview(null);
    setError("");
  };

  const handleReview = async (event) => {
    event.preventDefault();
    setBusy("review");
    setError("");
    setSession(null);
    setTapResult(null);
    try {
      const response = await reviewSoftPosRoute({
        currency: form.currency,
        amount: Number(form.amount),
        cardSource: form.cardSource,
      });
      setReview(response.data);
      toast.success(response.message || "Payment route reviewed.");
    } catch (requestError) {
      const message = requestError.message || "Unable to review this payment route.";
      setError(message);
      toast.error(message);
    } finally {
      setBusy("");
    }
  };

  const handleActivate = async () => {
    setBusy("activate");
    setError("");
    try {
      const response = await activateSoftPosSession({
        currency: form.currency,
        amount: Number(form.amount),
        saleReference: form.saleReference.trim(),
        cardSource: form.cardSource,
      });
      setSession(response.data);
      toast.success(response.message || "SoftPOS session activated.");
    } catch (requestError) {
      const message = requestError.message || "Unable to activate a SoftPOS session.";
      setError(message);
      toast.error(message);
    } finally {
      setBusy("");
    }
  };

  const handleSimulateTap = async () => {
    const sessionId = session?.session?._id;
    if (!sessionId) {
      setError("The active SoftPOS session did not include a session ID.");
      return;
    }
    setBusy("tap");
    setError("");
    try {
      const response = await simulateSoftPosTap(sessionId);
      setTapResult(response);
      toast.success(response.message || "Card tap processed.");
    } catch (requestError) {
      const message = requestError.message || "Unable to simulate the card tap.";
      setError(message);
      toast.error(message);
    } finally {
      setBusy("");
    }
  };

  const route = review?.route;
  const activeSession = session?.session;

  return (
    <Modal
      isOpen={open}
      onClose={handleClose}
      title="Tap on Phone"
      subtitle="Accept contactless card payments directly on this device."
      maxWidth="max-w-lg"
    >
      {error && <div className="mb-4"><InlineError message={error} /></div>}

      {tapResult ? (
        <div className="space-y-4">
          <div className="rounded-lg border border-green-200 bg-green-50 p-4">
            <p className="font-semibold text-green-800">{tapResult.message || tapResult.data?.message || "Tap simulation completed."}</p>
            <p className="mt-1 text-sm text-green-700">
              {tapResult.data?.session?.status || tapResult.data?.status || "Payment session processed"}
              {activeSession?.amount != null ? ` · ${money(activeSession.amount, activeSession.currency)}` : ""}
            </p>
          </div>
          <button type="button" onClick={handleClose} className="w-full px-4 py-2.5 bg-[#0a4bcc] text-white rounded-lg text-sm font-medium">
            Done
          </button>
        </div>
      ) : activeSession ? (
        <div className="space-y-5">
          <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
            <div className="flex items-center justify-between gap-3">
              <p className="font-semibold text-blue-900">{session.message || "SoftPOS session active — tap card or phone."}</p>
              <span className="rounded-full bg-white px-2.5 py-1 text-xs font-bold text-blue-800">{activeSession.status}</span>
            </div>
            <p className="mt-2 text-sm text-blue-800">
              {money(activeSession.amount, activeSession.currency)} · {activeSession.counterpartyName}
            </p>
            <p className="mt-1 text-xs text-blue-700">{activeSession.description}</p>
            {session.sessionExpiresInSeconds && (
              <p className="mt-2 text-xs text-blue-700">Session expires in {session.sessionExpiresInSeconds} seconds.</p>
            )}
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={handleClose} disabled={Boolean(busy)} className="px-4 py-2 rounded-lg border border-slate-300 text-sm text-slate-700 disabled:opacity-50">
              Close
            </button>
            <button type="button" onClick={handleSimulateTap} disabled={Boolean(busy)} className="px-5 py-2 rounded-lg bg-[#0a4bcc] text-sm font-medium text-white disabled:opacity-50">
              {busy === "tap" ? "Processing tap…" : "Simulate card tap"}
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleReview} className="space-y-4">
          <label className="block">
            <span className="mb-1 block text-xs font-medium text-slate-600">Sale reference</span>
            <input
              required
              maxLength={120}
              value={form.saleReference}
              onChange={(event) => updateForm("saleReference", event.target.value)}
              placeholder="Walk-in sale"
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:border-[#0a4bcc] focus:outline-none"
            />
          </label>

          <div className="grid grid-cols-2 gap-4">
            <label className="block">
              <span className="mb-1 block text-xs font-medium text-slate-600">Amount</span>
              <input
                type="number"
                required
                min="0.01"
                step="0.01"
                value={form.amount}
                onChange={(event) => updateForm("amount", event.target.value)}
                placeholder="5000"
                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:border-[#0a4bcc] focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-medium text-slate-600">Currency</span>
              <select
                value={form.currency}
                onChange={(event) => updateForm("currency", event.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-[#0a4bcc] focus:outline-none"
              >
                <option value="LRD">LRD</option>
                <option value="USD">USD</option>
              </select>
            </label>
          </div>

          <label className="block">
            <span className="mb-1 block text-xs font-medium text-slate-600">Card source</span>
            <select
              value={form.cardSource}
              onChange={(event) => updateForm("cardSource", event.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-[#0a4bcc] focus:outline-none"
            >
              <option>Prospeva digital card</option>
              <option>Prospeva card</option>
            </select>
          </label>

          {route && (
            <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Route review</p>
                <p className="mt-1 text-sm font-semibold text-slate-800">{route.paymentRail} · {route.settlementEstimate}</p>
                {route.exchangeRateNote && <p className="text-xs text-slate-500">{route.exchangeRateNote}</p>}
              </div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                <span className="text-slate-500">Prospeva fee</span>
                <span className="text-right text-slate-800">{money(route.prosperaFee, form.currency)}</span>
                <span className="text-slate-500">Partner fee</span>
                <span className="text-right text-slate-800">{money(route.partnerFee, form.currency)}</span>
                <span className="text-slate-500">Recipient receives</span>
                <span className="text-right font-medium text-slate-800">{money(route.recipientReceives, form.currency)}</span>
                <span className="text-slate-500">Total payer debit</span>
                <span className="text-right font-semibold text-slate-800">{money(route.totalPayerDebit, form.currency)}</span>
              </div>
            </div>
          )}

          <div className="flex justify-end gap-2 border-t border-slate-200 pt-4">
            <button type="button" onClick={handleClose} disabled={Boolean(busy)} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 disabled:opacity-50">
              Cancel
            </button>
            {!review ? (
              <button
                type="submit"
                disabled={!form.amount || Number(form.amount) <= 0 || !form.saleReference.trim() || Boolean(busy)}
                className="rounded-lg bg-[#0a4bcc] px-4 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                {busy === "review" ? "Reviewing route…" : "Review payment"}
              </button>
            ) : (
              <button
                type="button"
                onClick={handleActivate}
                disabled={Boolean(busy)}
                className="rounded-lg bg-[#0a4bcc] px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
              >
                {busy === "activate" ? "Activating…" : "Start card session"}
              </button>
            )}
          </div>
        </form>
      )}
    </Modal>
  );
};

export default SoftPosModal;
