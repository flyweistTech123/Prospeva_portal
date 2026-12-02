import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // 👈 Import useNavigate
import MoveMoneyModal from './MoveMoneyModal';

const StatsCards = () => {
  const [isMoveMoneyOpen, setIsMoveMoneyOpen] = useState(false);
  const navigate = useNavigate(); // 👈 Initialize navigate

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mt-8">
        
        {/* Big Green Card */}
        <div className="col-span-1 lg:col-span-1 bg-[#109c48] rounded-2xl p-6 text-white shadow-sm flex flex-col justify-between min-h-[200px]">
          <div>
            <div className="flex justify-between items-start mb-4">
              <p className="text-xs font-bold tracking-wider uppercase opacity-90">Available across wallets</p>
              <div className="bg-white/20 p-2 rounded-lg">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
              </div>
            </div>
            <h2 className="text-4xl font-semibold mt-2">1,250.00 USD</h2>
            <p className="text-sm mt-1 opacity-80">84,500 LRD</p>
          </div>
          <div className="flex justify-between items-center mt-6 pt-4 border-t border-white/20 text-sm">
            <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-300"></span> Demo cleared balance</span>
            <button 
              onClick={() => setIsMoveMoneyOpen(true)}
              className="font-semibold cursor-pointer flex items-center gap-1 hover:opacity-80 transition-opacity"
            >
              Move money &rarr;
            </button>
          </div>
        </div>

        {/* 3 Small White Cards */}
        <div className="col-span-1 lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Received Today (Static) */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col justify-between">
            <div className="flex items-start gap-4 mb-4">
              <div className="p-2 bg-slate-50 rounded-lg text-slate-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
              </div>
              <p className="text-sm text-slate-500 font-medium">Received today</p>
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-2">325.00 USD</h3>
            <p className="text-sm font-medium text-green-600">+12.4% from last period</p>
          </div>

          {/* Card 2: Needs Attention (Clickable -> Approvals) */}
          <button 
            onClick={() => navigate('/approvals')} // 👈 Routes to Approvals
            className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col justify-between text-left hover:border-[#0a4bcc] hover:shadow-md transition-all group"
          >
            <div className="flex items-start gap-4 mb-4">
              <div className="p-2 bg-slate-50 rounded-lg text-slate-600 group-hover:bg-blue-50 group-hover:text-[#0a4bcc] transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <p className="text-sm text-slate-500 font-medium">Needs attention</p>
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-2">3 settlements</h3>
            <p className="text-sm font-medium text-[#0a4bcc] flex items-center gap-1">
              Review now <span aria-hidden="true">&rarr;</span>
            </p>
          </button>

          {/* Card 3: Customers (Clickable -> People) */}
          <button 
            onClick={() => navigate('/people')} // 👈 Routes to People & Accounts
            className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col justify-between text-left hover:border-[#0a4bcc] hover:shadow-md transition-all group"
          >
            <div className="flex items-start gap-4 mb-4">
              <div className="p-2 bg-slate-50 rounded-lg text-slate-600 group-hover:bg-blue-50 group-hover:text-[#0a4bcc] transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
              </div>
              <p className="text-sm text-slate-500 font-medium">Customers</p>
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-2">1,284 customers</h3>
            <p className="text-sm font-medium text-[#0a4bcc] flex items-center gap-1">
              Open directory <span aria-hidden="true">&rarr;</span>
            </p>
          </button>

        </div>
      </div>

      <MoveMoneyModal 
        isOpen={isMoveMoneyOpen} 
        onClose={() => setIsMoveMoneyOpen(false)} 
      />
    </>
  );
};

export default StatsCards;