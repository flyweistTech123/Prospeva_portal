// src/features/financing/financingSlice.js
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { toast } from "react-hot-toast";
import { logout } from "../auth/authSlice";
import { toApiError, request } from "../../services/apiClient";

// --- Thunks ---
export const fetchFinancingOverview = createAsyncThunk("financing/fetchOverview", async (_, { rejectWithValue }) => {
  try {
    const res = await request("/vendor/financing/overview");
    return res.data;
  } catch (err) {
    const error = toApiError(err, "Failed to load financing overview.");
    toast.error(error.message);
    return rejectWithValue(error);
  }
});

export const fetchFinancingLenders = createAsyncThunk("financing/fetchLenders", async (_, { rejectWithValue }) => {
  try {
    const res = await request("/vendor/financing/lenders");
    return res.data;
  } catch (err) {
    const error = toApiError(err, "Failed to load lenders.");
    toast.error(error.message);
    return rejectWithValue(error);
  }
});

export const fetchFinancingRequests = createAsyncThunk("financing/fetchRequests", async (_, { rejectWithValue }) => {
  try {
    const res = await request("/vendor/financing/requests?status=All");
    return res.data;
  } catch (err) {
    const error = toApiError(err, "Failed to load requests.");
    toast.error(error.message);
    return rejectWithValue(error);
  }
});

export const fetchFinancingOffers = createAsyncThunk("financing/fetchOffers", async (_, { rejectWithValue }) => {
  try {
    const res = await request("/vendor/financing/offers");
    return res.data;
  } catch (err) {
    const error = toApiError(err, "Failed to load offers.");
    toast.error(error.message);
    return rejectWithValue(error);
  }
});

export const fetchFinancingEvidence = createAsyncThunk("financing/fetchEvidence", async (_, { rejectWithValue }) => {
  try {
    const res = await request("/vendor/financing/evidence");
    return res.data;
  } catch (err) {
    const error = toApiError(err, "Failed to load evidence.");
    toast.error(error.message);
    return rejectWithValue(error);
  }
});

export const fetchFinancingServicing = createAsyncThunk("financing/fetchServicing", async (_, { rejectWithValue }) => {
  try {
    const res = await request("/vendor/financing/servicing");
    return res.data;
  } catch (err) {
    const error = toApiError(err, "Failed to load servicing.");
    toast.error(error.message);
    return rejectWithValue(error);
  }
});

export const fetchFinancingAttention = createAsyncThunk("financing/fetchAttention", async (_, { rejectWithValue }) => {
  try {
    const res = await request("/vendor/financing/attention");
    return res.data;
  } catch (err) {
    const error = toApiError(err, "Failed to load attention center.");
    toast.error(error.message);
    return rejectWithValue(error);
  }
});

export const submitFinancingRequest = createAsyncThunk("financing/submitRequest", async (data, { rejectWithValue, dispatch }) => {
  try {
    const res = await request("/vendor/financing/requests", { method: "POST", body: JSON.stringify(data) });
    toast.success("Financing request submitted!");
    dispatch(fetchFinancingOverview()); // Refresh overview stats
    dispatch(fetchFinancingRequests());
    return res.data;
  } catch (err) {
    const error = toApiError(err, "Failed to submit request.");
    toast.error(error.message);
    return rejectWithValue(error);
  }
});

// --- Slice ---
const createRequestState = () => ({ data: null, status: "idle", error: null });

const financingSlice = createSlice({
  name: "financing",
  initialState: {
    overview: createRequestState(),
    lenders: createRequestState(),
    requests: createRequestState(),
    offers: createRequestState(),
    evidence: createRequestState(),
    servicing: createRequestState(),
    attention: createRequestState(),
    actionStatus: "idle",
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchFinancingOverview.pending, (state) => { state.overview.status = "pending"; })
      .addCase(fetchFinancingOverview.fulfilled, (state, action) => { state.overview.data = action.payload; state.overview.status = "fulfilled"; })
      
      .addCase(fetchFinancingLenders.fulfilled, (state, action) => { state.lenders.data = action.payload; state.lenders.status = "fulfilled"; })
      .addCase(fetchFinancingRequests.fulfilled, (state, action) => { state.requests.data = action.payload; state.requests.status = "fulfilled"; })
      .addCase(fetchFinancingOffers.fulfilled, (state, action) => { state.offers.data = action.payload; state.offers.status = "fulfilled"; })
      .addCase(fetchFinancingEvidence.fulfilled, (state, action) => { state.evidence.data = action.payload; state.evidence.status = "fulfilled"; })
      .addCase(fetchFinancingServicing.fulfilled, (state, action) => { state.servicing.data = action.payload; state.servicing.status = "fulfilled"; })
      .addCase(fetchFinancingAttention.fulfilled, (state, action) => { state.attention.data = action.payload; state.attention.status = "fulfilled"; })

      .addCase(submitFinancingRequest.pending, (state) => { state.actionStatus = "pending"; })
      .addCase(submitFinancingRequest.fulfilled, (state) => { state.actionStatus = "idle"; })
      .addCase(submitFinancingRequest.rejected, (state) => { state.actionStatus = "idle"; })

      .addCase(logout, () => {
        return { 
          overview: createRequestState(), lenders: createRequestState(), requests: createRequestState(),
          offers: createRequestState(), evidence: createRequestState(), servicing: createRequestState(),
          attention: createRequestState(), actionStatus: "idle" 
        };
      });
  },
});

export default financingSlice.reducer;