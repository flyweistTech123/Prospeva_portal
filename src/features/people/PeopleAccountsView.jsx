import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Skeleton from "react-loading-skeleton";
import ModuleSearch from "../../components/shared/ModuleSearch";
import Modal from "../../components/ui/Modal"; 
import { 
  fetchPeopleOverview, fetchCustomers, createCustomer, 
  fetchWallets, fetchAuditLog, fetchCustomerDetails, fetchPeopleRecords,
  fetchRelatedRecords, fetchModuleSummary, updateCustomer, deleteCustomer,
  createModuleCustomerRecord
} from "./peopleSlice";
import { 
  selectPeopleOverview, selectCustomers, selectWallets, 
  selectAuditLog, selectPeopleActionStatus, selectSelectedCustomer, selectPeopleRecords,
  selectRelatedRecords, selectModuleSummary
} from "./peopleSelectors";

const PeopleAccountsView = () => {
  const dispatch = useDispatch();
  const overview = useSelector(selectPeopleOverview);
  const customers = useSelector(selectCustomers);
  const wallets = useSelector(selectWallets);
  const audit = useSelector(selectAuditLog);
  const actionStatus = useSelector(selectPeopleActionStatus);
  const selectedCustomer = useSelector(selectSelectedCustomer);
  const peopleRecords = useSelector(selectPeopleRecords);
  const relatedRecords = useSelector(selectRelatedRecords);
  const moduleSummary = useSelector(selectModuleSummary);

  const [activeTab, setActiveTab] = useState("Directory");
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [activeCustomerId, setActiveCustomerId] = useState(null);
  const [auditPage, setAuditPage] = useState(1);
  const [editCustomer, setEditCustomer] = useState(null);
  
  // New Customer Form State
  const [newCustomer, setNewCustomer] = useState({
    name: "", segment: "Customer", status: "Active"
  });

  // Initial Fetch
  useEffect(() => {
    if (overview.status === "idle") dispatch(fetchPeopleOverview());
  }, [dispatch, overview.status]);

  // Tab-based Fetching
  useEffect(() => {
    if (activeTab === "Staff" && peopleRecords.status === "idle") {
      dispatch(fetchPeopleRecords());
    }
    if (activeTab === "Directory" && customers.status === "idle") {
      dispatch(fetchCustomers({ search: searchTerm, status: "All" }));
      dispatch(fetchModuleSummary());
    }
    if (activeTab === "Wallets & accounts" && wallets.status === "idle") {
      dispatch(fetchWallets());
    }
    if (activeTab === "Related records" && relatedRecords.status === "idle") {
      dispatch(fetchRelatedRecords());
    }
  }, [activeTab, dispatch, customers.status, wallets.status, audit.status, searchTerm, peopleRecords.status, relatedRecords.status, moduleSummary.status]);

  useEffect(() => {
    if (activeTab === "Audit") {
      dispatch(fetchAuditLog({ page: auditPage, limit: 20 }));
    }
  }, [activeTab, auditPage, dispatch]);

  // Handle Customer Click (Open Modal)
  const handleCustomerClick = (customerId) => {
    setActiveCustomerId(customerId);
    dispatch(fetchCustomerDetails(customerId));
  };

  // Handle Search Submit
  const handleSearch = (e) => {
    e.preventDefault();
    dispatch(fetchCustomers({ search: searchTerm, status: "All" }));
  };

  // Handle Add Customer
  const handleAddCustomer = () => {
    const payload = { ...newCustomer };
    if (newCustomer.email?.trim()) payload.email = newCustomer.email.trim();
    if (newCustomer.mobileNumber?.trim()) payload.mobileNumber = newCustomer.mobileNumber.trim();

    dispatch(createCustomer(payload)).then((res) => {
      if (!res.error) {
        dispatch(createModuleCustomerRecord({
          title: newCustomer.name,
          subtitle: newCustomer.segment || "Customer",
          columns: {
            reference: newCustomer.status || "Active",
          },
          status: newCustomer.status || "Active",
        }));
        setIsAddModalOpen(false);
        setNewCustomer({ name: "", segment: "Customer", status: "Active" });
      }
    });
  };

  const openCustomerEdit = () => {
    if (!customerDetail) return;
    setEditCustomer({
      id: customerDetail.id,
      name: customerDetail.name || "",
      segment: customerDetail.segment || "Customer",
      status: customerDetail.status || "Active",
      email: customerDetail.email || "",
      mobileNumber: customerDetail.mobileNumber || "",
    });
  };

  const handleUpdateCustomer = () => {
    if (!editCustomer) return;
    dispatch(updateCustomer({
      id: editCustomer.id,
      data: {
        name: editCustomer.name,
        segment: editCustomer.segment,
        status: editCustomer.status,
        email: editCustomer.email,
        mobileNumber: editCustomer.mobileNumber,
      },
    })).then((res) => {
      if (!res.error) {
        setEditCustomer(null);
        dispatch(fetchCustomerDetails(editCustomer.id));
      }
    });
  };

  const handleDeleteCustomer = () => {
    if (!customerDetail?.id || !window.confirm(`Delete ${customerDetail.name}?`)) return;
    dispatch(deleteCustomer(customerDetail.id)).then((res) => {
      if (!res.error) setActiveCustomerId(null);
    });
  };

  const currentOverview = overview.data || {};
  const customerDetail = selectedCustomer?.data;

  return (
    <div className="max-w-[1400px] mx-auto pb-16">
      <ModuleSearch />

      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Organization Directory</p>
          <h1 className="text-3xl font-normal text-slate-800 mb-2">{currentOverview.heading || "Customers"}</h1>
          <p className="text-sm text-slate-500 max-w-2xl">
            {currentOverview.subtitle || "Records are scoped to Stop & Shop."}
          </p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center gap-2 bg-[#0a4bcc] hover:bg-[#083da8] text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors shrink-0 shadow-sm"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
          Add record
        </button>
      </div>

      {/* Top Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {overview.status === "pending" ? (
          <>
            <Skeleton height={100} borderRadius={12} />
            <Skeleton height={100} borderRadius={12} />
            <Skeleton height={100} borderRadius={12} />
          </>
        ) : (
          <>
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
              <p className="text-[10px] font-bold text-[#0a4bcc] uppercase tracking-widest mb-2">Active Organization</p>
              <p className="text-lg font-bold text-slate-800">{currentOverview.activeOrganization?.name}</p>
              <p className="text-xs text-slate-500 mt-1">{currentOverview.activeOrganization?.code}</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
              <p className="text-[10px] font-bold text-[#0a4bcc] uppercase tracking-widest mb-2">Workspace Type</p>
              <p className="text-lg font-bold text-slate-800">{currentOverview.workspaceType?.type}</p>
              <p className="text-xs text-slate-500 mt-1">{currentOverview.workspaceType?.note}</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
              <p className="text-[10px] font-bold text-[#0a4bcc] uppercase tracking-widest mb-2">Shared Record Status</p>
              <p className="text-lg font-bold text-slate-800">{currentOverview.sharedRecordStatus?.label}</p>
              <p className="text-xs text-slate-500 mt-1">{currentOverview.sharedRecordStatus?.note}</p>
            </div>
          </>
        )}
      </div>

      {/* Tabs */}
      <div className="flex overflow-x-auto bg-white border border-slate-200 rounded-xl p-1 mb-6 shadow-sm hide-scrollbar">
        {["Directory", "Staff", "Wallets & accounts", "Related records", "Audit"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2.5 text-sm font-medium rounded-lg whitespace-nowrap transition-colors ${
              activeTab === tab ? "bg-slate-100 text-slate-800" : "text-slate-500 hover:text-slate-700 hover:bg-slate-50"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* TAB CONTENT: DIRECTORY */}
      {activeTab === "Directory" && (
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
          {moduleSummary.data?.docs?.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
              {moduleSummary.data.docs.slice(0, 3).map((record) => (
                <div key={record._id} className="rounded-lg border border-slate-200 p-4">
                  <p className="text-sm font-semibold text-slate-800">{record.title}</p>
                  <p className="mt-1 text-xs text-slate-500">{record.subtitle}</p>
                  <p className="mt-2 text-xs font-medium text-slate-600">{record.status}</p>
                </div>
              ))}
            </div>
          )}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <div>
              <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Directory</p>
              <h2 className="text-xl font-normal text-slate-800">Customers</h2>
            </div>
            <form onSubmit={handleSearch} className="relative w-full md:w-72 flex">
              <svg className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              <input 
                type="text" 
                placeholder="Search by name or record ID" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-l-lg text-sm focus:outline-none focus:border-[#0a4bcc]"
              />
              <button type="submit" className="px-4 py-2 bg-slate-100 border border-l-0 border-slate-200 rounded-r-lg text-sm font-medium hover:bg-slate-200">Search</button>
            </form>
          </div>

          <div className="divide-y divide-slate-100">
            {customers.status === "pending" && !customers.data ? (
               Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} height={60} className="mb-2" />)
            ) : customers.data?.docs?.length === 0 ? (
              <p className="py-8 text-center text-slate-500">No customers found.</p>
            ) : (
              customers.data?.docs?.map((customer) => (
                <div 
                  key={customer.id} 
                  onClick={() => handleCustomerClick(customer.id)}
                  className="flex items-center justify-between py-4 hover:bg-slate-50 transition-colors cursor-pointer group px-2 rounded-lg"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-blue-50 text-[#0a4bcc] rounded-lg flex items-center justify-center text-xs font-bold shrink-0">
                      {customer.name?.substring(0, 2).toUpperCase() || "C"}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{customer.name}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{customer.segment}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <span className="text-xs text-slate-400 font-mono hidden md:block">{customer.reference || customer.id.slice(-6)}</span>
                    <span className={`px-3 py-1 text-[11px] font-bold rounded-full ${
                      customer.status === "Verified" || customer.status === "Settled" || customer.status === "Active" ? "bg-green-50 text-green-700" : "bg-amber-50 text-amber-700"
                    } w-20 text-center`}>
                      {customer.status}
                    </span>
                    <svg className="w-4 h-4 text-slate-300 group-hover:text-[#0a4bcc] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              ))
            )}
          </div>
          {audit.data?.totalPages > 1 && (
            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
              <p className="text-xs text-slate-500">
                Page {audit.data.page} of {audit.data.totalPages}
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={audit.data.hasPrevPage === false}
                  onClick={() => setAuditPage((page) => Math.max(1, page - 1))}
                  className="px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-700 disabled:opacity-50"
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={audit.data.hasNextPage === false}
                  onClick={() => setAuditPage((page) => page + 1)}
                  className="px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-700 disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === "Staff" && (
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
          <div className="mb-6">
            <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Workspace access</p>
            <h2 className="text-xl font-normal text-slate-800">Staff and account records</h2>
          </div>
          {peopleRecords.status === "pending" && !peopleRecords.data ? <Skeleton height={220} /> :
            peopleRecords.status === "rejected" ? (
              <div className="flex items-center justify-between gap-4 py-6">
                <p role="alert" className="text-sm text-red-600">{peopleRecords.error?.message || "Unable to load staff records."}</p>
                <button onClick={() => dispatch(fetchPeopleRecords())} className="text-sm font-medium text-[#0a4bcc]">Retry</button>
              </div>
            ) : (peopleRecords.data?.docs || []).length === 0 ? (
              <p className="py-8 text-center text-sm text-slate-500">No staff records found.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                    <tr>
                      <th className="p-3 font-semibold">Reference</th>
                      <th className="p-3 font-semibold">Name</th>
                      <th className="p-3 font-semibold">Role</th>
                      <th className="p-3 font-semibold">Status</th>
                      <th className="p-3 font-semibold">MFA</th>
                    </tr>
                  </thead>
                  <tbody>
                    {peopleRecords.data.docs.map((record) => (
                      <tr key={record._id} className="border-t border-slate-100">
                        <td className="p-3 text-xs font-mono text-slate-500">{record.reference}</td>
                        <td className="p-3"><p className="text-sm font-medium text-slate-800">{record.title}</p><p className="text-xs text-slate-500">{record.columns?.email || record.subtitle}</p></td>
                        <td className="p-3 text-sm text-slate-700">{record.columns?.role || record.subtitle}</td>
                        <td className="p-3"><span className="px-2.5 py-1 text-xs rounded-md bg-slate-100 text-slate-700">{record.status}</span></td>
                        <td className="p-3 text-sm">{record.columns?.mfaVerified ? <span className="text-green-700">Verified</span> : <span className="text-amber-700">Required</span>}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
        </div>
      )}

      {/* TAB CONTENT: WALLETS & ACCOUNTS */}
      {activeTab === "Wallets & accounts" && (
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
          <div className="mb-6">
            <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Financial Accounts</p>
            <h2 className="text-xl font-normal text-slate-800">Wallets & Accounts</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {wallets.status === "pending" && !wallets.data ? (
              <>
                <Skeleton height={100} />
                <Skeleton height={100} />
              </>
            ) : (
              wallets.data?.accounts?.map((acc) => (
                <div key={acc.key} className="border border-slate-200 rounded-xl p-5 shadow-sm hover:border-[#0a4bcc] transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <p className="text-sm font-semibold text-slate-800">{acc.label}</p>
                    <span className="text-[10px] font-bold bg-slate-100 text-slate-600 px-2 py-1 rounded">{acc.status}</span>
                  </div>
                  <p className="text-2xl font-bold text-slate-800">
                    {new Intl.NumberFormat("en-US").format(acc.balance)} <span className="text-sm font-normal text-slate-500">{acc.currency}</span>
                  </p>
                  {acc.maskedAccountNumber && <p className="text-xs text-slate-500 mt-1">••• {acc.maskedAccountNumber}</p>}
                  {acc.pending > 0 && <p className="text-xs text-amber-600 mt-1">{new Intl.NumberFormat("en-US").format(acc.pending)} {acc.currency} pending</p>}
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {activeTab === "Related records" && (
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
          <div className="mb-6">
            <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Cross-module</p>
            <h2 className="text-xl font-normal text-slate-800">Related records</h2>
          </div>
          {relatedRecords.status === "pending" && !relatedRecords.data ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4"><Skeleton height={180} /><Skeleton height={180} /></div>
          ) : relatedRecords.status === "rejected" ? (
            <p className="text-sm text-red-600">{relatedRecords.error?.message || "Unable to load related records."}</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(relatedRecords.data || []).map((group) => (
                <div key={group.key} className="border border-slate-200 rounded-xl p-5">
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-sm font-semibold text-slate-800">{group.label}</p>
                    <span className="text-xs font-bold rounded-full bg-slate-100 px-2.5 py-1 text-slate-600">{group.count}</span>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {(group.latest || []).map((record) => (
                      <div key={record.id} className="py-3">
                        <p className="text-sm font-medium text-slate-800">{record.title}</p>
                        {record.subtitle && <p className="text-xs text-slate-500 mt-0.5">{record.subtitle}</p>}
                        <p className="mt-1 text-xs text-slate-600">{record.status}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB CONTENT: AUDIT */}
      {activeTab === "Audit" && (
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
          <div className="mb-6">
            <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">System Logs</p>
            <h2 className="text-xl font-normal text-slate-800">Audit Trail</h2>
          </div>
          <div className="divide-y divide-slate-100">
            {audit.status === "pending" && !audit.data ? (
              <Skeleton height={60} />
            ) : audit.data?.docs?.length === 0 ? (
              <p className="py-8 text-center text-slate-500">No audit records found.</p>
            ) : (
              audit.data?.docs?.map((log) => (
                <div key={log._id} className="py-4 flex justify-between items-start">
                  <div>
                    <p className="text-sm font-semibold text-slate-800">{log.action}</p>
                    <p className="text-xs text-slate-500 mt-1">Entity: {log.entity} ({log.entityId}) · {log.detail}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs text-slate-500">{new Date(log.at).toLocaleString()}</p>
                    <p className="text-xs font-medium text-slate-700 mt-1">{log.actor}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* --- MODALS --- */}

      {/* Customer Details Modal */}
      <Modal
        isOpen={!!activeCustomerId}
        onClose={() => setActiveCustomerId(null)}
        title={customerDetail?.name || "Customer Details"}
        subtitle={customerDetail?.reference || "Loading..."}
        maxWidth="max-w-2xl"
      >
        {selectedCustomer.status === "pending" ? (
          <div className="py-8"><Skeleton height={200} /></div>
        ) : customerDetail ? (
          <div className="space-y-6 py-4">
            {/* Basic Info */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-50 p-4 rounded-lg">
                <p className="text-xs text-slate-500 mb-1">Segment</p>
                <p className="text-sm font-semibold text-slate-800">{customerDetail.segment}</p>
              </div>
              <div className="bg-slate-50 p-4 rounded-lg">
                <p className="text-xs text-slate-500 mb-1">Status</p>
                <p className="text-sm font-semibold text-green-600">{customerDetail.status}</p>
              </div>
            </div>

            {!editCustomer ? (
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={openCustomerEdit}
                  className="px-4 py-2 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Edit customer
                </button>
                <button
                  type="button"
                  onClick={handleDeleteCustomer}
                  disabled={actionStatus === "pending"}
                  className="px-4 py-2 border border-red-200 rounded-lg text-sm font-medium text-red-700 hover:bg-red-50 disabled:opacity-50"
                >
                  Delete
                </button>
              </div>
            ) : (
              <div className="rounded-lg border border-slate-200 p-4 space-y-4">
                <p className="text-sm font-semibold text-slate-800">Edit customer</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <label className="text-xs text-slate-600">
                    Name
                    <input
                      value={editCustomer.name}
                      onChange={(event) => setEditCustomer({ ...editCustomer, name: event.target.value })}
                      className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
                    />
                  </label>
                  <label className="text-xs text-slate-600">
                    Segment
                    <input
                      value={editCustomer.segment}
                      onChange={(event) => setEditCustomer({ ...editCustomer, segment: event.target.value })}
                      className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
                    />
                  </label>
                  <label className="text-xs text-slate-600">
                    Status
                    <select
                      value={editCustomer.status}
                      onChange={(event) => setEditCustomer({ ...editCustomer, status: event.target.value })}
                      className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white"
                    >
                      <option value="Active">Active</option>
                      <option value="Pending">Pending</option>
                      <option value="Review">Review</option>
                      <option value="Verified">Verified</option>
                    </select>
                  </label>
                  <label className="text-xs text-slate-600">
                    Email
                    <input
                      type="email"
                      value={editCustomer.email}
                      onChange={(event) => setEditCustomer({ ...editCustomer, email: event.target.value })}
                      className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
                    />
                  </label>
                </div>
                <div className="flex justify-end gap-2">
                  <button type="button" onClick={() => setEditCustomer(null)} className="px-4 py-2 text-sm text-slate-600">Cancel</button>
                  <button
                    type="button"
                    onClick={handleUpdateCustomer}
                    disabled={actionStatus === "pending" || !editCustomer.name.trim()}
                    className="px-4 py-2 bg-[#0a4bcc] text-white rounded-lg text-sm font-medium disabled:opacity-50"
                  >
                    {actionStatus === "pending" ? "Saving…" : "Save changes"}
                  </button>
                </div>
              </div>
            )}

            {/* Outstanding Balances */}
            {Object.keys(customerDetail.outstanding || {}).length > 0 && (
              <div>
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Outstanding Balance</h4>
                <div className="flex gap-4">
                  {Object.entries(customerDetail.outstanding).map(([currency, amount]) => (
                    <div key={currency} className="bg-red-50 text-red-700 px-4 py-2 rounded-lg font-bold">
                      {new Intl.NumberFormat("en-US").format(amount)} {currency}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Payment History */}
            {customerDetail.paymentHistory?.length > 0 && (
              <div>
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Recent Payments</h4>
                <div className="border border-slate-200 rounded-lg divide-y divide-slate-100">
                  {customerDetail.paymentHistory.map((txn) => (
                    <div key={txn.id} className="p-3 flex justify-between items-center">
                      <div>
                        <p className="text-sm font-medium text-slate-800">{txn.description}</p>
                        <p className="text-xs text-slate-500">{txn.reference}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-slate-800">{txn.amount} {txn.currency}</p>
                        <p className="text-[11px] text-slate-500">{txn.status}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Invoices */}
            {customerDetail.invoices?.length > 0 && (
              <div>
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Invoices</h4>
                <div className="border border-slate-200 rounded-lg divide-y divide-slate-100">
                  {customerDetail.invoices.map((inv) => (
                    <div key={inv.id} className="p-3 flex justify-between items-center">
                      <div>
                        <p className="text-sm font-medium text-slate-800">{inv.invoiceNumber}</p>
                        <p className="text-xs text-slate-500">Due: {new Date(inv.dueDate).toLocaleDateString()}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-slate-800">{inv.amount} {inv.currency}</p>
                        <p className="text-[11px] text-slate-500">{inv.status}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : null}
      </Modal>

      {/* Add Record Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add New Record"
        subtitle="Create a new customer or staff record."
      >
        <div className="space-y-4 py-2">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Full Name</label>
            <input 
              type="text" 
              value={newCustomer.name}
              onChange={(e) => setNewCustomer({...newCustomer, name: e.target.value})}
              placeholder="e.g. Jane Doe" 
              className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-[#0a4bcc]" 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Segment</label>
            <input 
              type="text" 
              value={newCustomer.segment}
              onChange={(e) => setNewCustomer({...newCustomer, segment: e.target.value})}
              placeholder="e.g. Repeat buyer, Manager" 
              className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-[#0a4bcc]" 
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Email (Optional)</label>
              <input 
                type="email" 
                value={newCustomer.email || ""}
                onChange={(e) => setNewCustomer({...newCustomer, email: e.target.value})}
                placeholder="jane@example.com" 
                className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-[#0a4bcc]" 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Mobile (Optional)</label>
              <input 
                type="text" 
                value={newCustomer.mobileNumber || ""}
                onChange={(e) => setNewCustomer({...newCustomer, mobileNumber: e.target.value})}
                placeholder="077..." 
                className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-[#0a4bcc]" 
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Status</label>
            <select 
              value={newCustomer.status}
              onChange={(e) => setNewCustomer({...newCustomer, status: e.target.value})}
              className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-[#0a4bcc] bg-white"
            >
              <option value="Active">Active</option>
              <option value="Pending">Pending</option>
            </select>
          </div>
        </div>
        <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-slate-200">
          <button onClick={() => setIsAddModalOpen(false)} className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50">Cancel</button>
          <button 
            onClick={handleAddCustomer} 
            disabled={!newCustomer.name || actionStatus === "pending"}
            className="px-4 py-2 bg-[#0a4bcc] text-white rounded-lg text-sm font-medium hover:bg-[#083da8] disabled:opacity-50"
          >
            {actionStatus === "pending" ? "Saving..." : "Save Record"}
          </button>
        </div>
      </Modal>

    </div>
  );
};

export default PeopleAccountsView;