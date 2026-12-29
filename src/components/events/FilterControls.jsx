import CategoryFilter from './CategoryFilter.jsx';
import StatusFilter from './StatusFilter.jsx';
import DateFilter from './DateFilter.jsx';
import VenueFilter from './VenueFilter.jsx';
import SortDropdown from './SortDropdown.jsx';

export default function FilterControls({ filters, setters, venues }) {
  return (
    <div className="space-y-4">
      <CategoryFilter value={filters.category} onChange={setters.category} />

      <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
        <StatusFilter value={filters.status} onChange={setters.status} />
        <DateFilter value={filters.dateFilter} onChange={setters.dateFilter} />
        <div className="flex flex-wrap items-center gap-3">
          <VenueFilter value={filters.venue} onChange={setters.venue} venues={venues} />
          <SortDropdown value={filters.sortBy} onChange={setters.sortBy} />
        </div>
      </div>
    </div>
  );
}