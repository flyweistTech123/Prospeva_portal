import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { request, toApiError } from "../../services/apiClient";

const createRequestState = () => ({ data: null, status: "idle", error: null });

export const fetchConnections = createAsyncThunk(
  "connections/fetchConnections",
  async (_, { rejectWithValue }) => {
    try {
      const response = await request("/vendor/connections");
      return response.data;
    } catch (error) {
      return rejectWithValue(toApiError(error, "Unable to load connections."));
    }
  },
);

export const fetchConnectionRecords = createAsyncThunk(
  "connections/fetchConnectionRecords",
  async (_, { rejectWithValue }) => {
    try {
      const response = await request("/vendor/portal/module/connections/records");
      return response.data;
    } catch (error) {
      return rejectWithValue(toApiError(error, "Unable to load connection records."));
    }
  },
);

export const toggleConnectionRecord = createAsyncThunk(
  "connections/toggleConnectionRecord",
  async ({ id, enabled }, { rejectWithValue, dispatch }) => {
    try {
      const response = await request(
        `/vendor/portal/module/connections/records/${encodeURIComponent(id)}/toggle`,
        { method: "PUT", body: { enabled } },
      );
      dispatch(fetchConnectionRecords());
      dispatch(fetchConnections());
      return response.data;
    } catch (error) {
      return rejectWithValue(toApiError(error, "Unable to update connection."));
    }
  },
);

export const requestConnection = createAsyncThunk(
  "connections/requestConnection",
  async (payload, { rejectWithValue, dispatch }) => {
    try {
      const response = await request("/vendor/connections/request", {
        method: "POST",
        body: payload,
      });
      dispatch(fetchConnections());
      dispatch(fetchConnectionAuditLog());
      return response.data;
    } catch (error) {
      return rejectWithValue(toApiError(error, "Unable to request connection."));
    }
  },
);

export const fetchConnectionReadiness = createAsyncThunk(
  "connections/fetchConnectionReadiness",
  async (key, { rejectWithValue }) => {
    try {
      const response = await request(
        `/vendor/connections/${encodeURIComponent(key)}/readiness`,
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(toApiError(error, "Unable to load connection readiness."));
    }
  },
);

export const fetchConnectionAuditLog = createAsyncThunk(
  "connections/fetchConnectionAuditLog",
  async (_, { rejectWithValue }) => {
    try {
      const response = await request("/vendor/connections/auditLog");
      return response.data;
    } catch (error) {
      return rejectWithValue(toApiError(error, "Unable to load connection audit log."));
    }
  },
);

const connectionsSlice = createSlice({
  name: "connections",
  initialState: {
    connections: createRequestState(),
    records: createRequestState(),
    readiness: createRequestState(),
    audit: createRequestState(),
    action: createRequestState(),
  },
  reducers: {
    clearConnectionReadiness: (state) => {
      state.readiness = createRequestState();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchConnections.pending, (state) => {
        state.connections.status = "pending";
        state.connections.error = null;
      })
      .addCase(fetchConnections.fulfilled, (state, action) => {
        state.connections.status = "fulfilled";
        state.connections.data = action.payload;
      })
      .addCase(fetchConnections.rejected, (state, action) => {
        state.connections.status = "rejected";
        state.connections.error = action.payload;
      })
      .addCase(fetchConnectionRecords.pending, (state) => {
        state.records.status = "pending";
        state.records.error = null;
      })
      .addCase(fetchConnectionRecords.fulfilled, (state, action) => {
        state.records.status = "fulfilled";
        state.records.data = action.payload;
      })
      .addCase(fetchConnectionRecords.rejected, (state, action) => {
        state.records.status = "rejected";
        state.records.error = action.payload;
      })
      .addCase(toggleConnectionRecord.pending, (state) => {
        state.action.status = "pending";
        state.action.error = null;
      })
      .addCase(toggleConnectionRecord.fulfilled, (state, action) => {
        state.action.status = "fulfilled";
        state.action.data = action.payload;
      })
      .addCase(toggleConnectionRecord.rejected, (state, action) => {
        state.action.status = "rejected";
        state.action.error = action.payload;
      })
      .addCase(requestConnection.pending, (state) => {
        state.action.status = "pending";
        state.action.error = null;
      })
      .addCase(requestConnection.fulfilled, (state, action) => {
        state.action.status = "fulfilled";
        state.action.data = action.payload;
      })
      .addCase(requestConnection.rejected, (state, action) => {
        state.action.status = "rejected";
        state.action.error = action.payload;
      })
      .addCase(fetchConnectionReadiness.pending, (state) => {
        state.readiness.status = "pending";
        state.readiness.error = null;
      })
      .addCase(fetchConnectionReadiness.fulfilled, (state, action) => {
        state.readiness.status = "fulfilled";
        state.readiness.data = action.payload;
      })
      .addCase(fetchConnectionReadiness.rejected, (state, action) => {
        state.readiness.status = "rejected";
        state.readiness.error = action.payload;
      })
      .addCase(fetchConnectionAuditLog.pending, (state) => {
        state.audit.status = "pending";
        state.audit.error = null;
      })
      .addCase(fetchConnectionAuditLog.fulfilled, (state, action) => {
        state.audit.status = "fulfilled";
        state.audit.data = action.payload;
      })
      .addCase(fetchConnectionAuditLog.rejected, (state, action) => {
        state.audit.status = "rejected";
        state.audit.error = action.payload;
      });
  },
});

export const { clearConnectionReadiness } = connectionsSlice.actions;
export default connectionsSlice.reducer;
