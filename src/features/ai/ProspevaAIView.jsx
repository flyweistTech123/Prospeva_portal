import React, { useState } from 'react';
import ModuleSearch from '../../components/shared/ModuleSearch';

const ProspevaAIView = () => {
  const [activeCapability, setActiveCapability] = useState(1);

  const capabilities = [
    'Financing readiness',
    'Settlement review',
    'Sales patterns',
    'Customer collections',
  ];

  const quickQuestions = [
    'Am I ready for merchant financing?',
    'Why are three settlements still pending?',
    "Compare this week's sales with last week",
  ];

  return (
    <div className="max-w-[1400px] mx-auto pb-16">
      <ModuleSearch />

      {/* Header Section */}
      <div className="mb-8">
        <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">ProspevaAI</p>
        <h1 className="text-3xl font-normal text-slate-800 mb-2">Sales, settlement and financing analyst</h1>
        <p className="text-sm text-slate-500 max-w-3xl">
          Explore scripted responses for Stop & Shop. No live AI model is connected. Responses use sample records and do not make decisions.
        </p>
      </div>

      {/* Info Pills Row */}
      <div className="flex flex-wrap gap-3 mb-6">
        <div className="flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1.5 rounded-full border border-green-100 text-xs font-semibold">
          <span className="w-2 h-2 rounded-full bg-green-500"></span>
          Interactive demo engine
        </div>
        <div className="flex items-center gap-2 bg-slate-100 text-slate-700 px-3 py-1.5 rounded-full border border-slate-200 text-xs font-semibold">
          <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4zm0 5c0 2.21 3.582 4 8 4s8-1.79 8-4" /></svg>
          MRC-LBR-2081
        </div>
        <div className="flex items-center gap-2 bg-slate-100 text-slate-700 px-3 py-1.5 rounded-full border border-slate-200 text-xs font-semibold">
          <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
          Human approval required
        </div>
        <div className="flex items-center gap-2 bg-slate-100 text-slate-700 px-3 py-1.5 rounded-full border border-slate-200 text-xs font-semibold">
          <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          0 audit events
        </div>
      </div>

      {/* Today's Operations Brief Banner */}
      <div className="bg-gradient-to-r from-[#0f2f6a] to-[#5c35d9] rounded-xl p-6 md:p-8 mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-lg">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center shrink-0 mt-1">
            <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
          </div>
          <div>
            <p className="text-[10px] font-bold text-blue-200 uppercase tracking-widest mb-1">Today's Operations Brief</p>
            <h2 className="text-xl font-semibold text-white mb-1">Stop & Shop</h2>
            <p className="text-sm text-blue-100 max-w-2xl">
              Sales are ahead of the recent average. One pay-on-account item, three settlements and one merchant-financing request need review.
            </p>
          </div>
        </div>
        <span className="bg-white/10 text-white/80 border border-white/20 px-3 py-1 rounded-full text-[10px] font-medium tracking-wide whitespace-nowrap">
          Demo records · refreshed now
        </span>
      </div>

      {/* Main Interface Layout */}
      <div className="flex flex-col lg:flex-row gap-6">
        
        {/* LEFT: Active Capabilities */}
        <div className="w-full lg:w-72 shrink-0">
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm sticky top-6">
            <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Active Capabilities</p>
            <h2 className="text-xl font-normal text-slate-800 mb-4">Merchant intelligence</h2>
            
            <div className="space-y-2">
              {capabilities.map((cap, i) => (
                <button 
                  key={i}
                  onClick={() => setActiveCapability(i + 1)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    activeCapability === i + 1 
                      ? 'bg-[#f0f5ff] text-[#0a4bcc]' 
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                      activeCapability === i + 1 ? 'bg-[#0a4bcc] text-white' : 'bg-slate-100 text-slate-500'
                    }`}>{i + 1}</span>
                    {cap}
                  </div>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                </button>
              ))}
            </div>

            <div className="mt-6 bg-[#f0fdf4] border border-green-100 rounded-lg p-4 flex gap-3 items-start">
              <svg className="w-5 h-5 text-green-600 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
              <div>
                <p className="text-sm font-semibold text-green-800">Scope enforced</p>
                <p className="text-xs text-green-700 mt-0.5">Only records authorized for Stop & Shop are available.</p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: Chat Area */}
        <div className="flex-1 flex flex-col min-w-0">
          
          {/* Quick Questions Scroller */}
          <div className="flex gap-3 overflow-x-auto pb-4 hide-scrollbar mb-2">
            {quickQuestions.map((q, i) => (
              <button key={i} className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:border-[#0a4bcc] hover:text-[#0a4bcc] whitespace-nowrap transition-colors shrink-0 shadow-sm">
                <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                {q}
              </button>
            ))}
          </div>

          {/* Chat Thread Container */}
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm flex flex-col min-h-[500px]">
            
            <div className="flex-1 p-6 space-y-8">
              
              {/* Message 1 */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-[#0a4bcc] text-white rounded-lg flex items-center justify-center font-bold text-xs shrink-0">AI</div>
                  <p className="text-sm font-semibold text-slate-800">Am I ready for merchant financing?</p>
                </div>
                
                <div className="bg-slate-50 rounded-xl p-6 border border-slate-100 ml-11">
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">ProspevaAI Analysis</p>
                  <p className="text-sm text-slate-700 leading-relaxed mb-6">
                    The demo evidence shows a medium enterprise, USD 125,420 in verified trailing sales, four branches, 98.7% settlement completion and positive customer-demand movement. This supports lender review—not approval. Confirm consent, requested use, obligations and outstanding risk conditions before an assigned lender decides its own structure and terms.
                  </p>

                  {/* Evidence Box */}
                  <div className="bg-white border border-slate-200 rounded-lg p-4 mb-6">
                    <div className="flex items-center gap-2 mb-3">
                       <svg className="w-4 h-4 text-[#0a4bcc]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                       <span className="text-xs font-bold text-slate-700">Evidence used (3)</span>
                    </div>
                    <div className="space-y-2">
                      <div className="bg-slate-50 rounded p-2 text-xs text-slate-600">MRC-LBR-2081 · Active Merchant organization</div>
                      <div className="bg-slate-50 rounded p-2 text-xs text-slate-600">Kelvin F. · Card sale · Main store · Settled</div>
                      <div className="bg-slate-50 rounded p-2 text-xs text-slate-600">COR-DEMO-88421 · Prototype evidence set</div>
                    </div>
                  </div>

                  {/* Recommended Steps */}
                  <p className="text-xs font-bold text-slate-700 mb-3">Recommended review steps</p>
                  <ul className="space-y-2 mb-6">
                    <li className="flex items-center gap-2 text-sm text-slate-600"><svg className="w-4 h-4 text-green-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg> Open the related records</li>
                    <li className="flex items-center gap-2 text-sm text-slate-600"><svg className="w-4 h-4 text-green-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg> Confirm the assigned owner and SLA</li>
                    <li className="flex items-center gap-2 text-sm text-slate-600"><svg className="w-4 h-4 text-green-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg> Prepare a governed review—do not execute automatically</li>
                  </ul>

                  <div className="flex flex-col sm:flex-row justify-between items-center pt-4 border-t border-slate-200 gap-4">
                    <p className="text-[10px] text-slate-400">Scripted illustration · sample records</p>
                    <button className="px-4 py-2 border border-[#0a4bcc] text-[#0a4bcc] rounded-lg text-xs font-semibold hover:bg-blue-50 transition-colors w-full sm:w-auto">Prepare review draft</button>
                  </div>
                </div>
              </div>

            </div>

            {/* Chat Input Area */}
            <div className="p-4 border-t border-slate-200 bg-white rounded-b-xl">
               <div className="flex items-center gap-2 bg-white border border-slate-300 rounded-xl p-2 shadow-sm focus-within:ring-2 focus-within:ring-[#0a4bcc]/20 focus-within:border-[#0a4bcc] transition-all">
                  <svg className="w-5 h-5 text-[#5c35d9] ml-2 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                  <input 
                    type="text" 
                    placeholder="Ask ProspevaAI about merchant operations" 
                    className="flex-1 bg-transparent border-none focus:outline-none text-sm text-slate-700 px-2 py-1 placeholder-slate-400"
                  />
                  <button className="px-3 py-1.5 text-xs font-medium text-slate-500 hover:text-slate-700">Clear</button>
                  <button className="px-4 py-2 bg-[#0a4bcc] hover:bg-[#083da8] text-white text-sm font-medium rounded-lg flex items-center gap-2">
                    Analyze <span aria-hidden="true">&rarr;</span>
                  </button>
               </div>
               <p className="text-[10px] text-slate-400 mt-3 flex items-start gap-1.5 justify-center text-center">
                  <svg className="w-3.5 h-3.5 text-green-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  ProspevaAI cannot move money, approve credit or KYC, release holds, change fees or FX, modify permissions, or activate providers. Production answers will cite backend source records and be audit logged.
               </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ProspevaAIView;