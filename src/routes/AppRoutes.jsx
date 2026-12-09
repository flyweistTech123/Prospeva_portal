import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Pages
import LoginPage from '../pages/Login';
import ForgotPasswordPage from '../pages/ForgotPassword';
import DashboardPage from '../pages/Dashboard'; // This is your layout file with Sidebar & TopBar
import FinancialOperationsView from '../features/financials/FinancialOperationsView';
import PaymentsBillingView from '../features/payments/PaymentsBillingView';
import PayLinkView from '../features/paylink/PayLinkView';
import ApprovalsView from '../features/approvals/ApprovalsView';
import PeopleAccountsView from '../features/people/PeopleAccountsView';
import RegisterPage from '../pages/Register';
import MerchantFinancingView from '../features/financing/MerchantFinancingView';
// Protection
import ProtectedRoute from './ProtectedRoute';
import DashboardView from '../features/dashboard/DashboardView';
import OrganizationControlView from '../features/organization/OrganizationControlView';
import ReconciliationView from '../features/reconciliation/ReconciliationView';
import ReportsView from '../features/reports/ReportsView';
import DocumentsView from '../features/documents/DocumentsView';
import ConnectionsView from '../features/connections/ConnectionsView';
import ConnectivityView from '../features/connectivity/ConnectivityView';
import DeveloperApiView from '../features/developer/DeveloperApiView';
import SupportView from '../features/support/SupportView';
import ProspevaAIView from '../features/ai/ProspevaAIView';
import SmartRoutePage from '../pages/overview/SmartRoutePage';
import TransactionDetailPage from '../pages/overview/TransactionDetailPage'
import CatalogPayLinksView from '../pages/overview/CatalogPayLinksView';
import SettlementsView from '../pages/overview/SettlementsView';
import CustomersView from '../pages/overview/CustomersView';
import TransactionsView from '../features/transactions/TransactionsView';

const AppRoutes = () => {
    return (
        <>
            <Toaster position="top-right" />

            <Routes>
                {/* Public Routes */}
                <Route path="/login" element={<LoginPage />} />
                <Route path="/forgot-password" element={<ForgotPasswordPage />} />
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
                        <Route path="merchant-financing" element={<MerchantFinancingView />} />
                        <Route path="organization-control" element={<OrganizationControlView />} />
                        <Route path="reconciliation" element={<ReconciliationView />} />
                        <Route path="reports" element={<ReportsView />} />
                        <Route path="documents" element={<DocumentsView />} />
                        <Route path="connections" element={<ConnectionsView />} />
                        <Route path="connectivity" element={<ConnectivityView />} />
                        <Route path="developer-api" element={<DeveloperApiView />} />
                        <Route path="support" element={<SupportView />} />
                        <Route path="prospeva-ai" element={<ProspevaAIView />} />

                        <Route path="/overview/smart-route-view" element={<SmartRoutePage />} />

                        <Route path="/overview/transactions" element={<TransactionsView />} />
                        <Route path="/overview/transactions/:transactionId" element={<TransactionDetailPage />} />
                        <Route path="/overview/catalog-paylinks" element={<CatalogPayLinksView />} />
                        <Route path="/overview/settlements" element={<SettlementsView />} />
                        <Route path="/overview/customers" element={<CustomersView />} />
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