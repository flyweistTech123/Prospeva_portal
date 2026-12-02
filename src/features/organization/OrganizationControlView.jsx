import React, { useState } from 'react';
import ModuleSearch from '../../components/shared/ModuleSearch';

const OrganizationControlView = () => {
  const [activeTab, setActiveTab] = useState('Staff');

  return (
    <div className="max-w-[1400px] mx-auto pb-16">
      <ModuleSearch />

      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Organization Control Center</p>
          <h1 className="text-3xl font-normal text-slate-800 mb-2">People, permissions and operating rules</h1>
          <p className="text-sm text-slate-500 max-w-2xl">
            Manage Stop & Shop without mixing organization access with a personal profile.
          </p>
        </div>
        <button className="flex items-center gap-2 bg-[#0a4bcc] hover:bg-[#083da8] text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors shrink-0 shadow-sm">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
          Add staff member
        </button>
      </div>

      {/* Top Role Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {[
          { role: 'CEO', title: 'Chief Executive Officer', desc: 'Full organization oversight' },
          { role: 'GM', title: 'General Manager', desc: 'People, operating policy and delegated approvals' },
          { role: 'OM', title: 'Operations Manager', desc: 'Day-to-day staffing and responsibility assignments' },
        ].map((item, i) => (
          <div key={i} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#0f2f6a] text-white rounded-xl flex items-center justify-center font-bold text-sm shrink-0">
                {item.role}
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800">{item.title}</p>
                <p className="text-xs text-slate-500 mt-1 max-w-[180px]">{item.desc}</p>
              </div>
            </div>
            <svg className="w-5 h-5 text-green-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          </div>
        ))}
      </div>

      {/* Action Buttons Row */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
        {[
          { title: 'Add & onboard', icon: 'M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z' },
          { title: 'Assign responsibility', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01' },
          { title: 'Promote or transfer', icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6' },
          { title: 'Temporary delegation', icon: 'M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z' },
          { title: 'Suspend or offboard', icon: 'M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1' },
        ].map((action, i) => (
          <button key={i} className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col items-start gap-3 hover:border-[#0a4bcc] hover:shadow-md transition-all group text-left">
            <svg className="w-5 h-5 text-[#0a4bcc]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={action.icon} /></svg>
            <span className="text-xs font-semibold text-slate-700">{action.title}</span>
          </button>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex overflow-x-auto bg-white border border-slate-200 rounded-xl p-1 mb-6 shadow-sm hide-scrollbar">
        {['Staff', 'Roles & limits', 'Locations', 'Sessions'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-2.5 text-sm font-medium rounded-lg whitespace-nowrap transition-colors ${
              activeTab === tab 
                ? 'bg-slate-100 text-slate-800' 
                : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Main Content Card */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Authorized Users</p>
            <h2 className="text-xl font-normal text-slate-800">Staff access</h2>
          </div>
          <a href="#" className="text-sm text-[#0a4bcc] font-medium hover:underline">Invite staff</a>
        </div>

        <div className="divide-y divide-slate-100">
          {[
            { initials: 'KE', name: 'Kelvin Fallah', role: 'Chief Executive Officer · MFA verified', status: 'Active', color: 'bg-green-50 text-green-700' },
            { initials: 'MA', name: 'Martha K.', role: 'General Manager · MFA verified', status: 'Active', color: 'bg-green-50 text-green-700' },
            { initials: 'JA', name: 'James Doe', role: 'Operations Manager · MFA verified', status: 'Active', color: 'bg-green-50 text-green-700' },
            { initials: 'HA', name: 'Hawa S.', role: 'Viewer · MFA required', status: 'Suspended', color: 'bg-red-50 text-red-700' },
          ].map((staff, i) => (
            <div key={i} className="flex items-center justify-between py-4 hover:bg-slate-50 transition-colors cursor-pointer group px-2 rounded-lg">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-blue-50 text-[#0a4bcc] rounded-lg flex items-center justify-center text-xs font-bold shrink-0">
                  {staff.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">{staff.name}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{staff.role}</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <span className={`px-3 py-1 text-[11px] font-bold rounded-full ${staff.color} w-24 text-center`}>
                  {staff.status}
                </span>
                <svg className="w-4 h-4 text-slate-300 group-hover:text-[#0a4bcc] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OrganizationControlView;