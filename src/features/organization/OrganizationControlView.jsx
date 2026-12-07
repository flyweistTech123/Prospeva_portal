import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Skeleton from "react-loading-skeleton";
import { toast } from "react-hot-toast";
import ModuleSearch from "../../components/shared/ModuleSearch";
import Modal from "../../components/ui/Modal";
import {
  fetchOrgOverview,
  fetchOrganizationControlRecords,
  fetchStaff,
  fetchStaffDetails,
  fetchHierarchy,
  fetchRoles,
  fetchRoleLimits,
  fetchTransactionPolicy,
  fetchLocations,
  fetchLocationRecords,
  fetchSessions,
  inviteStaff,
  resendInvite,
  updateStaff,
  updateStaffRole,
  assignResponsibilities,
  setDelegation,
  revokeDelegation,
  actionStaff,
  updateTransactionPolicy,
  updateRoleLimits,
  createLocation,
  updateLocation,
  deleteLocation,
  createLocationRecord,
  updateLocationRecord,
  deleteLocationRecord,
  revokeSession,
  revokeOtherSessions,
  toggleOrganizationControl,
  clearStaffDetails,
} from "./organizationSlice";
import {
  selectOrgOverview,
  selectOrgControlRecords,
  selectStaff,
  selectStaffDetails,
  selectOrgHierarchy,
  selectOrgRoles,
  selectRoleLimits,
  selectOrgTransactionPolicy,
  selectLocations,
  selectLocationRecords,
  selectSessions,
  selectOrgActionStatus,
} from "./organizationSelectors";

const statusStyles = {
  Active: "bg-green-50 text-green-700",
  Invited: "bg-blue-50 text-blue-700",
  Suspended: "bg-red-50 text-red-700",
  Offboarded: "bg-slate-100 text-slate-600",
};

