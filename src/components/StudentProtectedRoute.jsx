import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useStudentAuth } from '../context/StudentAuthContext.jsx';
import { isSupabaseConfigured } from '../lib/supabase.js';

/**
 * Gates the public website behind a verified, active student. Access control is
 * enforced here on every render — never just by hiding UI — so no page can be
 * reached without a valid student session. Administrators sign in only at
 * /admin/login to manage content.
 */
export default function StudentProtectedRoute() {
  const { isStudent, initializing } = useStudentAuth();
  const location = useLocation();

  if (!isSupabaseConfigured) {
    // Never render the site unauthenticated. The login page shows a clear
    // "not configured" notice instead.
    return <Navigate to="/student/login" replace state={{ from: location }} />;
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
    return <Outlet />;
  }

  return <Navigate to="/student/login" replace state={{ from: location }} />;
}
