import FilterControls from './FilterControls.jsx';

function FunnelIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 3H2l8 9.5V19l4 2v-8.5Z" />
    </svg>
  );
}

export default function EventFilters({ filters, setters, venues, onOpenMobile, activeCount }) {
  return (
    <>
      <div className="mt-5 hidden lg:block">
        <FilterControls filters={filters} setters={setters} venues={venues} />
      </div>

      <button
        type="button"
        onClick={onOpenMobile}
        className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-brand-600/25 transition-all duration-300 hover:bg-brand-700 lg:hidden"
        aria-haspopup="dialog"
        aria-expanded="false"
      >
        <FunnelIcon />
        Filter Events
        {activeCount > 0 && (
          <span className="grid h-5 min-w-5 place-items-center rounded-full bg-white px-1 text-xs font-bold text-brand-700">
            {activeCount}
          </span>
        )}
      </button>
    </>
  );
}