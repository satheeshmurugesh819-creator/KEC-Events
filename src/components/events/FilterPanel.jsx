import { useEffect } from 'react';
import FilterControls from './FilterControls.jsx';
import Icon from '../ui/Icon.jsx';

export default function FilterPanel({ open, filters, setters, venues, onClose, onClearAll }) {
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <div className="lg:hidden" role="dialog" aria-modal="true" aria-label="Filter events">
      <div
        className={`fixed inset-0 z-50 bg-brand-950/45 backdrop-blur-sm transition-opacity duration-300 ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        className={`fixed inset-x-0 bottom-0 z-50 max-h-[85vh] overflow-y-auto rounded-t-[2rem] bg-white shadow-2xl transition-transform duration-300 ease-out ${
          open ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white/95 px-6 py-4 backdrop-blur-sm">
          <h2 className="font-display text-lg font-bold text-brand-950">Filter Events</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close filter panel"
            className="grid h-10 w-10 place-items-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200"
          >
            <Icon name="close" size="md" />
          </button>
        </div>

        <div className="px-6 py-6">
          <FilterControls filters={filters} setters={setters} venues={venues} />

          <button
            type="button"
            onClick={onClearAll}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 ring-1 ring-slate-200 transition-all duration-200 hover:bg-brand-50 hover:text-brand-700 hover:ring-brand-300"
          >
            <Icon name="close" size="sm" />
            Clear All Filters
          </button>
        </div>

        <div className="sticky bottom-0 border-t border-slate-100 bg-white px-6 pb-6 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-full bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-all duration-300 hover:bg-brand-700"
          >
            Show Results
          </button>
        </div>
      </div>
    </div>
  );
}