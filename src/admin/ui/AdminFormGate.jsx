import { Link } from 'react-router-dom';

/**
 * Shared loading / error / not-found guard for the admin edit forms.
 * Without a not-found branch these forms fall through to an empty form, so a
 * mistyped or deleted id looks like a blank "create" form and saving can
 * overwrite or resurrect the wrong record.
 */
export default function AdminFormGate({ loading, error, notFound, noun, backTo, backLabel }) {
  if (loading) {
    return (
      <div className="py-12 text-center text-sm font-semibold text-slate-500">
        Loading {noun}.
      </div>
    );
  }

  if (error) {
    return (
      <div role="alert" className="rounded-3xl bg-rose-50 p-7 ring-1 ring-rose-200">
        <h2 className="font-display text-lg font-bold text-rose-900">
          Could not load this {noun}
        </h2>
        <p className="mt-2 text-sm text-rose-700">
          {error.message || 'Please try again.'}
        </p>
        <Link
          to={backTo}
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-rose-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-rose-700"
        >
          Back to {backLabel}
        </Link>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="rounded-3xl bg-amber-50 p-7 ring-1 ring-amber-200">
        <h2 className="font-display text-lg font-bold text-amber-900">
          {noun} not found
        </h2>
        <p className="mt-2 text-sm text-amber-800">
          This {noun} may have been deleted. Nothing will be saved from this page.
        </p>
        <Link
          to={backTo}
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-amber-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-amber-700"
        >
          Back to {backLabel}
        </Link>
      </div>
    );
  }

  return null;
}
