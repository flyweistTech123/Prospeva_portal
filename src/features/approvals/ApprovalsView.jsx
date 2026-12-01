import React from 'react';
import ModuleSearch from '../../components/shared/ModuleSearch';

const ApprovalsView = () => {
  return (
    <div className="max-w-[1400px] mx-auto pb-16">
      
      <ModuleSearch />

      {/* Main Content Area */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 md:p-8 shadow-sm mt-4">
        
        {/* Header */}
        <div className="mb-6">
          <h2 className="text-2xl font-normal text-slate-800 mb-2">Saved requests and independent demo review</h2>
          <p className="text-sm text-slate-500 max-w-4xl">
            Browser-local records only. Reviewer selection demonstrates separation of duties; it does not authenticate an officer or provide MFA.
          </p>
        </div>

        {/* Search & Action Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <input 
            type="text" 
            placeholder="Search reference, action or status" 
            className="flex-1 px-4 py-3 border border-slate-300 rounded-lg text-sm text-slate-700 focus:outline-none focus:border-[#0a4bcc] focus:ring-1 focus:ring-[#0a4bcc] transition-all"
          />
          <button className="px-6 py-3 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap bg-white">
            Export requests
          </button>
        </div>

        {/* Empty State */}
        <div className="py-12 flex flex-col items-center justify-center text-slate-500">
           {/* Optional: Add an icon here if desired, though the screenshot is text-only */}
           <p className="text-sm font-medium">No matching saved requests.</p>
        </div>

      </div>

    </div>
  );
};

export default ApprovalsView;