const OrganizationControlView = () => {
  const dispatch = useDispatch();
  const overview = useSelector(selectOrgOverview);
  const controlRecords = useSelector(selectOrgControlRecords);
  const controlActionStatus = useSelector((state) => state.organization.controlActionStatus);
  const staff = useSelector(selectStaff);
  const staffDetails = useSelector(selectStaffDetails);
  const hierarchy = useSelector(selectOrgHierarchy);
  const roles = useSelector(selectOrgRoles);
  const roleLimits = useSelector(selectRoleLimits);
  const transactionPolicy = useSelector(selectOrgTransactionPolicy);
  const locations = useSelector(selectLocations);
  const locationRecords = useSelector(selectLocationRecords);
  const locationRecordActionStatus = useSelector((state) => state.organization.locationRecordActionStatus);
  const sessions = useSelector(selectSessions);
  const actionStatus = useSelector(selectOrgActionStatus);

  const [activeTab, setActiveTab] = useState("Staff");
  const [staffSearch, setStaffSearch] = useState("");
  const [activeStaffId, setActiveStaffId] = useState(null);
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [editingLocation, setEditingLocation] = useState(null);
  const [isLocationRecordModalOpen, setIsLocationRecordModalOpen] = useState(false);
  const [editingLocationRecord, setEditingLocationRecord] = useState(null);
  const [inviteForm, setInviteForm] = useState({ name: "", email: "", role: "Viewer" });
  const [locationForm, setLocationForm] = useState({ name: "", address: "" });
  const [locationRecordForm, setLocationRecordForm] = useState({ title: "", subtitle: "" });
  const [responsibilities, setResponsibilities] = useState("");
  const [delegationForm, setDelegationForm] = useState({ delegateToId: "", endsAt: "", scope: "approvals" });
  const [roleEdit, setRoleEdit] = useState({ role: "", locationId: "", reason: "" });
  const [staffName, setStaffName] = useState("");
  const [policyDraft, setPolicyDraft] = useState(null);
  const [limitDraft, setLimitDraft] = useState({});

  useEffect(() => {
    if (overview.status === "idle") dispatch(fetchOrgOverview());
    if (staff.status === "idle") dispatch(fetchStaff());
    if (controlRecords.status === "idle") dispatch(fetchOrganizationControlRecords());
  }, [dispatch, overview.status, staff.status, controlRecords.status]);

  useEffect(() => {
    if (activeTab === "Staff" && staff.status === "idle") dispatch(fetchStaff());
    if (activeTab === "Roles & limits") {
      if (hierarchy.status === "idle") dispatch(fetchHierarchy());
      if (roles.status === "idle") dispatch(fetchRoles());
      if (roleLimits.status === "idle") dispatch(fetchRoleLimits());
      if (transactionPolicy.status === "idle") dispatch(fetchTransactionPolicy());
    }
    if (activeTab === "Locations" && locations.status === "idle") dispatch(fetchLocations());
    if (activeTab === "Locations" && locationRecords.status === "idle") dispatch(fetchLocationRecords());
    if (activeTab === "Sessions" && sessions.status === "idle") dispatch(fetchSessions());
  }, [activeTab, dispatch, hierarchy.status, roles.status, roleLimits.status, transactionPolicy.status, locations.status, locationRecords.status, sessions.status, staff.status]);

  const data = overview.data || {};
  const staffList = useMemo(() => staff.data?.docs || [], [staff.data]);
  const effectivePolicy = policyDraft || transactionPolicy.data;
  const effectiveLimits = Object.keys(limitDraft).length
    ? limitDraft
    : Object.fromEntries((roleLimits.data?.roles || []).filter((role) => role.editable).map((role) => [role.role, role.singleLimitUsd]));
  const filteredStaff = useMemo(() => {
    const term = staffSearch.trim().toLowerCase();
    if (!term) return staffList;
    return staffList.filter((member) =>
      `${member.name} ${member.reference || ""} ${member.role} ${member.status}`.toLowerCase().includes(term),
    );
  }, [staffList, staffSearch]);
  const currentStaff = staffDetails.data;

  const openStaff = (member) => {
    setActiveStaffId(member.id);
    setStaffName(member.name || "");
    setResponsibilities((member.responsibilities || []).join("\n"));
    setRoleEdit({ role: member.role || "", locationId: member.location?.id || "", reason: "" });
    dispatch(fetchStaffDetails(member.id));
  };

  const closeStaff = () => {
    setActiveStaffId(null);
    dispatch(clearStaffDetails());
  };

  const handleInvite = () => {
    dispatch(inviteStaff(inviteForm)).then((result) => {
      if (!result.error) {
        setIsInviteModalOpen(false);
        setInviteForm({ name: "", email: "", role: "Viewer" });
      }
    });
  };

  const openLocation = (location = null) => {
    setEditingLocation(location);
    setLocationForm(location ? { name: location.name, address: location.address || "" } : { name: "", address: "" });
    setIsLocationModalOpen(true);
  };

  const saveLocation = () => {
    const payload = { name: locationForm.name.trim(), address: locationForm.address.trim() };
    const action = editingLocation ? updateLocation({ id: editingLocation.id, data: payload }) : createLocation(payload);
    dispatch(action).then((result) => {
      if (!result.error) setIsLocationModalOpen(false);
    });
  };

  const openLocationRecord = (record = null) => {
    setEditingLocationRecord(record);
    setLocationRecordForm(record ? { title: record.title, subtitle: record.subtitle || "" } : { title: "", subtitle: "" });
    setIsLocationRecordModalOpen(true);
  };

  const saveLocationRecord = () => {
    const payload = { title: locationRecordForm.title.trim(), subtitle: locationRecordForm.subtitle.trim() };
    const action = editingLocationRecord
      ? updateLocationRecord({ id: editingLocationRecord._id, data: payload })
      : createLocationRecord(payload);
    dispatch(action).then((result) => {
      if (!result.error) setIsLocationRecordModalOpen(false);
    });
  };

  const runStaffAction = (action, reason) => {
    dispatch(actionStaff({ id: activeStaffId, action, body: { reason } })).then((result) => {
      if (!result.error) dispatch(fetchStaffDetails(activeStaffId));
    });
  };

  return (
    <div className="max-w-[1400px] mx-auto pb-16">
      <ModuleSearch />
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Organization Control Center</p>
          <h1 className="text-3xl font-normal text-slate-800 mb-2">{data.heading || "People, permissions and operating rules"}</h1>
          <p className="text-sm text-slate-500 max-w-2xl">{data.subtitle}</p>
        </div>
        <button onClick={() => setIsInviteModalOpen(true)} className="flex items-center gap-2 bg-[#0a4bcc] hover:bg-[#083da8] text-white px-5 py-2.5 rounded-lg text-sm font-medium shadow-sm">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
          Add staff member
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        {[
          ["Staff", data.counts?.staff, "Authorized users"],
          ["Active", data.counts?.activeStaff, "Ready to operate"],
          ["Suspended", data.counts?.suspended, "Access paused"],
          ["Locations", data.counts?.locations, "Operating locations"],
          ["Sessions", data.counts?.sessions, "Registered sessions"],
        ].map(([label, value, subtitle]) => (
          <div key={label} className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
            <p className="text-xs text-slate-500">{label}</p>
            <p className="text-2xl font-semibold text-slate-800 mt-1">{value ?? "-"}</p>
            <p className="text-[11px] text-slate-400 mt-1">{subtitle}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {overview.status === "pending" ? <><Skeleton height={100}/><Skeleton height={100}/><Skeleton height={100}/></> :
          (data.hierarchy || []).map((item) => (
            <div key={item.abbr} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex items-start gap-4">
              <div className="w-12 h-12 bg-[#0f2f6a] text-white rounded-xl flex items-center justify-center font-bold shrink-0">{item.abbr}</div>
              <div>
                <p className="text-sm font-semibold text-slate-800">{item.role}</p>
                <p className="text-xs text-slate-500 mt-1">{item.description}</p>
              </div>
            </div>
          ))}
      </div>

      <section className="bg-white border border-slate-200 rounded-xl shadow-sm p-5 mb-6">
        <div className="mb-4">
          <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Workspace safeguards</p>
          <h2 className="text-lg font-semibold text-slate-800">Organization controls</h2>
        </div>
        {controlRecords.status === "pending" && !controlRecords.data ? <Skeleton height={150} /> :
          controlRecords.error ? (
            <div className="flex items-center justify-between gap-4">
              <p role="alert" className="text-sm text-red-600">{controlRecords.error.message}</p>
              <button onClick={() => dispatch(fetchOrganizationControlRecords())} className="text-sm font-medium text-[#0a4bcc]">Retry</button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {(controlRecords.data?.docs || []).map((control) => (
                <label key={control._id} className="flex items-center justify-between gap-4 border border-slate-200 rounded-lg p-4">
                  <span><span className="block text-sm font-medium text-slate-800">{control.title}</span><span className="block text-xs text-slate-500 mt-1">{control.subtitle}</span></span>
                  <input
                    type="checkbox"
                    checked={Boolean(control.enabled)}
                    disabled={controlActionStatus === "pending"}
                    onChange={(event) => dispatch(toggleOrganizationControl({ id: control._id, enabled: event.target.checked }))}
                    className="h-4 w-4 shrink-0"
                    aria-label={`${control.enabled ? "Disable" : "Enable"} ${control.title}`}
                  />
                </label>
              ))}
            </div>
          )}
      </section>

      <div className="flex overflow-x-auto bg-white border border-slate-200 rounded-xl p-1 mb-6 shadow-sm hide-scrollbar">
        {["Staff", "Roles & limits", "Locations", "Sessions"].map((tab) => (
          <button key={tab} onClick={() => setActiveTab(tab)} className={`px-6 py-2.5 text-sm font-medium rounded-lg whitespace-nowrap ${activeTab === tab ? "bg-slate-100 text-slate-800" : "text-slate-500 hover:text-slate-700"}`}>{tab}</button>
        ))}
      </div>

      {activeTab === "Staff" && (
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
          <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">
            <div><p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Authorized Users</p><h2 className="text-xl text-slate-800">Staff access</h2></div>
            <input value={staffSearch} onChange={(event) => setStaffSearch(event.target.value)} placeholder="Search staff, role or status" className="w-full md:w-72 px-3 py-2.5 border border-slate-300 rounded-lg text-sm" />
          </div>
          {staff.status === "pending" && !staffList.length ? <Skeleton height={220}/> : filteredStaff.length === 0 ? <p className="py-12 text-center text-sm text-slate-500">No staff members found.</p> : (
            <div className="divide-y divide-slate-100">
              {filteredStaff.map((member) => (
                <button key={member.id} onClick={() => openStaff(member)} className="w-full flex items-center justify-between py-4 px-2 rounded-lg hover:bg-slate-50 text-left">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-blue-50 text-[#0a4bcc] rounded-lg flex items-center justify-center text-xs font-bold">{(member.name || "?").substring(0, 2).toUpperCase()}</div>
                    <div><p className="text-sm font-semibold text-slate-800">{member.name}</p><p className="text-xs text-slate-500 mt-0.5">{member.role} · {member.mfaLabel}</p></div>
                  </div>
                  <span className={`px-3 py-1 text-[11px] font-bold rounded-full ${statusStyles[member.status] || "bg-slate-100 text-slate-600"}`}>{member.status}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === "Roles & limits" && (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
            <h2 className="text-xl text-slate-800 mb-5">Transaction policy</h2>
            {transactionPolicy.status === "pending" || !effectivePolicy ? <Skeleton height={220}/> : (
              <div className="space-y-4">
                <label className="block"><span className="text-sm text-slate-600">Single officer limit (USD)</span><input type="number" value={effectivePolicy.singleOfficerLimitUsd ?? ""} onChange={(e) => setPolicyDraft({...effectivePolicy, singleOfficerLimitUsd: Number(e.target.value)})} className="mt-1 w-full px-3 py-2.5 border border-slate-300 rounded-lg" /></label>
                <label className="block"><span className="text-sm text-slate-600">Daily organization limit (USD)</span><input type="number" value={effectivePolicy.dailyOrgLimitUsd ?? ""} onChange={(e) => setPolicyDraft({...effectivePolicy, dailyOrgLimitUsd: Number(e.target.value)})} className="mt-1 w-full px-3 py-2.5 border border-slate-300 rounded-lg" /></label>
                {[["makerCheckerRequired", "Maker-checker approval"], ["transactionSigningRequired", "Transaction signing"]].map(([key, label]) => (
                  <label key={key} className="flex items-center justify-between border border-slate-200 rounded-lg p-3"><span className="text-sm text-slate-700">{label}</span><input type="checkbox" checked={!!effectivePolicy[key]} onChange={(e) => setPolicyDraft({...effectivePolicy, [key]: e.target.checked})} className="h-4 w-4" /></label>
                ))}
                <button onClick={() => dispatch(updateTransactionPolicy(effectivePolicy))} className="w-full bg-[#0a4bcc] text-white py-2.5 rounded-lg text-sm font-medium">Save transaction policy</button>
              </div>
            )}
          </div>
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
            <h2 className="text-xl text-slate-800 mb-5">Role limits</h2>
            {roleLimits.status === "pending" ? <Skeleton height={220}/> : (
              <>
                <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
                  {(roleLimits.data?.roles || []).map((role) => (
                    <div key={role.role} className="flex items-center justify-between gap-4 border-b border-slate-100 pb-3">
                      <div><p className="text-sm font-medium text-slate-800">{role.role}</p><p className="text-xs text-slate-500">{role.members} member(s)</p></div>
                      {role.editable ? <input type="number" value={effectiveLimits[role.role] ?? ""} onChange={(e) => setLimitDraft({...effectiveLimits, [role.role]: Number(e.target.value)})} className="w-28 px-3 py-2 border border-slate-300 rounded-lg text-sm" /> : <span className="text-sm font-semibold text-slate-500">${role.singleLimitUsd.toLocaleString()}</span>}
                    </div>
                  ))}
                </div>
                <button onClick={() => dispatch(updateRoleLimits(effectiveLimits))} className="mt-5 w-full bg-slate-800 text-white py-2.5 rounded-lg text-sm font-medium">Save role limits</button>
                {roles.data && <p className="text-xs text-slate-400 mt-4">{roles.data.map((role) => role.name).join(" · ")}</p>}
              </>
            )}
          </div>
        </div>
      )}

      {activeTab === "Locations" && (
        <div className="space-y-6">
          <section className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
            <div className="flex justify-between items-center mb-6"><div><p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Organization</p><h2 className="text-xl text-slate-800">Operating locations</h2></div><button onClick={() => openLocation()} className="px-4 py-2 bg-[#0a4bcc] text-white rounded-lg text-sm font-medium">Add location</button></div>
            {locations.status === "pending" ? <Skeleton height={200}/> : (locations.data || []).length === 0 ? <p className="py-10 text-center text-sm text-slate-500">No locations added.</p> : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {(locations.data || []).map((location) => (
                  <div key={location.id} className="border border-slate-200 rounded-xl p-5">
                    <p className="text-sm font-semibold text-slate-800">{location.name}</p><p className="text-xs text-slate-500 mt-1">{location.address || "No address"}</p>
                    <div className="flex justify-between items-center mt-5"><span className="text-[10px] font-bold bg-slate-100 text-slate-600 px-2 py-1 rounded">{location.status}</span><div className="flex gap-2"><button onClick={() => openLocation(location)} className="text-xs text-[#0a4bcc] font-medium">Edit</button><button onClick={() => dispatch(deleteLocation(location.id))} className="text-xs text-red-600 font-medium">Remove</button></div></div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
            <div className="flex justify-between items-center mb-6"><div><p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Portal module records</p><h2 className="text-xl text-slate-800">Location records</h2></div><button onClick={() => openLocationRecord()} className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg text-sm font-medium">Add record</button></div>
            {locationRecords.status === "pending" && !locationRecords.data ? <Skeleton height={160}/> :
              locationRecords.status === "rejected" ? <div className="flex items-center justify-between gap-4"><p role="alert" className="text-sm text-red-600">{locationRecords.error?.message}</p><button onClick={() => dispatch(fetchLocationRecords())} className="text-sm text-[#0a4bcc]">Retry</button></div> :
              (locationRecords.data?.docs || []).length === 0 ? <p className="py-8 text-center text-sm text-slate-500">No location records found.</p> : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {locationRecords.data.docs.map((record) => (
                    <div key={record._id} className="border border-slate-200 rounded-xl p-5">
                      <p className="text-sm font-semibold text-slate-800">{record.title}</p><p className="text-xs text-slate-500 mt-1">{record.subtitle || "No details"}</p>
                      <div className="flex justify-between items-center mt-5"><span className="text-[10px] font-bold bg-slate-100 text-slate-600 px-2 py-1 rounded">{record.status}</span><div className="flex gap-3"><button onClick={() => openLocationRecord(record)} className="text-xs text-[#0a4bcc] font-medium">Edit</button><button onClick={() => dispatch(deleteLocationRecord(record._id))} disabled={locationRecordActionStatus === "pending"} className="text-xs text-red-600 font-medium disabled:opacity-50">Delete</button></div></div>
                    </div>
                  ))}
                </div>
              )}
          </section>
        </div>
      )}

      {activeTab === "Sessions" && (
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
          <div className="flex justify-between items-center mb-6"><div><h2 className="text-xl text-slate-800">Active sessions</h2><p className="text-xs text-slate-500 mt-1">Review and revoke organization access.</p></div><button onClick={() => dispatch(revokeOtherSessions())} className="px-4 py-2 border border-red-200 text-red-700 rounded-lg text-sm font-medium hover:bg-red-50">Revoke other sessions</button></div>
          {sessions.status === "pending" ? <Skeleton height={220}/> : (
            <div className="divide-y divide-slate-100">
              {(sessions.data || []).map((session) => (
                <div key={session.id} className="py-4 flex flex-col md:flex-row md:justify-between md:items-center gap-3">
                  <div><p className="text-sm font-semibold text-slate-800">{session.device} {session.isCurrent && <span className="text-[10px] bg-green-50 text-green-700 px-2 py-0.5 rounded ml-2">Current</span>}</p><p className="text-xs text-slate-500 mt-1">{session.detail}</p></div>
                  <div className="flex items-center gap-4"><div className="text-right"><p className="text-xs text-slate-500">{session.lastActiveAt ? new Date(session.lastActiveAt).toLocaleString() : "-"}</p><p className={`text-[11px] font-bold ${session.status === "Revoked" ? "text-red-600" : "text-green-600"}`}>{session.status}</p></div>{session.status !== "Revoked" && !session.isCurrent && <button onClick={() => dispatch(revokeSession(session.id))} className="text-xs text-red-600 font-medium border border-red-200 px-3 py-2 rounded-lg">Revoke</button>}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <Modal isOpen={!!activeStaffId} onClose={closeStaff} title={currentStaff?.name || "Staff details"} subtitle={currentStaff?.role || "Loading..."} maxWidth="max-w-3xl">
        {staffDetails.status === "pending" ? <Skeleton height={260}/> : currentStaff && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="bg-slate-50 p-3 rounded-lg"><p className="text-xs text-slate-500">Status</p><p className="font-bold text-slate-800 mt-1">{currentStaff.status}</p></div>
              <div className="bg-slate-50 p-3 rounded-lg"><p className="text-xs text-slate-500">Reference</p><p className="font-bold text-slate-800 mt-1">{currentStaff.reference || "-"}</p></div>
              <div className="bg-slate-50 p-3 rounded-lg"><p className="text-xs text-slate-500">MFA</p><p className={`font-bold mt-1 ${currentStaff.mfaVerified ? "text-green-600" : "text-amber-600"}`}>{currentStaff.mfaLabel}</p></div>
              <div className="bg-slate-50 p-3 rounded-lg"><p className="text-xs text-slate-500">Location</p><p className="font-bold text-slate-800 mt-1">{currentStaff.location?.name || "Not assigned"}</p></div>
            </div>

            {currentStaff.inviteCode && <div className="bg-amber-50 border border-amber-200 p-4 rounded-lg flex justify-between"><div><p className="text-xs text-amber-800">Invitation code</p><p className="font-mono text-lg font-bold text-amber-900 tracking-widest mt-1">{currentStaff.inviteCode}</p></div><button onClick={() => dispatch(resendInvite(activeStaffId)).then((r) => r.payload && toast.success(`New code: ${r.payload.inviteCode}`))} className="text-sm text-amber-800 font-medium">Resend</button></div>}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="border border-slate-200 rounded-lg p-4 space-y-3">
                <h4 className="text-sm font-bold text-slate-800">Profile & role</h4>
                <input value={staffName} onChange={(e) => setStaffName(e.target.value)} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" />
                <select value={roleEdit.role} onChange={(e) => setRoleEdit({...roleEdit, role: e.target.value})} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white">
                  {(roles.data || hierarchy.data?.roles?.map((name) => ({name})) || []).map((role) => <option key={role.name || role} value={role.name || role}>{role.name || role}</option>)}
                </select>
                <select value={roleEdit.locationId} onChange={(e) => setRoleEdit({...roleEdit, locationId: e.target.value})} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white"><option value="">No location</option>{(locations.data || []).map((location) => <option key={location.id} value={location.id}>{location.name}</option>)}</select>
                <div className="flex gap-2"><button onClick={() => dispatch(updateStaff({id: activeStaffId, data: {name: staffName}}))} className="flex-1 px-3 py-2 border border-slate-300 rounded-lg text-sm">Save name</button><button onClick={() => dispatch(updateStaffRole({id: activeStaffId, data: {...roleEdit, locationId: roleEdit.locationId || undefined}}))} className="flex-1 px-3 py-2 bg-slate-800 text-white rounded-lg text-sm">Save role</button></div>
              </div>
              <div className="border border-slate-200 rounded-lg p-4 space-y-3">
                <h4 className="text-sm font-bold text-slate-800">Responsibilities</h4>
                <textarea value={responsibilities} onChange={(e) => setResponsibilities(e.target.value)} rows={5} placeholder={"Opening cash count\nSupplier orders"} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" />
                <button onClick={() => dispatch(assignResponsibilities({id: activeStaffId, responsibilities: responsibilities.split("\n").map((item) => item.trim()).filter(Boolean)}))} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm">Save responsibilities</button>
              </div>
            </div>

            <div className="border border-slate-200 rounded-lg p-4">
              <h4 className="text-sm font-bold text-slate-800 mb-3">Temporary delegation</h4>
              {currentStaff.delegation ? <div className="flex justify-between items-center"><div><p className="text-sm text-slate-700">Delegated to {currentStaff.delegation.delegateToName}</p><p className="text-xs text-slate-500 mt-1">Ends {new Date(currentStaff.delegation.endsAt).toLocaleString()}</p></div><button onClick={() => dispatch(revokeDelegation(activeStaffId))} className="text-sm text-red-600 font-medium">Revoke delegation</button></div> : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3"><select value={delegationForm.delegateToId} onChange={(e) => setDelegationForm({...delegationForm, delegateToId: e.target.value})} className="px-3 py-2 border border-slate-300 rounded-lg text-sm"><option value="">Select delegate</option>{staffList.filter((member) => member.id !== activeStaffId).map((member) => <option key={member.id} value={member.id}>{member.name}</option>)}</select><input type="date" value={delegationForm.endsAt} onChange={(e) => setDelegationForm({...delegationForm, endsAt: e.target.value})} className="px-3 py-2 border border-slate-300 rounded-lg text-sm" /><button disabled={!delegationForm.delegateToId || !delegationForm.endsAt} onClick={() => dispatch(setDelegation({id: activeStaffId, data: {delegateToId: delegationForm.delegateToId, endsAt: new Date(delegationForm.endsAt).toISOString(), scope: [delegationForm.scope]}}))} className="px-3 py-2 bg-[#0a4bcc] text-white rounded-lg text-sm disabled:opacity-50">Create delegation</button></div>
              )}
            </div>

            {(currentStaff.status === "Active" || currentStaff.status === "Suspended" || currentStaff.status === "Offboarded") && <div className="flex flex-wrap justify-end gap-2 pt-4 border-t border-slate-200">
              {currentStaff.status === "Active" && <><button onClick={() => runStaffAction("Suspend", "Under review")} className="px-4 py-2 border border-red-200 text-red-700 rounded-lg text-sm">Suspend</button><button onClick={() => runStaffAction("Offboard", "Left company")} className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg text-sm">Offboard</button></>}
              {currentStaff.status === "Suspended" && <button onClick={() => runStaffAction("Reactivate")} className="px-4 py-2 bg-[#0a4bcc] text-white rounded-lg text-sm">Reactivate</button>}
            </div>}
          </div>
        )}
      </Modal>

      <Modal isOpen={isInviteModalOpen} onClose={() => setIsInviteModalOpen(false)} title="Invite staff member" subtitle="Send an organization invitation." maxWidth="max-w-lg">
        <div className="space-y-4">
          <label className="block"><span className="text-sm text-slate-700">Full name</span><input value={inviteForm.name} onChange={(e) => setInviteForm({...inviteForm, name: e.target.value})} placeholder="e.g. Grace Cooper" className="mt-1 w-full px-3 py-2.5 border border-slate-300 rounded-lg" /></label>
          <label className="block"><span className="text-sm text-slate-700">Email address</span><input type="email" value={inviteForm.email} onChange={(e) => setInviteForm({...inviteForm, email: e.target.value})} placeholder="grace@example.com" className="mt-1 w-full px-3 py-2.5 border border-slate-300 rounded-lg" /></label>
          <label className="block"><span className="text-sm text-slate-700">Role</span><select value={inviteForm.role} onChange={(e) => setInviteForm({...inviteForm, role: e.target.value})} className="mt-1 w-full px-3 py-2.5 border border-slate-300 rounded-lg bg-white">{["Viewer", "Operations", "Finance manager", "Operations Manager", "General Manager", "Chief Executive Officer"].map((role) => <option key={role}>{role}</option>)}</select></label>
        </div>
        <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-slate-200"><button onClick={() => setIsInviteModalOpen(false)} className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg text-sm">Cancel</button><button onClick={handleInvite} disabled={!inviteForm.name || !inviteForm.email || actionStatus === "pending"} className="px-4 py-2 bg-[#0a4bcc] text-white rounded-lg text-sm disabled:opacity-50">{actionStatus === "pending" ? "Sending..." : "Send invite"}</button></div>
      </Modal>

      <Modal isOpen={isLocationModalOpen} onClose={() => setIsLocationModalOpen(false)} title={editingLocation ? "Edit location" : "Add location"} maxWidth="max-w-lg">
        <div className="space-y-4"><label className="block"><span className="text-sm text-slate-700">Location name</span><input value={locationForm.name} onChange={(e) => setLocationForm({...locationForm, name: e.target.value})} placeholder="Duala Branch" className="mt-1 w-full px-3 py-2.5 border border-slate-300 rounded-lg" /></label><label className="block"><span className="text-sm text-slate-700">Address</span><input value={locationForm.address} onChange={(e) => setLocationForm({...locationForm, address: e.target.value})} placeholder="Duala Market" className="mt-1 w-full px-3 py-2.5 border border-slate-300 rounded-lg" /></label></div>
        <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-slate-200"><button onClick={() => setIsLocationModalOpen(false)} className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg text-sm">Cancel</button><button onClick={saveLocation} disabled={!locationForm.name.trim()} className="px-4 py-2 bg-[#0a4bcc] text-white rounded-lg text-sm disabled:opacity-50">Save location</button></div>
      </Modal>

      <Modal isOpen={isLocationRecordModalOpen} onClose={() => setIsLocationRecordModalOpen(false)} title={editingLocationRecord ? "Edit location record" : "Add location record"} maxWidth="max-w-lg">
        <div className="space-y-4">
          <label className="block"><span className="text-sm text-slate-700">Title</span><input value={locationRecordForm.title} onChange={(event) => setLocationRecordForm({...locationRecordForm, title: event.target.value})} placeholder="Pop-up Branch" className="mt-1 w-full px-3 py-2.5 border border-slate-300 rounded-lg" /></label>
          <label className="block"><span className="text-sm text-slate-700">Subtitle</span><input value={locationRecordForm.subtitle} onChange={(event) => setLocationRecordForm({...locationRecordForm, subtitle: event.target.value})} placeholder="Temporary campus" className="mt-1 w-full px-3 py-2.5 border border-slate-300 rounded-lg" /></label>
        </div>
        <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-slate-200">
          <button onClick={() => setIsLocationRecordModalOpen(false)} className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg text-sm">Cancel</button>
          <button onClick={saveLocationRecord} disabled={!locationRecordForm.title.trim() || locationRecordActionStatus === "pending"} className="px-4 py-2 bg-[#0a4bcc] text-white rounded-lg text-sm disabled:opacity-50">{locationRecordActionStatus === "pending" ? "Saving..." : "Save record"}</button>
        </div>
      </Modal>
    </div>
  );
};

export default OrganizationControlView;
