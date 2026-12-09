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

export async function reviewInvoiceRequest(payload) {
  const response = await request("/vendor/billing/invoices/review", {
    method: "POST",
    body: payload,
  });
  return response.data;
}

export async function sendInvoiceRequest(payload) {
  const response = await request("/vendor/billing/sendInvoice", {
    method: "POST",
    body: payload,
  });
  return response.data;
}

export async function fetchBillingSettingsRequest() {
  const response = await request("/vendor/billing/settings");
  return response;
}

export async function updateBillingSettingsRequest(payload) {
  const response = await request("/vendor/billing/settings", {
    method: "PUT",
    body: payload,
  });
  return response.data;
}

export async function fetchInvoiceDetailRequest(invoiceId) {
  const response = await request(`/vendor/billing/invoices/${invoiceId}`);
  return response.data;
}

export async function remindInvoiceRequest(invoiceId) {
  const response = await request(`/vendor/billing/invoices/${invoiceId}/remind`, {
    method: "POST",
  });
  return response.data;
}

export async function markInvoicePaidRequest(invoiceId, payload = {}) {
  const response = await request(`/vendor/billing/invoices/${invoiceId}/markPaid`, {
    method: "PUT",
    body: payload,
  });
  return response.data;
}

export async function cancelInvoiceRequest(invoiceId, payload) {
  const response = await request(`/vendor/billing/invoices/${invoiceId}/cancel`, {
    method: "PUT",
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

export const reviewInvoice = createAsyncThunk(
  "billing/reviewInvoice",
  async (payload, { rejectWithValue }) => {
    try {
      return await reviewInvoiceRequest(payload);
    } catch (error) {
      return rejectWithValue(toApiError(error, "Unable to review the invoice."));
    }
  }
);

export const sendInvoice = createAsyncThunk(
  "billing/sendInvoice",
  async (payload, { rejectWithValue, dispatch }) => {
    try {
      const sent = await sendInvoiceRequest(payload);
      dispatch(fetchInvoices({ search: "", status: "", page: 1, limit: 50 }));
      dispatch(fetchInvoiceStats());
      return sent;
    } catch (error) {
      return rejectWithValue(toApiError(error, "Unable to send the invoice."));
    }
  }
);

export const fetchBillingSettings = createAsyncThunk(
  "billing/fetchSettings",
  async (_, { rejectWithValue }) => {
    try {
      return await fetchBillingSettingsRequest();
    } catch (error) {
      return rejectWithValue(toApiError(error, "Unable to load billing settings."));
    }
  }
);

export const updateBillingSettings = createAsyncThunk(
  "billing/updateSettings",
  async (payload, { rejectWithValue, dispatch }) => {
    try {
      const updated = await updateBillingSettingsRequest(payload);
      dispatch(fetchBillingSettings());
      return updated;
    } catch (error) {
      return rejectWithValue(toApiError(error, "Unable to save billing settings."));
    }
  }
);

export const fetchInvoiceDetail = createAsyncThunk(
  "billing/fetchInvoiceDetail",
  async (invoiceId, { rejectWithValue }) => {
    try {
      return await fetchInvoiceDetailRequest(invoiceId);
    } catch (error) {
      return rejectWithValue(toApiError(error, "Unable to load invoice details."));
    }
  }
);

export const remindInvoice = createAsyncThunk(
  "billing/remindInvoice",
  async (invoiceId, { rejectWithValue, dispatch }) => {
    try {
      const updated = await remindInvoiceRequest(invoiceId);
      dispatch(fetchInvoices({ search: "", status: "", page: 1, limit: 50 }));
      dispatch(fetchInvoiceStats());
      return updated;
    } catch (error) {
      return rejectWithValue(toApiError(error, "Unable to send the reminder."));
    }
  }
);

export const markInvoicePaid = createAsyncThunk(
  "billing/markInvoicePaid",
  async ({ invoiceId, amount }, { rejectWithValue, dispatch }) => {
    try {
      const updated = await markInvoicePaidRequest(
        invoiceId,
        amount == null ? {} : { amount: Number(amount) },
      );
      dispatch(fetchInvoices({ search: "", status: "", page: 1, limit: 50 }));
      dispatch(fetchInvoiceStats());
      dispatch(fetchInvoiceDetail(invoiceId));
      return updated;
    } catch (error) {
      return rejectWithValue(toApiError(error, "Unable to update the invoice payment."));
    }
  }
);

export const cancelInvoice = createAsyncThunk(
  "billing/cancelInvoice",
  async ({ invoiceId, reason }, { rejectWithValue, dispatch }) => {
    try {
      const updated = await cancelInvoiceRequest(invoiceId, { reason });
      dispatch(fetchInvoices({ search: "", status: "", page: 1, limit: 50 }));
      dispatch(fetchInvoiceStats());
      dispatch(fetchInvoiceDetail(invoiceId));
      return updated;
    } catch (error) {
      return rejectWithValue(toApiError(error, "Unable to cancel the invoice."));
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
  create: createRequestState(),
  review: createRequestState(),
  send: createRequestState(),
  settings: createRequestState(),
  detail: createRequestState(),
  action: createRequestState(),
};

const billingSlice = createSlice({
  name: "paymentAndBilling",
  initialState,
  reducers: {
    // NEW: reset create state (e.g. when closing modal)
    resetCreateInvoiceState: (state) => {
      state.create = createRequestState();
    },
    resetBillingOperationState: (state) => {
      state.review = createRequestState();
      state.send = createRequestState();
      state.action = createRequestState();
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
      .addCase(reviewInvoice.pending, (state) => {
        state.review.status = "pending";
        state.review.error = null;
      })
      .addCase(reviewInvoice.fulfilled, (state, action) => {
        state.review.status = "fulfilled";
        state.review.data = action.payload;
      })
      .addCase(reviewInvoice.rejected, (state, action) => {
        state.review.status = "rejected";
        state.review.error = action.payload || { message: "Unable to review the invoice." };
      })
      .addCase(sendInvoice.pending, (state) => {
        state.send.status = "pending";
        state.send.error = null;
      })
      .addCase(sendInvoice.fulfilled, (state, action) => {
        state.send.status = "fulfilled";
        state.send.data = action.payload;
      })
      .addCase(sendInvoice.rejected, (state, action) => {
        state.send.status = "rejected";
        state.send.error = action.payload || { message: "Unable to send the invoice." };
      })
      .addCase(fetchBillingSettings.pending, (state) => {
        state.settings.status = "pending";
        state.settings.error = null;
      })
      .addCase(fetchBillingSettings.fulfilled, (state, action) => {
        state.settings.status = "fulfilled";
        state.settings.data = action.payload;
      })
      .addCase(fetchBillingSettings.rejected, (state, action) => {
        state.settings.status = "rejected";
        state.settings.error = action.payload || { message: "Unable to load billing settings." };
      })
      .addCase(updateBillingSettings.pending, (state) => {
        state.settings.status = "pending";
        state.settings.error = null;
      })
      .addCase(updateBillingSettings.fulfilled, (state, action) => {
        state.settings.status = "fulfilled";
        state.settings.data = action.payload;
      })
      .addCase(updateBillingSettings.rejected, (state, action) => {
        state.settings.status = "rejected";
        state.settings.error = action.payload || { message: "Unable to save billing settings." };
      })
      .addCase(fetchInvoiceDetail.pending, (state) => {
        state.detail.status = "pending";
        state.detail.error = null;
      })
      .addCase(fetchInvoiceDetail.fulfilled, (state, action) => {
        state.detail.status = "fulfilled";
        state.detail.data = action.payload;
      })
      .addCase(fetchInvoiceDetail.rejected, (state, action) => {
        state.detail.status = "rejected";
        state.detail.error = action.payload || { message: "Unable to load invoice details." };
      })
      ;

    builderCasesForInvoiceActions(builder);

    // Reset state on logout
    builder.addCase(logout, () => initialState);
  },
});

function builderCasesForInvoiceActions(builder) {
  builder
    .addCase(remindInvoice.pending, (state) => {
      state.action.status = "pending";
      state.action.error = null;
    })
    .addCase(remindInvoice.fulfilled, (state, action) => {
      state.action.status = "fulfilled";
      state.action.data = action.payload;
      state.detail.data = action.payload;
    })
    .addCase(remindInvoice.rejected, (state, action) => {
      state.action.status = "rejected";
      state.action.error = action.payload || { message: "Unable to send the reminder." };
    })
    .addCase(markInvoicePaid.pending, (state) => {
      state.action.status = "pending";
      state.action.error = null;
    })
    .addCase(markInvoicePaid.fulfilled, (state, action) => {
      state.action.status = "fulfilled";
      state.action.data = action.payload;
      state.detail.data = action.payload;
    })
    .addCase(markInvoicePaid.rejected, (state, action) => {
      state.action.status = "rejected";
      state.action.error = action.payload || { message: "Unable to update invoice payment." };
    })
    .addCase(cancelInvoice.pending, (state) => {
      state.action.status = "pending";
      state.action.error = null;
    })
    .addCase(cancelInvoice.fulfilled, (state, action) => {
      state.action.status = "fulfilled";
      state.action.data = action.payload;
      state.detail.data = action.payload;
    })
    .addCase(cancelInvoice.rejected, (state, action) => {
      state.action.status = "rejected";
      state.action.error = action.payload || { message: "Unable to cancel invoice." };
    });
}

export const { resetCreateInvoiceState, resetBillingOperationState } = billingSlice.actions;
export default billingSlice.reducer;