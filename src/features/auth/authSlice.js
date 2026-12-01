import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: null,
  token: localStorage.getItem('token') || null,
  isAuthenticated: !!localStorage.getItem('token'),
  activeWorkspace: 'Merchant', // Default role
  isLoading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    loginSuccess: (state, action) => {
      state.isLoading = false;
      state.isAuthenticated = true;
      state.user = action.payload.user;
      state.token = action.payload.token;
      localStorage.setItem('token', action.payload.token); 
    },
    loginFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },
    // 👈 ROBUST LOGOUT FUNCTION
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.activeWorkspace = 'Merchant';
      state.error = null;
      localStorage.removeItem('token'); // Clear token from storage
      // Optional: window.location.href = '/login'; // Force hard refresh if state gets stuck
    },
    switchWorkspace: (state, action) => {
      state.activeWorkspace = action.payload; // Switch between Merchant, Lender, etc.
    }
  },
});

export const { loginStart, loginSuccess, loginFailure, logout, switchWorkspace } = authSlice.actions;
export default authSlice.reducer;