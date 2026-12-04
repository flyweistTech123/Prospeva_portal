// src/features/dashboard/components/SmartRouteBanner.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import Skeleton from "react-loading-skeleton";

// ── Style maps ─────────────────────────────────────────────────
const STATUS_STYLES = {
  READY: "bg-green-100 text-green-700",
  PREVIEW: "bg-blue-100 text-blue-700",
  PENDING: "bg-amber-100 text-amber-700",
  OFFLINE: "bg-slate-200 text-slate-600",
};

const AVAILABILITY_STYLES = {
  "Integration pending": "bg-slate-100 text-slate-600",
  "Certification required": "bg-amber-50 text-amber-700",
  "Not configured": "bg-slate-100 text-slate-500",
};

// ── Component ──────────────────────────────────────────────────
const SmartRouteBanner = ({ smartRoute, loading }) => {
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="mt-6">
        <Skeleton height={140} borderRadius={12} />
      </div>
    );
  }

  if (!smartRoute) return null;

  const statusClass = STATUS_STYLES[smartRoute.status] || STATUS_STYLES.OFFLINE;

  return (
    <div className="mt-6 bg-[#f0fdf4] border border-[#dcfce7] rounded-xl p-5 md:p-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 bg-white rounded-lg shadow-sm border border-green-100 flex items-center justify-center shrink-0 text-[#0a4bcc]">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <p className="text-[10px] font-bold text-green-700 uppercase tracking-widest">
                {smartRoute.label}
              </p>
              <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${statusClass}`}>
                {smartRoute.status}
              </span>
            </div>
            <p className="text-sm font-semibold text-slate-800">{smartRoute.note}</p>
          </div>
        </div>

        <button
          onClick={() => navigate("/overview/smart-route-view")}
          className="flex items-center gap-2 text-sm font-medium text-[#0a4bcc] hover:underline whitespace-nowrap"
        >
          View routing <span aria-hidden="true">&rarr;</span>
        </button>
      </div>

      {/* Optional inline chip preview */}
      {smartRoute.quoteContents?.length > 0 && (
        <div className="mt-4">
          <div className="flex flex-wrap gap-2">
            {smartRoute.quoteContents.map((item) => (
              <span
                key={item}
                className="text-[11px] font-medium bg-white border border-green-100 text-slate-600 px-2.5 py-1 rounded-md"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SmartRouteBanner;