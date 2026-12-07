// src/features/organization/organizationSlice.js
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { toast } from "react-hot-toast";
import { logout } from "../auth/authSlice";
import { toApiError, request } from "../../services/apiClient";

// --- Thunks ---
export const fetchOrgOverview = createAsyncThunk("org/fetchOverview", async (_, { rejectWithValue }) => {
  try { return (await request("/vendor/organization/overview")).data; } 
  catch (err) { return rejectWithValue(toApiError(err, "Failed to load org overview.")); }
});

export const createLocationRecord = createAsyncThunk("org/createLocationRecord", async (data, { rejectWithValue, dispatch }) => {
  try {
    const result = await request("/vendor/portal/module/locations/records", { method: "POST", body: data });
    toast.success("Location record created.");
    dispatch(fetchLocationRecords());
    return result.data;
  } catch (err) {
    const error = toApiError(err, "Failed to create location record.");
    toast.error(error.message);
    return rejectWithValue(error);
  }
});

export const updateLocationRecord = createAsyncThunk("org/updateLocationRecord", async ({ id, data }, { rejectWithValue, dispatch }) => {
  try {
    const result = await request(`/vendor/portal/module/locations/records/${id}`, { method: "PUT", body: data });
    toast.success("Location record updated.");
    dispatch(fetchLocationRecords());
    return result.data;
  } catch (err) {
    const error = toApiError(err, "Failed to update location record.");
    toast.error(error.message);
    return rejectWithValue(error);
  }
});

export const deleteLocationRecord = createAsyncThunk("org/deleteLocationRecord", async (id, { rejectWithValue, dispatch }) => {
  try {
    await request(`/vendor/portal/module/locations/records/${id}`, { method: "DELETE" });
    toast.success("Location record deleted.");
    dispatch(fetchLocationRecords());
    return id;
  } catch (err) {
    const error = toApiError(err, "Failed to delete location record.");
    toast.error(error.message);
    return rejectWithValue(error);
  }
});

export const fetchOrganizationControlRecords = createAsyncThunk("org/fetchControlRecords", async (_, { rejectWithValue }) => {
  try { return (await request("/vendor/portal/module/organizationControl/records")).data; }
  catch (err) { return rejectWithValue(toApiError(err, "Failed to load organization controls.")); }
});

export const fetchHierarchy = createAsyncThunk("org/fetchHierarchy", async (_, { rejectWithValue }) => {
  try { return (await request("/vendor/organization/hierarchy")).data; }
  catch (err) { return rejectWithValue(toApiError(err, "Failed to load role hierarchy.")); }
});

export const fetchStaff = createAsyncThunk("org/fetchStaff", async (_, { rejectWithValue }) => {
  try { return (await request("/vendor/organization/staff?status=All")).data; } 
  catch (err) { return rejectWithValue(toApiError(err, "Failed to load staff.")); }
});

export const fetchStaffDetails = createAsyncThunk("org/fetchStaffDetails", async (id, { rejectWithValue }) => {
  try { return (await request(`/vendor/organization/staff/${id}`)).data; } 
  catch (err) { return rejectWithValue(toApiError(err, "Failed to load staff details.")); }
});

export const fetchRoleLimits = createAsyncThunk("org/fetchRoleLimits", async (_, { rejectWithValue }) => {
  try { return (await request("/vendor/organization/roleLimits")).data; } 
  catch (err) { return rejectWithValue(toApiError(err, "Failed to load roles & limits.")); }
});

export const fetchRoles = createAsyncThunk("org/fetchRoles", async (_, { rejectWithValue }) => {
  try { return (await request("/vendor/organization/roles")).data; }
  catch (err) { return rejectWithValue(toApiError(err, "Failed to load roles.")); }
});

export const fetchTransactionPolicy = createAsyncThunk("org/fetchTransactionPolicy", async (_, { rejectWithValue }) => {
  try { return (await request("/vendor/organization/transactionPolicy")).data; }
  catch (err) { return rejectWithValue(toApiError(err, "Failed to load transaction policy.")); }
});

export const fetchLocations = createAsyncThunk("org/fetchLocations", async (_, { rejectWithValue }) => {
  try { return (await request("/vendor/organization/locations")).data; } 
  catch (err) { return rejectWithValue(toApiError(err, "Failed to load locations.")); }
});

