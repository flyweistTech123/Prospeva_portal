import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loginStart, loginSuccess, loginFailure } from '../features/auth/authSlice';
import { loginVendor } from '../features/api/authApi';

const LoginForm = () => {
  // We pre-fill with your QA test credentials for easy testing
  const [email, setEmail] = useState('qa.vendor.businessportal@prospeva.test'); 
  const [password, setPassword] = useState('Prospeva#2026');
  
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, error } = useSelector((state) => state.auth);

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(loginStart());

    try {
      const data = await loginVendor({ email, password });
      
      // NOTE: Check your backend response structure! 
      // I am assuming it returns { token: '...', user: {...} }
      // If it returns { accessToken: '...' }, update the payload below accordingly.
      dispatch(loginSuccess({
        user: data.user || data.vendor || { name: 'Vendor' },
        token: data.token || data.accessToken 
      }));

      // Redirect to Dashboard
      navigate('/');

    } catch (err) {
      console.error(err);
      dispatch(loginFailure(err.response?.data?.message || 'Login failed. Please check credentials.'));
    }
  };

  return (
    <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white">
      <div className="w-full max-w-md">
        
        <p className="text-[#0a4bcc] text-xs font-bold tracking-widest uppercase mb-3">
          Prospeva Business Portal
        </p>
        <h2 className="text-4xl font-normal text-slate-800 mb-3">Welcome back</h2>
        <p className="text-slate-500 mb-8">
          Use the Prospeva credentials you created on mobile or web.
        </p>

        {/* Error Message Display */}
        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-md mb-4 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 bg-[#f0f5ff] border border-blue-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a4bcc] transition-all text-slate-800"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-[#f0f5ff] border border-blue-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a4bcc] transition-all text-slate-800"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#0a4bcc] hover:bg-[#083da8] text-white font-semibold py-3.5 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors duration-200 disabled:opacity-70"
          >
            {isLoading ? 'Signing in...' : 'Sign in securely'}
            {!isLoading && (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            )}
          </button>
        </form>

        {/* ... (Keep the rest of your UI elements: Mobile App Promo, Error Alert) ... */}
      </div>
    </div>
  );
};

export default LoginForm;