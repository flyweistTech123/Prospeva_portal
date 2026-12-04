import React from "react";

const DashboardError = ({ message, onRetry }) => (
  <div className="max-w-[1400px] mx-auto py-16 text-center">
    <p className="text-slate-700 mb-2">Couldn't load your overview.</p>
    <p className="text-sm text-slate-500 mb-6">{message}</p>
    <button
      onClick={onRetry}
      className="px-4 py-2 bg-[#0a4bcc] text-white rounded-lg text-sm font-medium"
    >
      Retry
    </button>
  </div>
);

export default DashboardError;