export const fetchLocationRecords = createAsyncThunk("org/fetchLocationRecords", async (_, { rejectWithValue }) => {
  try { return (await request("/vendor/portal/module/locations/records")).data; }
  catch (err) { return rejectWithValue(toApiError(err, "Failed to load location records.")); }
});

export const fetchSessions = createAsyncThunk("org/fetchSessions", async (_, { rejectWithValue }) => {
  try { return (await request("/vendor/organization/sessions")).data; } 
  catch (err) { return rejectWithValue(toApiError(err, "Failed to load sessions.")); }
});

// Actions
export const inviteStaff = createAsyncThunk("org/inviteStaff", async (data, { rejectWithValue, dispatch }) => {
  try {
    const res = await request("/vendor/organization/staff", { method: "POST", body: data });
    toast.success("Staff invited successfully!");
    dispatch(fetchStaff());
    return res.data;
  } catch (err) {
    const error = toApiError(err, "Failed to invite staff.");
    toast.error(error.message);
    return rejectWithValue(error);
  }
});

export const updateStaff = createAsyncThunk("org/updateStaff", async ({ id, data }, { rejectWithValue, dispatch }) => {
  try {
    const res = await request(`/vendor/organization/staff/${id}`, { method: "PUT", body: data });
    toast.success("Staff member updated.");
    dispatch(fetchStaff());
    return res.data;
  } catch (err) {
    const error = toApiError(err, "Failed to update staff.");
    toast.error(error.message);
    return rejectWithValue(error);
  }
});

export const actionStaff = createAsyncThunk("org/actionStaff", async ({ id, action, body }, { rejectWithValue, dispatch }) => {
  try {
    const endpointAction = action === "Suspend" ? "suspend" : action === "Reactivate" ? "reactivate" : action === "Offboard" ? "offboard" : action;
    const options = ["suspend", "offboard"].includes(endpointAction)
      ? { method: "PUT", body: body || {} }
      : { method: "PUT" };
    const res = await request(`/vendor/organization/staff/${id}/${endpointAction}`, options);
    toast.success(`Action ${action} successful.`);
    dispatch(fetchStaff());
    dispatch(fetchOrgOverview());
    return res.data;
  } catch (err) {
    const error = toApiError(err, `Failed to ${action} staff.`);
    toast.error(error.message);
    return rejectWithValue(error);
  }
});

export const updateStaffRole = createAsyncThunk("org/updateStaffRole", async ({ id, data }, { rejectWithValue, dispatch }) => {
  try {
    const res = await request(`/vendor/organization/staff/${id}/role`, { method: "PUT", body: data });
    toast.success("Staff role updated.");
    dispatch(fetchStaff());
    dispatch(fetchStaffDetails(id));
    return res.data;
  } catch (err) {
    const error = toApiError(err, "Failed to update staff role.");
    toast.error(error.message);
    return rejectWithValue(error);
  }
});

export const assignResponsibilities = createAsyncThunk("org/assignResponsibilities", async ({ id, responsibilities }, { rejectWithValue, dispatch }) => {
  try {
    const res = await request(`/vendor/organization/staff/${id}/responsibilities`, { method: "PUT", body: { responsibilities } });
    toast.success("Responsibilities updated.");
    dispatch(fetchStaffDetails(id));
    return res.data;
  } catch (err) {
    const error = toApiError(err, "Failed to assign responsibilities.");
    toast.error(error.message);
    return rejectWithValue(error);
  }
});

export const setDelegation = createAsyncThunk("org/setDelegation", async ({ id, data }, { rejectWithValue, dispatch }) => {
  try {
    const res = await request(`/vendor/organization/staff/${id}/delegation`, { method: "POST", body: data });
    toast.success("Temporary delegation created.");
    dispatch(fetchStaffDetails(id));
    return res.data;
  } catch (err) {
    const error = toApiError(err, "Failed to create delegation.");
    toast.error(error.message);
    return rejectWithValue(error);
  }
});

