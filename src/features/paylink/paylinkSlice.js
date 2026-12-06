// src/features/paylink/paylinkSlice.js
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { toast } from "react-hot-toast"; // <-- Import toast
import { logout } from "../auth/authSlice";
import { toApiError, request } from "../../services/apiClient";

export const fetchMyQr = createAsyncThunk("paylink/fetchMyQr", async (_, { rejectWithValue }) => {
  try {
    const res = await request("/vendor/paylinkQr/myQr");
    return res.data;
  } catch (err) { 
    const error = toApiError(err, "Failed to load QR data.");
    toast.error(error.message); // <-- Show error toast
    return rejectWithValue(error); 
  }
});

export const updateMyQrSettings = createAsyncThunk("paylink/updateMyQrSettings", async (settings, { rejectWithValue }) => {
  try {
    const res = await request("/vendor/paylinkQr/myQr", { method: "PUT", body: settings });
    toast.success("QR Settings updated successfully!"); // <-- Show success toast
    return res.data;
  } catch (err) { 
    const error = toApiError(err, "Failed to update QR settings.");
    toast.error(error.message);
    return rejectWithValue(error); 
  }
});

export const fetchCatalog = createAsyncThunk("paylink/fetchCatalog", async (_, { rejectWithValue }) => {
  try {
    const res = await request("/vendor/paylinkQr/catalog");
    return res.data;
  } catch (err) { 
    return rejectWithValue(toApiError(err, "Failed to load catalog.")); 
  }
});

export const addCatalogItem = createAsyncThunk("paylink/addCatalogItem", async (itemData, { rejectWithValue, dispatch }) => {
  try {
    const res = await request("/vendor/paylinkQr/catalog", { method: "POST", body: itemData });
    dispatch(fetchCatalog()); // Refresh list
    toast.success("Item added to catalog!"); // <-- Show success toast
    return res.data;
  } catch (err) { 
    const error = toApiError(err, "Failed to add item.");
    toast.error(error.message);
    return rejectWithValue(error); 
  }
});

export const fetchScanDirectory = createAsyncThunk("paylink/fetchScanDirectory", async (_, { rejectWithValue }) => {
  try {
    const res = await request("/vendor/paylinkQr/scanDirectory");
    return res.data;
  } catch (err) { 
    return rejectWithValue(toApiError(err, "Failed to load directory.")); 
  }
});

export const verifyScanRecipient = createAsyncThunk("paylink/verifyScanRecipient", async (code, { rejectWithValue }) => {
  try {
    const res = await request(`/vendor/paylinkQr/scanDirectory/${code}`);
    return res.data;
  } catch (err) { 
    const error = toApiError(err, "Failed to verify recipient.");
    toast.error(error.message); // <-- Show error toast
    return rejectWithValue(error); 
  }
});

// --- Slice ---
const createRequestState = () => ({ data: null, status: "idle", error: null });

const paylinkSlice = createSlice({
  name: "paylink",
  initialState: {
    myQr: createRequestState(),
    catalog: createRequestState(),
    scanDirectory: createRequestState(),
    scannedRecipient: createRequestState(),
  },
  reducers: {
    clearScannedRecipient: (state) => {
      state.scannedRecipient = createRequestState();
    }
  },
  extraReducers: (builder) => {
    builder
      // My QR
      .addCase(fetchMyQr.fulfilled, (state, action) => { state.myQr.data = action.payload; state.myQr.status = "fulfilled"; })
      .addCase(fetchMyQr.pending, (state) => { state.myQr.status = "pending"; })
      // Catalog
      .addCase(fetchCatalog.fulfilled, (state, action) => { state.catalog.data = action.payload; state.catalog.status = "fulfilled"; })
      .addCase(fetchCatalog.pending, (state) => { state.catalog.status = "pending"; })
      // Scan Directory
      .addCase(fetchScanDirectory.fulfilled, (state, action) => { state.scanDirectory.data = action.payload; state.scanDirectory.status = "fulfilled"; })
      .addCase(fetchScanDirectory.pending, (state) => { state.scanDirectory.status = "pending"; })
      // Scanned Recipient
      .addCase(verifyScanRecipient.fulfilled, (state, action) => { state.scannedRecipient.data = action.payload; state.scannedRecipient.status = "fulfilled"; })
      .addCase(verifyScanRecipient.pending, (state) => { state.scannedRecipient.status = "pending"; })
      .addCase(verifyScanRecipient.rejected, (state, action) => { state.scannedRecipient.status = "rejected"; state.scannedRecipient.error = action.payload; })
      // Reset on logout
      .addCase(logout, (state) => {
        state.myQr = createRequestState();
        state.catalog = createRequestState();
        state.scanDirectory = createRequestState();
        state.scannedRecipient = createRequestState();
      });
  },
});

export const { clearScannedRecipient } = paylinkSlice.actions;
export default paylinkSlice.reducer;