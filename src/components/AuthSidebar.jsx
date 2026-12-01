import React from 'react';

const AuthSidebar = () => {
  return (
    <div className="hidden lg:flex flex-col justify-between w-1/2 bg-[#0a4bcc] text-white p-12 lg:p-20">
      
      {/* Top Logo Area */}
      <div>
        <div className="flex items-center gap-2 mb-24">
          <div className="bg-white rounded-full p-1.5 flex items-center justify-center">
            {/* Simple SVG placeholder for the logo icon */}
            <svg className="w-6 h-6 text-[#0a4bcc]" fill="currentColor" viewBox="0 0 24 24">
               <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
            </svg>
          </div>
          <span className="text-2xl font-bold tracking-tight">Prospeva</span>
          <span className="text-[10px] font-bold uppercase tracking-widest border border-white/30 rounded-full px-2 py-0.5 ml-2">Business</span>
        </div>

        {/* Main Text */}
        <p className="text-[#6ee7b7] text-sm font-bold tracking-widest uppercase mb-4">
          One Prospeva ID
        </p>
        <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
          Move money.<br />Run your organization.
        </h1>
        <p className="text-lg text-white/80 max-w-md mb-12">
          Access the same approved organization profile from the Prospeva mobile app or this business portal.
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-12">
          {['Merchant', 'Lender', 'Hospital', 'School', 'Susu Group', 'Prospeva Agent', 'Church', 'Landlord'].map((tag) => (
            <span key={tag} className="border border-white/20 rounded-full px-4 py-1.5 text-sm text-white/90">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Features Area */}
      <div className="flex items-start gap-3 mt-auto pt-8 border-t border-white/10">
        <svg className="w-6 h-6 text-[#6ee7b7] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
        <div>
          <p className="font-semibold">Built for financial operations</p>
          <p className="text-sm text-white/70">Separate balances, permissions and audit trails for every organization.</p>
        </div>
      </div>
    </div>
  );
};

export default AuthSidebar;