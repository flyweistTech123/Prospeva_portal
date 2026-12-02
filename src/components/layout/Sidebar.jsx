import React from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, NavLink } from 'react-router-dom';
import toast from 'react-hot-toast';
import { logout } from '../../features/auth/authSlice';

const Sidebar = ({ isOpen, setIsOpen, isCollapsed }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const navItems = [
    { name: 'Overview', path: '/overview', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
    { name: 'Financial operations', path: '/financial-operations', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' },
    { name: 'Payments & billing', path: '/payments-billing', icon: 'M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4' },
    { name: 'PayLink & QR', path: '/paylink', icon: 'M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm14 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z' },
    { name: 'Approvals', path: '/approvals', badge: '0', icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z' },
    { name: 'People & accounts', path: '/people', icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z' },
    { name: 'Connections', path: '/connections', icon: 'M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1' },
    { name: 'Merchant financing', path: '/merchant-financing', icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
    { name: 'Organization control', path: '/organization-control', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z' },
    { name: 'Reconciliation', path: '/reconciliation', icon: 'M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z' },
    { name: 'Reports', path: '/reports', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
    { name: 'Documents', path: '/documents', icon: 'M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z' },
    { name: 'Connectivity & Sync', path: '/connectivity', icon: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15' },
    { name: 'Developer & API', path: '/developer-api', icon: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4' },
    { name: 'Support', path: '/support', icon: 'M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z' },
  ];

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 bg-black/60 z-40 md:hidden backdrop-blur-sm transition-opacity" onClick={() => setIsOpen(false)} />
      )}

      <div 
        className={`
          fixed inset-y-0 left-0 z-50 text-white flex flex-col h-full 
          transform transition-all duration-300 ease-in-out shadow-2xl
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
          md:relative md:translate-x-0 md:shadow-none
          ${isCollapsed ? 'md:w-20' : 'md:w-64'} w-64
        `}
        style={{ background: "radial-gradient(circle at 85% 15%, #114cb3 0, transparent 33%), linear-gradient(145deg, #071b48, #264780 62%, #1765dd)" }}
      >
        <button onClick={() => setIsOpen(false)} className="absolute top-5 right-4 p-2 text-white/50 hover:text-white md:hidden z-50">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>

        {/* Logo */}
        <div className={`px-5 py-6 flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
           {!isCollapsed && <img src="/logo.png" alt="prospevalogo" className="w-auto h-10 transition-opacity duration-300"/>}
           {isCollapsed && <div className="w-8 h-8 bg-[#0a4bcc] rounded flex items-center justify-center font-bold text-white shrink-0">P</div>}
          {!isCollapsed && <span className="text-[9px] font-bold border border-white/30 text-white/90 px-2 py-1 rounded-full uppercase tracking-widest whitespace-nowrap">Business</span>}
        </div>

        {/* Workspace Card */}
        <div className={`mx-3 rounded-xl border border-white/10 shadow-inner mt-2 bg-white/5 backdrop-blur-sm transition-all duration-300 ${isCollapsed ? 'p-2 flex justify-center' : 'p-4'}`}>
          {isCollapsed ? (
            <div className="bg-white/10 p-2 rounded-lg">
              <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
            </div>
          ) : (
            <>
              <p className="text-[10px] text-white/60 uppercase tracking-wider mb-2 font-semibold">Active workspace</p>
              <div className="flex items-center gap-3">
                <div className="bg-white/10 p-1.5 rounded-lg shrink-0">
                  <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate">Stop & Shop</p>
                  <p className="text-[10px] text-white/50 truncate">MRC-LBR-2081</p>
                </div>
                <svg className="w-5 h-5 text-green-400/80 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
            </>
          )}
        </div>

        {/* Nav Menu */}
        <nav className="flex-1 mt-6 px-3 space-y-1 overflow-y-auto custom-scrollbar">
          {navItems.map((item) => (
            <NavLink 
              key={item.name}
              to={item.path}
              title={isCollapsed ? item.name : undefined}
              className={({ isActive }) => `flex items-center rounded-lg font-medium text-sm transition-colors ${
                isCollapsed ? 'justify-center px-2 py-3' : 'gap-3 px-4 py-2.5'
              } ${
                isActive ? 'bg-white/10 text-white border-l-4 border-green-500' : 'text-white/70 hover:bg-white/5 hover:text-white border-l-4 border-transparent'
              }`}
            >
              <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon} /></svg>
              {!isCollapsed && <span className="truncate">{item.name}</span>}
              {!isCollapsed && item.badge && <span className="ml-auto bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-full">{item.badge}</span>}
              {isCollapsed && item.badge && item.badge !== '0' && <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-[#0f2f6a]"></span>}
            </NavLink>
          ))}
          
          <div className="pt-4 mt-4 border-t border-white/10 pb-4">
            <NavLink 
              to="/prospeva-ai"
              title={isCollapsed ? 'ProspevaAI' : undefined}
              className={({ isActive }) => `flex items-center rounded-lg font-medium text-sm transition-all duration-200 shadow-lg ${
                isCollapsed ? 'justify-center p-3' : 'gap-3 px-4 py-2.5'
              } ${
                isActive ? 'bg-gradient-to-r from-[#5c35d9] to-[#7c3aed] text-white ring-2 ring-purple-400' : 'bg-gradient-to-r from-[#5c35d9] to-[#7c3aed] text-white hover:opacity-90'
              }`}
            >
              <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              {!isCollapsed && <span className="truncate">ProspevaAI</span>}
            </NavLink>
          </div>
        </nav>

        {/* Bottom */}
        <div className="p-3 mt-auto border-t border-white/10 bg-black/20 flex flex-col gap-2">
          {!isCollapsed && (
            <div className="mb-2">
              <p className="text-[10px] text-white/50 uppercase tracking-wider mb-1 font-semibold">Prospeva Demo</p>
              <p className="text-xs text-white/40">Saved requests · Local review history</p>
            </div>
          )}
          <button 
            onClick={handleLogout}
            title={isCollapsed ? "Sign out" : undefined}
            className={`flex items-center justify-center gap-2 w-full py-2 bg-white/5 hover:bg-red-500/10 text-white/70 hover:text-red-400 border border-white/10 hover:border-red-500/30 rounded-lg text-sm font-medium transition-all duration-200 ${isCollapsed ? 'px-2' : 'px-4'}`}
          >
            <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
            {!isCollapsed && <span>Sign out</span>}
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;