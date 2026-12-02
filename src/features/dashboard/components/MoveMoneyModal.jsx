import React, { useState } from 'react';
import Modal from '../../../components/UI/Modal';

const MoveMoneyModal = ({ isOpen, onClose }) => {
  const [isSourceOpen, setIsSourceOpen] = useState(false);

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose}
      title="Move money"
      subtitle="Overview · MRC-LBR-2081 · Sample data only"
      maxWidth="max-w-3xl" // 👈 Set the width of the modal here
    >
      <div className="space-y-6">
        
        {/* Info Banner */}
        <div className="bg-[#f0f5ff] border border-blue-100 rounded-lg p-4 text-sm text-[#0a4bcc]">
          Prepare a request for review. Live integrations, identity checks, signatures and money movement require the connected backend.
        </div>

        {/* Download Button */}
        <button className="w-full py-2.5 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors bg-white">
          Download sample source data
        </button>

        {/* Collapsible Source Records */}
        <div className="border border-slate-200 rounded-lg overflow-hidden">
          <button 
            onClick={() => setIsSourceOpen(!isSourceOpen)}
            className="w-full flex items-center gap-2 p-4 bg-white hover:bg-slate-50 transition-colors text-sm font-medium text-slate-700 text-left"
          >
            <svg 
              className={`w-4 h-4 text-slate-400 transition-transform ${isSourceOpen ? 'rotate-90' : ''}`} 
              fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
            Source records and current settings
          </button>
          
          {isSourceOpen && (
            <div className="bg-slate-50 p-4 border-t border-slate-200 text-xs font-mono text-slate-600 space-y-1.5 max-h-40 overflow-y-auto custom-scrollbar">
              <p>Find a module:</p>
              <p>Search records:</p>
              <p>Select visible records: false</p>
              <p>Select James Doe: false</p>
              <p>Select Kelvin F.: false</p>
              <p>Select Martha K.: false</p>
              <p>Find a module</p>
              <p>VERIFIED MERCHANT</p>
              <p>Stop & Shop</p>
              <p className="pt-2">Run sales, settlements and customer payments from one place.</p>
            </div>
          )}
        </div>

        {/* Form Fields Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Recipient or beneficiary reference</label>
            <input type="text" className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-[#0a4bcc] text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Amount</label>
            <input type="number" className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-[#0a4bcc] text-sm" />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Currency</label>
            <select className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-[#0a4bcc] text-sm text-slate-700 bg-white">
              <option>Choose an option</option>
              <option>USD</option>
              <option>LRD</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Destination alias (sample only)</label>
            <input type="text" className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-[#0a4bcc] text-sm" />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Funding or original transaction reference</label>
            <input type="text" className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-[#0a4bcc] text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Purpose</label>
            <input type="text" className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-[#0a4bcc] text-sm" />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Record reference</label>
            <input type="text" className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-[#0a4bcc] text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Reason and findings</label>
            <textarea rows="1" className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-[#0a4bcc] text-sm resize-none"></textarea>
          </div>
        </div>

        {/* File Upload */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Sample evidence file (name only, up to 5 MB)</label>
          <div className="flex items-center border border-slate-300 rounded-lg overflow-hidden bg-white">
            <div className="px-3 py-2 bg-slate-50 border-r border-slate-300 text-sm font-medium text-slate-700 whitespace-nowrap">
              Choose File
            </div>
            <div className="px-3 text-sm text-slate-500">No file chosen</div>
          </div>
        </div>

        {/* Checkbox */}
        <label className="flex items-start gap-3 p-4 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-50 transition-colors">
          <input type="checkbox" className="mt-0.5 w-4 h-4 text-[#0a4bcc] rounded border-slate-300 focus:ring-[#0a4bcc]" />
          <span className="text-sm text-slate-600">
            I reviewed the reference, evidence and impact. This is a demo request requiring independent review.
          </span>
        </label>

      </div>

      {/* Footer Actions */}
      <div className="mt-8 pt-4 border-t border-slate-200 flex justify-end gap-3">
        <button 
          onClick={onClose}
          className="px-5 py-2.5 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
        >
          Save draft
        </button>
        <button className="px-5 py-2.5 bg-[#0a4bcc] hover:bg-[#083da8] text-white rounded-lg text-sm font-medium transition-colors">
          Review request
        </button>
      </div>
    </Modal>
  );
};

export default MoveMoneyModal;