import EventGrid from './EventGrid.jsx';
import Icon from '../ui/Icon.jsx';

export default function EventResults({ events, initialTotal, onReset, onClearAll }) {
  const count = events.length;

  return (
    <div className="mt-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="inline-flex items-center gap-2 font-display text-sm font-bold text-brand-950" aria-live="polite">
          <Icon name="calendar" size="sm" className="text-brand-600" />
          {count} {count === 1 ? 'Event' : 'Events'} Found
        </p>
        {initialTotal > count && (
          <button
            type="button"
            onClick={onClearAll}
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-600 ring-1 ring-slate-200 transition-all duration-200 hover:bg-brand-50 hover:text-brand-700 hover:ring-brand-300"
          >
            <Icon name="close" size="xs" />
            Clear All Filters
          </button>
        )}
      </div>

      <EventGrid events={events} onReset={onReset} />
    </div>
  );
}