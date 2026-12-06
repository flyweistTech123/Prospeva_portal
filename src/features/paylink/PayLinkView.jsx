import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Skeleton from "react-loading-skeleton";
import { toast } from "react-hot-toast";
import ModuleSearch from "../../components/shared/ModuleSearch";
import Modal from "../../components/ui/Modal"; 
import { 
  fetchMyQr, updateMyQrSettings, fetchCatalog, addCatalogItem, 
  fetchScanDirectory, verifyScanRecipient, clearScannedRecipient 
} from "./paylinkSlice";
import { 
  selectMyQr, selectCatalog, selectScanDirectory, selectScannedRecipient 
} from "./paylinkSelectors";
import { request } from "../../services/apiClient"; 

const PayLinkView = () => {
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState("my-qr");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  
  // Data from Redux
  const myQr = useSelector(selectMyQr);
  const catalog = useSelector(selectCatalog);
  const scanDirectory = useSelector(selectScanDirectory);
  const scannedRecipient = useSelector(selectScannedRecipient);

  // Local form state
  const [qrSettings, setQrSettings] = useState({ receivingWallet: "LRD", amountBehavior: "Open", paymentPurpose: "Merchant payment" });
  const [newItem, setNewItem] = useState({ name: "", amount: "", currency: "LRD", amountType: "Fixed" });
  const [selectedScanCode, setSelectedScanCode] = useState("");

  // Fetch initial data on mount
  useEffect(() => {
    if (myQr.status === "idle") dispatch(fetchMyQr());
    if (catalog.status === "idle") dispatch(fetchCatalog());
    if (scanDirectory.status === "idle") dispatch(fetchScanDirectory());
  }, [dispatch, myQr.status, catalog.status, scanDirectory.status]);

  // Sync local form with fetched QR settings
  useEffect(() => {
    if (myQr.data?.settings) {
      setQrSettings(myQr.data.settings);
    }
  }, [myQr.data]);

  // Handlers
  const handleUpdateSettings = () => {
    dispatch(updateMyQrSettings(qrSettings));
  };

  const handleAddItem = () => {
    dispatch(addCatalogItem(newItem)).then(() => {
      setIsAddModalOpen(false);
      setNewItem({ name: "", amount: "", currency: "LRD", amountType: "Fixed" });
    });
  };

  const handleScan = () => {
    if (selectedScanCode) {
      dispatch(verifyScanRecipient(selectedScanCode));
    }
  };

  const handleDownload = (format) => {
    try {
      // Using the base URL from your env or hardcoded for now
      const baseUrl = "https://mr-prospera-backend-kza5.onrender.com/api/v1/vendor"; 
      window.open(`${baseUrl}/paylinkQr/myQr/download?format=${format}`, "_blank");
      toast.success(`Downloading QR as ${format.toUpperCase()}`);
    } catch (err) {
      toast.error("Failed to download QR code.");
    }
  };

  const handleCopyLink = async () => {
    try {
      const res = await request("/vendor/paylinkQr/myQr/share");
      navigator.clipboard.writeText(res.data.link);
      toast.success("Link copied to clipboard!");
    } catch (err) {
      toast.error("Failed to copy link. Please try again.");
    }
  };

  return (
    <div className="max-w-[1400px] mx-auto pb-16">
      <ModuleSearch />

      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Universal QR Center</p>
          <h1 className="text-3xl font-normal text-slate-800 mb-2">Display, download or share your verified QR</h1>
          <p className="text-sm text-slate-500 max-w-2xl">
            Receive payments into the correct Stop & Shop profile and LRD or USD wallet.
          </p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center gap-2 bg-[#0a4bcc] hover:bg-[#083da8] text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors shrink-0 shadow-sm"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
          Add item or service
        </button>
      </div>

      {/* Tabs */}
      <div className="flex bg-white border border-slate-200 rounded-xl p-1 w-full max-w-sm mb-6 shadow-sm">
        <button 
          onClick={() => setActiveTab("my-qr")}
          className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium rounded-lg transition-colors ${activeTab === "my-qr" ? "bg-[#f0f5ff] text-[#0a4bcc]" : "text-slate-500 hover:bg-slate-50"}`}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm14 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" /></svg>
          My QR
        </button>
        <button 
          onClick={() => setActiveTab("scan-qr")}
          className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium rounded-lg transition-colors ${activeTab === "scan-qr" ? "bg-[#f0f5ff] text-[#0a4bcc]" : "text-slate-500 hover:bg-slate-50"}`}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          Scan QR
        </button>
      </div>

      {/* TAB CONTENT: MY QR */}
      {activeTab === "my-qr" && (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-6">
          
          {/* Left: QR Settings */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
            <div className="flex justify-between items-start mb-6">
              <div>
                <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">QR Settings</p>
                <h2 className="text-xl font-normal text-slate-800">Choose how to receive</h2>
              </div>
              <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm14 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" /></svg>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Receiving wallet</label>
                <select 
                  value={qrSettings.receivingWallet}
                  onChange={(e) => setQrSettings({...qrSettings, receivingWallet: e.target.value})}
                  className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-[#0a4bcc] bg-white"
                >
                  <option value="LRD">LRD Wallet</option>
                  <option value="USD">USD Wallet</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Amount behavior</label>
                <select 
                  value={qrSettings.amountBehavior}
                  onChange={(e) => setQrSettings({...qrSettings, amountBehavior: e.target.value})}
                  className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-[#0a4bcc] bg-white"
                >
                  <option value="Open">Open amount</option>
                  <option value="Fixed">Fixed amount</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Payment purpose</label>
                <input 
                  type="text" 
                  value={qrSettings.paymentPurpose}
                  onChange={(e) => setQrSettings({...qrSettings, paymentPurpose: e.target.value})}
                  className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-[#0a4bcc]" 
                />
              </div>

              <button 
                onClick={handleUpdateSettings}
                disabled={myQr.status === "pending"}
                className="w-full mt-2 bg-slate-800 text-white py-2 rounded-lg text-sm font-medium hover:bg-slate-900 transition-colors disabled:opacity-50"
              >
                {myQr.status === "pending" ? "Updating..." : "Update QR Settings"}
              </button>

              <div className="bg-[#f0fdf4] border border-green-100 rounded-lg p-4 flex gap-3 items-start mt-6">
                <svg className="w-5 h-5 text-green-600 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                <div>
                  <p className="text-sm font-semibold text-green-800">Profile-bound destination</p>
                  <p className="text-xs text-green-700 mt-0.5">This QR credits only Stop & Shop. Personal and organization funds cannot mix.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: QR Display */}
          <div className="bg-[#f0fdf4] border border-green-100 rounded-xl p-8 flex flex-col items-center justify-center shadow-sm">
            {myQr.status === "pending" && !myQr.data ? <Skeleton height={300} /> : (
              <>
                <div className="flex items-center gap-2 mb-6 self-start">
                  <div className="bg-green-100 p-1.5 rounded-full">
                     <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">{myQr.data?.organization?.name || "Loading..."}</p>
                    <p className="text-[10px] text-slate-500">{myQr.data?.organization?.verifiedLabel}</p>
                  </div>
                </div>

                <div className="bg-white p-4 rounded-xl shadow-md mb-6 border border-slate-100">
                   <img 
                     src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(myQr.data?.qrPayload || "prospeva")}`} 
                     alt="Merchant QR" 
                     className="w-48 h-48" 
                   />
                </div>

                <h3 className="text-lg font-bold text-slate-800 mb-1">
                  Payer enters amount in {myQr.data?.settings?.receivingWallet || "LRD"}
                </h3>
                <p className="text-sm text-slate-500 mb-6">{myQr.data?.settings?.paymentPurpose}</p>

                <div className="grid grid-cols-2 gap-3 w-full max-w-xs">
                   <button onClick={() => handleDownload("png")} className="flex items-center justify-center gap-2 py-2 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 bg-white">
                     Download PNG
                   </button>
                   <button onClick={() => handleDownload("svg")} className="flex items-center justify-center gap-2 py-2 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 bg-white">
                     Download SVG
                   </button>
                   <button onClick={handleCopyLink} className="col-span-2 flex items-center justify-center gap-2 py-2 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 bg-white">
                     Copy share link
                   </button>
                </div>
              </>
            )}
          </div>

          {/* Reusable Collections (Catalog) */}
          <div className="xl:col-span-2 bg-white border border-slate-200 rounded-xl p-6 shadow-sm mt-2">
            <div className="flex justify-between items-center mb-4">
              <div>
                <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Reusable Collections</p>
                <h2 className="text-xl font-normal text-slate-800">Payment catalog</h2>
              </div>
            </div>
            
            {catalog.status === "pending" && !catalog.data ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Skeleton height={80} borderRadius={12} />
                <Skeleton height={80} borderRadius={12} />
                <Skeleton height={80} borderRadius={12} />
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {catalog.data?.map((cat) => (
                  <div key={cat._id} className="border border-slate-200 rounded-xl p-4 flex items-center justify-between cursor-pointer hover:border-[#0a4bcc] group">
                    <div className="flex items-center gap-3">
                       <div className="w-10 h-10 bg-blue-50 text-[#0a4bcc] rounded-lg flex items-center justify-center shrink-0">
                         <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm14 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" /></svg>
                       </div>
                       <div>
                         <p className="text-sm font-semibold text-slate-800">{cat.name}</p>
                         <p className="text-xs text-slate-500 mt-0.5">
                           {cat.amountType === "Open" ? "Open amount" : `${cat.amount} ${cat.currency}`}
                         </p>
                       </div>
                    </div>
                    <span className="text-[10px] font-bold text-green-700 bg-green-50 px-2 py-1 rounded">{cat.status}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB CONTENT: SCAN QR */}
      {activeTab === "scan-qr" && (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
           {/* Left: Scanner */}
           <div className="bg-white border border-slate-200 rounded-xl p-8 flex flex-col items-center shadow-sm">
              <div className="w-64 h-64 border-2 border-dashed border-[#0a4bcc] rounded-2xl flex items-center justify-center mb-6 bg-slate-50">
                 <svg className="w-32 h-32 text-[#0a4bcc] opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm14 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                 </svg>
              </div>
              <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-4">Align Prospeva QR inside the frame</p>
              
              <div className="w-full">
                 <label className="block text-sm font-medium text-slate-700 mb-1.5">Select demo recipient to scan</label>
                 <select 
                   value={selectedScanCode}
                   onChange={(e) => {
                     setSelectedScanCode(e.target.value);
                     dispatch(clearScannedRecipient());
                   }}
                   className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-sm text-slate-700 focus:outline-none focus:border-[#0a4bcc] bg-white"
                 >
                  <option value="">-- Select from directory --</option>
                  {scanDirectory.data?.map((dir) => (
                    <option key={dir.code} value={dir.code}>{dir.name} · {dir.type}</option>
                  ))}
                 </select>
              </div>

              <button 
                onClick={handleScan}
                disabled={!selectedScanCode || scannedRecipient.status === "pending"}
                className="w-full mt-4 bg-[#0a4bcc] hover:bg-[#083da8] text-white py-3 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
              >
                {scannedRecipient.status === "pending" ? "Scanning..." : "Simulate QR scan"}
              </button>
           </div>

           {/* Right: Details */}
           <div className="bg-white border border-slate-200 rounded-xl p-8 shadow-sm flex flex-col">
              <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Payment Details</p>
              
              {scannedRecipient.status === "idle" && (
                <>
                  <h2 className="text-xl font-normal text-slate-800 mb-8">Waiting for scan</h2>
                  <div className="flex-1 flex flex-col items-center justify-center text-slate-400">
                    <svg className="w-10 h-10 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                    <p className="text-sm text-center px-8">Recipient details remain hidden until a valid QR is scanned.</p>
                  </div>
                </>
              )}

              {scannedRecipient.status === "rejected" && (
                <>
                  <h2 className="text-xl font-normal text-red-600 mb-8">Invalid Recipient</h2>
                  <div className="flex-1 flex flex-col items-center justify-center text-red-400">
                    <svg className="w-10 h-10 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    <p className="text-sm text-center px-8">{scannedRecipient.error?.message || "QR code not found."}</p>
                  </div>
                </>
              )}

              {scannedRecipient.data && (
                <>
                  <h2 className="text-xl font-normal text-slate-800 mb-8">Verified Recipient</h2>
                  <div className="space-y-4">
                     <div className="bg-[#f0fdf4] border border-green-100 p-4 rounded-xl flex items-start gap-3">
                       <svg className="w-5 h-5 text-green-600 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                       <div>
                         <p className="text-sm font-bold text-slate-800">{scannedRecipient.data.name}</p>
                         <p className="text-xs text-slate-500">{scannedRecipient.data.type}</p>
                         <p className="text-[10px] font-mono text-slate-400 mt-1">{scannedRecipient.data.code}</p>
                       </div>
                     </div>
                     
                     <div className="border border-slate-200 rounded-xl p-4">
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">Amount to pay</label>
                        <div className="flex gap-2">
                          <input type="number" placeholder="0.00" className="flex-1 px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-[#0a4bcc]" />
                          <select className="w-24 px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-[#0a4bcc] bg-white">
                            <option>LRD</option>
                            <option>USD</option>
                          </select>
                        </div>
                     </div>

                     <button className="w-full bg-[#0a4bcc] hover:bg-[#083da8] text-white py-3 rounded-lg text-sm font-medium transition-colors mt-2">
                        Proceed to Payment
                     </button>
                  </div>
                </>
              )}
           </div>
        </div>
      )}

      {/* Add Item/Service Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add item or service"
        subtitle="Create a reusable payment link for your catalog."
      >
        <div className="space-y-4 py-2">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Item / Service Name</label>
            <input 
              type="text" 
              value={newItem.name}
              onChange={(e) => setNewItem({...newItem, name: e.target.value})}
              placeholder="e.g. Monthly Service, Standard Payment" 
              className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-[#0a4bcc]" 
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Amount</label>
              <input 
                type="number" 
                value={newItem.amount}
                onChange={(e) => setNewItem({...newItem, amount: e.target.value})}
                placeholder="0.00" 
                disabled={newItem.amountType === "Open"}
                className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-[#0a4bcc] disabled:bg-slate-50 disabled:text-slate-400" 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Currency</label>
              <select 
                value={newItem.currency}
                onChange={(e) => setNewItem({...newItem, currency: e.target.value})}
                className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-[#0a4bcc] bg-white"
              >
                <option value="LRD">LRD</option>
                <option value="USD">USD</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-2 mt-2">
            <input 
              type="checkbox" 
              id="openAmount" 
              checked={newItem.amountType === "Open"}
              onChange={(e) => setNewItem({...newItem, amountType: e.target.checked ? "Open" : "Fixed"})}
              className="rounded border-slate-300" 
            />
            <label htmlFor="openAmount" className="text-sm text-slate-700">Allow payer to enter custom amount</label>
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-slate-200">
          <button 
            onClick={() => setIsAddModalOpen(false)}
            className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50"
          >
            Cancel
          </button>
          <button 
            onClick={handleAddItem}
            disabled={!newItem.name || (!newItem.amount && newItem.amountType === "Fixed") || catalog.status === "pending"}
            className="px-4 py-2 bg-[#0a4bcc] text-white rounded-lg text-sm font-medium hover:bg-[#083da8] disabled:opacity-50"
          >
            {catalog.status === "pending" ? "Saving..." : "Save item"}
          </button>
        </div>
      </Modal>

    </div>
  );
};

export default PayLinkView;