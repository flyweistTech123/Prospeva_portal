// src/pages/Dashboard.jsx
import React, { useState } from 'react';
import Sidebar from '../components/layout/Sidebar';
import TopBar from '../components/layout/TopBar';
import DashboardView from '../features/dashboard/DashboardView';
import MerchantBanner from '../features/dashboard/components/MerchantBanner';

const DashboardPage = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#f8fafc] font-sans overflow-hidden">
      
      {/* Pass state to Sidebar to handle mobile visibility */}
      <Sidebar isOpen={isMobileMenuOpen} setIsOpen={setIsMobileMenuOpen} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Pass toggle function to TopBar for the hamburger icon */}
        <TopBar toggleMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)} />
         <MerchantBanner/>
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <DashboardView />
        </main>

      </div>
    </div>
  );
};

export default DashboardPage;