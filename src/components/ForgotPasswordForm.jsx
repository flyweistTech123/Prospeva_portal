import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  changeVendorPassword,
  requestPasswordReset,
  verifyPasswordResetOtp,
} from '../features/auth/authService';

const ForgotPasswordForm = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState('email');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [resetToken, setResetToken] = useState('');
  const [vendorUserId, setVendorUserId] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRequestReset = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');
    try {
      await requestPasswordReset(email);
      setStep('otp');
      toast.success('If the email is registered, a verification code has been sent.');
    } catch (requestError) {
      setError(requestError.message || 'Unable to request a password reset.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');
    try {
      const response = await verifyPasswordResetOtp({ email, otp });
      const verifiedData = response?.data;
      const token = verifiedData?.resetToken || response?.resetToken;
      const userId =
        verifiedData?.vendorUserId ||
        verifiedData?.userId ||
        verifiedData?._id ||
        verifiedData?.id ||
        verifiedData?.vendor?._id ||
        verifiedData?.user?._id ||
        response?.vendorUserId;

      if (!token || !userId) {
        throw new Error('OTP verification did not return the reset token and vendor user ID.');
      }

      setResetToken(token);
      setVendorUserId(userId);
      setStep('password');
    } catch (verificationError) {
      setError(verificationError.message || 'Unable to verify the code.');
    } finally {
      setLoading(false);
    }
  };

  const handleChangePassword = async (event) => {
    event.preventDefault();
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    setError('');
    try {
      await changeVendorPassword(vendorUserId, {
        resetToken,
        newPassword: password,
        confirmPassword,
      });
      toast.success('Password updated. You can now sign in.');
      navigate('/login');
    } catch (changeError) {
      setError(changeError.message || 'Unable to change your password.');
    } finally {
      setLoading(false);
    }
  };

  const steps = {
    email: {
      title: 'Reset your password',
      description: 'Enter the email address associated with your vendor account.',
      onSubmit: handleRequestReset,
    },
    otp: {
      title: 'Verify your email',
      description: `Enter the verification code sent to ${email}.`,
      onSubmit: handleVerifyOtp,
    },
    password: {
      title: 'Choose a new password',
      description: 'Create a new password for your account.',
      onSubmit: handleChangePassword,
    },
  };
  const currentStep = steps[step];

  return (
    <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white min-h-screen lg:min-h-0">
      <div className="w-full max-w-md">
        <p className="text-[#0a4bcc] text-xs font-bold tracking-widest uppercase mb-3">
          Prospeva Business Portal
        </p>
        <h2 className="text-3xl font-normal text-slate-800 mb-2">{currentStep.title}</h2>
        <p className="text-slate-500 mb-8">{currentStep.description}</p>

        {error && (
          <p role="alert" className="bg-red-50 border border-red-100 rounded-lg p-3 mb-5 text-sm text-red-700">
            {error}
          </p>
        )}

        <form onSubmit={currentStep.onSubmit} className="space-y-5">
          {step === 'email' && (
            <div>
              <label htmlFor="reset-email" className="block text-sm font-medium text-slate-700 mb-1.5">
                Email
              </label>
              <input
                id="reset-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                className="w-full px-4 py-3 bg-[#f0f5ff] border border-blue-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a4bcc] text-slate-800"
              />
            </div>
          )}

          {step === 'otp' && (
            <div>
              <label htmlFor="reset-otp" className="block text-sm font-medium text-slate-700 mb-1.5">
                Verification code
              </label>
              <input
                id="reset-otp"
                inputMode="numeric"
                autoComplete="one-time-code"
                value={otp}
                onChange={(event) => setOtp(event.target.value)}
                required
                className="w-full px-4 py-3 bg-[#f0f5ff] border border-blue-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a4bcc] text-slate-800"
              />
            </div>
          )}

          {step === 'password' && (
            <>
              <div>
                <label htmlFor="new-password" className="block text-sm font-medium text-slate-700 mb-1.5">
                  New password
                </label>
                <input
                  id="new-password"
                  type="password"
                  autoComplete="new-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                  className="w-full px-4 py-3 bg-[#f0f5ff] border border-blue-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a4bcc] text-slate-800"
                />
              </div>
              <div>
                <label htmlFor="confirm-password" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Confirm new password
                </label>
                <input
                  id="confirm-password"
                  type="password"
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  required
                  className="w-full px-4 py-3 bg-[#f0f5ff] border border-blue-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a4bcc] text-slate-800"
                />
              </div>
            </>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#0a4bcc] hover:bg-[#083da8] text-white font-semibold py-3.5 px-4 rounded-lg transition-colors disabled:opacity-70"
          >
            {loading ? 'Please wait...' : step === 'email' ? 'Send verification code' : step === 'otp' ? 'Verify code' : 'Update password'}
          </button>
        </form>

        <div className="flex items-center justify-between mt-6 text-sm">
          {step !== 'email' ? (
            <button
              type="button"
              onClick={() => { setError(''); setStep(step === 'password' ? 'otp' : 'email'); }}
              className="text-slate-600 hover:text-slate-800"
            >
              Back
            </button>
          ) : <span />}
          <Link to="/login" className="text-[#0a4bcc] font-semibold hover:underline">
            Return to sign in
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordForm;
