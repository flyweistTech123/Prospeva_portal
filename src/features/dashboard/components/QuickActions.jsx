import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Skeleton from "react-loading-skeleton";
import SendInvoiceModal from "../../payments/billing/SendInvoiceModal";
import SoftPosModal from "../../softpos/SoftPosModal";

const ICONS = {
  tapOnPhone: "M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z",
  createPayLink: "M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1",
  sendInvoice: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
  withdrawFunds: "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z",
};

// Which actions open a modal vs. navigate
const MODAL_ACTIONS = ["tapOnPhone", "sendInvoice", "withdrawFunds"];
const NAV_ACTIONS = { createPayLink: "/paylink" };

const MODAL_TITLES = {
  tapOnPhone: "Tap on Phone",
  sendInvoice: "Send Invoice",
  withdrawFunds: "Withdraw Funds",
};

const QuickActions = ({ actions = [], loading }) => {
  const navigate = useNavigate();
  const [activeModal, setActiveModal] = useState(null);

  const handleActionClick = (action) => {
    // Navigation actions (e.g. Create PayLink)
    if (NAV_ACTIONS[action.key]) {
      navigate(NAV_ACTIONS[action.key]);
      return;
    }

    // Modal actions (Tap on Phone, Send Invoice, Withdraw Funds)
    if (MODAL_ACTIONS.includes(action.key)) {
      setActiveModal(action.key);
      return;
    }

    // Fallback for unknown actions — still allow external onAction prop
    if (typeof action.onClick === "function") {
      action.onClick();
    }
  };

  const closeModal = () => setActiveModal(null);

  if (loading) {
    return (
      <div className="mt-8 mb-8">
        <div className="flex justify-between items-end mb-5">
          <div>
            <Skeleton width={100} height={12} style={{ marginBottom: 8 }} />
            <Skeleton width={260} height={28} />
          </div>
          <Skeleton width={160} height={12} className="hidden sm:block" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="bg-white border border-slate-200 p-4 rounded-xl flex items-center gap-4"
            >
              <Skeleton width={44} height={44} borderRadius={8} />
              <div className="flex-1">
                <Skeleton width={120} height={14} style={{ marginBottom: 6 }} />
                <Skeleton width={100} height={11} />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mt-8 mb-8">
      <div className="flex justify-between items-end mb-5">
        <div>
          <p className="text-[11px] font-bold text-green-600 uppercase tracking-widest mb-1">
            Quick Actions
          </p>
          <h2 className="text-2xl font-normal text-slate-800">What do you need to do?</h2>
        </div>
        <span className="text-xs text-slate-400 font-medium hidden sm:block">
          Independent review required
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {actions.map((action) => (
          <button
            key={action.key}
            onClick={() => handleActionClick(action)}
            className="bg-white border border-slate-200 p-4 rounded-xl flex items-center gap-4 hover:border-[#0a4bcc] hover:shadow-md transition-all text-left group"
          >
            <div className="w-11 h-11 bg-[#f0f5ff] text-[#0a4bcc] rounded-lg flex items-center justify-center shrink-0">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d={ICONS[action.key] || ICONS.tapOnPhone}
                />
              </svg>
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-slate-800 mb-0.5">{action.label}</p>
              <p className="text-xs text-slate-500">{action.sublabel}</p>
            </div>
            <svg
              className="w-4 h-4 text-slate-300 group-hover:text-[#0a4bcc] transition-colors"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        ))}
      </div>

      {/* ---- MODAL ---- */}
      {activeModal === "sendInvoice" && (
        <SendInvoiceModal open={true} onClose={closeModal} />
      )}
      {activeModal === "tapOnPhone" && (
        <SoftPosModal open={true} onClose={closeModal} />
      )}

      {activeModal && activeModal !== "sendInvoice" && activeModal !== "tapOnPhone" && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
          onClick={closeModal}
        >
          <div
            className="bg-white w-full max-w-md rounded-2xl shadow-xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-lg font-semibold text-slate-800">
                {MODAL_TITLES[activeModal] || "Action"}
              </h3>
              <button
                onClick={closeModal}
                className="text-slate-400 hover:text-slate-600 transition-colors"
                aria-label="Close"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/*
              Render the right modal body per action.
              Replace these placeholders with your actual modal content components.
            */}
            <div className="text-sm text-slate-600 mb-6">
              {activeModal === "tapOnPhone" && <p>Tap-on-phone flow goes here…</p>}
              {activeModal === "withdrawFunds" && <p>Withdraw-funds form goes here…</p>}
            </div>

            <div className="flex justify-end gap-3">
              <button
                onClick={closeModal}
                className="px-4 py-2 text-sm font-medium text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 text-sm font-medium text-white bg-[#0a4bcc] rounded-lg hover:bg-[#083ea8] transition-colors"
                onClick={() => {
                  // TODO: wire up submit logic per action
                  console.log("submit", activeModal);
                }}
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuickActions;