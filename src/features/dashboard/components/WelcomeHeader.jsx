import React from "react";
import Skeleton from "react-loading-skeleton";

const WelcomeHeader = ({ greeting, heading, isOnline, officerName, loading }) => {
  if (loading) {
    return (
      <div className="flex items-center justify-between mb-6">
        <div>
          <Skeleton width={120} height={14} />
          <Skeleton width={180} height={28} style={{ marginTop: 8 }} />
        </div>
        <Skeleton width={60} height={16} />
      </div>
    );
  }

  return (
    <div className="flex items-center justify-between mb-6">
      <div>
        <p className="text-sm text-slate-500">
          {greeting || "Welcome"}
          {officerName ? `, ${officerName}` : ""}
        </p>
        <h1 className="text-3xl font-normal text-slate-800">
          {heading || "Overview"}
        </h1>
      </div>
      <span className="flex items-center gap-2 text-xs font-medium text-slate-600">
        <span
          className={`w-2 h-2 rounded-full ${
            isOnline ? "bg-green-500" : "bg-slate-400"
          }`}
        />
        {isOnline ? "Online" : "Offline"}
      </span>
    </div>
  );
};

export default WelcomeHeader;