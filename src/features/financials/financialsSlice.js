import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { logout } from "../auth/authSlice";
import { toApiError } from "../../services/apiClient";
import {
  fetchFinancialOverview as fetchFinancialOverviewRequest,
  fetchMoveFundsOptions as fetchMoveFundsOptionsRequest,
  fetchSmartRoute as fetchSmartRouteRequest,
} from "./financialsService";

export const fetchSmartRoute = createAsyncThunk(
  "financials/fetchSmartRoute",
  async (_, { rejectWithValue }) => {
    try {
      return await fetchSmartRouteRequest();
    } catch (error) {
      return rejectWithValue(toApiError(error, "Unable to load Smart Route."));
    }
  },
  {
    condition: (_, { getState }) =>
      getState().financials.smartRoute.status !== "pending",
  },
);

export const fetchFinancialOverview = createAsyncThunk(
  "financials/fetchOverview",
  async (_, { rejectWithValue }) => {
    try {
      return await fetchFinancialOverviewRequest();
    } catch (error) {
      return rejectWithValue(
        toApiError(error, "Unable to load financial overview."),
      );
    }
  },
  {
    condition: (_, { getState }) =>
      getState().financials.overview.status !== "pending",
  },
);

export const fetchMoveFundsOptions = createAsyncThunk(
  "financials/fetchMoveFundsOptions",
  async (_, { rejectWithValue }) => {
    try {
      return await fetchMoveFundsOptionsRequest();
    } catch (error) {
      return rejectWithValue(
        toApiError(error, "Unable to load move funds options."),
      );
    }
  },
  {
    condition: (_, { getState }) =>
      getState().financials.moveFundsOptions.status !== "pending",
  },
);

const createRequestState = () => ({
  data: null,
  status: "idle",
  error: null,
});

const initialState = {
  smartRoute: createRequestState(),
  overview: createRequestState(),
  moveFundsOptions: createRequestState(),
};

const financialsSlice = createSlice({
  name: "financials",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSmartRoute.pending, (state) => {
        state.smartRoute.status = "pending";
        state.smartRoute.error = null;
      })
      .addCase(fetchSmartRoute.fulfilled, (state, action) => {
        state.smartRoute.data = action.payload;
        state.smartRoute.status = "fulfilled";
      })
      .addCase(fetchSmartRoute.rejected, (state, action) => {
        state.smartRoute.status = "rejected";
        state.smartRoute.error =
          action.payload || {
            message: action.error.message || "Unable to load Smart Route.",
          };
      })
      .addCase(fetchFinancialOverview.pending, (state) => {
        state.overview.status = "pending";
        state.overview.error = null;
      })
      .addCase(fetchFinancialOverview.fulfilled, (state, action) => {
        state.overview.data = action.payload;
        state.overview.status = "fulfilled";
      })
      .addCase(fetchFinancialOverview.rejected, (state, action) => {
        state.overview.status = "rejected";
        state.overview.error =
          action.payload || {
            message:
              action.error.message || "Unable to load financial overview.",
          };
      })
      .addCase(fetchMoveFundsOptions.pending, (state) => {
        state.moveFundsOptions.status = "pending";
        state.moveFundsOptions.error = null;
      })
      .addCase(fetchMoveFundsOptions.fulfilled, (state, action) => {
        state.moveFundsOptions.data = action.payload;
        state.moveFundsOptions.status = "fulfilled";
      })
      .addCase(fetchMoveFundsOptions.rejected, (state, action) => {
        state.moveFundsOptions.status = "rejected";
        state.moveFundsOptions.error =
          action.payload || {
            message:
              action.error.message || "Unable to load move funds options.",
          };
      })
      .addCase(logout, () => initialState);
  },
});

export default financialsSlice.reducer;
