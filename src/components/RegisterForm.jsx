import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { registerVendor } from '../features/api/authApi';
import { loginSuccess } from '../features/auth/authSlice'; // Optional: Auto-login after register

const RegisterForm = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isLoading } = useSelector((state) => state.auth);

  // Form State matching your exact API payload
  const [formData, setFormData] = useState({
    fullName: '',
    firstName: '',
    lastName: '',
    mobileNumber: '',
    email: '',
    password: '',
    confirmPassword: '',
    organizationName: '',
    workspaceType: 'Merchant', // Default value
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    // Basic Validation
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      toast.error("Passwords do not match");
      return;
    }

    try {
      // NOTE: Because your backend returns a 503 currently, this will hit the catch block.
      // I am keeping the logic here so it works the moment the backend is back online.
      const data = await registerVendor(formData);
      
      toast.success('Registration successful! Please log in.');
      navigate('/login');

    } catch (err) {
      console.error(err);
      // Handle 503 specifically since your URL returned it
      const errorMessage = err.response?.status === 503 
        ? 'The server is currently under maintenance (503). Please try again later.' 
        : err.response?.data?.message || 'Registration failed. Please check your details.';
      
      setError(errorMessage);
      toast.error(errorMessage);
    }
  };

  return (
    <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white min-h-screen lg:min-h-0 overflow-y-auto">
      <div className="w-full max-w-md my-8">
        
        <p className="text-[#0a4bcc] text-xs font-bold tracking-widest uppercase mb-3">
          Prospeva Business Portal
        </p>
        <h2 className="text-3xl font-normal text-slate-800 mb-2">Create an account</h2>
        <p className="text-slate-500 mb-6 text-sm">
          Register your organization to access the business dashboard.
        </p>

        {/* Error Alert */}
        {error && (
          <div className="bg-[#fef2f2] border border-[#fee2e2] rounded-lg p-3 mb-6 flex gap-2 items-start">
            <svg className="w-5 h-5 text-[#dc2626] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            <p className="text-sm text-[#991b1b]">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Organization Details */}
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">Organization Name</label>
              <input type="text" name="organizationName" value={formData.organizationName} onChange={handleChange} required
                className="w-full px-4 py-2.5 bg-[#f0f5ff] border border-blue-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a4bcc] text-sm text-slate-800" />
            </div>
            
            <div className="col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">Workspace Type</label>
              <select name="workspaceType" value={formData.workspaceType} onChange={handleChange} required
                className="w-full px-4 py-2.5 bg-[#f0f5ff] border border-blue-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a4bcc] text-sm text-slate-800">
                <option value="Merchant">Merchant</option>
                <option value="Lender">Lender</option>
                <option value="Hospital">Hospital</option>
                <option value="School">School</option>
                <option value="Susu Group">Susu Group</option>
                <option value="Prospeva Agent">Prospeva Agent</option>
                <option value="Church">Church</option>
                <option value="Landlord">Landlord</option>
              </select>
            </div>
          </div>

          <div className="h-px bg-slate-100 my-2"></div>

          {/* Personal Details */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">First Name</label>
              <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} required
                className="w-full px-4 py-2.5 bg-[#f0f5ff] border border-blue-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a4bcc] text-sm text-slate-800" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Last Name</label>
              <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} required
                className="w-full px-4 py-2.5 bg-[#f0f5ff] border border-blue-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a4bcc] text-sm text-slate-800" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
            <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} required
              className="w-full px-4 py-2.5 bg-[#f0f5ff] border border-blue-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a4bcc] text-sm text-slate-800" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Mobile Number</label>
              <input type="tel" name="mobileNumber" value={formData.mobileNumber} onChange={handleChange} required
                className="w-full px-4 py-2.5 bg-[#f0f5ff] border border-blue-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a4bcc] text-sm text-slate-800" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} required
                className="w-full px-4 py-2.5 bg-[#f0f5ff] border border-blue-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a4bcc] text-sm text-slate-800" />
            </div>
          </div>

          <div className="h-px bg-slate-100 my-2"></div>

          {/* Passwords */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
            <div className="relative">
              <input type={showPassword ? "text" : "password"} name="password" value={formData.password} onChange={handleChange} required
                className="w-full px-4 py-2.5 bg-[#f0f5ff] border border-blue-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a4bcc] text-sm text-slate-800" />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Confirm Password</label>
            <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} required
              className="w-full px-4 py-2.5 bg-[#f0f5ff] border border-blue-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a4bcc] text-sm text-slate-800" />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#0a4bcc] hover:bg-[#083da8] text-white font-semibold py-3.5 px-4 rounded-lg mt-4 flex items-center justify-center gap-2 transition-colors duration-200 disabled:opacity-70"
          >
            {isLoading ? 'Creating account...' : 'Register organization'}
          </button>
        </form>

        <p className="text-sm text-slate-500 mt-6 text-center">
          Already have an account?{' '}
          <Link to="/login" className="text-[#0a4bcc] font-semibold hover:underline">
            Sign in
          </Link>
        </p>

      </div>
    </div>
  );
};

export default RegisterForm;