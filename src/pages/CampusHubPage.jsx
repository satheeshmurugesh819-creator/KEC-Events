import { useEffect, useMemo, useState } from 'react';
import CampusHubHeader from '../components/campusHub/CampusHubHeader.jsx';
import EventSearch from '../components/events/EventSearch.jsx';
import ClubSearch from '../components/clubs/ClubSearch.jsx';
import OptionPills from '../components/events/OptionPills.jsx';
import EventGrid from '../components/events/EventGrid.jsx';
import ClubGrid from '../components/clubs/ClubGrid.jsx';
import Icon from '../components/ui/Icon.jsx';
import { LoadingState, ErrorState } from '../components/ui/StatusStates.jsx';
import { CATEGORY_FILTERS } from '../data/events.js';
import { CLUB_CATEGORIES } from '../data/clubs.js';
import { fetchAllEvents } from '../services/eventsService.js';
import { fetchAllClubs } from '../services/clubsService.js';
import { useAsyncData } from '../hooks/useAsyncData.js';

const STATUS_ORDER = { Upcoming: 0, Ongoing: 1, Completed: 2 };

const TABS = [
  { id: 'events', label: 'Events & Programs', icon: 'calendar' },
  { id: 'clubs', label: 'Clubs & Communities', icon: 'users' },
];

function normalizeText(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

function filterEvents(events, { query, category }) {
  const q = normalizeText(query);
  return events.filter((event) => {
    if (category !== 'All' && event.category !== category) return false;
    if (q) {
      const haystack = normalizeText(
        [event.title, event.category, event.description, event.venue, event.organizer].join(' '),
      );
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}

function filterClubs(clubs, { query, category }) {
  const q = normalizeText(query);
  return clubs.filter((club) => {
    if (category !== 'All' && club.category !== category) return false;
    if (q) {
      const haystack = normalizeText(
        [club.name, club.category, club.shortDescription, club.description, ...(club.activities || [])].join(' '),
      );
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}

// Prefer the admin-managed official/registration link; fall back to the event
// details page (where registration details live) so the action is never missing.
function registrationLinkFor(event) {
  const link = event?.officialLink;
  if (link && link !== '#' && link.trim() !== '') return link;
  return `/events/${event.id}`;
}

export default function CampusHubPage() {
  const [tab, setTab] = useState('events');
  const [query, setQuery] = useState('');
  const [eventCategory, setEventCategory] = useState('All');
  const [clubCategory, setClubCategory] = useState('All');

  const {
    data: events,
    loading: eventsLoading,
    error: eventsError,
  } = useAsyncData(fetchAllEvents, []);
  const {
    data: clubs,
    loading: clubsLoading,
    error: clubsError,
  } = useAsyncData(fetchAllClubs, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const orderedEvents = useMemo(
    () =>
      (events ?? [])
        .slice()
        .sort((a, b) => {
          const statusDiff =
            (STATUS_ORDER[a.status] ?? 3) - (STATUS_ORDER[b.status] ?? 3);
          if (statusDiff !== 0) return statusDiff;
          return new Date(a.dateISO ?? 0) - new Date(b.dateISO ?? 0);
        }),
    [events],
  );

  const filteredEvents = useMemo(
    () => filterEvents(orderedEvents, { query, category: eventCategory }),
    [orderedEvents, query, eventCategory],
  );

  const filteredClubs = useMemo(
    () => filterClubs(clubs ?? [], { query, category: clubCategory }),
    [clubs, query, clubCategory],
  );

  const showEvents = tab === 'events';
  const loading = showEvents ? eventsLoading : clubsLoading;
  const error = showEvents ? eventsError : clubsError;

  const switchTab = (id) => {
    if (id === tab) return;
    setTab(id);
    setQuery('');
  };

  const resetActive = () => {
    setQuery('');
    if (showEvents) setEventCategory('All');
    else setClubCategory('All');
  };

  const eventsActive = query.trim() !== '' || eventCategory !== 'All';
  const clubsActive = query.trim() !== '' || clubCategory !== 'All';
  const activeFilters = showEvents ? eventsActive : clubsActive;
  const resultCount = showEvents ? filteredEvents.length : filteredClubs.length;
  const resultLabel = showEvents ? 'Event' : 'Club';

  return (
    <main className="min-h-screen bg-slate-50 pt-[4.5rem]">
      <CampusHubHeader />

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        {/* Segmented control */}
        <div className="mx-auto flex max-w-lg gap-1.5 rounded-full bg-white p-1.5 shadow-sm ring-1 ring-slate-100">
          {TABS.map((item) => {
            const active = tab === item.id;
            const count = item.id === 'events' ? events?.length ?? 0 : clubs?.length ?? 0;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => switchTab(item.id)}
                aria-pressed={active}
                className={`inline-flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
                  active
                    ? 'bg-brand-600 text-white shadow-md shadow-brand-600/25'
                    : 'text-slate-600 hover:bg-brand-50 hover:text-brand-700'
                }`}
              >
                <Icon name={item.icon} size="sm" />
                <span className="hidden sm:inline">{item.label}</span>
                <span className="sm:hidden">{item.id === 'events' ? 'Events' : 'Clubs'}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                    active ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {loading ? (
          <LoadingState label={showEvents ? 'Loading Events…' : 'Loading Clubs…'} />
        ) : error ? (
          <ErrorState />
        ) : (
          <>
            <div className="mt-8 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-100">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                {showEvents ? (
                  <EventSearch value={query} onChange={setQuery} />
                ) : (
                  <ClubSearch value={query} onChange={setQuery} />
                )}
                {activeFilters && (
                  <button
                    type="button"
                    onClick={resetActive}
                    className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 ring-1 ring-slate-200 transition-all duration-200 hover:bg-brand-50 hover:text-brand-700 hover:ring-brand-300"
                  >
                    <Icon name="close" size="xs" />
                    Clear Filters
                  </button>
                )}
              </div>

              <div className="mt-5">
                {showEvents ? (
                  <OptionPills
                    label="Filter events by category"
                    options={CATEGORY_FILTERS}
                    value={eventCategory}
                    onChange={setEventCategory}
                  />
                ) : (
                  <OptionPills
                    label="Filter clubs by category"
                    options={CLUB_CATEGORIES}
                    value={clubCategory}
                    onChange={setClubCategory}
                  />
                )}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <p className="inline-flex items-center gap-2 font-display text-sm font-bold text-brand-950">
                <Icon name={showEvents ? 'calendar' : 'layers'} size="sm" className="text-brand-600" />
                {resultCount} {resultCount === 1 ? resultLabel : `${resultLabel}s`}
              </p>
              {showEvents && (
                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Upcoming
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 ring-1 ring-brand-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
                    Ongoing
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 ring-1 ring-slate-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
                    Completed
                  </span>
                </div>
              )}
            </div>

            <div className="mt-6">
              {showEvents ? (
                <EventGrid
                  key={`events-${eventCategory}-${query.trim().toLowerCase()}`}
                  events={filteredEvents}
                  onReset={resetActive}
                  registerLinkFor={registrationLinkFor}
                />
              ) : (
                <ClubGrid
                  key={`clubs-${clubCategory}-${query.trim().toLowerCase()}`}
                  clubs={filteredClubs}
                  onReset={resetActive}
                />
              )}
            </div>
          </>
        )}
      </section>
    </main>
  );
}
