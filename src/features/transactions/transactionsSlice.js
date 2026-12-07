import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { logout } from "../auth/authSlice";
import { toApiError } from "../../services/apiClient";
import { fetchTransactionDetails, fetchTransactions as fetchTransactionsRequest, exportTransactions as exportTransactionsRequest } from "./transactionsService";

export const fetchTransactions = createAsyncThunk(
  "transactions/fetchList",
  async (params, { rejectWithValue }) => {
    try {
      return await fetchTransactionsRequest(params);
    } catch (error) {
      return rejectWithValue(toApiError(error, "Unable to load transactions."));
    }
  },
);

export const fetchTransaction = createAsyncThunk(
  "transactions/fetchDetails",
  async (id, { rejectWithValue }) => {
    try {
      return await fetchTransactionDetails(id);
    } catch (error) {
      return rejectWithValue(toApiError(error, "Unable to load transaction details."));
    }
  },
);

export const exportTransactions = createAsyncThunk(
  "transactions/export",
  async (status, { rejectWithValue }) => {
    try {
      await exportTransactionsRequest(status);
      return true;
    } catch (error) {
      return rejectWithValue(toApiError(error, "Unable to export transactions."));
    }
  },
);

const createRequestState = () => ({ data: null, status: "idle", error: null });
const initialState = {
  list: createRequestState(),
  detail: createRequestState(),
  exportStatus: "idle",
  exportError: null,
};

const transactionsSlice = createSlice({
  name: "transactions",
  initialState,
  reducers: {
    clearTransaction: (state) => {
      state.detail = createRequestState();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTransactions.pending, (state) => {
        state.list.status = "pending";
        state.list.error = null;
      })
      .addCase(fetchTransactions.fulfilled, (state, action) => {
        state.list.data = action.payload;
        state.list.status = "fulfilled";
      })
      .addCase(fetchTransactions.rejected, (state, action) => {
        state.list.status = "rejected";
        state.list.error = action.payload || { message: action.error.message };
      })
      .addCase(fetchTransaction.pending, (state) => {
        state.detail.status = "pending";
        state.detail.error = null;
      })
      .addCase(fetchTransaction.fulfilled, (state, action) => {
        state.detail.data = action.payload;
        state.detail.status = "fulfilled";
      })
      .addCase(fetchTransaction.rejected, (state, action) => {
        state.detail.status = "rejected";
        state.detail.error = action.payload || { message: action.error.message };
      })
      .addCase(exportTransactions.pending, (state) => {
        state.exportStatus = "pending";
        state.exportError = null;
      })
      .addCase(exportTransactions.fulfilled, (state) => {
        state.exportStatus = "fulfilled";
      })
      .addCase(exportTransactions.rejected, (state, action) => {
        state.exportStatus = "rejected";
        state.exportError = action.payload || { message: action.error.message };
      })
      .addCase(logout, () => initialState);
  },
});

export const { clearTransaction } = transactionsSlice.actions;
export default transactionsSlice.reducer;
