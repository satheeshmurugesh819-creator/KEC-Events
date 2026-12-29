import { useEffect, useMemo, useState } from 'react';
import ClubsHeader from '../components/clubs/ClubsHeader.jsx';
import ClubSearch from '../components/clubs/ClubSearch.jsx';
import OptionPills from '../components/events/OptionPills.jsx';
import ClubGrid from '../components/clubs/ClubGrid.jsx';
import Icon from '../components/ui/Icon.jsx';
import { LoadingState, ErrorState } from '../components/ui/StatusStates.jsx';
import { CLUB_CATEGORIES } from '../data/clubs.js';
import { fetchAllClubs } from '../services/clubsService.js';
import { useAsyncData } from '../hooks/useAsyncData.js';

const CATEGORY_OPTIONS = CLUB_CATEGORIES;

function normalizeText(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

function filterClubs(clubs, { query, category }) {
  const q = normalizeText(query);
  return clubs.filter((club) => {
    if (category !== 'All' && club.category !== category) return false;
    if (q) {
      const haystack = normalizeText(
        [club.name, club.category, club.shortDescription, club.description, ...club.activities].join(' '),
      );
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}

export default function ClubsPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const {
    data: clubs,
    loading,
    error,
  } = useAsyncData(fetchAllClubs, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filtered = useMemo(
    () => filterClubs(clubs ?? [], { query, category }),
    [clubs, query, category],
  );

  const filtersActive = query.trim() !== '' || category !== 'All';
  const resetKey = `${category}-${query.trim().toLowerCase()}`;

  const resetFilters = () => {
    setQuery('');
    setCategory('All');
  };

  return (
    <main className="min-h-screen bg-slate-50 pt-[4.5rem]">
      <ClubsHeader />

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        {loading ? (
          <LoadingState label="Loading Clubs…" />
        ) : error ? (
          <ErrorState />
        ) : (
          <>
            <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-100">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <ClubSearch value={query} onChange={setQuery} />
                {filtersActive && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 ring-1 ring-slate-200 transition-all duration-200 hover:bg-brand-50 hover:text-brand-700 hover:ring-brand-300"
                  >
                    <Icon name="close" size="xs" />
                    Clear Filters
                  </button>
                )}
              </div>

              <div className="mt-5">
                <OptionPills
                  label="Filter clubs by category"
                  options={CATEGORY_OPTIONS}
                  value={category}
                  onChange={setCategory}
                />
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <p className="inline-flex items-center gap-2 font-display text-sm font-bold text-brand-950">
                <Icon name="layers" size="sm" className="text-brand-600" />
                {filtered.length} {filtered.length === 1 ? 'Club' : 'Clubs'}
              </p>
            </div>

            <div className="mt-6">
              <ClubGrid key={resetKey} clubs={filtered} onReset={resetFilters} />
            </div>
          </>
        )}
      </section>
    </main>
  );
}