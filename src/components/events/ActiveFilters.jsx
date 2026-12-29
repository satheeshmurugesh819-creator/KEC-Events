import { DEFAULT_CATEGORY, DEFAULT_STATUS, DEFAULT_DATE_FILTER, DEFAULT_VENUE } from '../../utils/eventFilters.js';
import Icon from '../ui/Icon.jsx';

export default function ActiveFilters({ filters, onRemove }) {
  const chips = [];

  if (filters.query.trim() !== '') {
    chips.push({ key: 'query', label: `"${filters.query.trim()}"` });
  }
  if (filters.category !== DEFAULT_CATEGORY) {
    chips.push({ key: 'category', label: filters.category });
  }
  if (filters.status !== DEFAULT_STATUS) {
    chips.push({ key: 'status', label: filters.status });
  }
  if (filters.dateFilter !== DEFAULT_DATE_FILTER) {
    chips.push({ key: 'dateFilter', label: filters.dateFilter });
  }
  if (filters.venue !== DEFAULT_VENUE) {
    chips.push({ key: 'venue', label: filters.venue });
  }

  if (chips.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm font-semibold text-slate-500">Active Filters:</span>
      {chips.map((chip) => (
        <span
          key={chip.key}
          className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 py-1 pl-3.5 pr-1.5 text-sm font-medium text-brand-700 ring-1 ring-brand-200/70"
        >
          {chip.label}
          <button
            type="button"
            onClick={() => onRemove(chip.key)}
            aria-label={`Remove filter ${chip.label}`}
            className="grid h-5 w-5 place-items-center rounded-full bg-brand-100 text-brand-700 transition-colors hover:bg-brand-600 hover:text-white"
          >
            <Icon name="close" size="xs" />
          </button>
        </span>
      ))}
    </div>
  );
}