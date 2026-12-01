// src/features/dashboard/DashboardView.jsx
import React from 'react';
import WelcomeHeader from './components/WelcomeHeader';

import MerchantBanner from './components/MerchantBanner';
import StatsCards from './components/StatsCards';
import QuickActions from './components/QuickActions';
import PurposeBuiltOperations from './components/PurposeBuiltOperations';
import RecentTransactions from './components/RecentTransactions';
import MoneyMovementChart from './components/MoneyMovementChart';
import SmartRouteBanner from './components/SmartRouteBanner';
import ModuleSearch from '../../components/shared/ModuleSearch';

const DashboardView = () => {
  return (
    <div className="max-w-[1400px] mx-auto pb-16">
    
     <ModuleSearch />
     <MerchantBanner/>

      <StatsCards />
      
      {/* Quick Actions Section */}
      <QuickActions />
      
      {/* Purpose Built Operations */}
      <PurposeBuiltOperations />

      {/* Bottom Grid: Transactions & Chart */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-6">
        <div className="xl:col-span-2">
          <RecentTransactions />
        </div>
        <div className="xl:col-span-1">
          <MoneyMovementChart />
        </div>
      </div>

      {/* Smart Route Banner */}
      <SmartRouteBanner />
    </div>
  );
};

export default DashboardView;