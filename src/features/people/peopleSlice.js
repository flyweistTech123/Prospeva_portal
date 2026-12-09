// src/features/people/peopleSlice.js
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { toast } from "react-hot-toast";
import { logout } from "../auth/authSlice";
import { toApiError, request } from "../../services/apiClient";

// --- Thunks ---
export const fetchPeopleOverview = createAsyncThunk("people/fetchOverview", async (_, { rejectWithValue }) => {
  try {
    const res = await request("/vendor/people/overview");
    return res.data;
  } catch (err) {
    const error = toApiError(err, "Failed to load overview.");
    toast.error(error.message);
    return rejectWithValue(error);
  }
});

export const fetchPeopleRecords = createAsyncThunk("people/fetchPeopleRecords", async (_, { rejectWithValue }) => {
  try {
    const response = await request("/vendor/portal/module/peopleAccounts/records");
    return response.data;
  } catch (error) {
    return rejectWithValue(toApiError(error, "Failed to load people records."));
  }
});

export const fetchCustomers = createAsyncThunk("people/fetchCustomers", async ({ search = "", status = "All", page = 1, limit = 20 }, { rejectWithValue }) => {
  try {
    const params = new URLSearchParams({ search, status, page, limit });
    const res = await request(`/vendor/people/customers?${params.toString()}`);
    return res.data;
  } catch (err) {
    const error = toApiError(err, "Failed to load customers.");
    toast.error(error.message);
    return rejectWithValue(error);
  }
});

// 👇 NEW THUNK: Fetch single customer details for the modal
export const fetchCustomerDetails = createAsyncThunk("people/fetchCustomerDetails", async (id, { rejectWithValue }) => {
  try {
    const res = await request(`/vendor/people/customers/${id}`);
    return res.data;
  } catch (err) {
    const error = toApiError(err, "Failed to load customer details.");
    toast.error(error.message);
    return rejectWithValue(error);
  }
});

export const createCustomer = createAsyncThunk("people/createCustomer", async (data, { rejectWithValue, dispatch }) => {
  try {
    // Remove any empty string fields so backend validation doesn't fail
    const payload = Object.fromEntries(
      Object.entries(data).filter(([_, v]) => v !== "" && v !== null && v !== undefined)
    );

    await request("/vendor/people/customers", { method: "POST", body: JSON.stringify(payload) });
    toast.success("Customer added successfully!");
    dispatch(fetchCustomers({ search: "", status: "All" }));
    return true;
  } catch (err) {
    console.error("Create customer error:", err?.response?.data || err);
    const error = toApiError(err, "Failed to add customer.");
    toast.error(error.message);
    return rejectWithValue(error);
  }
});

export const updateCustomer = createAsyncThunk("people/updateCustomer", async ({ id, data }, { rejectWithValue, dispatch }) => {
  try {
    const payload = Object.fromEntries(
      Object.entries(data).filter(([_, v]) => v !== "" && v !== null && v !== undefined)
    );
    await request(`/vendor/people/customers/${id}`, { method: "PUT", body: JSON.stringify(payload) });
    toast.success("Customer updated successfully!");
    dispatch(fetchCustomers({ search: "", status: "All" }));
    return true;
  } catch (err) {
    const error = toApiError(err, "Failed to update customer.");
    toast.error(error.message);
    return rejectWithValue(error);
  }
});

export const deleteCustomer = createAsyncThunk("people/deleteCustomer", async (id, { rejectWithValue, dispatch }) => {
  try {
    await request(`/vendor/people/customers/${id}`, { method: "DELETE" });
    toast.success("Customer deleted.");
    dispatch(fetchCustomers({ search: "", status: "All" }));
    return true;
  } catch (err) {
    const error = toApiError(err, "Failed to delete customer.");
    toast.error(error.message);
    return rejectWithValue(error);
  }
});

export const fetchWallets = createAsyncThunk("people/fetchWallets", async (_, { rejectWithValue }) => {
  try {
    const res = await request("/vendor/people/wallets");
    return res.data;
  } catch (err) {
    const error = toApiError(err, "Failed to load wallets.");
    toast.error(error.message);
    return rejectWithValue(error);
  }
});
// Add to src/features/people/peopleSlice.js

export const fetchModuleSummary = createAsyncThunk("people/fetchModuleSummary", async (_, { rejectWithValue }) => {
  try {
    const res = await request("/vendor/portal/module/customers/records");
    return res.data;
  } catch (err) {
    return rejectWithValue(toApiError(err, "Failed to load module summary."));
  }
});

export const createModuleCustomerRecord = createAsyncThunk("people/createModuleCustomerRecord", async (data, { rejectWithValue, dispatch }) => {
  try {
    const res = await request("/vendor/portal/module/customers/records", {
      method: "POST",
      body: data,
    });
    dispatch(fetchModuleSummary());
    dispatch(fetchCustomers({ search: "", status: "All" }));
    return res.data;
  } catch (err) {
    const error = toApiError(err, "Failed to add customer module record.");
    toast.error(error.message);
    return rejectWithValue(error);
  }
});

export const fetchRelatedRecords = createAsyncThunk("people/fetchRelatedRecords", async (_, { rejectWithValue }) => {
  try {
    const res = await request("/vendor/people/related");
    return res.data;
  } catch (err) {
    return rejectWithValue(toApiError(err, "Failed to load related records."));
  }
});

// Update initialState:
// moduleSummary: createRequestState(),
// relatedRecords: createRequestState(),

// Add to extraReducers:
// .addCase(fetchModuleSummary.fulfilled, (state, action) => { state.moduleSummary.data = action.payload; state.moduleSummary.status = "fulfilled"; })
// .addCase(fetchRelatedRecords.fulfilled, (state, action) => { state.relatedRecords.data = action.payload; state.relatedRecords.status = "fulfilled"; })

