import React from 'react';

/**
 * A versatile Loader component.
 * 
 * @param {string} variant - 'spinner' (default), 'skeleton', 'page'
 * @param {string} size - 'sm', 'md', 'lg' (only applies to spinner)
 * @param {string} text - Optional text to display below the spinner
 * @param {string} className - Additional Tailwind classes
 * @param {number} count - Number of skeleton rows to show (only for skeleton variant)
 */
const Loader = ({ 
  variant = 'spinner', 
  size = 'md', 
  text = '', 
  className = '',
  count = 3 
}) => {
  
  // --- 1. SPINNER VARIANT ---
  if (variant === 'spinner') {
    const sizeClasses = {
      sm: 'w-5 h-5 border-2',
      md: 'w-8 h-8 border-3',
      lg: 'w-12 h-12 border-4',
    };

    return (
      <div className={`flex flex-col items-center justify-center ${className}`}>
        <div 
          className={`
            ${sizeClasses[size]} 
            border-[#0a4bcc]/20 border-t-[#0a4bcc] rounded-full animate-spin
          `}
        ></div>
        {text && <p className="mt-3 text-sm text-slate-500 font-medium">{text}</p>}
      </div>
    );
  }

  // --- 2. SKELETON VARIANT (For Tables/Cards) ---
  if (variant === 'skeleton') {
    return (
      <div className={`w-full space-y-4 animate-pulse ${className}`}>
        {[...Array(count)].map((_, i) => (
          <div key={i} className="flex items-center gap-4 w-full">
            {/* Avatar/Icon placeholder */}
            <div className="w-10 h-10 bg-slate-200 rounded-lg shrink-0"></div>
            {/* Text placeholders */}
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-slate-200 rounded w-3/4"></div>
              <div className="h-3 bg-slate-200 rounded w-1/2"></div>
            </div>
            {/* Action placeholder */}
            <div className="w-16 h-8 bg-slate-200 rounded-md shrink-0"></div>
          </div>
        ))}
      </div>
    );
  }

  // --- 3. FULL PAGE VARIANT (For initial route loading) ---
  if (variant === 'page') {
    return (
      <div className={`fixed inset-0 bg-white/80 backdrop-blur-sm z-[100] flex flex-col items-center justify-center ${className}`}>
        <div className="w-12 h-12 border-4 border-[#0a4bcc]/20 border-t-[#0a4bcc] rounded-full animate-spin mb-4"></div>
        {text && <p className="text-slate-600 font-medium">{text}</p>}
      </div>
    );
  }

  return null;
};

export default Loader;