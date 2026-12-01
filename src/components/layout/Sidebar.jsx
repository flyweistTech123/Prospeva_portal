import React from 'react';

const Sidebar = ({ isOpen, setIsOpen }) => {
  return (
    <>
      {/* MOBILE OVERLAY (Dark backdrop when menu is open) */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 md:hidden backdrop-blur-sm transition-opacity"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* SIDEBAR CONTAINER */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-[#0f2f6a] text-white flex flex-col h-full 
        transform transition-transform duration-300 ease-in-out shadow-2xl
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        md:relative md:translate-x-0 md:shadow-none
      `}>
        
        {/* Mobile Close Button */}
        <button 
          onClick={() => setIsOpen(false)}
          className="absolute top-5 right-4 p-2 text-white/50 hover:text-white md:hidden"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Logo area */}
        <div className="p-6 flex items-center gap-2">
          <div className="bg-white rounded-full p-1.5 flex items-center justify-center shadow-sm">
            <svg className="w-5 h-5 text-[#0f2f6a]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>
          <span className="text-xl font-bold tracking-tight">Prospeva</span>
          <span className="text-[9px] border border-white/30 px-2 py-0.5 rounded-full uppercase tracking-wider font-semibold">Business</span>
        </div>

        {/* Active Workspace Card */}
        <div className="mx-4 p-4 bg-[#1a3f7f] rounded-xl border border-white/10 shadow-inner">
          <p className="text-[10px] text-white/60 uppercase tracking-wider mb-2 font-semibold">Active workspace</p>
          <div className="flex items-center gap-3">
            <div className="bg-white/10 p-1.5 rounded-lg">
              <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate">Stop & Shop</p>
              <p className="text-[10px] text-white/50 truncate">MRC-LBR-2081</p>
            </div>
            <svg className="w-5 h-5 text-green-400/80 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 mt-6 px-3 space-y-1 overflow-y-auto custom-scrollbar">
          {/* Active Item */}
          <a href="#" className="flex items-center gap-3 px-4 py-2.5 bg-[#1a3f7f] text-white rounded-lg font-medium text-sm transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
            Overview
          </a>
          
          {/* Inactive Items */}
          <a href="#" className="flex items-center gap-3 px-4 py-2.5 text-white/70 hover:bg-white/5 hover:text-white rounded-lg font-medium text-sm transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
            Financial operations
          </a>
          
          <a href="#" className="flex items-center gap-3 px-4 py-2.5 text-white/70 hover:bg-white/5 hover:text-white rounded-lg font-medium text-sm transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>
            Payments & billing
          </a>
          
          <a href="#" className="flex items-center gap-3 px-4 py-2.5 text-white/70 hover:bg-white/5 hover:text-white rounded-lg font-medium text-sm transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm14 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" /></svg>
            PayLink & QR
          </a>
          
          <a href="#" className="flex items-center gap-3 px-4 py-2.5 text-white/70 hover:bg-white/5 hover:text-white rounded-lg font-medium text-sm transition-colors group">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
            Approvals
            <span className="ml-auto bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-full group-hover:bg-red-600 transition-colors">0</span>
          </a>
          
          <a href="#" className="flex items-center gap-3 px-4 py-2.5 text-white/70 hover:bg-white/5 hover:text-white rounded-lg font-medium text-sm transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
            People & accounts
          </a>
          
          {/* AI Section */}
          <div className="pt-4 mt-4 border-t border-white/10">
            <a href="#" className="flex items-center gap-3 px-4 py-2.5 bg-gradient-to-r from-[#5c35d9] to-[#7c3aed] text-white rounded-lg font-medium text-sm shadow-lg shadow-[#5c35d9]/20 hover:opacity-90 transition-opacity">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              ProspevaAI
            </a>
          </div>
        </nav>

        {/* Bottom Section */}
        <div className="p-4 mt-auto border-t border-white/10 bg-[#0c2657]">
          <p className="text-[10px] text-white/50 uppercase tracking-wider mb-2 font-semibold">Prospeva Demo</p>
          <p className="text-xs text-white/40">Saved requests · Local review history</p>
        </div>
      </div>
    </>
  );
};

export default Sidebar;