import React, { useState } from "react";
import toast from "react-hot-toast";

import { useMoveFundsOptions } from "./hooks/useMoveFundsOptions";
import Skeleton from "react-loading-skeleton";
import { formatMoney } from "./financialFormatters";
import {
  reviewFundsTransfer,
  submitFundsTransfer,
} from "./financialsService";
import Modal from "../../components/ui/Modal";

const MoveFundsModal = ({ isOpen, onClose }) => {
  const { data, loading, error, refetch } = useMoveFundsOptions();
  const [workflow, setWorkflow] = useState("moveFunds");
  const [from, setFrom] = useState("");
  const [currency, setCurrency] = useState("");
  const [amount, setAmount] = useState("");
  const [reference, setReference] = useState("");
  const [review, setReview] = useState(null);
  const [reviewing, setReviewing] = useState(false);
  const [reviewError, setReviewError] = useState("");
  const [reviewedDetails, setReviewedDetails] = useState(false);
  const [submission, setSubmission] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState("");
  const selectedFrom = from || data?.from?.[0] || "";
  const selectedCurrency = currency || data?.currency?.[0] || "";
  const isWithdraw = workflow === "withdrawFunds";

  const clearReview = () => {
    setReview(null);
    setReviewError("");
    setReviewedDetails(false);
    setSubmission(null);
    setSubmissionError("");
  };

  const handleReview = async (event) => {
    event.preventDefault();
    setReviewing(true);
    setReviewError("");
    setSubmission(null);
    setSubmissionError("");
    setReviewedDetails(false);
    try {
      const result = await reviewFundsTransfer(workflow, {
        currency: selectedCurrency,
        amount: Number(amount),
        from: selectedFrom,
      });
      setReview(result);
    } catch (requestError) {
      const message = requestError.message || "Unable to review this request.";
      setReviewError(message);
      toast.error(message);
    } finally {
      setReviewing(false);
    }
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    setSubmissionError("");
    try {
      const result = await submitFundsTransfer(workflow, {
        currency: selectedCurrency,
        amount: Number(amount),
        from: selectedFrom,
        ...(reference.trim() ? { reference: reference.trim() } : {}),
        reviewedDetails: true,
      });
      setSubmission(result);
      toast.success(result?.message || "Submitted for maker-checker approval.");
    } catch (requestError) {
      const message = requestError.message || "Unable to submit this request.";
      setSubmissionError(message);
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  const route = review?.route;
  const canReview =
    Boolean(selectedFrom && selectedCurrency) &&
    Number.isFinite(Number(amount)) &&
    Number(amount) > 0;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isWithdraw ? "Withdraw funds" : "Move funds"}
      subtitle="Review the route and submit for maker-checker approval"
    >
      {loading && <Skeleton height={180} />}

      {error && (
        <div className="flex items-center justify-between gap-3">
          <p role="alert" className="text-sm text-red-600">Couldn't load options: {error}</p>
          <button onClick={refetch} className="text-sm font-medium text-[#0a4bcc]">Retry</button>
        </div>
      )}

      {submission ? (
        <div className="space-y-4 py-2">
          <div className="rounded-lg border border-green-200 bg-green-50 p-4">
            <p className="font-semibold text-green-800">
              Submitted for maker-checker approval.
            </p>
            <p className="mt-1 text-sm text-green-700">
              Status: {submission.status || "Pending"}
              {submission._id ? ` · Reference ID: ${submission._id}` : ""}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-lg bg-[#0a4bcc] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#083da8]"
          >
            Done
          </button>
        </div>
      ) : data && (
        <form onSubmit={handleReview} className="space-y-4">
          <div>
            <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-500">
              Request type
            </span>
            <div className="grid grid-cols-2 gap-2">
              {[
                { value: "moveFunds", label: "Move funds" },
                { value: "withdrawFunds", label: "Withdraw funds" },
              ].map((option) => (
                <button
                  key={option.value}
                  type="button"
                  disabled={reviewing || submitting}
                  aria-pressed={workflow === option.value}
                  onClick={() => {
                    if (workflow !== option.value) {
                      setWorkflow(option.value);
                      clearReview();
                    }
                  }}
                  className={`rounded-lg border px-3 py-2 text-sm font-medium ${
                    workflow === option.value
                      ? "border-[#0a4bcc] bg-blue-50 text-[#0a4bcc]"
                      : "border-slate-200 text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-500 uppercase tracking-wider mb-1.5">
              From
            </label>
            <select
              disabled={reviewing || submitting}
              value={selectedFrom}
              onChange={(e) => {
                setFrom(e.target.value);
                clearReview();
              }}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-[#0a4bcc]"
            >
              {data.from.map((f) => <option key={f}>{f}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-500 uppercase tracking-wider mb-1.5">
              Currency
            </label>
            <select
              disabled={reviewing || submitting}
              value={selectedCurrency}
              onChange={(e) => {
                setCurrency(e.target.value);
                clearReview();
              }}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-[#0a4bcc]"
            >
              {data.currency.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-500 uppercase tracking-wider mb-1.5">
              Amount
            </label>
            <input
              type="number"
              disabled={reviewing || submitting}
              min="0.01"
              step="0.01"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value);
                clearReview();
              }}
              placeholder="0.00"
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-[#0a4bcc]"
            />
          </div>

          {review && (
            <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Route review
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-800">
                  {route?.paymentRail || "Route"} · {route?.settlementEstimate || "Settlement timing unavailable"}
                </p>
                {route?.exchangeRateNote && (
                  <p className="text-xs text-slate-500">{route.exchangeRateNote}</p>
                )}
              </div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                <span className="text-slate-500">Prospeva fee</span>
                <span className="text-right text-slate-800">{formatMoney(route?.prosperaFee, selectedCurrency)}</span>
                <span className="text-slate-500">Partner fee</span>
                <span className="text-right text-slate-800">{formatMoney(route?.partnerFee, selectedCurrency)}</span>
                <span className="text-slate-500">Recipient receives</span>
                <span className="text-right font-medium text-slate-800">{formatMoney(route?.recipientReceives, selectedCurrency)}</span>
                <span className="text-slate-500">Total payer debit</span>
                <span className="text-right font-semibold text-slate-800">{formatMoney(route?.totalPayerDebit, selectedCurrency)}</span>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-500">
                  Reference (optional)
                </label>
                <input
                  type="text"
                  disabled={submitting}
                  value={reference}
                  onChange={(event) => setReference(event.target.value)}
                  maxLength={120}
                  placeholder="Add a note for the approval request"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#0a4bcc] focus:outline-none"
                />
              </div>
              <label className="flex items-start gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={reviewedDetails}
                  onChange={(event) => setReviewedDetails(event.target.checked)}
                  className="mt-1"
                />
                <span>
                  I reviewed the amount, fees, recipient proceeds, and settlement route. Submit this request for approval.
                </span>
              </label>
            </div>
          )}

          {reviewError && <p role="alert" className="text-sm text-red-600">{reviewError}</p>}
          {submissionError && <p role="alert" className="text-sm text-red-600">{submissionError}</p>}

          <div className="flex justify-end gap-2 border-t border-slate-200 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            {!review ? (
              <button
                type="submit"
                disabled={!canReview || reviewing}
                className="rounded-lg bg-[#0a4bcc] px-4 py-2 text-sm font-medium text-white hover:bg-[#083da8] disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                {reviewing ? "Reviewing..." : "Review route"}
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={!reviewedDetails || submitting}
                className="rounded-lg bg-[#0a4bcc] px-4 py-2 text-sm font-medium text-white hover:bg-[#083da8] disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                {submitting ? "Submitting..." : "Submit for approval"}
              </button>
            )}
          </div>
        </form>
      )}
    </Modal>
  );
};

export default MoveFundsModal;