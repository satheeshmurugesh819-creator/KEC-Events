import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useStudentAuth } from '../context/StudentAuthContext.jsx';
import { useAuth } from '../admin/context/AuthContext.jsx';
import { normalizeHallTicket } from '../services/studentsService.js';
import { isSupabaseConfigured } from '../lib/supabase.js';
import Icon from '../components/ui/Icon.jsx';

const HT_PATTERN = /^[A-Z0-9]{3,32}$/;

const inputClass = (hasError) =>
  `w-full rounded-2xl border bg-white px-4 py-3 text-sm text-brand-950 shadow-sm outline-none transition-all duration-200 focus:ring-2 focus:ring-brand-500/30 ${
    hasError ? 'border-rose-300 focus:border-rose-400' : 'border-slate-200 focus:border-brand-500'
  }`;

export default function StudentLoginPage() {
  const { isStudent, initializing, login } = useStudentAuth();
  const { login: adminLogin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [hallTicket, setHallTicket] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fromLocation = location.state?.from;
  const from = fromLocation
    ? `${fromLocation.pathname ?? '/'}${fromLocation.search ?? ''}${fromLocation.hash ?? ''}`
    : '/';

  if (!isSupabaseConfigured) {
    return (
      <main className="grid min-h-screen place-items-center bg-slate-100 px-4 py-10">
        <div className="w-full max-w-xl rounded-3xl border border-amber-200 bg-amber-50 p-8 text-center">
          <p className="text-lg font-bold text-amber-900">Student login is not configured</p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-amber-800">
            Set up the Supabase project and run the latest migrations to enable student sign-in.
          </p>
        </div>
      </main>
    );
  }

  if (initializing) {
    return (
      <main className="grid min-h-screen place-items-center bg-slate-100">
        <div className="flex flex-col items-center text-center">
          <span
            className="h-10 w-10 animate-spin rounded-full border-4 border-brand-200 border-t-brand-600"
            aria-hidden="true"
          />
          <p className="mt-5 text-sm font-semibold text-slate-500">Checking access…</p>
        </div>
      </main>
    );
  }

  if (isStudent) {
    return <Navigate to={from} replace />;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (!email.trim() || !hallTicket.trim()) {
      setError('Please enter your email and hall ticket number.');
      return;
    }

    setLoading(true);
    const trimmedEmail = email.trim();
    const looksLikeHallTicket = HT_PATTERN.test(normalizeHallTicket(hallTicket));

    if (looksLikeHallTicket) {
      const { error: loginError } = await login(trimmedEmail, hallTicket);
      if (!loginError) {
        setLoading(false);
        navigate(from, { replace: true });
        return;
      }

      const { error: adminError } = await adminLogin(trimmedEmail, hallTicket);
      setLoading(false);
      if (!adminError) {
        navigate('/admin/dashboard', { replace: true });
        return;
      }

      setError(loginError);
      return;
    }

    const { error: adminError } = await adminLogin(trimmedEmail, hallTicket);
    setLoading(false);

    if (!adminError) {
      navigate('/admin/dashboard', { replace: true });
      return;
    }

    setError(adminError || 'Invalid email or password.');
  };

  return (
    <main className="grid min-h-screen place-items-center bg-slate-100 px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-gradient-to-br from-brand-600 to-brand-800 text-white shadow-lg shadow-brand-900/20">
            <Icon name="calendar" size="xl" />
          </span>
          <h1 className="mt-5 font-display text-2xl font-extrabold text-brand-950">
            KEC College Events
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Enter your email and hall ticket number to continue.
          </p>
        </div>

        <div className="rounded-3xl bg-white p-7 shadow-xl shadow-brand-900/5 ring-1 ring-slate-100">
          {error && (
            <div
              role="alert"
              className="mb-6 flex items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3"
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-rose-100 text-rose-600">
                <Icon name="alertCircle" size="sm" />
              </span>
              <p className="pt-1 text-sm font-semibold text-rose-700">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="space-y-4">
              <div>
                <label htmlFor="student-email" className="mb-1.5 block text-sm font-semibold text-slate-700">
                  Student Email
                </label>
                <input
                  id="student-email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. student@kec.ac.in"
                  className={inputClass(Boolean(error))}
                />
              </div>

              <div>
                <label htmlFor="student-hall" className="mb-1.5 block text-sm font-semibold text-slate-700">
                  Hall Ticket Number
                </label>
                <input
                  id="student-hall"
                  type="text"
                  inputMode="text"
                  autoComplete="off"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  value={hallTicket}
                  onChange={(e) => setHallTicket(e.target.value)}
                  placeholder="e.g. 21A51A0501"
                  className={inputClass(Boolean(error))}
                />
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
              {loading ? 'Signing in…' : 'Sign In'}
            </button>
          </form>
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">
          Access is limited to students on the college roster. Contact the college office if you
          need help.
        </p>
      </div>
    </main>
  );
}