export const revokeDelegation = createAsyncThunk("org/revokeDelegation", async (id, { rejectWithValue, dispatch }) => {
  try {
    const res = await request(`/vendor/organization/staff/${id}/delegation`, { method: "DELETE" });
    toast.success("Delegation revoked.");
    dispatch(fetchStaffDetails(id));
    return res.data;
  } catch (err) {
    const error = toApiError(err, "Failed to revoke delegation.");
    toast.error(error.message);
    return rejectWithValue(error);
  }
});

export const resendInvite = createAsyncThunk("org/resendInvite", async (id, { rejectWithValue }) => {
  try {
    const res = await request(`/vendor/organization/staff/${id}/resendInvite`, { method: "POST", body: {} });
    toast.success("A new invitation code was generated.");
    return res.data;
  } catch (err) {
    const error = toApiError(err, "Failed to resend invitation.");
    toast.error(error.message);
    return rejectWithValue(error);
  }
});

export const updateTransactionPolicy = createAsyncThunk("org/updateTransactionPolicy", async (data, { rejectWithValue, dispatch }) => {
  try {
    const res = await request("/vendor/organization/transactionPolicy", { method: "PUT", body: data });
    toast.success("Transaction policy saved.");
    dispatch(fetchTransactionPolicy());
    dispatch(fetchRoleLimits());
    return res.data;
  } catch (err) {
    const error = toApiError(err, "Failed to save transaction policy.");
    toast.error(error.message);
    return rejectWithValue(error);
  }
});

export const updateRoleLimits = createAsyncThunk("org/updateRoleLimits", async (limits, { rejectWithValue, dispatch }) => {
  try {
    const res = await request("/vendor/organization/roleLimits", { method: "PUT", body: { limits } });
    toast.success("Role limits saved.");
    dispatch(fetchRoleLimits());
    return res.data;
  } catch (err) {
    const error = toApiError(err, "Failed to save role limits.");
    toast.error(error.message);
    return rejectWithValue(error);
  }
});

export const createLocation = createAsyncThunk("org/createLocation", async (data, { rejectWithValue, dispatch }) => {
  try {
    const res = await request("/vendor/organization/locations", { method: "POST", body: data });
    toast.success("Location added.");
    dispatch(fetchLocations());
    dispatch(fetchOrgOverview());
    return res.data;
  } catch (err) {
    const error = toApiError(err, "Failed to add location.");
    toast.error(error.message);
    return rejectWithValue(error);
  }
});

export const updateLocation = createAsyncThunk("org/updateLocation", async ({ id, data }, { rejectWithValue, dispatch }) => {
  try {
    const res = await request(`/vendor/organization/locations/${id}`, { method: "PUT", body: data });
    toast.success("Location updated.");
    dispatch(fetchLocations());
    return res.data;
  } catch (err) {
    const error = toApiError(err, "Failed to update location.");
    toast.error(error.message);
    return rejectWithValue(error);
  }
});

export const deleteLocation = createAsyncThunk("org/deleteLocation", async (id, { rejectWithValue, dispatch }) => {
  try {
    await request(`/vendor/organization/locations/${id}`, { method: "DELETE" });
    toast.success("Location removed.");
    dispatch(fetchLocations());
    dispatch(fetchOrgOverview());
    return id;
  } catch (err) {
    const error = toApiError(err, "Failed to remove location.");
    toast.error(error.message);
    return rejectWithValue(error);
  }
});

export const revokeSession = createAsyncThunk("org/revokeSession", async (id, { rejectWithValue, dispatch }) => {
  try {
    const res = await request(`/vendor/organization/sessions/${id}/revoke`, { method: "PUT", body: {} });
    toast.success("Session revoked.");
    dispatch(fetchSessions());
    return res.data;
  } catch (err) {
    const error = toApiError(err, "Failed to revoke session.");
    toast.error(error.message);
    return rejectWithValue(error);
  }
});

export const revokeOtherSessions = createAsyncThunk("org/revokeOtherSessions", async (_, { rejectWithValue, dispatch }) => {
  try {
    const res = await request("/vendor/organization/sessions/revokeOthers", { method: "POST", body: {} });
    toast.success(res.message || "Other sessions revoked.");
    dispatch(fetchSessions());
    return res.data;
  } catch (err) {
    const error = toApiError(err, "Failed to revoke other sessions.");
    toast.error(error.message);
    return rejectWithValue(error);
  }
});

