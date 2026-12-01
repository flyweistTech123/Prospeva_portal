import React from 'react';

const ModuleSearch = () => {
  return (
    <div className="mb-6">
      <label className="block text-sm font-medium text-slate-700 mb-2">Find a module</label>
      <input
        type="text"
        placeholder="Payments, reports, people..."
        className="w-full max-w-2xl px-4 py-3 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a4bcc] focus:border-transparent transition-all text-slate-800 placeholder-slate-400 shadow-sm"
      />
    </div>
  );
};

// 🚨 THIS IS THE MISSING LINE 🚨
export default ModuleSearch; 