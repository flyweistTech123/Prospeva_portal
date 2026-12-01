import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { loginStart, loginSuccess, loginFailure } from '../features/auth/authSlice';
import { loginVendor } from '../features/api/authApi';

const LoginForm = () => {
    // Pre-filled with your QA test credentials
    const [email, setEmail] = useState('qa.vendor.businessportal@prospeva.test');
    const [password, setPassword] = useState('Prospeva#2026');
    const [showPassword, setShowPassword] = useState(false);

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { isLoading } = useSelector((state) => state.auth);

    const handleSubmit = async (e) => {
        e.preventDefault();
        dispatch(loginStart());

        try {
            const data = await loginVendor({ email, password });

            // Adjust these keys based on your exact backend response
            dispatch(loginSuccess({
                user: data.user || data.vendor || { name: 'Kelvin Fallah', email: email },
                token: data.token || data.accessToken
            }));

            toast.success('Welcome back to Prospeva!');
            navigate('/overview');

        } catch (err) {
            console.error(err);
            const errorMessage = err.response?.data?.message || 'Login failed. Please check credentials.';
            dispatch(loginFailure(errorMessage));
            toast.error(errorMessage);
        }
    };

    return (
        <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white min-h-screen lg:min-h-0">
            <div className="w-full max-w-md">

                <p className="text-[#0a4bcc] text-xs font-bold tracking-widest uppercase mb-3">
                    Prospeva Business Portal
                </p>
                <h2 className="text-4xl font-normal text-slate-800 mb-3">Welcome back</h2>
                <p className="text-slate-500 mb-8">
                    Use the Prospeva credentials you created on mobile or web.
                </p>

                <div className="bg-[#fffbeb] border border-[#fef3c7] rounded-lg p-4 mb-6 flex gap-3 items-start">
                    <svg className="w-5 h-5 text-[#d97706] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <div>
                        <p className="text-sm font-semibold text-[#92400e]">Connected sign-in</p>
                        <p className="text-xs text-[#b45309]">Dashboard content is still sample data until its business APIs are connected.</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-3 bg-[#f0f5ff] border border-blue-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a4bcc] focus:border-transparent transition-all text-slate-800"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">Password</label>
                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-3 bg-[#f0f5ff] border border-blue-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a4bcc] focus:border-transparent transition-all text-slate-800"
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                            >
                                {showPassword ? (
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" /></svg>
                                ) : (
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                                )}
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-[#0a4bcc] hover:bg-[#083da8] text-white font-semibold py-3.5 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors duration-200 disabled:opacity-70"
                    >
                        {isLoading ? (
                            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                        ) : 'Sign in securely'}
                        {!isLoading && (
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        )}
                    </button>
                    <div className="flex justify-end">

                        {/* 👇 USE <Link> instead of <a> */}
                        <Link to="/register" className="text-[#0a4bcc] hover:text-[#083da8] font-medium">
                            New User? Register Here...
                        </Link>
                    </div>
                </form>

                <div className="mt-6 bg-[#f8faff] border border-blue-50 rounded-lg p-4 flex gap-3 items-start">
                    <svg className="w-5 h-5 text-[#0a4bcc] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
                    <div>
                        <p className="text-sm font-semibold text-slate-800">Already use the mobile app?</p>
                        <p className="text-xs text-slate-500 mt-1">Your approved organization workspaces will appear automatically after identity verification.</p>
                    </div>
                </div>

                <p className="text-sm text-slate-500 mt-6 mb-4">Organization registration is not connected yet.</p>

                <div className="bg-[#fef2f2] border border-[#fee2e2] rounded-lg p-4 flex gap-3 items-start">
                    <svg className="w-5 h-5 text-[#dc2626] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                    <div>
                        <p className="text-sm font-semibold text-[#991b1b]">Personal accounts are mobile-only</p>
                        <p className="text-xs text-[#b91c1c] mt-0.5">This portal is exclusively for approved organizations and authorized staff.</p>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default LoginForm;