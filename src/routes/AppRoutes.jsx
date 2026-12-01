import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Pages
import LoginPage from '../pages/Login';
import DashboardPage from '../pages/Dashboard'; // Assuming this is your dashboard layout

// Protection
import ProtectedRoute from './ProtectedRoute';

const AppRoutes = () => {
  return (
    <>
      {/* Global Toaster for notifications */}
      <Toaster 
        position="top-right"
        toastOptions={{
          style: {
            background: '#333',
            color: '#fff',
            borderRadius: '8px',
          },
        }}
      />

      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<LoginPage />} />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          {/* Main Dashboard Layout */}
          <Route path="/" element={<DashboardPage />} />
          
          {/* Add other protected pages here inside the dashboard layout */}
          {/* <Route path="/payments" element={<PaymentsPage />} /> */}
        </Route>

        {/* Catch-all: Redirect unknown URLs to the dashboard (or login if not authed) */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
};

export default AppRoutes;