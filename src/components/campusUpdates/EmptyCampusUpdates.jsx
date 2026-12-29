export default function EmptyCampusUpdates({ onReset }) {
  return (
    <div className="flex flex-col items-center rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-20 text-center">
      <span className="grid h-16 w-16 place-items-center rounded-2xl bg-brand-50 text-brand-400">
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      </span>
      <h3 className="mt-6 font-display text-xl font-bold text-brand-950">
        No Campus Updates Found
      </h3>
      <p className="mt-2 max-w-sm text-sm text-slate-500">
        Try adjusting your search terms or category filters.
      </p>
      {onReset && (
        <button
          type="button"
          onClick={onReset}
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-600/25 transition-all duration-300 hover:bg-brand-700 hover:shadow-lg"
        >
          Clear All Filters
        </button>
      )}
    </div>
  );
}
