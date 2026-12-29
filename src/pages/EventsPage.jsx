import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import EventsHeader from '../components/events/EventsHeader.jsx';
import EventSearch from '../components/events/EventSearch.jsx';
import EventFilters from '../components/events/EventFilters.jsx';
import ActiveFilters from '../components/events/ActiveFilters.jsx';
import EventResults from '../components/events/EventResults.jsx';
import FilterPanel from '../components/events/FilterPanel.jsx';
import Icon from '../components/ui/Icon.jsx';
import { LoadingState, ErrorState } from '../components/ui/StatusStates.jsx';
import { CATEGORY_FILTERS } from '../data/events.js';
import { fetchAllEvents } from '../services/eventsService.js';
import { useAsyncData } from '../hooks/useAsyncData.js';
import {
  DEFAULT_CATEGORY,
  DEFAULT_STATUS,
  DEFAULT_DATE_FILTER,
  DEFAULT_VENUE,
  DEFAULT_SORT,
  filterEvents,
  sortEvents,
  deriveVenueOptions,
  countActiveFilters,
} from '../utils/eventFilters.js';

export default function EventsPage() {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  const queryParam = searchParams.get('q');

  const [query, setQuery] = useState(
    queryParam || '',
  );
  const [category, setCategory] = useState(
    categoryParam && CATEGORY_FILTERS.includes(categoryParam) ? categoryParam : DEFAULT_CATEGORY,
  );
  const [status, setStatus] = useState(DEFAULT_STATUS);
  const [dateFilter, setDateFilter] = useState(DEFAULT_DATE_FILTER);
  const [venue, setVenue] = useState(DEFAULT_VENUE);
  const [sortBy, setSortBy] = useState(DEFAULT_SORT);
  const [panelOpen, setPanelOpen] = useState(false);

  const {
    data: events,
    loading,
    error,
  } = useAsyncData(fetchAllEvents, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const cp = searchParams.get('category');
    const qp = searchParams.get('q');
    if (cp && CATEGORY_FILTERS.includes(cp)) setCategory(cp);
    if (qp) setQuery(qp);
  }, [searchParams]);

  const venues = useMemo(() => deriveVenueOptions(events ?? []), [events]);

  const results = useMemo(
    () => sortEvents(filterEvents(events ?? [], { query, category, status, dateFilter, venue }), sortBy),
    [events, query, category, status, dateFilter, venue, sortBy],
  );

  const filters = { query, category, status, dateFilter, venue, sortBy };
  const setters = { query: setQuery, category: setCategory, status: setStatus, dateFilter: setDateFilter, venue: setVenue, sortBy: setSortBy };
  const activeCount = countActiveFilters(filters);

  const resetKey = [query, category, status, dateFilter, venue, sortBy].join('|');

  const handleRemove = (key) => {
    if (key === 'query') setQuery('');
    if (key === 'category') setCategory(DEFAULT_CATEGORY);
    if (key === 'status') setStatus(DEFAULT_STATUS);
    if (key === 'dateFilter') setDateFilter(DEFAULT_DATE_FILTER);
    if (key === 'venue') setVenue(DEFAULT_VENUE);
  };

  const handleClearAll = () => {
    setQuery('');
    setCategory(DEFAULT_CATEGORY);
    setStatus(DEFAULT_STATUS);
    setDateFilter(DEFAULT_DATE_FILTER);
    setVenue(DEFAULT_VENUE);
    setSortBy(DEFAULT_SORT);
  };

  return (
    <main className="min-h-screen bg-slate-50 pt-[4.5rem]">
      <EventsHeader />

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        {loading ? (
          <LoadingState label="Loading Events…" />
        ) : error ? (
          <ErrorState />
        ) : (
          <>
            <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-100">
              <div className="flex flex-col items-start gap-4 lg:flex-row lg:items-center lg:justify-between">
                <EventSearch value={query} onChange={setQuery} />
                {activeCount > 0 && (
                  <button
                    type="button"
                    onClick={handleClearAll}
                    className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 ring-1 ring-slate-200 transition-all duration-200 hover:bg-brand-50 hover:text-brand-700 hover:ring-brand-300"
                  >
                    <Icon name="close" size="xs" />
                    Clear All Filters
                  </button>
                )}
              </div>

              <EventFilters
                filters={filters}
                setters={setters}
                venues={venues}
                activeCount={activeCount}
                onOpenMobile={() => setPanelOpen(true)}
              />
            </div>

            <div className="mt-5">
              <ActiveFilters filters={filters} onRemove={handleRemove} />
            </div>

            <EventResults
              key={resetKey}
              events={results}
              initialTotal={events.length}
              onReset={handleClearAll}
              onClearAll={handleClearAll}
            />

            <FilterPanel
              open={panelOpen}
              filters={filters}
              setters={setters}
              venues={venues}
              onClose={() => setPanelOpen(false)}
              onClearAll={handleClearAll}
            />
          </>
        )}
      </section>
    </main>
  );
}