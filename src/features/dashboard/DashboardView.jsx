import React from 'react';
import WelcomeHeader from './components/WelcomeHeader';
import ModuleSearch from './components/ModuleSearch';
import MerchantBanner from './components/MerchantBanner';
import StatsCards from './components/StatsCards';

const DashboardView = () => {
  return (
    <div className="max-w-6xl mx-auto pb-16">
     
      <ModuleSearch />
     
      <StatsCards />
    </div>
  );
};

export default DashboardView;