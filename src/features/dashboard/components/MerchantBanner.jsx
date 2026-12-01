import React from 'react';

const MerchantBanner = () => (
  <div className="mb-8 sm:hidden md:block lg:block">
    <div className="bg-[#fefce8] border border-[#fef08a] text-[#854d0e] px-4 py-3 rounded-t-lg flex justify-between items-center text-sm font-medium">
      <span className="flex items-center gap-2">📋 Demo environment Shared backend not connected...</span>
      <span className="text-xs font-mono opacity-70">Stop & Shop - Merchant - MRC-LBR-2081</span>
    </div>
    <div className="bg-white border border-t-0 border-slate-200 rounded-b-lg p-6 flex justify-between items-center shadow-sm">
      <div className="flex items-center gap-4">
        <div className="p-3 bg-blue-50 text-[#0a4bcc] rounded-lg">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
        </div>
        <div>
          <p className="text-xs font-bold text-green-600 tracking-widest uppercase">Verified Merchant</p>
          <h2 className="text-3xl font-normal text-slate-800">Stop & Shop</h2>
          <p className="text-sm text-slate-500">Run sales, settlements and customer payments from one place.</p>
        </div>
      </div>
      <button className="flex items-center gap-2 border border-slate-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50">
        👥 Manage connections
      </button>
    </div>
  </div>
);

export default MerchantBanner;