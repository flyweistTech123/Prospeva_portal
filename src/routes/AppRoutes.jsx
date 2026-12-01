import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Pages
import LoginPage from '../pages/Login';
import DashboardPage from '../pages/Dashboard'; // This is your layout file with Sidebar & TopBar
import FinancialOperationsView from '../features/financials/FinancialOperationsView';
import PaymentsBillingView from '../features/payments/PaymentsBillingView';
import PayLinkView from '../features/paylink/PayLinkView';
import ApprovalsView from '../features/approvals/ApprovalsView';
import PeopleAccountsView from '../features/people/PeopleAccountsView';
import RegisterPage from '../pages/Register';

// Protection
import ProtectedRoute from './ProtectedRoute';
import DashboardView from '../features/dashboard/DashboardView';

const AppRoutes = () => {
    return (
        <>
            <Toaster position="top-right" />

            <Routes>
                {/* Public Routes */}
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                {/* Protected Routes (Requires Login) */}
                <Route element={<ProtectedRoute />}>

                    {/* The layout wrapper (Sidebar + TopBar) */}
                    <Route path="/" element={<DashboardPage />}>

                        {/* 👇 When user hits "/", redirect them to "/overview" */}
                        <Route index element={<Navigate to="/overview" replace />} />

                        {/* 👇 The actual Overview page loads here */}
                        <Route path="overview" element={<DashboardView />} />
                        <Route path="financial-operations" element={<FinancialOperationsView />} />
                        <Route path="payments-billing" element={<PaymentsBillingView />} />
                        <Route path="paylink" element={<PayLinkView />} />
                        <Route path="approvals" element={<ApprovalsView />} />
                        <Route path="people" element={<PeopleAccountsView />} />
                        {/* Add other pages here later */}
                        {/* <Route path="payments" element={<PaymentsView />} /> */}
                    </Route>

                </Route>

                {/* Catch-all: Redirect unknown URLs to the default dashboard */}
                <Route path="*" element={<Navigate to="/overview" replace />} />
            </Routes>
        </>
    );
};

export default AppRoutes;