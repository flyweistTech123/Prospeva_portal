// src/features/billing/billingSlice.js
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { logout } from "../../../features/auth/authSlice";
import { toApiError, request } from "../../../services/apiClient";

// --- Service Functions ---
export async function fetchInvoicesRequest({ search = "", status = "", page = 1, limit = 50 } = {}) {
  const params = new URLSearchParams();
  if (search) params.set("search", search);
  if (status) params.set("status", status);
  params.set("page", String(page));
  params.set("limit", String(limit));

  const response = await request(`/vendor/billing/invoices?${params.toString()}`);
  return response.data;
}

export async function fetchInvoiceStatsRequest() {
  const response = await request("/vendor/billing/invoices/stats");
  return response.data;
}

// NEW: Create invoice
export async function createInvoiceRequest(payload) {
  const response = await request("/vendor/billing/invoices", {
    method: "POST",
    body: payload,
  });
  return response.data;
}

// --- Thunks ---
export const fetchInvoices = createAsyncThunk(
  "billing/fetchInvoices",
  async (params = {}, { rejectWithValue }) => {
    try {
      return await fetchInvoicesRequest(params);
    } catch (error) {
      return rejectWithValue(toApiError(error, "Unable to load invoices."));
    }
  },
  {
    condition: (_, { getState }) =>
      getState().paymentAndBilling.invoices.status !== "pending",
  }
);

export const fetchInvoiceStats = createAsyncThunk(
  "billing/fetchInvoiceStats",
  async (_, { rejectWithValue }) => {
    try {
      return await fetchInvoiceStatsRequest();
    } catch (error) {
      return rejectWithValue(toApiError(error, "Unable to load invoice stats."));
    }
  },
  {
    condition: (_, { getState }) =>
      getState().paymentAndBilling.stats.status !== "pending",
  }
);

// NEW: Create invoice thunk — refetch list + stats on success
export const createInvoice = createAsyncThunk(
  "billing/createInvoice",
  async (payload, { rejectWithValue, dispatch }) => {
    try {
      const created = await createInvoiceRequest(payload);
      // Refresh data so the new invoice and updated stats show immediately
      dispatch(fetchInvoices({ search: "", status: "", page: 1, limit: 50 }));
      dispatch(fetchInvoiceStats());
      return created;
    } catch (error) {
      return rejectWithValue(toApiError(error, "Unable to create invoice."));
    }
  }
);

// --- Slice ---
const createRequestState = () => ({
  data: null,
  status: "idle", // idle | pending | fulfilled | rejected
  error: null,
});

const initialState = {
  invoices: createRequestState(),
  stats: createRequestState(),
  create: createRequestState(), // NEW
};

const billingSlice = createSlice({
  name: "paymentAndBilling",
  initialState,
  reducers: {
    // NEW: reset create state (e.g. when closing modal)
    resetCreateInvoiceState: (state) => {
      state.create = createRequestState();
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Invoices
      .addCase(fetchInvoices.pending, (state) => {
        state.invoices.status = "pending";
        state.invoices.error = null;
      })
      .addCase(fetchInvoices.fulfilled, (state, action) => {
        state.invoices.data = action.payload;
        state.invoices.status = "fulfilled";
      })
      .addCase(fetchInvoices.rejected, (state, action) => {
        state.invoices.status = "rejected";
        state.invoices.error = action.payload || {
          message: action.error.message || "Unable to load invoices.",
        };
      })

      // Fetch Invoice Stats
      .addCase(fetchInvoiceStats.pending, (state) => {
        state.stats.status = "pending";
        state.stats.error = null;
      })
      .addCase(fetchInvoiceStats.fulfilled, (state, action) => {
        state.stats.data = action.payload;
        state.stats.status = "fulfilled";
      })
      .addCase(fetchInvoiceStats.rejected, (state, action) => {
        state.stats.status = "rejected";
        state.stats.error = action.payload || {
          message: action.error.message || "Unable to load invoice stats.",
        };
      })

      // Create Invoice
      .addCase(createInvoice.pending, (state) => {
        state.create.status = "pending";
        state.create.error = null;
      })
      .addCase(createInvoice.fulfilled, (state, action) => {
        state.create.status = "fulfilled";
        state.create.data = action.payload;
      })
      .addCase(createInvoice.rejected, (state, action) => {
        state.create.status = "rejected";
        state.create.error = action.payload || {
          message: action.error.message || "Unable to create invoice.",
        };
      })

      // Reset state on logout
      .addCase(logout, () => initialState);
  },
});

export const { resetCreateInvoiceState } = billingSlice.actions;
export default billingSlice.reducer;