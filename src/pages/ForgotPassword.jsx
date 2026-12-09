import React from 'react';
import AuthSidebar from '../components/AuthSidebar';
import ForgotPasswordForm from '../components/ForgotPasswordForm';

const ForgotPasswordPage = () => (
  <div className="min-h-screen flex flex-col font-sans">
    <div className="flex-grow flex flex-col lg:flex-row min-h-[calc(100vh-60px)]">
      <AuthSidebar />
      <ForgotPasswordForm />
    </div>
    <div className="bg-[#0a3622] text-white px-6 py-3 flex items-center justify-between text-sm">
      <p>Product preview · Actions here use demonstration data.</p>
    </div>
  </div>
);

export default ForgotPasswordPage;
