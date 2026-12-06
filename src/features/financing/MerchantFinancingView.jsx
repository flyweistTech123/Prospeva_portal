import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Skeleton from "react-loading-skeleton";
import ModuleSearch from "../../components/shared/ModuleSearch";
import Modal from "../../components/ui/Modal"; 
import { 
  fetchFinancingOverview, submitFinancingRequest, 
  fetchFinancingRequests, fetchFinancingAttention,
  fetchFinancingLenders, fetchFinancingEvidence // <-- Import missing thunks
} from "./financingSlice";
import { 
  selectFinancingOverview, selectFinancingRequests, 
  selectFinancingAttention, selectFinancingActionStatus,
  selectFinancingLenders, selectFinancingEvidence // <-- Import missing selectors
} from "./financingSelectors";
import { toast } from "react-hot-toast";

const MerchantFinancingView = () => {
  const dispatch = useDispatch();
  const overview = useSelector(selectFinancingOverview);
  const requests = useSelector(selectFinancingRequests);
  const attention = useSelector(selectFinancingAttention);
  const actionStatus = useSelector(selectFinancingActionStatus);
  const lendersList = useSelector(selectFinancingLenders);
  const evidenceList = useSelector(selectFinancingEvidence);

  const [activeTab, setActiveTab] = useState('Assigned lenders');
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isEvidenceModalOpen, setIsEvidenceModalOpen] = useState(false);
  
  const [selectedLender, setSelectedLender] = useState(null);

  // Form State for Applying
  const [applyForm, setApplyForm] = useState({ amount: "", termMonths: "12", purpose: "", consentGiven: true });
  
  // Form State for Adding Evidence
  const [evidenceForm, setEvidenceForm] = useState({ name: "", kind: "SupplierInvoice", reference: "", amount: "", currency: "USD", fileUrl: "" });

  useEffect(() => {
    if (overview.status === "idle") dispatch(fetchFinancingOverview());
    if (requests.status === "idle") dispatch(fetchFinancingRequests());
    if (attention.status === "idle") dispatch(fetchFinancingAttention());
    if (lendersList.status === "idle") dispatch(fetchFinancingLenders());
    if (evidenceList.status === "idle") dispatch(fetchFinancingEvidence());
  }, [dispatch, overview.status, requests.status, attention.status, lendersList.status, evidenceList.status]);

  const handleStartApplication = (lender) => {
    setSelectedLender(lender);
    setApplyForm({ ...applyForm, amount: lender.maxAmount || "" });
    setIsApplyModalOpen(true);
  };

  const handleSubmitApplication = () => {
    if (!selectedLender) return;
    const payload = {
      lenderId: selectedLender.id,
      amount: Number(applyForm.amount),
      termMonths: Number(applyForm.termMonths),
      purpose: applyForm.purpose,
      consentGiven: applyForm.consentGiven,
      evidenceIds: [] // Can be expanded to select from evidence vault
    };

    dispatch(submitFinancingRequest(payload)).then((res) => {
      if (!res.error) {
        setIsApplyModalOpen(false);
        setActiveTab('My requests'); // Switch to requests tab on success
      }
    });
  };

  const data = overview.data || {};
  const metrics = data.metrics || {};
  const controls = data.preRoutingControls || [];
  const pipeline = data.pipeline || [];
  const attentionData = attention.data || [];
  
  // Use lendersList if available, otherwise fallback to data.lenders
  const lenders = lendersList.data || data.lenders || [];
  const requestsData = requests.data?.docs || [];
  const evidenceData = evidenceList.data?.docs || [];

  return (
    <div className="max-w-[1400px] mx-auto pb-16">
      <ModuleSearch />

      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Merchant Financing</p>
          <h1 className="text-3xl font-normal text-slate-800 mb-2">
            {overview.status === "pending" ? <Skeleton width={400} /> : data.heading}
          </h1>
          <p className="text-sm text-slate-500 max-w-3xl">
            {data.subtitle}
          </p>
        </div>
        <button 
          onClick={() => {
            // Quick apply defaults to the first eligible lender if clicked from header
            const eligible = lenders.find(l => l.status === 'EligibleToApply');
            if (eligible) handleStartApplication(eligible);
            else toast.error("No eligible lenders available.");
          }}
          className="flex items-center gap-2 bg-[#0a4bcc] hover:bg-[#083da8] text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors shrink-0 shadow-sm"
        >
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
            <p className="text-xs font-bold text-[#0a4bcc] uppercase tracking-widest mb-1">{data.prospevaFacilitates?.title}</p>
            <h2 className="text-xl font-normal text-slate-800 mb-1">{data.prospevaFacilitates?.heading}</h2>
            <p className="text-sm text-slate-500">
              {data.prospevaFacilitates?.note}
            </p>
          </div>
        </div>
        <span className="bg-white text-[#0a4bcc] px-3 py-1 rounded-full text-xs font-semibold border border-blue-100 shrink-0">Demo data</span>
      </div>

      {/* 2. Top Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <p className="text-[10px] font-bold text-[#0a4bcc] uppercase tracking-widest mb-1">Organization</p>
          <p className="text-sm font-semibold text-slate-800">{data.organization?.name}</p>
          <p className="text-xs text-slate-500 mt-1">{data.organization?.reference}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <p className="text-[10px] font-bold text-[#0a4bcc] uppercase tracking-widest mb-1">Financing Request</p>
          <p className="text-sm font-semibold text-slate-800">{data.latestRequest?.requestNumber || "No active request"}</p>
          <p className="text-xs text-slate-500 mt-1">{data.latestRequest?.status || "None"}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <p className="text-[10px] font-bold text-[#0a4bcc] uppercase tracking-widest mb-1">Eligibility</p>
          <p className="text-sm font-semibold text-green-600">{data.eligibility?.label}</p>
          <p className="text-xs text-slate-500 mt-1">{data.eligibility?.note}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <p className="text-[10px] font-bold text-[#0a4bcc] uppercase tracking-widest mb-1">{data.profileBoundary?.label}</p>
          <p className="text-sm font-semibold text-slate-800">{data.profileBoundary?.value}</p>
          <p className="text-xs text-slate-500 mt-1">{data.profileBoundary?.note}</p>
        </div>
      </div>

      {/* 3. Evidence Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {overview.status === "pending" ? (
           Array.from({ length: 7 }).map((_, i) => <Skeleton key={i} height={120} borderRadius={12} />)
        ) : (
          Object.values(metrics).map((item, i) => (
            <div key={i} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-50 text-[#0a4bcc] rounded-lg flex items-center justify-center shrink-0">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </div>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{item.label}</p>
                </div>
              </div>
              <p className="text-lg font-bold text-slate-800">{item.value}</p>
              <p className="text-xs text-slate-500 mt-1">{item.note}</p>
            </div>
          ))
        )}
      </div>

      {/* 4. Controls and Evidence (Two Columns) */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
          <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Affordability & Obligations</p>
          <h2 className="text-xl font-normal text-slate-800 mb-6">Pre-routing controls</h2>
          <div className="space-y-4">
            {controls.map((control, i) => (
              <div key={i} className="flex justify-between items-center py-2 border-b border-slate-50 last:border-0">
                <div>
                  <p className="text-sm font-medium text-slate-700">{control.label}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{control.value}</p>
                </div>
                <span className={`px-2.5 py-1 text-[11px] font-bold rounded-md ${control.state === 'Clear' ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700'}`}>
                  {control.state}
                </span>
              </div>
            ))}
          </div>
        </div>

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

      {/* 5. Tabs & Content */}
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

        {/* Tab 1: Assigned Lenders */}
        {activeTab === 'Assigned lenders' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {overview.status === "pending" ? (
              <>
                <Skeleton height={300} />
                <Skeleton height={300} />
                <Skeleton height={300} />
              </>
            ) : (
              lenders.map((lender) => (
                <div key={lender.id} className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-50 text-[#0a4bcc] rounded-lg flex items-center justify-center shrink-0">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Assigned Lender · Demo</p>
                        <p className="text-base font-bold text-slate-800">{lender.lenderName}</p>
                      </div>
                    </div>
                    <span className={`px-2 py-1 rounded text-[10px] font-bold shrink-0 ${
                      lender.status === 'EligibleToApply' ? 'bg-green-50 text-green-700' : 
                      lender.status === 'MoreInformationNeeded' ? 'bg-amber-50 text-amber-700' : 'bg-slate-100 text-slate-500'
                    }`}>
                      {lender.statusLabel}
                    </span>
                  </div>

                  <div className="bg-slate-50 rounded-lg p-4 mb-4">
                    <p className="text-[10px] font-bold text-[#0a4bcc] uppercase tracking-wider mb-1">Financing Structure</p>
                    <p className="text-sm font-bold text-slate-800">{lender.structure}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{new Intl.NumberFormat("en-US").format(lender.maxAmount)} {lender.currency} · {lender.termLabel}</p>
                  </div>

                  <div className="space-y-3 mb-6 flex-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-500">Collection</span>
                      <span className="font-semibold text-slate-700 text-right">{lender.collectionTerms}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-500">Decision owner</span>
                      <span className="font-semibold text-slate-700 text-right">{lender.decisionOwner}</span>
                    </div>
                  </div>

                  {lender.status === 'EligibleToApply' ? (
                    <button 
                      onClick={() => handleStartApplication(lender)}
                      className="w-full py-2 border border-[#0a4bcc] text-[#0a4bcc] rounded-lg text-sm font-medium hover:bg-blue-50 transition-colors flex items-center justify-center gap-2"
                    >
                      Start application <span aria-hidden="true">&rarr;</span>
                    </button>
                  ) : (
                    <button className="w-full py-2 border border-slate-300 text-slate-600 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors flex items-center justify-center gap-2">
                      View requirements <span aria-hidden="true">&rarr;</span>
                    </button>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab 2: My Requests */}
        {activeTab === 'My requests' && (
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
             {requests.status === "pending" ? <Skeleton height={200}/> : requestsData.length === 0 ? (
                <p className="text-center text-slate-500 py-8">No financing requests found.</p>
             ) : (
                <div className="space-y-4">
                   {requestsData.map(req => (
                      <div key={req.id} className="border border-slate-200 rounded-xl p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:shadow-md transition-shadow">
                         <div>
                            <div className="flex items-center gap-3 mb-1">
                              <p className="font-semibold text-slate-800 text-lg">{req.requestNumber}</p>
                              <span className="bg-blue-50 text-[#0a4bcc] px-2 py-0.5 rounded text-xs font-bold">{req.status}</span>
                            </div>
                            <p className="text-sm text-slate-600 font-medium">{req.lenderName} · {req.product}</p>
                            <p className="text-sm text-slate-500 mt-1">
                              {new Intl.NumberFormat("en-US").format(req.amount)} {req.currency} over {req.termMonths} months
                            </p>
                         </div>
                         <div className="text-right">
                           <p className="text-xs text-slate-500 mb-1">Stage</p>
                           <p className="text-sm font-semibold text-slate-800">{req.stageName}</p>
                         </div>
                      </div>
                   ))}
                </div>
             )}
          </div>
        )}

        {/* Tab 4: Evidence Vault */}
        {activeTab === 'Evidence vault' && (
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
             <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-xl font-normal text-slate-800">Evidence Vault</h2>
                  <p className="text-sm text-slate-500">Documents and records used to support your financing applications.</p>
                </div>
                <button 
                  onClick={() => setIsEvidenceModalOpen(true)}
                  className="px-4 py-2 bg-[#0a4bcc] text-white rounded-lg text-sm font-medium hover:bg-[#083da8]"
                >
                  Add Evidence
                </button>
             </div>
             
             {evidenceList.status === "pending" ? <Skeleton height={200}/> : evidenceData.length === 0 ? (
                <p className="text-center text-slate-500 py-8">No evidence documents uploaded yet.</p>
             ) : (
                <div className="divide-y divide-slate-100">
                   {evidenceData.map(ev => (
                      <div key={ev.id} className="py-4 flex justify-between items-center">
                         <div>
                            <p className="font-semibold text-slate-800">{ev.name}</p>
                            <p className="text-sm text-slate-500">{ev.kind} · {ev.reference}</p>
                         </div>
                         <div className="text-right">
                            <p className="font-medium text-slate-800">{new Intl.NumberFormat("en-US").format(ev.amount)} {ev.currency}</p>
                            <span className="text-xs font-bold text-amber-600">{ev.status}</span>
                         </div>
                      </div>
                   ))}
                </div>
             )}
          </div>
        )}
      </div>

      {/* 6. Notifications */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm mb-8">
        <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Deadlines & Notifications</p>
        <h2 className="text-xl font-normal text-slate-800 mb-6">Financing attention center</h2>
        
        <div className="space-y-4">
          {attentionData.length === 0 ? (
            <p className="text-sm text-slate-500 py-4">No active notifications.</p>
          ) : (
            attentionData.map((notif, i) => (
              <div key={i} className="flex justify-between items-center py-3 border-b border-slate-100 last:border-0 hover:bg-slate-50 px-2 rounded-lg cursor-pointer group">
                <div className="flex items-center gap-3">
                   <svg className="w-5 h-5 text-[#b45309] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
                   <div>
                     <p className="text-sm font-semibold text-slate-800">{notif.title}</p>
                     <p className="text-xs text-slate-500 mt-0.5">{notif.description}</p>
                   </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* 7. Timeline Footer */}
      <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-8 gap-3">
        {pipeline.map((item, i) => (
          <div key={i} className="bg-white border border-slate-200 rounded-xl p-3 flex items-center gap-2 shadow-sm">
            <div className="w-6 h-6 bg-[#0a4bcc] text-white rounded-full flex items-center justify-center text-[10px] font-bold shrink-0">
              {item.step}
            </div>
            <p className="text-[10px] font-medium text-slate-700 leading-tight">{item.name}</p>
          </div>
        ))}
      </div>

      {/* --- MODALS --- */}

      {/* Apply Modal */}
      <Modal
        isOpen={isApplyModalOpen}
        onClose={() => setIsApplyModalOpen(false)}
        title={`Apply with ${selectedLender?.lenderName}`}
        subtitle={`Max amount: ${new Intl.NumberFormat("en-US").format(selectedLender?.maxAmount)} ${selectedLender?.currency}`}
      >
        <div className="space-y-4 py-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Requested Amount ({selectedLender?.currency})</label>
            <input 
              type="number" 
              value={applyForm.amount}
              onChange={(e) => setApplyForm({...applyForm, amount: e.target.value})}
              className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-[#0a4bcc]" 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Term (Months)</label>
            <input 
              type="number" 
              value={applyForm.termMonths}
              onChange={(e) => setApplyForm({...applyForm, termMonths: e.target.value})}
              className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-[#0a4bcc]" 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Purpose of Financing</label>
            <textarea 
              value={applyForm.purpose}
              onChange={(e) => setApplyForm({...applyForm, purpose: e.target.value})}
              placeholder="e.g. Inventory restock, equipment purchase..."
              rows={3}
              className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-[#0a4bcc] resize-none" 
            />
          </div>
          <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 mt-2">
            <label className="flex items-start gap-3 cursor-pointer">
              <input 
                type="checkbox" 
                checked={applyForm.consentGiven}
                onChange={(e) => setApplyForm({...applyForm, consentGiven: e.target.checked})}
                className="mt-1 rounded border-slate-300" 
              />
              <p className="text-xs text-slate-600">
                I consent to Prospeva sharing my verified business evidence with {selectedLender?.lenderName} for the purpose of assessing this financing request.
              </p>
            </label>
          </div>
        </div>
        <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-slate-200">
          <button onClick={() => setIsApplyModalOpen(false)} className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50">Cancel</button>
          <button 
            onClick={handleSubmitApplication} 
            disabled={!applyForm.amount || !applyForm.purpose || !applyForm.consentGiven || actionStatus === "pending"}
            className="px-4 py-2 bg-[#0a4bcc] text-white rounded-lg text-sm font-medium hover:bg-[#083da8] disabled:opacity-50"
          >
            {actionStatus === "pending" ? "Submitting..." : "Submit Application"}
          </button>
        </div>
      </Modal>

      {/* Add Evidence Modal */}
      <Modal
        isOpen={isEvidenceModalOpen}
        onClose={() => setIsEvidenceModalOpen(false)}
        title="Add Evidence Document"
        subtitle="Upload a new document to your financing vault."
      >
        <div className="space-y-4 py-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Document Name</label>
            <input 
              type="text" 
              value={evidenceForm.name}
              onChange={(e) => setEvidenceForm({...evidenceForm, name: e.target.value})}
              placeholder="e.g. Supplier Invoice INV-123"
              className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-[#0a4bcc]" 
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
             <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Type</label>
                <select 
                  value={evidenceForm.kind}
                  onChange={(e) => setEvidenceForm({...evidenceForm, kind: e.target.value})}
                  className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-[#0a4bcc] bg-white"
                >
                  <option value="SupplierInvoice">Supplier Invoice</option>
                  <option value="PurchaseOrder">Purchase Order</option>
                  <option value="BankStatement">Bank Statement</option>
                </select>
             </div>
             <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Reference ID</label>
                <input 
                  type="text" 
                  value={evidenceForm.reference}
                  onChange={(e) => setEvidenceForm({...evidenceForm, reference: e.target.value})}
                  placeholder="e.g. INV-123"
                  className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-[#0a4bcc]" 
                />
             </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
             <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Amount</label>
                <input 
                  type="number" 
                  value={evidenceForm.amount}
                  onChange={(e) => setEvidenceForm({...evidenceForm, amount: e.target.value})}
                  className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-[#0a4bcc]" 
                />
             </div>
             <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Currency</label>
                <select 
                  value={evidenceForm.currency}
                  onChange={(e) => setEvidenceForm({...evidenceForm, currency: e.target.value})}
                  className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-[#0a4bcc] bg-white"
                >
                  <option value="USD">USD</option>
                  <option value="LRD">LRD</option>
                </select>
             </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">File URL</label>
            <input 
              type="text" 
              value={evidenceForm.fileUrl}
              onChange={(e) => setEvidenceForm({...evidenceForm, fileUrl: e.target.value})}
              placeholder="https://..."
              className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-[#0a4bcc]" 
            />
          </div>
        </div>
        <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-slate-200">
          <button onClick={() => setIsEvidenceModalOpen(false)} className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50">Cancel</button>
          <button 
            onClick={() => {
              // Logic to add evidence would go here
              toast.success("Evidence added to queue");
              setIsEvidenceModalOpen(false);
            }} 
            className="px-4 py-2 bg-[#0a4bcc] text-white rounded-lg text-sm font-medium hover:bg-[#083da8]"
          >
            Save Evidence
          </button>
        </div>
      </Modal>

    </div>
  );
};

export default MerchantFinancingView;