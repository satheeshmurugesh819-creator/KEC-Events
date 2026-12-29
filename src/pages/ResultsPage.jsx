import { useEffect, useMemo, useState } from 'react';
import ResultsHeader from '../components/results/ResultsHeader.jsx';
import ResultsSearch from '../components/results/ResultsSearch.jsx';
import ResultsFilters from '../components/results/ResultsFilters.jsx';
import ResultsGrid from '../components/results/ResultsGrid.jsx';
import FeaturedWinners from '../components/results/FeaturedWinners.jsx';
import { LoadingState, ErrorState } from '../components/ui/StatusStates.jsx';
import { RESULT_YEARS } from '../data/results.js';
import { fetchAllResults } from '../services/resultsService.js';
import { useAsyncData } from '../hooks/useAsyncData.js';

const SORT_OPTIONS = [
  { value: 'latest', label: 'Latest Results' },
  { value: 'oldest', label: 'Oldest Results' },
  { value: 'name-az', label: 'Event Name A–Z' },
  { value: 'name-za', label: 'Event Name Z–A' },
];

const toDateValue = (dateString) => new Date(dateString).getTime();

function normalizeText(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

function matchesPosition(result, position) {
  switch (position) {
    case 'All':
      return true;
    case 'Winner':
      return Boolean(result.winner);
    case 'Runner-up':
      return Boolean(result.runnerUp);
    case 'Third Place':
      return Boolean(result.thirdPlace);
    case 'Special Award':
      return result.specialAwards.length > 0;
    default:
      return true;
  }
}

function filterResults(results, { query, category, year, position, sort }) {
  const q = normalizeText(query);
  const yearValue = year === 'All Years' ? null : year;

  let filtered = results.filter((result) => {
    if (category !== 'All' && result.category !== category) return false;
    if (yearValue && !result.date.includes(yearValue)) return false;
    if (!matchesPosition(result, position)) return false;
    if (q) {
      const haystack = normalizeText(
        [
          result.eventName,
          result.category,
          result.winner,
          result.runnerUp,
          result.thirdPlace,
          result.winnerDepartment,
          ...result.specialAwards.map((a) => `${a.title} ${a.name}`),
        ].join(' '),
      );
      if (!haystack.includes(q)) return false;
    }
    return true;
  });

  switch (sort) {
    case 'oldest':
      filtered = [...filtered].sort(
        (a, b) => toDateValue(a.date) - toDateValue(b.date),
      );
      break;
    case 'name-az':
      filtered = [...filtered].sort((a, b) =>
        a.eventName.localeCompare(b.eventName),
      );
      break;
    case 'name-za':
      filtered = [...filtered].sort((a, b) =>
        b.eventName.localeCompare(a.eventName),
      );
      break;
    default:
      filtered = [...filtered].sort(
        (a, b) => toDateValue(b.date) - toDateValue(a.date),
      );
  }

  return filtered;
}

export default function ResultsPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [year, setYear] = useState('All Years');
  const [position, setPosition] = useState('All');
  const [sort, setSort] = useState('latest');

  const {
    data: results,
    loading,
    error,
  } = useAsyncData(fetchAllResults, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const featured = useMemo(
    () =>
      (results ?? [])
        .filter((r) => r.featured)
        .sort((a, b) => toDateValue(b.date) - toDateValue(a.date))
        .slice(0, 4),
    [results],
  );

  const filtered = useMemo(
    () => filterResults(results ?? [], { query, category, year, position, sort }),
    [results, query, category, year, position, sort],
  );

  const setFilter = ({ type, value }) => {
    if (type === 'category') setCategory(value);
    if (type === 'year') setYear(value);
    if (type === 'position') setPosition(value);
  };

  const removeFilter = (type) => {
    if (type === 'query') setQuery('');
    if (type === 'category') setCategory('All');
    if (type === 'year') setYear('All Years');
    if (type === 'position') setPosition('All');
    if (type === 'sort') setSort('latest');
  };

  const hasActiveFilters =
    query.trim() !== '' ||
    category !== 'All' ||
    year !== 'All Years' ||
    position !== 'All' ||
    sort !== 'latest';

  const clearAll = () => {
    setQuery('');
    setCategory('All');
    setYear('All Years');
    setPosition('All');
    setSort('latest');
  };

  const activeChips = [
    { type: 'query', label: query && `“${query}”`, active: query.trim() !== '' },
    { type: 'category', label: category, active: category !== 'All' },
    { type: 'year', label: year, active: year !== 'All Years' },
    { type: 'position', label: position, active: position !== 'All' },
    {
      type: 'sort',
      label: SORT_OPTIONS.find((o) => o.value === sort)?.label,
      active: sort !== 'latest',
    },
  ].filter((chip) => chip.active && chip.label);

  return (
    <main className="min-h-screen bg-slate-50 pt-[4.5rem]">
      <ResultsHeader />

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        {loading ? (
          <LoadingState label="Loading Results…" />
        ) : error ? (
          <ErrorState />
        ) : (
          <>
            {featured.length > 0 && (
              <div className="mb-6">
                <FeaturedWinners results={featured} />
              </div>
            )}

            <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-100">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <ResultsSearch value={query} onChange={setQuery} />

                <div className="flex shrink-0 items-center gap-3">
                  <label htmlFor="results-sort" className="text-sm font-semibold text-slate-600">
                    Sort By
                  </label>
                  <select
                    id="results-sort"
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    className="rounded-full border border-slate-200 bg-white py-2.5 pl-4 pr-9 text-sm font-medium text-slate-700 shadow-sm outline-none transition-all focus:border-brand-400 focus:ring-4 focus:ring-brand-100"
                  >
                    {SORT_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <ResultsFilters
                  category={category}
                  year={year}
                  position={position}
                  years={RESULT_YEARS}
                  onChange={setFilter}
                />
              </div>
            </div>

            {hasActiveFilters && (
              <div className="mt-5 flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Active Filters
                </span>
                {activeChips.map((chip) => (
                  <button
                    key={chip.type}
                    type="button"
                    onClick={() => removeFilter(chip.type)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-700 transition-colors hover:bg-brand-100"
                  >
                    {chip.label}
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M18 6 6 18" />
                      <path d="m6 6 12 12" />
                    </svg>
                  </button>
                ))}
                <span className="mx-1 h-4 w-px bg-slate-200" aria-hidden="true" />
                <button
                  type="button"
                  onClick={clearAll}
                  className="text-xs font-semibold text-brand-600 transition-colors hover:text-brand-800"
                >
                  Clear All Filters
                </button>
              </div>
            )}

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <p className="font-display text-sm font-bold text-brand-950">
                {filtered.length} {filtered.length === 1 ? 'Result' : 'Results'}
              </p>
            </div>

            <div className="mt-6">
              <ResultsGrid
                key={`${category}-${year}-${position}-${query.trim().toLowerCase()}-${sort}`}
                results={filtered}
                onReset={clearAll}
              />
            </div>
          </>
        )}
      </section>
    </main>
  );
}