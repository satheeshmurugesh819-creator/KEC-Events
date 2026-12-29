import { useEffect, useMemo, useState } from 'react';
import CampusUpdateHeader from '../components/campusUpdates/CampusUpdateHeader.jsx';
import CampusUpdateSearch from '../components/campusUpdates/CampusUpdateSearch.jsx';
import CampusUpdateGrid from '../components/campusUpdates/CampusUpdateGrid.jsx';
import { LoadingState, ErrorState } from '../components/ui/StatusStates.jsx';
import { CAMPUS_UPDATE_CATEGORIES } from '../data/campusUpdates.js';
import { fetchPublishedCampusUpdates } from '../services/campusUpdatesService.js';
import { useAsyncData } from '../hooks/useAsyncData.js';

const SORT_OPTIONS = [
  { value: 'latest', label: 'Latest First' },
  { value: 'oldest', label: 'Oldest First' },
];

function normalizeText(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

function filterUpdates(items, { query, category, sort }) {
  const q = normalizeText(query);

  let filtered = (items || []).filter((item) => {
    if (category !== 'All' && item.category !== category) {
      return false;
    }
    if (q) {
      const haystack = normalizeText(
        [
          item.title,
          item.shortDescription,
          item.description,
          item.category,
          item.guestName,
          item.guestDesignation,
          item.guestOrganization,
        ].join(' '),
      );
      if (!haystack.includes(q)) return false;
    }
    return true;
  });

  if (sort === 'oldest') {
    filtered = [...filtered].reverse();
  }

  return filtered;
}

export default function CampusUpdatesPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('latest');

  const {
    data: updates,
    loading,
    error,
  } = useAsyncData(fetchPublishedCampusUpdates, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filtered = useMemo(
    () => filterUpdates(updates ?? [], { query, category, sort }),
    [updates, query, category, sort],
  );

  const hasQuery = query.trim() !== '';
  const hasCategory = category !== 'All';

  const removeFilter = (type) => {
    if (type === 'query') setQuery('');
    if (type === 'category') setCategory('All');
    if (type === 'sort') setSort('latest');
  };

  const clearAll = () => {
    setQuery('');
    setCategory('All');
    setSort('latest');
  };

  return (
    <main className="min-h-screen bg-slate-50 pt-[4.5rem]">
      <CampusUpdateHeader />

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        {loading ? (
          <LoadingState label="Loading Campus Updates…" />
        ) : error ? (
          <ErrorState />
        ) : (
          <>
            <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-100">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <CampusUpdateSearch value={query} onChange={setQuery} />

                <div className="flex shrink-0 items-center gap-3">
                  <label htmlFor="campus-sort-select" className="text-sm font-semibold text-slate-600">
                    Sort By
                  </label>
                  <select
                    id="campus-sort-select"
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

              <div className="mt-5 flex flex-wrap gap-2">
                {CAMPUS_UPDATE_CATEGORIES.map((cat) => {
                  const isActive = cat === category;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                        isActive
                          ? 'bg-brand-600 text-white shadow-md shadow-brand-600/25'
                          : 'bg-slate-50 text-slate-600 ring-1 ring-slate-200 hover:bg-brand-50 hover:text-brand-700 hover:ring-brand-300'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            {(hasQuery || hasCategory || sort !== 'latest') && (
              <div className="mt-5 flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Active Filters
                </span>
                {hasQuery && (
                  <button
                    type="button"
                    onClick={() => removeFilter('query')}
                    className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-700 transition-colors hover:bg-brand-100"
                  >
                    “{query}”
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
                )}
                {hasCategory && (
                  <button
                    type="button"
                    onClick={() => removeFilter('category')}
                    className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-700 transition-colors hover:bg-brand-100"
                  >
                    {category}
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
                )}
                {sort !== 'latest' && (
                  <button
                    type="button"
                    onClick={() => removeFilter('sort')}
                    className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-700 transition-colors hover:bg-brand-100"
                  >
                    {SORT_OPTIONS.find((o) => o.value === sort)?.label}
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
                )}
                <span className="mx-1 h-4 w-px bg-slate-200" aria-hidden="true" />
                <button
                  type="button"
                  onClick={clearAll}
                  className="text-xs font-semibold text-brand-600 transition-colors hover:text-brand-800"
                >
                  Clear All
                </button>
              </div>
            )}

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <p className="font-display text-sm font-bold text-brand-950">
                {filtered.length}{' '}
                {filtered.length === 1 ? 'Campus Update' : 'Campus Updates'}
              </p>
            </div>

            <div className="mt-6">
              <CampusUpdateGrid
                key={`${category}-${query.trim().toLowerCase()}-${sort}`}
                updates={filtered}
                onReset={clearAll}
              />
            </div>
          </>
        )}
      </section>
    </main>
  );
}
