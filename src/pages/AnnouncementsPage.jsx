import { useEffect, useMemo, useState } from 'react';
import AnnouncementHeader from '../components/announcements/AnnouncementHeader.jsx';
import AnnouncementSearch from '../components/announcements/AnnouncementSearch.jsx';
import AnnouncementGrid from '../components/announcements/AnnouncementGrid.jsx';
import FeaturedAnnouncements from '../components/announcements/FeaturedAnnouncements.jsx';
import { LoadingState, ErrorState } from '../components/ui/StatusStates.jsx';
import {
  ANNOUNCEMENT_CATEGORY_FILTERS,
  ANNOUNCEMENT_YEARS,
  semesterOptionsForYear,
} from '../data/announcements.js';
import { fetchAllAnnouncements } from '../services/announcementsService.js';
import { useAsyncData } from '../hooks/useAsyncData.js';
import { isAnnouncementExpired } from '../utils/announcementUtils.js';

const SORT_OPTIONS = [
  { value: 'latest', label: 'Latest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'important', label: 'Important First' },
];

const SEMESTER_FILTERS = ['All Semesters', 'Semester 1', 'Semester 2'];

const toDateValue = (dateString) => {
  const time = new Date(dateString).getTime();
  return Number.isNaN(time) ? 0 : time;
};

function normalizeText(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

function matchesYear(announcement, yearFilter) {
  if (yearFilter === 'All Years') return true;
  const year = announcement.applicableYear;
  if (!year || year === 'All Years') return true;
  return year === yearFilter;
}

function matchesSemester(announcement, semesterFilter) {
  if (semesterFilter === 'All Semesters') return true;
  const semester = announcement.applicableSemester;
  if (!semester || semester === 'All Semesters' || semester === 'Not Applicable') return true;
  return semester === semesterFilter;
}

function filterAnnouncements(announcements, { query, category, year, semester, sort }) {
  const q = normalizeText(query);

  const filtered = announcements.filter((item) => {
    if (category !== 'All' && item.category !== category) return false;
    if (!matchesYear(item, year)) return false;
    if (!matchesSemester(item, semester)) return false;
    if (q) {
      const haystack = normalizeText(
        [
          item.title,
          item.description,
          item.fullDescription,
          item.category,
          item.department,
          item.applicableYear,
          item.applicableSemester,
        ].join(' '),
      );
      if (!haystack.includes(q)) return false;
    }
    return true;
  });

  switch (sort) {
    case 'oldest':
      return [...filtered].sort(
        (a, b) => toDateValue(a.publishedDate) - toDateValue(b.publishedDate),
      );
    case 'important':
      return [...filtered].sort(
        (a, b) => Number(b.important) - Number(a.important),
      );
    default:
      return [...filtered].sort(
        (a, b) => toDateValue(b.publishedDate) - toDateValue(a.publishedDate),
      );
  }
}

export default function AnnouncementsPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [year, setYear] = useState('All Years');
  const [semester, setSemester] = useState('All Semesters');
  const [sort, setSort] = useState('latest');
  const [showArchived, setShowArchived] = useState(false);

  const {
    data: announcements,
    loading,
    error,
  } = useAsyncData(fetchAllAnnouncements, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Selecting 4th Year removes Semester 2 from the semester filter.
  const semesterFilters = useMemo(() => {
    if (year === 'All Years') return SEMESTER_FILTERS;
    const allowed = semesterOptionsForYear(year);
    return SEMESTER_FILTERS.filter((s) => allowed.includes(s));
  }, [year]);

  useEffect(() => {
    if (!semesterFilters.includes(semester)) setSemester('All Semesters');
  }, [semesterFilters, semester]);

  // Only published notices are shown to students; expired ones move to Archived.
  const { active, archived } = useMemo(() => {
    const published = (announcements ?? []).filter((item) => item.isPublished !== false);
    const activeItems = [];
    const archivedItems = [];
    for (const item of published) {
      if (isAnnouncementExpired(item)) archivedItems.push(item);
      else activeItems.push(item);
    }
    return { active: activeItems, archived: archivedItems };
  }, [announcements]);

  const featured = useMemo(
    () =>
      active
        .filter((item) => item.featured)
        .sort((a, b) => toDateValue(b.publishedDate) - toDateValue(a.publishedDate))
        .slice(0, 3),
    [active],
  );

  const filtered = useMemo(
    () => filterAnnouncements(active, { query, category, year, semester, sort }),
    [active, query, category, year, semester, sort],
  );

  const filteredArchived = useMemo(
    () => filterAnnouncements(archived, { query, category, year, semester, sort }),
    [archived, query, category, year, semester, sort],
  );

  const hasQuery = query.trim() !== '';
  const hasCategory = category !== 'All';
  const hasYear = year !== 'All Years';
  const hasSemester = semester !== 'All Semesters';
  const hasFilter = hasQuery || hasCategory || hasYear || hasSemester || sort !== 'latest';

  const clearAll = () => {
    setQuery('');
    setCategory('All');
    setYear('All Years');
    setSemester('All Semesters');
    setSort('latest');
  };

  const chip = (label, onRemove) => (
    <button
      type="button"
      onClick={onRemove}
      className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-700 transition-colors hover:bg-brand-100"
    >
      {label}
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M18 6 6 18" />
        <path d="m6 6 12 12" />
      </svg>
    </button>
  );

  return (
    <main className="min-h-screen bg-slate-50 pt-[4.5rem]">
      <AnnouncementHeader />

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        {loading ? (
          <LoadingState label="Loading Announcements…" />
        ) : error ? (
          <ErrorState />
        ) : (
          <>
            {featured.length > 0 && (
              <div className="mb-6">
                <FeaturedAnnouncements announcements={featured} />
              </div>
            )}

            <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-100">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <AnnouncementSearch value={query} onChange={setQuery} />

                <div className="flex shrink-0 items-center gap-3">
                  <label htmlFor="sort-select" className="text-sm font-semibold text-slate-600">
                    Sort By
                  </label>
                  <select
                    id="sort-select"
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
                {ANNOUNCEMENT_CATEGORY_FILTERS.map((cat) => {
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

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-2.5 ring-1 ring-slate-200">
                  <label htmlFor="year-select" className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Year
                  </label>
                  <select
                    id="year-select"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    className="flex-1 bg-transparent text-sm font-medium text-slate-700 outline-none"
                  >
                    {ANNOUNCEMENT_YEARS.map((y) => (
                      <option key={y} value={y}>{y}</option>
                    ))}
                  </select>
                </div>
                <div className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-2.5 ring-1 ring-slate-200">
                  <label htmlFor="semester-select" className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Semester
                  </label>
                  <select
                    id="semester-select"
                    value={semester}
                    onChange={(e) => setSemester(e.target.value)}
                    className="flex-1 bg-transparent text-sm font-medium text-slate-700 outline-none"
                  >
                    {semesterFilters.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {hasFilter && (
              <div className="mt-5 flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Active Filters
                </span>
                {hasQuery && chip(`“${query}”`, () => setQuery(''))}
                {hasCategory && chip(category, () => setCategory('All'))}
                {hasYear && chip(year, () => setYear('All Years'))}
                {hasSemester && chip(semester, () => setSemester('All Semesters'))}
                {sort !== 'latest' && chip(SORT_OPTIONS.find((o) => o.value === sort)?.label, () => setSort('latest'))}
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
                {filtered.length === 1 ? 'Announcement' : 'Announcements'}
              </p>
            </div>

            <div className="mt-6">
              <AnnouncementGrid
                key={`${category}-${year}-${semester}-${query.trim().toLowerCase()}-${sort}`}
                announcements={filtered}
                onReset={clearAll}
              />
            </div>

            {filteredArchived.length > 0 && (
              <div className="mt-12 border-t border-slate-200 pt-8">
                <button
                  type="button"
                  onClick={() => setShowArchived((v) => !v)}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 ring-1 ring-slate-200 transition-colors hover:bg-slate-50"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform ${showArchived ? 'rotate-180' : ''}`} aria-hidden="true">
                    <path d="m6 10 6 6 6-6" />
                  </svg>
                  {showArchived ? 'Hide' : 'Show'} Archived ({filteredArchived.length})
                </button>

                {showArchived && (
                  <div className="mt-6 opacity-80">
                    <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Archived announcements
                    </p>
                    <AnnouncementGrid announcements={filteredArchived} onReset={clearAll} />
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </section>
    </main>
  );
}