export const toggleOrganizationControl = createAsyncThunk("org/toggleControl", async ({ id, enabled }, { rejectWithValue, dispatch }) => {
  try {
    const result = await request(`/vendor/portal/module/organizationControl/records/${id}/toggle`, {
      method: "PUT",
      body: { enabled },
    });
    toast.success("Organization control updated.");
    dispatch(fetchOrganizationControlRecords());
    return result.data;
  } catch (err) {
    const error = toApiError(err, "Failed to update organization control.");
    toast.error(error.message);
    return rejectWithValue(error);
  }
});

// --- Slice ---
const createRequestState = () => ({ data: null, status: "idle", error: null });

const organizationSlice = createSlice({
  name: "organization",
  initialState: {
    overview: createRequestState(),
    controlRecords: createRequestState(),
    hierarchy: createRequestState(),
    roles: createRequestState(),
    transactionPolicy: createRequestState(),
    staff: createRequestState(),
    staffDetails: createRequestState(),
    roleLimits: createRequestState(),
    locations: createRequestState(),
    locationRecords: createRequestState(),
    sessions: createRequestState(),
    actionStatus: "idle",
    controlActionStatus: "idle",
    locationRecordActionStatus: "idle",
  },
  reducers: {
    clearStaffDetails: (state) => { state.staffDetails = createRequestState(); }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrgOverview.pending, (state) => { state.overview.status = "pending"; state.overview.error = null; })
      .addCase(fetchOrgOverview.rejected, (state, action) => { state.overview.status = "rejected"; state.overview.error = action.payload; })
      .addCase(fetchOrganizationControlRecords.pending, (state) => { state.controlRecords.status = "pending"; state.controlRecords.error = null; })
      .addCase(fetchOrganizationControlRecords.fulfilled, (state, action) => { state.controlRecords.data = action.payload; state.controlRecords.status = "fulfilled"; })
      .addCase(fetchOrganizationControlRecords.rejected, (state, action) => { state.controlRecords.status = "rejected"; state.controlRecords.error = action.payload; })
      .addCase(toggleOrganizationControl.pending, (state) => { state.controlActionStatus = "pending"; })
      .addCase(toggleOrganizationControl.fulfilled, (state) => { state.controlActionStatus = "idle"; })
      .addCase(toggleOrganizationControl.rejected, (state) => { state.controlActionStatus = "idle"; })
      .addCase(createLocationRecord.pending, (state) => { state.locationRecordActionStatus = "pending"; })
      .addCase(createLocationRecord.fulfilled, (state) => { state.locationRecordActionStatus = "idle"; })
      .addCase(createLocationRecord.rejected, (state) => { state.locationRecordActionStatus = "idle"; })
      .addCase(updateLocationRecord.pending, (state) => { state.locationRecordActionStatus = "pending"; })
      .addCase(updateLocationRecord.fulfilled, (state) => { state.locationRecordActionStatus = "idle"; })
      .addCase(updateLocationRecord.rejected, (state) => { state.locationRecordActionStatus = "idle"; })
      .addCase(deleteLocationRecord.pending, (state) => { state.locationRecordActionStatus = "pending"; })
      .addCase(deleteLocationRecord.fulfilled, (state) => { state.locationRecordActionStatus = "idle"; })
      .addCase(deleteLocationRecord.rejected, (state) => { state.locationRecordActionStatus = "idle"; })
      .addCase(fetchHierarchy.pending, (state) => { state.hierarchy.status = "pending"; state.hierarchy.error = null; })
      .addCase(fetchHierarchy.rejected, (state, action) => { state.hierarchy.status = "rejected"; state.hierarchy.error = action.payload; })
      .addCase(fetchRoles.pending, (state) => { state.roles.status = "pending"; state.roles.error = null; })
      .addCase(fetchRoles.rejected, (state, action) => { state.roles.status = "rejected"; state.roles.error = action.payload; })
      .addCase(fetchTransactionPolicy.pending, (state) => { state.transactionPolicy.status = "pending"; state.transactionPolicy.error = null; })
      .addCase(fetchTransactionPolicy.rejected, (state, action) => { state.transactionPolicy.status = "rejected"; state.transactionPolicy.error = action.payload; })
      .addCase(fetchStaff.pending, (state) => { state.staff.status = "pending"; state.staff.error = null; })
      .addCase(fetchStaff.rejected, (state, action) => { state.staff.status = "rejected"; state.staff.error = action.payload; })
      .addCase(fetchStaffDetails.pending, (state) => { state.staffDetails.status = "pending"; state.staffDetails.error = null; })
      .addCase(fetchStaffDetails.rejected, (state, action) => { state.staffDetails.status = "rejected"; state.staffDetails.error = action.payload; })
      .addCase(fetchRoleLimits.pending, (state) => { state.roleLimits.status = "pending"; state.roleLimits.error = null; })
      .addCase(fetchRoleLimits.rejected, (state, action) => { state.roleLimits.status = "rejected"; state.roleLimits.error = action.payload; })
      .addCase(fetchLocations.pending, (state) => { state.locations.status = "pending"; state.locations.error = null; })
      .addCase(fetchLocations.rejected, (state, action) => { state.locations.status = "rejected"; state.locations.error = action.payload; })
      .addCase(fetchLocationRecords.pending, (state) => { state.locationRecords.status = "pending"; state.locationRecords.error = null; })
      .addCase(fetchLocationRecords.fulfilled, (state, action) => { state.locationRecords.data = action.payload; state.locationRecords.status = "fulfilled"; })
      .addCase(fetchLocationRecords.rejected, (state, action) => { state.locationRecords.status = "rejected"; state.locationRecords.error = action.payload; })
      .addCase(fetchSessions.pending, (state) => { state.sessions.status = "pending"; state.sessions.error = null; })
      .addCase(fetchSessions.rejected, (state, action) => { state.sessions.status = "rejected"; state.sessions.error = action.payload; })
      .addCase(fetchOrgOverview.fulfilled, (state, action) => { state.overview.data = action.payload; state.overview.status = "fulfilled"; })
      .addCase(fetchHierarchy.fulfilled, (state, action) => { state.hierarchy.data = action.payload; state.hierarchy.status = "fulfilled"; })
      .addCase(fetchRoles.fulfilled, (state, action) => { state.roles.data = action.payload; state.roles.status = "fulfilled"; })
      .addCase(fetchTransactionPolicy.fulfilled, (state, action) => { state.transactionPolicy.data = action.payload; state.transactionPolicy.status = "fulfilled"; })
      .addCase(fetchStaff.fulfilled, (state, action) => { state.staff.data = action.payload; state.staff.status = "fulfilled"; })
      .addCase(fetchStaffDetails.fulfilled, (state, action) => { state.staffDetails.data = action.payload; state.staffDetails.status = "fulfilled"; })
      .addCase(fetchRoleLimits.fulfilled, (state, action) => { state.roleLimits.data = action.payload; state.roleLimits.status = "fulfilled"; })
      .addCase(fetchLocations.fulfilled, (state, action) => { state.locations.data = action.payload; state.locations.status = "fulfilled"; })
      .addCase(fetchSessions.fulfilled, (state, action) => { state.sessions.data = action.payload; state.sessions.status = "fulfilled"; })
      .addCase(inviteStaff.pending, (state) => { state.actionStatus = "pending"; })
      .addCase(inviteStaff.fulfilled, (state) => { state.actionStatus = "idle"; })
      .addCase(inviteStaff.rejected, (state) => { state.actionStatus = "idle"; })
      .addCase(logout, () => {
        return { 
          overview: createRequestState(), hierarchy: createRequestState(), roles: createRequestState(),
          controlRecords: createRequestState(),
          transactionPolicy: createRequestState(), staff: createRequestState(), staffDetails: createRequestState(),
          roleLimits: createRequestState(), locations: createRequestState(), sessions: createRequestState(),
          locationRecords: createRequestState(),
          actionStatus: "idle", controlActionStatus: "idle", locationRecordActionStatus: "idle"
        };
      });
  },
});

export const { clearStaffDetails } = organizationSlice.actions;
export default organizationSlice.reducer;