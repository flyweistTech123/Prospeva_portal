import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { request, toApiError } from "../../services/apiClient";

const requestState = () => ({ data: null, status: "idle", error: null });

export const fetchReportsOverview = createAsyncThunk(
  "reports/fetchOverview",
  async (_, { rejectWithValue }) => {
    try {
      return (await request("/vendor/reports/overview")).data;
    } catch (error) {
      return rejectWithValue(toApiError(error, "Unable to load reports overview."));
    }
  },
);

export const fetchReportLibrary = createAsyncThunk(
  "reports/fetchLibrary",
  async (_, { rejectWithValue }) => {
    try {
      return (await request("/vendor/reports/library")).data;
    } catch (error) {
      return rejectWithValue(toApiError(error, "Unable to load report library."));
    }
  },
);

export const generateReport = createAsyncThunk(
  "reports/generate",
  async (payload, { rejectWithValue, dispatch }) => {
    try {
      const generated = (await request("/vendor/reports/generate", {
        method: "POST",
        body: payload,
      })).data;
      dispatch(fetchReportExports());
      dispatch(fetchReportsOverview());
      return generated;
    } catch (error) {
      return rejectWithValue(toApiError(error, "Unable to generate report."));
    }
  },
);

export const fetchReportExports = createAsyncThunk(
  "reports/fetchExports",
  async (_, { rejectWithValue }) => {
    try {
      return (await request("/vendor/reports/exports")).data;
    } catch (error) {
      return rejectWithValue(toApiError(error, "Unable to load export history."));
    }
  },
);

export const fetchScheduledReports = createAsyncThunk(
  "reports/fetchScheduled",
  async (_, { rejectWithValue }) => {
    try {
      return (await request("/vendor/reports/scheduled")).data;
    } catch (error) {
      return rejectWithValue(toApiError(error, "Unable to load scheduled reports."));
    }
  },
);

export const createScheduledReport = createAsyncThunk(
  "reports/createScheduled",
  async (payload, { rejectWithValue, dispatch }) => {
    try {
      const result = (await request("/vendor/reports/scheduled", {
        method: "POST",
        body: payload,
      })).data;
      dispatch(fetchScheduledReports());
      dispatch(fetchReportsOverview());
      return result;
    } catch (error) {
      return rejectWithValue(toApiError(error, "Unable to schedule report."));
    }
  },
);

export const updateScheduledReport = createAsyncThunk(
  "reports/updateScheduled",
  async ({ id, enabled }, { rejectWithValue, dispatch }) => {
    try {
      const result = (await request(`/vendor/reports/scheduled/${encodeURIComponent(id)}`, {
        method: "PUT",
        body: { enabled },
      })).data;
      dispatch(fetchScheduledReports());
      dispatch(fetchReportsOverview());
      return result;
    } catch (error) {
      return rejectWithValue(toApiError(error, "Unable to update report schedule."));
    }
  },
);

export const deleteScheduledReport = createAsyncThunk(
  "reports/deleteScheduled",
  async (id, { rejectWithValue, dispatch }) => {
    try {
      const result = (await request(`/vendor/reports/scheduled/${encodeURIComponent(id)}`, {
        method: "DELETE",
      })).data;
      dispatch(fetchScheduledReports());
      dispatch(fetchReportsOverview());
      return result;
    } catch (error) {
      return rejectWithValue(toApiError(error, "Unable to remove report schedule."));
    }
  },
);

export const fetchCustomReports = createAsyncThunk(
  "reports/fetchCustom",
  async (_, { rejectWithValue }) => {
    try {
      return (await request("/vendor/reports/custom")).data;
    } catch (error) {
      return rejectWithValue(toApiError(error, "Unable to load custom reports."));
    }
  },
);

export const createCustomReport = createAsyncThunk(
  "reports/createCustom",
  async (payload, { rejectWithValue, dispatch }) => {
    try {
      const result = (await request("/vendor/reports/custom", {
        method: "POST",
        body: payload,
      })).data;
      dispatch(fetchCustomReports());
      dispatch(fetchReportLibrary());
      return result;
    } catch (error) {
      return rejectWithValue(toApiError(error, "Unable to create custom report."));
    }
  },
);

export const deleteCustomReport = createAsyncThunk(
  "reports/deleteCustom",
  async (id, { rejectWithValue, dispatch }) => {
    try {
      const result = (await request(`/vendor/reports/custom/${encodeURIComponent(id)}`, {
        method: "DELETE",
      })).data;
      dispatch(fetchCustomReports());
      dispatch(fetchReportLibrary());
      return result;
    } catch (error) {
      return rejectWithValue(toApiError(error, "Unable to delete custom report."));
    }
  },
);

const reportsSlice = createSlice({
  name: "reports",
  initialState: {
    overview: requestState(),
    library: requestState(),
    exports: requestState(),
    scheduled: requestState(),
    custom: requestState(),
    operation: requestState(),
    generated: requestState(),
  },
  reducers: {
    clearGeneratedReport: (state) => {
      state.generated = requestState();
    },
    clearReportOperation: (state) => {
      state.operation = requestState();
    },
  },
  extraReducers: (builder) => {
    const addFetchCases = (thunk, key) => {
      builder
        .addCase(thunk.pending, (state) => {
          state[key].status = "pending";
          state[key].error = null;
        })
        .addCase(thunk.fulfilled, (state, action) => {
          state[key].status = "fulfilled";
          state[key].data = action.payload;
        })
        .addCase(thunk.rejected, (state, action) => {
          state[key].status = "rejected";
          state[key].error = action.payload || { message: action.error.message };
        });
    };

    addFetchCases(fetchReportsOverview, "overview");
    addFetchCases(fetchReportLibrary, "library");
    addFetchCases(fetchReportExports, "exports");
    addFetchCases(fetchScheduledReports, "scheduled");
    addFetchCases(fetchCustomReports, "custom");

    builder
      .addCase(generateReport.pending, (state) => {
        state.generated = requestState();
        state.generated.status = "pending";
      })
      .addCase(generateReport.fulfilled, (state, action) => {
        state.generated.status = "fulfilled";
        state.generated.data = action.payload;
      })
      .addCase(generateReport.rejected, (state, action) => {
        state.generated.status = "rejected";
        state.generated.error = action.payload || { message: action.error.message };
      });

    const operationThunks = [
      createScheduledReport,
      updateScheduledReport,
      deleteScheduledReport,
      createCustomReport,
      deleteCustomReport,
    ];
    operationThunks.forEach((thunk) => {
      builder
        .addCase(thunk.pending, (state) => {
          state.operation.status = "pending";
          state.operation.error = null;
        })
        .addCase(thunk.fulfilled, (state, action) => {
          state.operation.status = "fulfilled";
          state.operation.data = action.payload;
        })
        .addCase(thunk.rejected, (state, action) => {
          state.operation.status = "rejected";
          state.operation.error = action.payload || { message: action.error.message };
        });
    });
  },
});

export const { clearGeneratedReport, clearReportOperation } = reportsSlice.actions;
export default reportsSlice.reducer;
