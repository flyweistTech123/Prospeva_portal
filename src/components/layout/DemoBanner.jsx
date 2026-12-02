import React from 'react';

const DemoBanner = () => {
  return (
    <div className="bg-[#fefce8] border-b border-[#fef08a] text-[#854d0e] px-6 py-3 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-sm font-medium">
      
      {/* Left Side: Icon and Text */}
      <div className="flex items-center gap-2">
        <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4zm0 5c0 2.21 3.582 4 8 4s8-1.79 8-4" />
        </svg>
        <p>
          <span className="font-bold">Demo environment</span> Shared backend not connected · external payment rails and provider integrations are disabled.
        </p>
      </div>

      {/* Right Side: Workspace Info */}
      <div className="text-[#a16207] text-xs font-semibold whitespace-nowrap sm:ml-4">
        Stop & Shop · Merchant · MRC-LBR-2081
      </div>
      
    </div>
  );
};

export default DemoBanner;