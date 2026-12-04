// src/store.js
import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import dashboardReducer from '../features/dashboard/dashboardSlice';
import financialsReducer from '../features/financials/financialsSlice';
import billingReducer from '../features/payments/billing/billingSlice';
export const store = configureStore({
  reducer: {
    auth: authReducer,
    dashboard: dashboardReducer,
    financials: financialsReducer,
    paymentAndBilling: billingReducer,
  },
});