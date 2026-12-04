import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { logout } from "../auth/authSlice";
import { toApiError } from "../../services/apiClient";
import {
  fetchDashboardOverview as fetchOverviewRequest,
  fetchDashboardSession as fetchSessionRequest,
} from "./dashboardService";

export const fetchDashboardOverview = createAsyncThunk(
  "dashboard/fetchOverview",
  async (_, { rejectWithValue }) => {
    try {
      return await fetchOverviewRequest();
    } catch (error) {
      return rejectWithValue(toApiError(error, "Unable to load overview."));
    }
  },
  {
    condition: (_, { getState }) =>
      getState().dashboard.overview.status !== "pending",
  },
);

export const fetchDashboardSession = createAsyncThunk(
  "dashboard/fetchSession",
  async (_, { rejectWithValue }) => {
    try {
      return await fetchSessionRequest();
    } catch (error) {
      return rejectWithValue(toApiError(error, "Unable to load session."));
    }
  },
  {
    condition: (_, { getState }) =>
      getState().dashboard.session.status !== "pending",
  },
);

const createRequestState = () => ({
  data: null,
  status: "idle",
  error: null,
});

const initialState = {
  overview: createRequestState(),
  session: createRequestState(),
};

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDashboardOverview.pending, (state) => {
        state.overview.status = "pending";
        state.overview.error = null;
      })
      .addCase(fetchDashboardOverview.fulfilled, (state, action) => {
        state.overview.data = action.payload;
        state.overview.status = "fulfilled";
      })
      .addCase(fetchDashboardOverview.rejected, (state, action) => {
        state.overview.status = "rejected";
        state.overview.error =
          action.payload || {
            message: action.error.message || "Unable to load overview.",
          };
      })
      .addCase(fetchDashboardSession.pending, (state) => {
        state.session.status = "pending";
        state.session.error = null;
      })
      .addCase(fetchDashboardSession.fulfilled, (state, action) => {
        state.session.data = action.payload;
        state.session.status = "fulfilled";
      })
      .addCase(fetchDashboardSession.rejected, (state, action) => {
        state.session.status = "rejected";
        state.session.error =
          action.payload || {
            message: action.error.message || "Unable to load session.",
          };
      })
      .addCase(logout, () => initialState);
  },
});

export default dashboardSlice.reducer;
