// src/features/approvals/approvalsSlice.js
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { toast } from "react-hot-toast";
import { logout } from "../auth/authSlice";
import { toApiError, request } from "../../services/apiClient";

// --- Thunks ---
export const fetchApprovals = createAsyncThunk("approvals/fetchAll", async (_, { rejectWithValue }) => {
  try {
    const res = await request("/vendor/approvals");
    return res.data;
  } catch (err) {
    const error = toApiError(err, "Failed to load approvals.");
    toast.error(error.message);
    return rejectWithValue(error);
  }
});

export const fetchApprovalDetails = createAsyncThunk("approvals/fetchDetails", async (id, { rejectWithValue }) => {
  try {
    const res = await request(`/vendor/approvals/${id}`);
    return res.data;
  } catch (err) {
    const error = toApiError(err, "Failed to load approval details.");
    toast.error(error.message);
    return rejectWithValue(error);
  }
});

export const approveRequest = createAsyncThunk("approvals/approve", async ({ id, note }, { rejectWithValue, dispatch }) => {
  try {
    await request(`/vendor/approvals/${id}/approve`, { 
      method: "PUT", 
      body: JSON.stringify({ note: note || "Approved via portal" }) 
    });
    toast.success("Request approved successfully!");
    dispatch(fetchApprovals()); // Refresh list
    return id;
  } catch (err) {
    const error = toApiError(err, "Failed to approve request.");
    toast.error(error.message);
    return rejectWithValue(error);
  }
});

export const rejectRequest = createAsyncThunk("approvals/reject", async ({ id, note }, { rejectWithValue, dispatch }) => {
  try {
    await request(`/vendor/approvals/${id}/reject`, { 
      method: "PUT", 
      body: JSON.stringify({ note: note || "Rejected via portal" }) 
    });
    toast.success("Request rejected successfully.");
    dispatch(fetchApprovals()); // Refresh list
    return id;
  } catch (err) {
    const error = toApiError(err, "Failed to reject request.");
    toast.error(error.message);
    return rejectWithValue(error);
  }
});

// Note: Export is usually a file download, handled directly in the component via window.open
// But if it returns JSON, you can create a thunk for it.

// --- Slice ---
const createRequestState = () => ({ data: null, status: "idle", error: null });

const approvalsSlice = createSlice({
  name: "approvals",
  initialState: {
    list: createRequestState(),
    details: createRequestState(),
    actionStatus: "idle", // To track approve/reject loading state
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch List
      .addCase(fetchApprovals.pending, (state) => { state.list.status = "pending"; })
      .addCase(fetchApprovals.fulfilled, (state, action) => { state.list.data = action.payload; state.list.status = "fulfilled"; })
      .addCase(fetchApprovals.rejected, (state, action) => { state.list.status = "rejected"; state.list.error = action.payload; })
      
      // Fetch Details
      .addCase(fetchApprovalDetails.pending, (state) => { state.details.status = "pending"; })
      .addCase(fetchApprovalDetails.fulfilled, (state, action) => { state.details.data = action.payload; state.details.status = "fulfilled"; })
      .addCase(fetchApprovalDetails.rejected, (state, action) => { state.details.status = "rejected"; state.details.error = action.payload; })

      // Approve
      .addCase(approveRequest.pending, (state) => { state.actionStatus = "pending"; })
      .addCase(approveRequest.fulfilled, (state) => { state.actionStatus = "idle"; state.details.data = null; })
      .addCase(approveRequest.rejected, (state) => { state.actionStatus = "idle"; })

      // Reject
      .addCase(rejectRequest.pending, (state) => { state.actionStatus = "pending"; })
      .addCase(rejectRequest.fulfilled, (state) => { state.actionStatus = "idle"; state.details.data = null; })
      .addCase(rejectRequest.rejected, (state) => { state.actionStatus = "idle"; })

      .addCase(logout, () => {
        return { list: createRequestState(), details: createRequestState(), actionStatus: "idle" };
      });
  },
});

export default approvalsSlice.reducer;