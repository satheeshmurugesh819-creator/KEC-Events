export default function AdminSetupNotice() {
  return (
    <div className="rounded-3xl border border-amber-200 bg-amber-50 p-8 text-center">
      <p className="text-lg font-bold text-amber-900">Supabase is not configured</p>
      <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-amber-800">
        The Admin Panel requires a Supabase project with the Feature 12 migration and an admin
        profile. Create a <code className="rounded bg-amber-100 px-1.5 py-0.5 font-mono text-xs">.env</code>{' '}
        file with <code className="rounded bg-amber-100 px-1.5 py-0.5 font-mono text-xs">VITE_SUPABASE_URL</code> and{' '}
        <code className="rounded bg-amber-100 px-1.5 py-0.5 font-mono text-xs">VITE_SUPABASE_ANON_KEY</code>,
        then restart the dev server. The public website continues to work with its built-in demo data.
      </p>
    </div>
  );
}