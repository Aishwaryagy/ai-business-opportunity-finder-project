import React, { useState } from 'react';
import {
  Sparkles,
  User,
  Mail,
  Lock,
  ArrowRight,
  ArrowLeft,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  X,
} from 'lucide-react';
import PastelBackground from '../components/PastelBackground';
import { loginWithPassword, registerWithPassword } from '../services/api';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginPage({
  onLoginSuccess,
  onCancel,
  onBackToHome,
  initialMode = 'login',
  isDark = false,
}) {
  const [view, setView] = useState(initialMode); // 'login' | 'register'

  // Form inputs
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Status messages
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [registrationSuccessMsg, setRegistrationSuccessMsg] = useState('');

  const switchToRegister = () => {
    setView('register');
    setErrorMsg('');
    setRegistrationSuccessMsg('');
    setPassword('');
    setConfirmPassword('');
  };

  const switchToLogin = (keepSuccessMessage = false) => {
    setView('login');
    setErrorMsg('');
    if (!keepSuccessMessage) {
      setRegistrationSuccessMsg('');
    }
    setPassword('');
    setConfirmPassword('');
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setRegistrationSuccessMsg('');

    const cleanName = fullName.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanName) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!cleanEmail || !EMAIL_REGEX.test(cleanEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!password || password.length < 6) {
      setErrorMsg('Password must be at least 6 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg('Password and confirm password do not match.');
      return;
    }

    setIsLoading(true);
    try {
      const res = await registerWithPassword({
        fullName: cleanName,
        email: cleanEmail,
        password,
      });

      if (res.success) {
        // Redirect user to Login page so they can manually sign in
        setRegistrationSuccessMsg(
          'Your account has been created successfully. Please sign in with your email and password.'
        );
        setEmail(cleanEmail);
        setPassword('');
        setConfirmPassword('');
        setView('login');
      }
    } catch (err) {
      setErrorMsg(err.message || 'Account creation failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !EMAIL_REGEX.test(cleanEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!password || password.length < 6) {
      setErrorMsg('Please enter your password (minimum 6 characters).');
      return;
    }

    setIsLoading(true);
    try {
      const res = await loginWithPassword(cleanEmail, password, 'login');
      if (res.success && res.user) {
        onLoginSuccess(res.user, res.token);
      }
    } catch (err) {
      setErrorMsg(err.message || 'Sign in failed. Please verify your email and password.');
    } finally {
      setIsLoading(false);
    }
  };

  const wrapperClass = onCancel
    ? 'fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto'
    : 'relative min-h-screen flex items-center justify-center p-4 sm:p-8 overflow-x-hidden';

  return (
    <div className={wrapperClass}>
      {!onCancel && <PastelBackground variant="auth" isDark={isDark} />}

      <div className="relative z-10 w-full max-w-4xl soft-panel overflow-hidden grid grid-cols-1 md:grid-cols-12 animate-fadeIn">
        {!onCancel && onBackToHome && (
          <button
            type="button"
            onClick={onBackToHome}
            className="absolute right-4 top-4 z-20 px-3 py-1.5 rounded-xl btn-pastel-secondary text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </button>
        )}
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="absolute right-4 top-4 z-20 p-2 rounded-xl btn-pastel-secondary cursor-pointer"
            title="Close"
          >
            <X className="w-4 h-4" />
          </button>
        )}

        {/* Left Pastel Pink, Mint Green & White Editorial Panel */}
        <div
          className="md:col-span-5 p-8 sm:p-10 flex flex-col justify-between gap-8 relative overflow-hidden"
          style={{
            background: isDark
              ? 'linear-gradient(150deg, rgba(242,154,192,0.16) 0%, rgba(34,40,62,0.92) 52%, rgba(82,209,166,0.16) 100%)'
              : 'linear-gradient(150deg, #FCE7F3 0%, #FFFDF9 52%, #DCFCE7 100%)',
          }}
        >
          {/* Decorative soft blobs inside panel */}
          <div
            aria-hidden="true"
            className="absolute -top-12 -right-12 w-40 h-40 rounded-full opacity-60 pointer-events-none"
            style={{
              background: isDark
                ? 'radial-gradient(circle, rgba(242,154,192,0.22), transparent 70%)'
                : 'radial-gradient(circle, rgba(249,168,212,0.45), transparent 70%)',
            }}
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-14 -left-10 w-44 h-44 rounded-full opacity-65 pointer-events-none"
            style={{
              background: isDark
                ? 'radial-gradient(circle, rgba(82,209,166,0.22), transparent 70%)'
                : 'radial-gradient(circle, rgba(110,231,183,0.45), transparent 70%)',
            }}
          />

          {/* Brand Logo */}
          <div className="relative z-10 flex items-center gap-2.5">
            <div
              className="w-10 h-10 rounded-2xl flex items-center justify-center shadow-sm"
              style={{
                background: 'linear-gradient(135deg, #F472B6 0%, #34D399 100%)',
              }}
            >
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-sm font-bold tracking-tight text-[var(--text-primary)]">
                AI Business
              </div>
              <div className="text-xs font-medium text-[var(--text-muted)]">
                Opportunity Finder
              </div>
            </div>
          </div>

          {/* Main Headline & Supporting Copy */}
          <div className="relative z-10 space-y-4">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight text-[var(--text-primary)]">
              Discover Your Next Big Business Opportunity.
            </h1>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              Explore promising business ideas, discover market gaps and turn your ideas into
              opportunities.
            </p>
          </div>

          {/* Minimal Pastel Accent Pills */}
          <div className="relative z-10 flex flex-wrap gap-2">
            <span
              className="px-3 py-1 rounded-full text-xs font-semibold"
              style={{
                backgroundColor: isDark ? 'rgba(242,154,192,0.16)' : 'rgba(255,255,255,0.85)',
                color: isDark ? '#F29AC0' : '#BE185D',
                border: '1px solid var(--border-color)',
              }}
            >
              Guided Discovery
            </span>
            <span
              className="px-3 py-1 rounded-full text-xs font-semibold"
              style={{
                backgroundColor: isDark ? 'rgba(82,209,166,0.16)' : 'rgba(255,255,255,0.85)',
                color: isDark ? '#52D1A6' : '#047857',
                border: '1px solid var(--border-color)',
              }}
            >
              Market Insights
            </span>
          </div>
        </div>

        {/* Right Clean Form Panel */}
        <div className="md:col-span-7 p-8 sm:p-10 flex flex-col justify-center bg-[var(--bg-panel-solid)]">
          <div className="w-full max-w-md mx-auto space-y-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                {view === 'register' ? 'Create Account' : 'Welcome Back'}
              </h2>
              <p className="text-sm text-[var(--text-muted)] mt-1">
                {view === 'register'
                  ? 'Sign up to start discovering tailored business ideas.'
                  : 'Sign in to access your workspace and saved reports.'}
              </p>
            </div>

            {/* Registration Success Banner on Login View */}
            {view === 'login' && registrationSuccessMsg && (
              <div
                data-testid="registration-success-banner"
                className="p-3.5 rounded-2xl text-xs flex items-start gap-2.5 leading-relaxed"
                style={{
                  backgroundColor: 'var(--accent-mint-soft)',
                  border: '1px solid rgba(43, 166, 125, 0.35)',
                  color: 'var(--accent-mint)',
                }}
              >
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold">Account created!</div>
                  <div>{registrationSuccessMsg}</div>
                </div>
              </div>
            )}

            {/* Validation / Backend Error Alert */}
            {errorMsg && (
              <div
                data-testid="auth-error-banner"
                className="p-3.5 rounded-2xl text-xs flex items-start gap-2.5 leading-relaxed"
                style={{
                  backgroundColor: 'var(--accent-danger-soft)',
                  border: '1px solid rgba(220, 90, 101, 0.35)',
                  color: 'var(--accent-danger)',
                }}
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            {view === 'register' ? (
              <form onSubmit={handleRegisterSubmit} className="space-y-4" noValidate>
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-3.5" />
                    <input
                      type="text"
                      required
                      placeholder="Your full name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="soft-input w-full h-11 pl-10 pr-4 rounded-xl text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-3.5" />
                    <input
                      type="email"
                      required
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="soft-input w-full h-11 pl-10 pr-4 rounded-xl text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-3.5" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      placeholder="Minimum 6 characters"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="soft-input w-full h-11 pl-10 pr-11 rounded-xl text-sm"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-3.5 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-3.5" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      placeholder="Re-enter your password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="soft-input w-full h-11 pl-10 pr-4 rounded-xl text-sm"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="btn-auth-mint w-full h-11 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{isLoading ? 'Creating Account...' : 'Create Account'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="pt-3 border-t border-[var(--border-color)] text-center text-xs text-[var(--text-muted)]">
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => switchToLogin(false)}
                    className="font-semibold text-[var(--accent-mint)] hover:underline cursor-pointer"
                  >
                    Sign in
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleLoginSubmit} className="space-y-4" noValidate>
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-3.5" />
                    <input
                      type="email"
                      required
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="soft-input w-full h-11 pl-10 pr-4 rounded-xl text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-3.5" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="soft-input w-full h-11 pl-10 pr-11 rounded-xl text-sm"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-3.5 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="btn-auth-mint w-full h-11 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{isLoading ? 'Signing In...' : 'Log In'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="pt-3 border-t border-[var(--border-color)] text-center text-xs text-[var(--text-muted)]">
                  Don&apos;t have an account?{' '}
                  <button
                    type="button"
                    onClick={switchToRegister}
                    className="font-semibold text-[var(--accent-pink)] hover:underline cursor-pointer"
                  >
                    Create an account
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
