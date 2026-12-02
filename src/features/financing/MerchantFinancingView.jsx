import React, { useState } from 'react';
import ModuleSearch from '../../components/shared/ModuleSearch';

const MerchantFinancingView = () => {
  const [activeTab, setActiveTab] = useState('Assigned lenders');

  return (
    <div className="max-w-[1400px] mx-auto pb-16">
      <ModuleSearch />

      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Merchant Financing</p>
          <h1 className="text-3xl font-normal text-slate-800 mb-2">Financing matched to your verified business</h1>
          <p className="text-sm text-slate-500 max-w-3xl">
            View offers only from lenders assigned to your merchant profile. Each lender sets its own products, pricing, limits, approval rules and repayment structure.
          </p>
        </div>
        <button className="flex items-center gap-2 bg-[#0a4bcc] hover:bg-[#083da8] text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors shrink-0 shadow-sm">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
          Request financing
        </button>
      </div>

      {/* 1. Info Banner */}
      <div className="bg-[#f0f5ff] border border-[#dbeafe] rounded-xl p-6 mb-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-[#0a4bcc] shrink-0">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
          </div>
          <div>
            <p className="text-xs font-bold text-[#0a4bcc] uppercase tracking-widest mb-1">Prospeva Facilitates · The Lender Decides</p>
            <h2 className="text-xl font-normal text-slate-800 mb-1">No universal financing structure</h2>
            <p className="text-sm text-slate-500">
              Prospeva securely presents consented, verified business evidence. Assigned lenders independently assess the request, define terms and make the credit decision.
            </p>
          </div>
        </div>
        <span className="bg-white text-[#0a4bcc] px-3 py-1 rounded-full text-xs font-semibold border border-blue-100 shrink-0">Demo data</span>
      </div>

      {/* 2. Top Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <p className="text-[10px] font-bold text-[#0a4bcc] uppercase tracking-widest mb-1">Organization</p>
          <p className="text-sm font-semibold text-slate-800">Stop & Shop</p>
          <p className="text-xs text-slate-500 mt-1">ORG-MER-2081</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <p className="text-[10px] font-bold text-[#0a4bcc] uppercase tracking-widest mb-1">Financing Request</p>
          <p className="text-sm font-semibold text-slate-800">MF-20418</p>
          <p className="text-xs text-slate-500 mt-1">COR-FIN-88421</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <p className="text-[10px] font-bold text-[#0a4bcc] uppercase tracking-widest mb-1">Eligibility</p>
          <p className="text-sm font-semibold text-green-600">Eligible to request</p>
          <p className="text-xs text-slate-500 mt-1">Not a credit approval</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <p className="text-[10px] font-bold text-[#0a4bcc] uppercase tracking-widest mb-1">Profile Boundary</p>
          <p className="text-sm font-semibold text-slate-800">Merchant only</p>
          <p className="text-xs text-slate-500 mt-1">Agent and other profiles excluded</p>
        </div>
      </div>

      {/* 3. Evidence Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {[
          { title: 'Business size', value: 'Medium enterprise', sub: 'Verified KYB profile', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' },
          { title: 'Sales volume', value: 'USD 125,420', sub: 'Trailing 90-day verified sales', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
          { title: 'Branch network', value: '4 branches', sub: '3 active · 1 onboarding', icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z' },
          { title: 'Settlement history', value: '98.7% completed', sub: 'No unresolved material break', icon: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15' },
          { title: 'Customer demand', value: '+18%', sub: 'Four-week order trend', icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6' },
          { title: 'Requested product', value: 'Inventory finance', sub: 'Restock and branch expansion', icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4' },
          { title: 'Risk control', value: 'Review', sub: 'Two conditions require verification', icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z' },
        ].map((item, i) => (
          <div key={i} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-50 text-[#0a4bcc] rounded-lg flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon} /></svg>
                </div>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{item.title}</p>
              </div>
              <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <p className="text-lg font-bold text-slate-800">{item.value}</p>
            <p className="text-xs text-slate-500 mt-1">{item.sub}</p>
          </div>
        ))}
      </div>

      {/* 4. Controls and Evidence (Two Columns) */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
        
        {/* Pre-routing controls */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
          <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Affordability & Obligations</p>
          <h2 className="text-xl font-normal text-slate-800 mb-6">Pre-routing controls</h2>
          
          <div className="space-y-4">
            {[
              { label: 'Existing active financing', value: 'USD 0', badge: 'Clear', badgeColor: 'bg-green-50 text-green-700' },
              { label: 'Pending applications', value: '2 requests', badge: 'Review', badgeColor: 'bg-[#fffbeb] text-[#b45309]' },
              { label: 'Settlement-linked commitments', value: 'None', badge: 'Clear', badgeColor: 'bg-green-50 text-green-700' },
              { label: 'Aged reconciliation breaks', value: '0 material', badge: 'Clear', badgeColor: 'bg-green-50 text-green-700' },
              { label: 'Compliance or fraud restrictions', value: 'No blocking hold', badge: 'Clear', badgeColor: 'bg-green-50 text-green-700' },
              { label: 'Duplicate receivable financing', value: 'No duplicate found', badge: 'Clear', badgeColor: 'bg-green-50 text-green-700' },
            ].map((control, i) => (
              <div key={i} className="flex justify-between items-center py-2 border-b border-slate-50 last:border-0">
                <div>
                  <p className="text-sm font-medium text-slate-700">{control.label}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{control.value}</p>
                </div>
                <span className={`px-2.5 py-1 text-[11px] font-bold rounded-md ${control.badgeColor}`}>{control.badge}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Verified use and demand */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
          <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Merchant-Specific Evidence</p>
          <h2 className="text-xl font-normal text-slate-800 mb-6">Verified use and demand</h2>
          
          <div className="space-y-4">
            {[
              { label: 'Supplier invoice', value: 'INV-SUP-8821 · USD 18,400' },
              { label: 'Purchase order', value: 'PO-20491 · Inventory restock' },
              { label: 'Branch performance', value: '4 branches · 3 active' },
              { label: 'Seasonal demand', value: '+18% four-week order trend' },
              { label: 'Requested use', value: 'Inventory and branch expansion' },
            ].map((evidence, i) => (
              <div key={i} className="flex justify-between items-center py-2 border-b border-slate-50 last:border-0">
                <p className="text-sm font-medium text-slate-700">{evidence.label}</p>
                <div className="flex items-center gap-2">
                  <p className="text-sm text-slate-600 font-medium">{evidence.value}</p>
                  <svg className="w-4 h-4 text-green-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 5. Lenders Tabs & Cards */}
      <div className="mb-6">
        <div className="flex gap-6 border-b border-slate-200 mb-6 overflow-x-auto hide-scrollbar">
          {['Assigned lenders', 'My requests', 'Compare offers', 'Evidence vault', 'Servicing'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 text-sm font-medium whitespace-nowrap transition-colors ${
                activeTab === tab 
                  ? 'text-[#0a4bcc] border-b-2 border-[#0a4bcc]' 
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 'Assigned lenders' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Lender 1 */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-50 text-[#0a4bcc] rounded-lg flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Assigned Lender · Demo</p>
                    <p className="text-base font-bold text-slate-800">Unity Bank</p>
                  </div>
                </div>
                <span className="bg-green-50 text-green-700 px-2 py-1 rounded text-[10px] font-bold shrink-0">Eligible to apply</span>
              </div>

              <div className="bg-slate-50 rounded-lg p-4 mb-4">
                <p className="text-[10px] font-bold text-[#0a4bcc] uppercase tracking-wider mb-1">Financing Structure</p>
                <p className="text-sm font-bold text-slate-800">Revenue-based finance</p>
                <p className="text-xs text-slate-500 mt-0.5">USD 25,000 · Up to 18 months</p>
              </div>

              <div className="space-y-3 mb-6 flex-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Collection</span>
                  <span className="font-semibold text-slate-700">2.8% of eligible settlements</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Decision owner</span>
                  <span className="font-semibold text-slate-700">Unity Bank</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Prospeva role</span>
                  <span className="font-semibold text-slate-700">Evidence, routing and servicing support</span>
                </div>
              </div>

              <button className="w-full py-2 border border-[#0a4bcc] text-[#0a4bcc] rounded-lg text-sm font-medium hover:bg-blue-50 transition-colors flex items-center justify-center gap-2">
                Start application <span aria-hidden="true">&rarr;</span>
              </button>
            </div>

            {/* Lender 2 */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-50 text-[#0a4bcc] rounded-lg flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Assigned Lender · Demo</p>
                    <p className="text-base font-bold text-slate-800">Monrovia SME Fund</p>
                  </div>
                </div>
                <span className="bg-[#fffbeb] text-[#b45309] px-2 py-1 rounded text-[10px] font-bold shrink-0">More information needed</span>
              </div>

              <div className="bg-slate-50 rounded-lg p-4 mb-4">
                <p className="text-[10px] font-bold text-[#0a4bcc] uppercase tracking-wider mb-1">Financing Structure</p>
                <p className="text-sm font-bold text-slate-800">Revolving inventory line</p>
                <p className="text-xs text-slate-500 mt-0.5">USD 15,000 · 90-day renewable cycle</p>
              </div>

              <div className="space-y-3 mb-6 flex-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Collection</span>
                  <span className="font-semibold text-slate-700">Fixed lender fee per draw</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Decision owner</span>
                  <span className="font-semibold text-slate-700">Monrovia SME Fund</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Prospeva role</span>
                  <span className="font-semibold text-slate-700">Evidence, routing and servicing support</span>
                </div>
              </div>

              <button className="w-full py-2 border border-[#0a4bcc] text-[#0a4bcc] rounded-lg text-sm font-medium hover:bg-blue-50 transition-colors flex items-center justify-center gap-2">
                View requirements <span aria-hidden="true">&rarr;</span>
              </button>
            </div>

            {/* Lender 3 */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-50 text-[#0a4bcc] rounded-lg flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Assigned Lender · Demo</p>
                    <p className="text-base font-bold text-slate-800">Commerce Growth Finance</p>
                  </div>
                </div>
                <span className="bg-slate-100 text-slate-500 px-2 py-1 rounded text-[10px] font-bold shrink-0">Invite required</span>
              </div>

              <div className="bg-slate-50 rounded-lg p-4 mb-4">
                <p className="text-[10px] font-bold text-[#0a4bcc] uppercase tracking-wider mb-1">Financing Structure</p>
                <p className="text-sm font-bold text-slate-800">Equipment finance</p>
                <p className="text-xs text-slate-500 mt-0.5">USD 40,000 · 24-month lease-to-own</p>
              </div>

              <div className="space-y-3 mb-6 flex-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Collection</span>
                  <span className="font-semibold text-slate-700">Monthly scheduled repayment</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Decision owner</span>
                  <span className="font-semibold text-slate-700">Commerce Growth Finance</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Prospeva role</span>
                  <span className="font-semibold text-slate-700">Evidence, routing and servicing support</span>
                </div>
              </div>

              <button className="w-full py-2 border border-[#0a4bcc] text-[#0a4bcc] rounded-lg text-sm font-medium hover:bg-blue-50 transition-colors flex items-center justify-center gap-2">
                View requirements <span aria-hidden="true">&rarr;</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 6. Notifications */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm mb-8">
        <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Deadlines & Notifications</p>
        <h2 className="text-xl font-normal text-slate-800 mb-6">Financing attention center</h2>
        
        <div className="space-y-4">
          {[
            { title: 'Evidence requested', desc: 'Unity Bank needs the latest supplier invoice', date: 'Due Sep 24' },
            { title: 'Offer expiration', desc: 'MF-20418-O1 expires soon', date: 'Sep 30' },
            { title: 'Upcoming repayment review', desc: 'Settlement share review', date: 'Oct 1' },
          ].map((notif, i) => (
            <div key={i} className="flex justify-between items-center py-3 border-b border-slate-100 last:border-0 hover:bg-slate-50 px-2 rounded-lg cursor-pointer group">
              <div className="flex items-center gap-3">
                 <svg className="w-5 h-5 text-[#b45309] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
                 <div>
                   <p className="text-sm font-semibold text-slate-800">{notif.title}</p>
                   <p className="text-xs text-slate-500 mt-0.5">{notif.desc}</p>
                 </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500">{notif.date}</span>
                <svg className="w-4 h-4 text-slate-300 group-hover:text-[#0a4bcc]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 7. Timeline Footer */}
      <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-8 gap-3">
        {[
          { step: '1', label: 'Request' },
          { step: '2', label: 'Consent' },
          { step: '3', label: 'Evidence verified' },
          { step: '4', label: 'Lender review' },
          { step: '5', label: 'Offer' },
          { step: '6', label: 'Merchant accepts' },
          { step: '7', label: 'Disbursement' },
          { step: '8', label: 'Repayment & monitoring' },
        ].map((item, i) => (
          <div key={i} className="bg-white border border-slate-200 rounded-xl p-3 flex items-center gap-2 shadow-sm">
            <div className="w-6 h-6 bg-[#0a4bcc] text-white rounded-full flex items-center justify-center text-[10px] font-bold shrink-0">
              {item.step}
            </div>
            <p className="text-[10px] font-medium text-slate-700 leading-tight">{item.label}</p>
          </div>
        ))}
      </div>

    </div>
  );
};

export default MerchantFinancingView;