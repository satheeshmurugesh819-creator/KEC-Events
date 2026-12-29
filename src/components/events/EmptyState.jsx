import Icon from '../ui/Icon.jsx';

export default function EmptyState({ onReset }) {
  return (
    <div className="flex flex-col items-center rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-20 text-center">
      <span className="grid h-16 w-16 place-items-center rounded-2xl bg-brand-50 text-brand-400">
        <Icon name="calendar" size="xl" />
      </span>
      <h3 className="mt-6 font-display text-xl font-bold text-brand-950">No Events Found</h3>
      <p className="mt-2 max-w-sm text-sm text-slate-500">
        Try changing your search or filters.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-600/25 transition-all duration-300 hover:bg-brand-700 hover:shadow-lg"
      >
        <Icon name="close" size="sm" />
        Clear All Filters
      </button>
    </div>
  );
}