import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { isSupabaseConfigured } from '../../lib/supabase.js';
import { getSavedAdminCredentials } from '../../services/adminCredentialsService.js';
import Icon from '../../components/ui/Icon.jsx';
import AdminSetupNotice from '../ui/AdminSetupNotice.jsx';

const inputClass = (hasError) =>
  `w-full rounded-2xl border bg-white px-4 py-3 text-sm text-brand-950 shadow-sm outline-none transition-all duration-200 focus:ring-2 focus:ring-brand-500/30 ${
    hasError ? 'border-rose-300 focus:border-rose-400' : 'border-slate-200 focus:border-brand-500'
  }`;

export default function AdminLoginPage() {
  const { session, isAdmin, initializing, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [rollNumber, setRollNumber] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isSupabaseConfigured) {
    return (
      <main className="grid min-h-screen place-items-center bg-slate-100 px-4 py-10">
        <div className="w-full max-w-xl">
          <AdminSetupNotice />
        </div>
      </main>
    );
  }

  if (initializing) {
    return (
      <main className="grid min-h-screen place-items-center bg-slate-100">
        <div className="flex animate-fade-up flex-col items-center text-center">
          <span className="h-10 w-10 animate-spin rounded-full border-4 border-brand-200 border-t-brand-600" aria-hidden="true" />
          <p className="mt-5 text-sm font-semibold text-slate-500">Checking admin session…</p>
        </div>
      </main>
    );
  }

  if (session && isAdmin) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const from = location.state?.from?.pathname ?? '/admin/dashboard';

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    const adminCredsSaved = Boolean(getSavedAdminCredentials());

    if (!email.trim() || !password || (adminCredsSaved && !rollNumber.trim())) {
      setError(
        adminCredsSaved
          ? 'Please enter your email, roll number, and password.'
          : 'Please enter your email and password.',
      );
      return;
    }

    setLoading(true);
    const { error: loginError } = await login(email.trim(), password, rollNumber.trim());
    setLoading(false);

    if (loginError) {
      setError(loginError);
      return;
    }

    navigate(from, { replace: true });
  };

  return (
    <main className="grid min-h-screen place-items-center bg-slate-100 px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-gradient-to-br from-brand-600 to-brand-800 text-white shadow-lg shadow-brand-900/20">
            <Icon name="calendar" size="xl" />
          </span>
          <h1 className="mt-5 font-display text-2xl font-extrabold text-brand-950">
            KEC Admin Panel
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Secure content management for Kuppam Engineering College Events.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-3xl bg-white p-7 shadow-xl shadow-brand-900/5 ring-1 ring-slate-100"
        >
          {error && (
            <div
              role="alert"
              className="mb-6 flex items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3"
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-rose-100 text-rose-600">
                <Icon name="close" size="sm" />
              </span>
              <p className="pt-1 text-sm font-semibold text-rose-700">{error}</p>
            </div>
          )}

          <div className="space-y-5">
            <div>
              <label htmlFor="admin-email" className="mb-1.5 block text-sm font-semibold text-slate-700">
                Email
              </label>
              <input
                id="admin-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@kec.ac.in"
                className={inputClass(Boolean(error))}
              />
            </div>

            <div>
              <label htmlFor="admin-roll-number" className="mb-1.5 block text-sm font-semibold text-slate-700">
                Roll Number
              </label>
              <input
                id="admin-roll-number"
                type="text"
                autoComplete="off"
                autoCapitalize="characters"
                spellCheck={false}
                value={rollNumber}
                onChange={(e) => setRollNumber(e.target.value.toUpperCase())}
                placeholder="e.g. 21A51A0501"
                className={`${inputClass(Boolean(error))} uppercase tracking-wide`}
              />
            </div>

            <div>
              <label htmlFor="admin-password" className="mb-1.5 block text-sm font-semibold text-slate-700">
                Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className={inputClass(Boolean(error))}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-lg text-slate-400 transition-colors hover:text-brand-700"
                >
                  {showPassword ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19M1 1l22 22" />
                      <path d="M6.61 6.61A13.526 13.526 0 0 0 1 12s4 8 11 8a9.74 9.74 0 0 0 5.39-1.61M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                    </svg>
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8Z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-brand-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
          >
            {loading && (
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />
            )}
            {loading ? 'Signing in…' : 'Login'}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-slate-400">
          Authorized access only. This area is restricted to college administrators.
        </p>
      </div>
    </main>
  );
}