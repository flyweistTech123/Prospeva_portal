import React from 'react';
import AuthSidebar from '../components/AuthSidebar';
import RegisterForm from '../components/RegisterForm';

const RegisterPage = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <div className="flex-grow flex flex-col lg:flex-row min-h-[calc(100vh-60px)]">
        <AuthSidebar />
        <RegisterForm />
      </div>

      {/* Bottom Demo Bar */}
      <div className="bg-[#0a3622] text-white px-6 py-3 flex items-center justify-between text-sm">
        <p>Product preview · Actions here use demonstration data.</p>
        <a href="#workspace" className="font-medium underline underline-offset-4 hover:text-gray-300">
          Workspace connection
        </a>
      </div>
    </div>
  );
};

export default RegisterPage;