// Update logout to reset moduleSummary and relatedRecords
export const fetchAuditLog = createAsyncThunk("people/fetchAuditLog", async ({ page = 1, limit = 20 }, { rejectWithValue }) => {
  try {
    const res = await request(`/vendor/people/audit?page=${page}&limit=${limit}`);
    return res.data;
  } catch (err) {
    const error = toApiError(err, "Failed to load audit log.");
    toast.error(error.message);
    return rejectWithValue(error);
  }
});

// --- Slice ---
const createRequestState = () => ({ data: null, status: "idle", error: null });

const peopleSlice = createSlice({
  name: "people",
  initialState: {
    overview: createRequestState(),
    peopleRecords: createRequestState(),
    customers: createRequestState(),
    selectedCustomer: createRequestState(), // 👈 ADDED: State for the modal
    wallets: createRequestState(),
    moduleSummary: createRequestState(),
    relatedRecords: createRequestState(),
    audit: createRequestState(),
    actionStatus: "idle",
  },
  reducers: {
    // Optional: clear selected customer when modal closes
    clearSelectedCustomer: (state) => {
      state.selectedCustomer = createRequestState();
    }
  },
  extraReducers: (builder) => {
    builder
      // Overview
      .addCase(fetchPeopleOverview.pending, (state) => { state.overview.status = "pending"; })
      .addCase(fetchPeopleOverview.fulfilled, (state, action) => { state.overview.data = action.payload; state.overview.status = "fulfilled"; })

      .addCase(fetchPeopleRecords.pending, (state) => { state.peopleRecords.status = "pending"; state.peopleRecords.error = null; })
      .addCase(fetchPeopleRecords.fulfilled, (state, action) => { state.peopleRecords.data = action.payload; state.peopleRecords.status = "fulfilled"; })
      .addCase(fetchPeopleRecords.rejected, (state, action) => { state.peopleRecords.status = "rejected"; state.peopleRecords.error = action.payload; })
      
      // Customers List
      .addCase(fetchCustomers.pending, (state) => { state.customers.status = "pending"; })
      .addCase(fetchCustomers.fulfilled, (state, action) => { state.customers.data = action.payload; state.customers.status = "fulfilled"; })

      // 👇 ADDED: Selected Customer Details
      .addCase(fetchCustomerDetails.pending, (state) => { state.selectedCustomer.status = "pending"; state.selectedCustomer.error = null; })
      .addCase(fetchCustomerDetails.fulfilled, (state, action) => { state.selectedCustomer.data = action.payload; state.selectedCustomer.status = "fulfilled"; })
      .addCase(fetchCustomerDetails.rejected, (state, action) => { state.selectedCustomer.status = "rejected"; state.selectedCustomer.error = action.payload; })
      
      // Wallets
      .addCase(fetchWallets.pending, (state) => { state.wallets.status = "pending"; })
      .addCase(fetchWallets.fulfilled, (state, action) => { state.wallets.data = action.payload; state.wallets.status = "fulfilled"; })

      // Module and related records
      .addCase(fetchModuleSummary.pending, (state) => { state.moduleSummary.status = "pending"; state.moduleSummary.error = null; })
      .addCase(fetchModuleSummary.fulfilled, (state, action) => { state.moduleSummary.data = action.payload; state.moduleSummary.status = "fulfilled"; })
      .addCase(fetchModuleSummary.rejected, (state, action) => { state.moduleSummary.status = "rejected"; state.moduleSummary.error = action.payload; })
      .addCase(createModuleCustomerRecord.pending, (state) => { state.actionStatus = "pending"; })
      .addCase(createModuleCustomerRecord.fulfilled, (state) => { state.actionStatus = "idle"; })
      .addCase(createModuleCustomerRecord.rejected, (state) => { state.actionStatus = "idle"; })
      .addCase(fetchRelatedRecords.pending, (state) => { state.relatedRecords.status = "pending"; state.relatedRecords.error = null; })
      .addCase(fetchRelatedRecords.fulfilled, (state, action) => { state.relatedRecords.data = action.payload; state.relatedRecords.status = "fulfilled"; })
      .addCase(fetchRelatedRecords.rejected, (state, action) => { state.relatedRecords.status = "rejected"; state.relatedRecords.error = action.payload; })
      
      // Audit
      .addCase(fetchAuditLog.pending, (state) => { state.audit.status = "pending"; })
      .addCase(fetchAuditLog.fulfilled, (state, action) => { state.audit.data = action.payload; state.audit.status = "fulfilled"; })
      
      // Actions
      .addCase(createCustomer.pending, (state) => { state.actionStatus = "pending"; })
      .addCase(createCustomer.fulfilled, (state) => { state.actionStatus = "idle"; })
      .addCase(createCustomer.rejected, (state) => { state.actionStatus = "idle"; })

      .addCase(deleteCustomer.pending, (state) => { state.actionStatus = "pending"; })
      .addCase(deleteCustomer.fulfilled, (state) => { state.actionStatus = "idle"; })
      .addCase(deleteCustomer.rejected, (state) => { state.actionStatus = "idle"; })

      // Reset on logout
      .addCase(logout, () => {
        return { 
          overview: createRequestState(), 
          peopleRecords: createRequestState(),
          customers: createRequestState(), 
          selectedCustomer: createRequestState(), 
          wallets: createRequestState(), 
          moduleSummary: createRequestState(),
          relatedRecords: createRequestState(),
          audit: createRequestState(), 
          actionStatus: "idle" 
        };
      });
  },
});

export const { clearSelectedCustomer } = peopleSlice.actions;
export default peopleSlice.reducer;