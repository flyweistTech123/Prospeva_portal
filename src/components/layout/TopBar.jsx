// src/components/layout/TopBar.jsx
import React, { useState, useRef, useEffect } from 'react';
import { useSelector } from 'react-redux';

const TopBar = ({ toggleMobileMenu }) => {
  const { user } = useSelector((state) => state.auth);
  const userName = user?.name || 'Kelvin Fallah';
  const initials = userName.split(' ').map((n) => n[0]).join('').toUpperCase().substring(0, 2);

  const [activeDropdown, setActiveDropdown] = useState(null); 
  const topBarRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (topBarRef.current && !topBarRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleDropdown = (name) => {
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  const workspaces = ['Stop & Shop - Merchant', 'Unity Bank - Lender', 'Maria Medical Center - Hospital'];
  const notifications = [{ title: 'New settlement ready', time: '10 mins ago', unread: true }];

  return (
    <header 
      ref={topBarRef} 
      className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-8 shrink-0 relative z-50"
    >
      {/* MOBILE HAMBURGER & GREETING */}
      <div className="flex items-center gap-3 md:gap-4">
        {/* Hamburger Button (Hidden on Desktop) */}
        <button 
          onClick={toggleMobileMenu}
          className="p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-lg md:hidden"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <div>
          <p className="text-[10px] md:text-xs font-bold text-green-600 uppercase tracking-widest mb-0.5 md:mb-1">Good morning</p>
          <h1 className="text-xl md:text-3xl font-normal text-slate-800">Overview</h1>
        </div>
      </div>

      {/* RIGHT SIDE: Actions */}
      <div className="flex items-center gap-2 md:gap-4">
        
        {/* Prototype Mode Badge (Hidden on mobile to save space) */}
        <div className="hidden lg:flex items-center gap-2 bg-[#fffbeb] text-[#b45309] px-3 py-1.5 rounded-full border border-[#fef3c7] text-xs font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-[#d97706]"></span>
          Prototype mode
        </div>

        {/* Workspace Dropdown */}
        <div className="relative">
          <button 
            onClick={() => toggleDropdown('workspace')}
            className="flex items-center gap-2 bg-[#0a4bcc] hover:bg-[#083da8] text-white px-3 md:px-4 py-2 rounded-lg text-xs md:text-sm font-medium transition-colors"
          >
            {/* Truncate text on mobile */}
            <span className="max-w-[100px] md:max-w-none truncate">Stop & Shop - Merchant</span>
            <svg className={`w-4 h-4 opacity-70 transition-transform duration-200 ${activeDropdown === 'workspace' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {activeDropdown === 'workspace' && (
            /* Fixed width on mobile so it doesn't overflow */
            <div className="absolute right-0 mt-2 w-64 md:w-72 bg-white border border-slate-200 rounded-lg shadow-xl py-1 max-h-[60vh] overflow-y-auto">
              {workspaces.map((ws, i) => (
                <button key={i} onClick={() => setActiveDropdown(null)} className="w-full text-left px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 truncate">
                  {ws}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Notifications */}
        <div className="relative">
          <button 
            onClick={() => toggleDropdown('notifications')}
            className={`p-2 rounded-lg transition-colors relative ${activeDropdown === 'notifications' ? 'bg-slate-100 text-[#0a4bcc]' : 'text-slate-500 hover:bg-slate-100'}`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          </button>

          {activeDropdown === 'notifications' && (
             /* Fixed width on mobile to prevent horizontal scrolling */
            <div className="absolute right-0 mt-2 w-72 md:w-80 bg-white border border-slate-200 rounded-lg shadow-xl overflow-hidden">
               <div className="px-4 py-3 border-b border-slate-100 bg-slate-50 font-semibold text-sm text-slate-800">Notifications</div>
               <div className="max-h-64 overflow-y-auto">
                  {notifications.map((n, i) => (
                    <div key={i} className="px-4 py-3 border-b border-slate-50 hover:bg-slate-50 cursor-pointer flex gap-3">
                      <div className={`w-2 h-2 mt-1.5 rounded-full shrink-0 ${n.unread ? 'bg-[#0a4bcc]' : 'bg-transparent'}`}></div>
                      <div>
                        <p className="text-sm font-semibold text-slate-800">{n.title}</p>
                        <p className="text-xs text-slate-400 mt-1">{n.time}</p>
                      </div>
                    </div>
                  ))}
               </div>
            </div>
          )}
        </div>

        {/* Profile */}
        <div className="relative">
          <button 
            onClick={() => toggleDropdown('profile')}
            className={`flex items-center gap-2 md:gap-3 border pl-1.5 pr-2 md:pr-4 py-1.5 rounded-lg transition-colors ${activeDropdown === 'profile' ? 'bg-slate-50 border-slate-300' : 'bg-white hover:bg-slate-50 border-slate-200'}`}
          >
            <div className="w-8 h-8 bg-[#0a4bcc] text-white rounded-md flex items-center justify-center text-xs font-bold shrink-0">
              {initials}
            </div>
            {/* Hide name on mobile */}
            <span className="hidden md:block text-sm font-semibold text-slate-700">{userName}</span>
          </button>

          {activeDropdown === 'profile' && (
            <div className="absolute right-0 mt-2 w-56 md:w-64 bg-white border border-slate-200 rounded-lg shadow-xl py-1">
              <div className="px-4 py-3 border-b border-slate-100 mb-1">
                <p className="text-sm font-semibold text-slate-800 truncate">{userName}</p>
                <p className="text-xs text-slate-500 truncate">{user?.email || 'kelvin@prospeva.com'}</p>
              </div>
              <button className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">My Profile</button>
              <button className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">Account Settings</button>
              <div className="border-t border-slate-100 mt-1 pt-1">
                <button className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 font-medium">Sign out</button>
              </div>
            </div>
          )}
        </div>

      </div>
    </header>
  );
};

export default TopBar;