import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { toApiError } from '../../services/apiClient';
import {
  loginVendorRequest,
  registerVendorRequest,
} from './authService';

export const loginVendor = createAsyncThunk(
  'auth/loginVendor',
  async (credentials, { rejectWithValue }) => {
    try {
      const data = await loginVendorRequest(credentials);
      return {
        user:
          data.user ||
          data.vendor ||
          { name: 'Kelvin Fallah', email: credentials.email },
        token: data.token || data.accessToken,
      };
    } catch (error) {
      return rejectWithValue(toApiError(error, 'Login failed.'));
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
  token: localStorage.getItem('token') || null,
  isAuthenticated: !!localStorage.getItem('token'),
  activeWorkspace: 'Merchant', // Default role
  isLoading: false,
  error: null,
  registrationError: null,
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
        if (action.payload.token) {
          localStorage.setItem('token', action.payload.token);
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
      });
  },
});

export const { logout, switchWorkspace } = authSlice.actions;
export default authSlice.reducer;