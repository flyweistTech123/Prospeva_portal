// src/pages/Dashboard.jsx
import React, { useState } from 'react';
import { Outlet } from 'react-router-dom'; // 👈 Import Outlet
import Sidebar from '../components/layout/Sidebar';
import TopBar from '../components/layout/TopBar';
import MerchantBanner from '../features/dashboard/components/MerchantBanner';

const DashboardPage = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#f8fafc] font-sans overflow-hidden">
      
      <Sidebar isOpen={isMobileMenuOpen} setIsOpen={setIsMobileMenuOpen} />

      <div className="flex-1 flex flex-col min-w-0">
        
        <TopBar toggleMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)} />
      
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          {/* 👇 This is where <DashboardView /> will be injected */}
          <Outlet /> 
        </main>

      </div>
    </div>
  );
};

export default DashboardPage;