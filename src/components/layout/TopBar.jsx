import React, { useState, useRef, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import { logout, switchWorkspace } from '../../features/auth/authSlice';
import {
  fetchNotificationPreferences,
  fetchNotifications,
  markAllNotificationsRead,
  markNotificationRead,
  updateNotificationPreferences,
} from '../../features/notifications/notificationsService';

const TopBar = ({ toggleMobileMenu, toggleSidebar, isSidebarCollapsed }) => {
  const { user, activeWorkspace } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation(); 

  const getPageTitle = () => {
    const path = location.pathname;
    if (path === '/' || path === '/overview') return 'Overview';
    if (path === '/financial-operations') return 'Financial operations';
    if (path === '/payments-billing') return 'Payments & billing';
    if (path === '/paylink') return 'PayLink & QR';
    if (path === '/approvals') return 'Approvals';
    if (path === '/people') return 'People & accounts'; 
    if (path === '/connections') return 'Connections';
    if (path === '/merchant-financing') return 'Merchant financing';
    if (path === '/organization-control') return 'Organization control';
    if (path === '/reconciliation') return 'Reconciliation';
    if (path === '/reports') return 'Reports';
    if (path === '/documents') return 'Documents';
    if (path === '/connectivity') return 'Connectivity & Sync';
    if (path === '/developer-api') return 'Developer & API';
    if (path === '/support') return 'Support';
    if (path === '/prospeva-ai') return 'ProspevaAI';
    return 'Overview'; 
  };

  const userName = user?.name || 'Kelvin Fallah';
  const userEmail = user?.email || 'kelvin@prospeva.com';
  const currentRole = activeWorkspace || 'Merchant';
  const initials = userName.split(' ').map((n) => n[0]).join('').toUpperCase().substring(0, 2);

  const [activeDropdown, setActiveDropdown] = useState(null); 
  const topBarRef = useRef(null);
  const [notifications, setNotifications] = useState([]);
  const [notificationsLoading, setNotificationsLoading] = useState(false);
  const [notificationError, setNotificationError] = useState("");
  const [updatingNotificationId, setUpdatingNotificationId] = useState(null);
  const [showNotificationPreferences, setShowNotificationPreferences] = useState(false);
  const [notificationPreferences, setNotificationPreferences] = useState(null);
  const [notificationPreferencesDraft, setNotificationPreferencesDraft] = useState(null);
  const [preferencesLoading, setPreferencesLoading] = useState(false);
  const [preferencesSaving, setPreferencesSaving] = useState(false);
  const [preferencesError, setPreferencesError] = useState("");

  const loadNotifications = async () => {
    setNotificationsLoading(true);
    setNotificationError("");
    try {
      setNotifications(await fetchNotifications());
    } catch (error) {
      setNotificationError(error.message || "Unable to load notifications.");
    } finally {
      setNotificationsLoading(false);
    }
  };

  const loadNotificationPreferences = async () => {
    setPreferencesLoading(true);
    setPreferencesError("");
    try {
      const preferences = await fetchNotificationPreferences();
      setNotificationPreferences(preferences);
      setNotificationPreferencesDraft(preferences);
    } catch (error) {
      setPreferencesError(error.message || "Unable to load delivery preferences.");
    } finally {
      setPreferencesLoading(false);
    }
  };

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
    const opening = activeDropdown !== name;
    setActiveDropdown(opening ? name : null);
    if (opening && name === "notifications") {
      void loadNotifications();
    }
  };

  const openNotificationPreferences = () => {
    setShowNotificationPreferences(true);
    void loadNotificationPreferences();
  };

  const handleMarkNotificationRead = async (id) => {
    setUpdatingNotificationId(id);
    setNotificationError("");
    try {
      const updatedNotification = await markNotificationRead(id);
      setNotifications((current) =>
        current.map((notification) =>
          notification._id === id ? updatedNotification : notification,
        ),
      );
    } catch (error) {
      setNotificationError(error.message || "Unable to mark notification as read.");
    } finally {
      setUpdatingNotificationId(null);
    }
  };

  const handleMarkAllNotificationsRead = async () => {
    setUpdatingNotificationId("all");
    setNotificationError("");
    try {
      await markAllNotificationsRead();
      setNotifications((current) =>
        current.map((notification) => ({ ...notification, isSent: true })),
      );
    } catch (error) {
      setNotificationError(error.message || "Unable to mark all notifications as read.");
    } finally {
      setUpdatingNotificationId(null);
    }
  };

  const handleSaveNotificationPreferences = async () => {
    setPreferencesSaving(true);
    setPreferencesError("");
    try {
      const updatedPreferences = await updateNotificationPreferences(notificationPreferencesDraft);
      setNotificationPreferences(updatedPreferences);
      setNotificationPreferencesDraft(updatedPreferences);
      toast.success("Delivery preferences updated.");
    } catch (error) {
      setPreferencesError(error.message || "Unable to update delivery preferences.");
    } finally {
      setPreferencesSaving(false);
    }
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

  const workspaces = ['Stop & Shop - Merchant', 'Unity Bank - Lender', 'Maria Medical Center - Hospital', 'Divine Academy - School', 'Forward Together Susu - Susu Group', 'Prospeva Agent - Sinkor - Prospeva Agent', 'Grace Community Church - Church', 'Fallah Properties - Landlord'];
  const unreadNotificationCount = notifications.filter((notification) => !notification.isSent).length;
  const formatNotificationDate = (date) => {
    const parsedDate = new Date(date);
    return Number.isNaN(parsedDate.getTime())
      ? ""
      : parsedDate.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
  };

  return (
    <header 
      ref={topBarRef} 
      className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-8 shrink-0 relative z-50"
    >
      {/* LEFT: Toggle Buttons & Title */}
      <div className="flex items-center gap-2 md:gap-4">
        
        {/* Mobile Hamburger */}
        <button onClick={toggleMobileMenu} className="p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-lg md:hidden transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
        </button>

        {/* 👇 Desktop Sidebar Toggle 👇 */}
        <button 
          onClick={toggleSidebar}
          className="hidden md:flex p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors items-center justify-center"
          title={isSidebarCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        >
          <svg className={`w-5 h-5 transition-transform duration-300 ${isSidebarCollapsed ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7" />
          </svg>
        </button>

        <div>
          <p className="text-[10px] md:text-xs font-bold text-green-600 uppercase tracking-widest mb-0.5 md:mb-1">Good morning</p>
          <h1 className="text-xl md:text-3xl font-normal text-slate-800">{getPageTitle()}</h1>
        </div>
      </div>

      {/* RIGHT: Actions */}
      <div className="flex items-center gap-2 md:gap-3">
        
        {/* Workspace Dropdown */}
        <div className="relative">
          <button onClick={() => toggleDropdown('workspace')} className="flex items-center gap-2 bg-[#0a4bcc] hover:bg-[#083da8] text-white px-3 md:px-4 py-2 rounded-lg text-xs md:text-sm font-medium transition-colors">
            <span className="max-w-[120px] md:max-w-none truncate">Stop & Shop - {currentRole}</span>
            <svg className={`w-4 h-4 opacity-70 transition-transform duration-200 ${activeDropdown === 'workspace' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
          </button>
          {activeDropdown === 'workspace' && (
            <div className="absolute right-0 mt-2 w-64 md:w-72 bg-white border border-slate-200 rounded-lg shadow-xl py-1 max-h-[60vh] overflow-y-auto">
              {workspaces.map((ws, index) => (
                <button key={index} onClick={() => handleWorkspaceChange(ws)} className="w-full text-left px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 truncate transition-colors">{ws}</button>
              ))}
            </div>
          )}
        </div>

        {/* Notifications */}
        <div className="relative">
          <button onClick={() => toggleDropdown('notifications')} className={`p-2 rounded-lg transition-colors relative ${activeDropdown === 'notifications' ? 'bg-slate-100 text-[#0a4bcc]' : 'text-slate-500 hover:bg-slate-100'}`}>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
            {unreadNotificationCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-4 h-4 px-1 bg-red-500 text-white text-[10px] font-bold rounded-full border-2 border-white flex items-center justify-center">
                {unreadNotificationCount > 99 ? "99+" : unreadNotificationCount}
              </span>
            )}
          </button>
          {activeDropdown === 'notifications' && (
            <div className="absolute right-0 mt-2 w-80 md:w-96 bg-white border border-slate-200 rounded-lg shadow-xl overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                <span className="font-semibold text-slate-800">
                  {showNotificationPreferences ? "Delivery preferences" : "Notifications"}
                </span>
                {showNotificationPreferences ? (
                  <button
                    onClick={() => setShowNotificationPreferences(false)}
                    className="text-xs text-[#0a4bcc] hover:underline font-medium"
                  >
                    Back
                  </button>
                ) : (
                  <button
                    onClick={handleMarkAllNotificationsRead}
                    disabled={unreadNotificationCount === 0 || updatingNotificationId !== null}
                    className="text-xs text-[#0a4bcc] hover:underline font-medium disabled:opacity-50 disabled:no-underline"
                  >
                    {updatingNotificationId === "all" ? "Marking..." : "Mark all as read"}
                  </button>
                )}
              </div>
              {showNotificationPreferences ? (
                <div className="p-4">
                  {preferencesError && <p role="alert" className="text-sm text-red-600 mb-3">{preferencesError}</p>}
                  {preferencesLoading || !notificationPreferencesDraft ? (
                    <p className="text-sm text-slate-500">Loading preferences...</p>
                  ) : (
                    <>
                      <div className="space-y-3">
                        {["sms", "email", "push", "inApp"].map((channel) => (
                          <label key={channel} className="flex items-center justify-between text-sm text-slate-700 capitalize">
                            {channel === "inApp" ? "In-app" : channel}
                            <input
                              type="checkbox"
                              checked={Boolean(notificationPreferencesDraft[channel])}
                              onChange={(event) => setNotificationPreferencesDraft((current) => ({
                                ...current,
                                [channel]: event.target.checked,
                              }))}
                              disabled={preferencesSaving}
                              className="h-4 w-4 accent-[#0a4bcc]"
                            />
                          </label>
                        ))}
                      </div>
                      <button
                        onClick={handleSaveNotificationPreferences}
                        disabled={preferencesSaving || JSON.stringify(notificationPreferencesDraft) === JSON.stringify(notificationPreferences)}
                        className="mt-4 w-full px-3 py-2 bg-[#0a4bcc] text-white rounded-lg text-sm font-medium hover:bg-[#083da8] disabled:opacity-50"
                      >
                        {preferencesSaving ? "Saving..." : "Save preferences"}
                      </button>
                    </>
                  )}
                </div>
              ) : (
                <>
                  {notificationError && <p role="alert" className="px-4 py-2 text-sm text-red-600">{notificationError}</p>}
                  <div className="max-h-72 overflow-y-auto">
                    {notificationsLoading ? (
                      <p className="px-4 py-6 text-center text-sm text-slate-500">Loading notifications...</p>
                    ) : notifications.length === 0 ? (
                      <p className="px-4 py-6 text-center text-sm text-slate-500">No notifications.</p>
                    ) : notifications.map((notification) => {
                      const isUnread = !notification.isSent;
                      return (
                        <button
                          key={notification._id}
                          onClick={() => isUnread && handleMarkNotificationRead(notification._id)}
                          disabled={!isUnread || updatingNotificationId !== null}
                          className="w-full text-left px-4 py-3 border-b border-slate-50 hover:bg-slate-50 flex gap-3 transition-colors disabled:cursor-default"
                        >
                          <span className={`w-2 h-2 mt-1.5 rounded-full shrink-0 ${isUnread ? "bg-[#0a4bcc]" : "bg-transparent"}`} />
                          <span className="min-w-0">
                            <span className={`block text-sm ${isUnread ? "font-semibold text-slate-800" : "text-slate-600"}`}>{notification.title}</span>
                            <span className="block text-xs text-slate-500 mt-1">{notification.body}</span>
                            <span className="block text-xs text-slate-400 mt-1">{formatNotificationDate(notification.createdAt)}</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="p-2 border-t border-slate-100 text-center bg-slate-50">
                    <button
                      onClick={openNotificationPreferences}
                      className="text-sm text-[#0a4bcc] font-medium hover:underline w-full py-1"
                    >
                      Delivery preferences
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        {/* Profile Dropdown */}
        <div className="relative">
          <button onClick={() => toggleDropdown('profile')} className={`flex items-center gap-2 md:gap-3 border pl-1.5 pr-2 md:pr-4 py-1.5 rounded-lg transition-colors ${activeDropdown === 'profile' ? 'bg-slate-50 border-slate-300' : 'bg-white hover:bg-slate-50 border-slate-200'}`}>
            <div className="w-8 h-8 bg-[#0a4bcc] text-white rounded-md flex items-center justify-center text-xs font-bold shrink-0">{initials}</div>
            <span className="hidden md:block text-sm font-semibold text-slate-700">{userName}</span>
          </button>
          {activeDropdown === 'profile' && (
            <div className="absolute right-0 mt-2 w-56 md:w-64 bg-white border border-slate-200 rounded-lg shadow-xl py-1">
              <div className="px-4 py-3 border-b border-slate-100 mb-1">
                <p className="text-sm font-semibold text-slate-800 truncate">{userName}</p><p className="text-xs text-slate-500 truncate">{userEmail}</p>
              </div>
              <button className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2 transition-colors"><svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>My Profile</button>
              <button className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2 transition-colors"><svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>Account Settings</button>
             
            </div>
          )}
        </div>

      </div>
    </header>
  );
};

export default TopBar;