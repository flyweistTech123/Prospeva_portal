import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { toApiError } from '../../services/apiClient';
import {
  fetchVendorProfile as fetchVendorProfileRequest,
  loginVendorRequest,
  registerVendorRequest,
} from './authService';

const normalizeVendorProfile = (profile) => ({
  ...profile,
  name: profile?.fullName || profile?.name || '',
  email: profile?.email || '',
});



export const loginVendor = createAsyncThunk(
  'auth/loginVendor',
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await loginVendorRequest(credentials);
      const profile = response?.data?.user || response?.data?.vendor || response?.data;
      const token =
        response?.accessToken ||
        response?.data?.accessToken ||
        response?.token ||
        response?.data?.token;
      if (!profile || !token) {
        return rejectWithValue({ message: 'The sign-in response was incomplete.' });
      }
      return {
        user: normalizeVendorProfile(profile),
        token,
        activeWorkspace:
          profile.vendorOps?.workspaceType || profile.workspaceType || 'Merchant',
      };
    } catch (error) {
      return rejectWithValue(toApiError(error, 'Login failed.'));
    }
  },
);

export const fetchCurrentVendor = createAsyncThunk(
  'auth/fetchCurrentVendor',
  async (_, { rejectWithValue }) => {
    try {
      return normalizeVendorProfile(await fetchVendorProfileRequest());
    } catch (error) {
      return rejectWithValue(toApiError(error, 'Unable to load your profile.'));
    }
  },
);

export const registerVendor = createAsyncThunk(
  'auth/registerVendor',
  async (registration, { rejectWithValue }) => {
    try {
      return await registerVendorRequest(registration);
    } catch (error) {
      return rejectWithValue(toApiError(error, 'Registration failed.'));
    }
  },
);

const initialState = {
  user: null,
  token:
    localStorage.getItem('accessToken') ||
    localStorage.getItem('token') ||
    sessionStorage.getItem('accessToken') ||
    null,
  isAuthenticated: !!(
    localStorage.getItem('accessToken') ||
    localStorage.getItem('token') ||
    sessionStorage.getItem('accessToken')
  ),
  activeWorkspace: 'Merchant', // Default role
  isLoading: false,
  error: null,
  registrationError: null,
  profileStatus: 'idle',
  profileError: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.activeWorkspace = 'Merchant';
      state.error = null;
      state.registrationError = null;
      state.isLoading = false;
      state.profileStatus = 'idle';
      state.profileError = null;
      localStorage.removeItem('token');
      localStorage.removeItem('accessToken');
      sessionStorage.removeItem('accessToken');
    },
    switchWorkspace: (state, action) => {
      state.activeWorkspace = action.payload; // Switch between Merchant, Lender, etc.
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginVendor.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginVendor.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.activeWorkspace = action.payload.activeWorkspace;
        state.profileStatus = 'succeeded';
        state.profileError = null;
        if (action.payload.token) {
          localStorage.setItem('token', action.payload.token);
          localStorage.setItem('accessToken', action.payload.token);
        }
      })
      .addCase(loginVendor.rejected, (state, action) => {
        state.isLoading = false;
        state.error =
          action.payload || { message: action.error.message || 'Login failed.' };
      })
      .addCase(registerVendor.pending, (state) => {
        state.isLoading = true;
        state.registrationError = null;
      })
      .addCase(registerVendor.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(registerVendor.rejected, (state, action) => {
        state.isLoading = false;
        state.registrationError =
          action.payload || {
            message: action.error.message || 'Registration failed.',
          };
      })
      .addCase(fetchCurrentVendor.pending, (state) => {
        state.profileStatus = 'pending';
        state.profileError = null;
      })
      .addCase(fetchCurrentVendor.fulfilled, (state, action) => {
        state.user = action.payload;
        state.activeWorkspace =
          action.payload.vendorOps?.workspaceType ||
          action.payload.workspaceType ||
          state.activeWorkspace;
        state.profileStatus = 'succeeded';
      })
      .addCase(fetchCurrentVendor.rejected, (state, action) => {
        state.profileStatus = 'failed';
        state.profileError =
          action.payload || { message: action.error.message || 'Unable to load your profile.' };
      });
  },
});

export const { logout, switchWorkspace } = authSlice.actions;
export default authSlice.reducer;