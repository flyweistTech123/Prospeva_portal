// src/store.js
import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import dashboardReducer from '../features/dashboard/dashboardSlice';
import financialsReducer from '../features/financials/financialsSlice';
import billingReducer from '../features/payments/billing/billingSlice';
import paylinkReducer from '../features/paylink/paylinkSlice';
import approvalsReducer from '../features/approvals/approvalsSlice';
import peopleReducer from '../features/people/peopleSlice';
import financingReducer from '../features/financing/financingSlice';
import organizationReducer from '../features/organization/organizationSlice';
import transactionsReducer from '../features/transactions/transactionsSlice';
import connectionsReducer from '../features/connections/connectionsSlice';
import reportsReducer from '../features/reports/reportsSlice';
export const store = configureStore({
  reducer: {
    auth: authReducer,
    dashboard: dashboardReducer,
    financials: financialsReducer,
    paymentAndBilling: billingReducer,
    paylink: paylinkReducer,
    approvals: approvalsReducer,
    people: peopleReducer,
    financing: financingReducer,
    organization: organizationReducer,
    transactions: transactionsReducer,
    connections: connectionsReducer,
    reports: reportsReducer,
  },
});