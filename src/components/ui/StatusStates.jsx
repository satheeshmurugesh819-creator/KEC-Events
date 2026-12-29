import Icon from './Icon.jsx';

export function LoadingState({ label = 'Loading…' }) {
  return (
    <div className="flex animate-fade-up flex-col items-center justify-center py-24 text-center">
      <span
        className="h-10 w-10 animate-spin rounded-full border-4 border-brand-200 border-t-brand-600"
        aria-hidden="true"
      />
      <p className="mt-5 text-sm font-semibold text-slate-500">{label}</p>
    </div>
  );
}

export function ErrorState({
  label = 'Unable to load this content right now. Please try again.',
}) {
  return (
    <div className="flex animate-fade-up flex-col items-center justify-center rounded-3xl bg-white px-6 py-24 text-center shadow-sm ring-1 ring-slate-100">
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-rose-50 text-rose-600">
        <Icon name="close" size="lg" />
      </span>
      <p className="mt-5 max-w-md text-sm font-medium text-slate-600">{label}</p>
    </div>
  );
}

export function EmptyState({
  label = 'No content available right now.',
  action,
}) {
  return (
    <div className="flex animate-fade-up flex-col items-center justify-center rounded-3xl bg-white px-6 py-20 text-center shadow-sm ring-1 ring-slate-100">
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-brand-700">
        <Icon name="sparkle" size="lg" />
      </span>
      <p className="mt-5 max-w-md text-sm font-medium text-slate-600">{label}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}