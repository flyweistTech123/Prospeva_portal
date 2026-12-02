import React, { useState, useRef, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom'; // 👈 Import useLocation
import toast from 'react-hot-toast';
import { logout, switchWorkspace } from '../../features/auth/authSlice';

const TopBar = ({ toggleMobileMenu }) => {
  const { user, activeWorkspace } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  // 👇 Get the current URL path
  const location = useLocation(); 

  // 👇 MAP ALL URL PATHS TO THEIR PAGE TITLES
  const getPageTitle = () => {
    const path = location.pathname;
    
    // Core Routes
    if (path === '/' || path === '/overview') return 'Overview';
    if (path === '/financial-operations') return 'Financial operations';
    if (path === '/payments-billing') return 'Payments & billing';
    if (path === '/paylink') return 'PayLink & QR';
    if (path === '/approvals') return 'Approvals';
    if (path === '/people') return 'People & accounts'; // 👈 THIS FIXES YOUR ISSUE
    if (path === '/connections') return 'Connections';

    // Extended Routes
    if (path === '/merchant-financing') return 'Merchant financing';
    if (path === '/organization-control') return 'Organization control';
    if (path === '/reconciliation') return 'Reconciliation';
    if (path === '/reports') return 'Reports';
    if (path === '/documents') return 'Documents';
    if (path === '/connectivity') return 'Connectivity & Sync';
    if (path === '/developer-api') return 'Developer & API';
    if (path === '/support') return 'Support';

    // Default fallback
    return 'Overview'; 
  };

  const userName = user?.name || 'Kelvin Fallah';
  const userEmail = user?.email || 'kelvin@prospeva.com';
  const currentRole = activeWorkspace || 'Merchant';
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

  const handleLogout = () => {
    dispatch(logout());
    toast.success('Logged out successfully');
    navigate('/login');
    setActiveDropdown(null);
  };

  const handleWorkspaceChange = (workspaceString) => {
    const parts = workspaceString.split('-');
    const role = parts.length > 1 ? parts[1].trim() : workspaceString;
    dispatch(switchWorkspace(role));
    toast.success(`Switched to ${role} workspace`);
    setActiveDropdown(null);
  };

  const workspaces = [
    'Stop & Shop - Merchant',
    'Unity Bank - Lender',
    'Maria Medical Center - Hospital',
    'Divine Academy - School',
    'Forward Together Susu - Susu Group',
    'Prospeva Agent - Sinkor - Prospeva Agent',
    'Grace Community Church - Church',
    'Fallah Properties - Landlord'
  ];

  const notifications = [
    { title: 'New settlement ready', time: '10 mins ago', unread: true },
    { title: 'Approval required for transfer', time: '2 hours ago', unread: true },
    { title: 'Monthly statement generated', time: '1 day ago', unread: false },
  ];

  return (
    <header 
      ref={topBarRef} 
      className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-8 shrink-0 relative z-50"
    >
      {/* LEFT SIDE: Mobile Menu & Dynamic Title */}
      <div className="flex items-center gap-3 md:gap-4">
        <button 
          onClick={toggleMobileMenu}
          className="p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-lg md:hidden transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <div>
          <p className="text-[10px] md:text-xs font-bold text-green-600 uppercase tracking-widest mb-0.5 md:mb-1">
            Good morning
          </p>
          {/* 👇 The title is dynamic based on the URL 👇 */}
          <h1 className="text-xl md:text-3xl font-normal text-slate-800">
            {getPageTitle()}
          </h1>
        </div>
      </div>

      {/* RIGHT SIDE: Actions */}
      <div className="flex items-center gap-2 md:gap-3">
        
        {/* Prototype Mode Badge */}
        <div className="hidden xl:flex items-center gap-2 bg-[#fffbeb] text-[#b45309] px-3 py-1.5 rounded-full border border-[#fef3c7] text-xs font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-[#d97706]"></span>
          Prototype mode
        </div>

        {/* Workspace Dropdown */}
        <div className="relative">
          <button 
            onClick={() => toggleDropdown('workspace')}
            className="flex items-center gap-2 bg-[#0a4bcc] hover:bg-[#083da8] text-white px-3 md:px-4 py-2 rounded-lg text-xs md:text-sm font-medium transition-colors"
          >
            <span className="max-w-[120px] md:max-w-none truncate">
              Stop & Shop - {currentRole}
            </span>
            <svg 
              className={`w-4 h-4 opacity-70 transition-transform duration-200 ${activeDropdown === 'workspace' ? 'rotate-180' : ''}`} 
              fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {activeDropdown === 'workspace' && (
            <div className="absolute right-0 mt-2 w-64 md:w-72 bg-white border border-slate-200 rounded-lg shadow-xl py-1 max-h-[60vh] overflow-y-auto">
              {workspaces.map((ws, index) => (
                <button
                  key={index}
                  onClick={() => handleWorkspaceChange(ws)}
                  className="w-full text-left px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 truncate transition-colors"
                >
                  {ws}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Notifications Dropdown */}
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
            <div className="absolute right-0 mt-2 w-72 md:w-80 bg-white border border-slate-200 rounded-lg shadow-xl overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                <span className="font-semibold text-slate-800">Notifications</span>
                <button className="text-xs text-[#0a4bcc] hover:underline font-medium">Mark all as read</button>
              </div>
              <div className="max-h-64 overflow-y-auto">
                {notifications.map((notif, index) => (
                  <div key={index} className="px-4 py-3 border-b border-slate-50 hover:bg-slate-50 cursor-pointer flex gap-3 transition-colors">
                    <div className={`w-2 h-2 mt-1.5 rounded-full shrink-0 ${notif.unread ? 'bg-[#0a4bcc]' : 'bg-transparent'}`}></div>
                    <div>
                      <p className={`text-sm ${notif.unread ? 'font-semibold text-slate-800' : 'text-slate-600'}`}>{notif.title}</p>
                      <p className="text-xs text-slate-400 mt-1">{notif.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-2 border-t border-slate-100 text-center bg-slate-50">
                <button className="text-sm text-[#0a4bcc] font-medium hover:underline w-full py-1">View all notifications</button>
              </div>
            </div>
          )}
        </div>

        {/* Profile Dropdown */}
        <div className="relative">
          <button 
            onClick={() => toggleDropdown('profile')}
            className={`flex items-center gap-2 md:gap-3 border pl-1.5 pr-2 md:pr-4 py-1.5 rounded-lg transition-colors ${activeDropdown === 'profile' ? 'bg-slate-50 border-slate-300' : 'bg-white hover:bg-slate-50 border-slate-200'}`}
          >
            <div className="w-8 h-8 bg-[#0a4bcc] text-white rounded-md flex items-center justify-center text-xs font-bold shrink-0">
              {initials}
            </div>
            <span className="hidden md:block text-sm font-semibold text-slate-700">{userName}</span>
          </button>

          {activeDropdown === 'profile' && (
            <div className="absolute right-0 mt-2 w-56 md:w-64 bg-white border border-slate-200 rounded-lg shadow-xl py-1">
              <div className="px-4 py-3 border-b border-slate-100 mb-1">
                <p className="text-sm font-semibold text-slate-800 truncate">{userName}</p>
                <p className="text-xs text-slate-500 truncate">{userEmail}</p>
              </div>

              <button className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2 transition-colors">
                <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                My Profile
              </button>
              
              <button className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2 transition-colors">
                <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Account Settings
              </button>

              <div className="border-t border-slate-100 mt-1 pt-1">
                <button 
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2 font-medium transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  Sign out
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </header>
  );
};

export default TopBar;