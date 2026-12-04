// src/components/ui/InlineError.jsx
import React from "react";

const InlineError = ({ message, onRetry, compact = false }) => {
  return (
    <div
      className={`flex items-center justify-between gap-3 rounded-lg border border-red-100 bg-red-50 ${
        compact ? "p-3" : "p-4"
      }`}
    >
      <div className="flex items-start gap-2">
        <svg
          className="w-4 h-4 text-red-500 mt-0.5 shrink-0"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <p className={`text-sm text-red-700 ${compact ? "text-xs" : ""}`}>
          {message || "An error occurred while loading this section."}
        </p>
      </div>
      
      {onRetry && (
        <button
          onClick={onRetry}
          className="text-xs font-semibold text-red-700 hover:underline whitespace-nowrap shrink-0"
        >
          Retry
        </button>
      )}
    </div>
  );
};

export default InlineError;