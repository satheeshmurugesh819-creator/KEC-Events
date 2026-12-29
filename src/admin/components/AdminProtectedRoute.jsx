import { Navigate, Outlet, useLocation, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { isSupabaseConfigured, supabase } from '../../lib/supabase.js';
import AdminSetupNotice from '../ui/AdminSetupNotice.jsx';
import Icon from '../../components/ui/Icon.jsx';

export default function AdminProtectedRoute() {
  const { session, isAdmin, initializing, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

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
          <p className="mt-5 text-sm font-semibold text-slate-500">Loading admin session…</p>
        </div>
      </main>
    );
  }

  if (!session) {
    return <Navigate to="/admin/login" replace state={{ from: location }} />;
  }

  // If a student user is logged in and visits /admin
  if (!isAdmin) {
    const handleSwitchToAdmin = async () => {
      await logout();
      if (supabase) await supabase.auth.signOut().catch(() => {});
      navigate('/admin/login', { replace: true });
    };

    return (
      <main className="grid min-h-screen place-items-center bg-slate-100 px-4 py-12">
        <div className="w-full max-w-md animate-fade-up rounded-3xl bg-white p-8 text-center shadow-xl shadow-brand-900/5 ring-1 ring-slate-100 sm:p-10">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-amber-50 text-amber-600">
            <Icon name="shield" size="lg" />
          </span>
          <h1 className="mt-5 font-display text-2xl font-bold text-brand-950">
            Admin Access Required
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
            You are currently signed in with a student account. The Admin Panel is restricted to college administrators.
          </p>

          <div className="mt-7 flex flex-col gap-3">
            <button
              type="button"
              onClick={handleSwitchToAdmin}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-brand-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-600/25 transition-all hover:bg-brand-700 hover:shadow-xl"
            >
              <Icon name="logOut" size="xs" />
              <span>Switch to Admin Account</span>
            </button>

            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-6 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100"
            >
              <span>Back to College Events</span>
              <Icon name="arrowRight" size="xs" />
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return <Outlet />;
}