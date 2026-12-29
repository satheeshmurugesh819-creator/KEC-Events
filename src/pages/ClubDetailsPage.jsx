import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import ClubDetailsHero from '../components/clubs/ClubDetailsHero.jsx';
import ClubActivities from '../components/clubs/ClubActivities.jsx';
import ClubCoordinator from '../components/clubs/ClubCoordinator.jsx';
import ClubEvents from '../components/clubs/ClubEvents.jsx';
import SectionTitle from '../components/ui/SectionTitle.jsx';
import Icon from '../components/ui/Icon.jsx';
import { LoadingState, ErrorState } from '../components/ui/StatusStates.jsx';
import { fetchClubById } from '../services/clubsService.js';
import { fetchAllEvents } from '../services/eventsService.js';
import { useAsyncData } from '../hooks/useAsyncData.js';

const STATUS_STYLE = {
  Upcoming: 'bg-emerald-100 text-emerald-700',
  Ongoing: 'bg-brand-100 text-brand-700',
  Completed: 'bg-slate-100 text-slate-500',
};

function ClubDetailsBody({ club, allEvents }) {
  const clubEvents = allEvents.filter((e) => e.clubId === club.id);
  const upcomingEvents = clubEvents.filter((e) => e.status === 'Upcoming');
  const conductedEvents = clubEvents.filter((e) => e.status !== 'Upcoming');

  return (
    <main className="bg-slate-50 pb-20 pt-[4.5rem] md:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav className="animate-fade-up" aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm">
            <li>
              <Link to="/" className="font-medium text-brand-600 transition-colors hover:text-brand-700">Home</Link>
            </li>
            <li aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-slate-400"><path d="m9 6 6 6-6 6" /></svg>
            </li>
            <li>
              <Link to="/clubs" className="font-medium text-brand-600 transition-colors hover:text-brand-700">Clubs</Link>
            </li>
            <li aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-slate-400"><path d="m9 6 6 6-6 6" /></svg>
            </li>
            <li aria-current="page" className="max-w-[12rem] truncate font-medium text-slate-500">{club.name}</li>
          </ol>
        </nav>

        <div className="mt-6 md:mt-8">
          <ClubDetailsHero club={club} />
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-10">
            {/* About */}
            <section aria-labelledby="club-about">
              <div className="animate-fade-up">
                <SectionTitle
                  title="About the Club"
                  icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 7.5 14.2 4l2.8 3.5H21v2H17l-2.8-3.5L12 7.5Z" /><path d="M5 21V3h14v18H5Z" /><path d="M9 10h6M9 14h4" /></svg>}
                />
              </div>
              <div className="animate-fade-up delay-100">
                <p className="max-w-2xl text-base leading-relaxed text-slate-600">{club.description}</p>
              </div>
            </section>

            {/* Mission */}
            <section aria-labelledby="club-mission" className="animate-fade-up delay-100">
              <div className="rounded-3xl bg-gradient-to-br from-brand-600 to-brand-800 p-8 text-white shadow-xl shadow-brand-900/20">
                <p className="text-xs font-semibold uppercase tracking-wider text-white/70">Our Mission</p>
                <p className="mt-3 font-display text-lg font-bold leading-snug md:text-xl">{club.mission}</p>
              </div>
            </section>

            {/* Activities */}
            <section aria-labelledby="club-activities">
              <div className="animate-fade-up delay-200">
                <SectionTitle
                  title="What We Do"
                  icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m8 4 8 4-8 4Z" /><path d="M4 12v6a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6" /></svg>}
                />
              </div>
              <ClubActivities activities={club.activities} />
            </section>
          </div>

          <div className="space-y-6">
            <div className="animate-fade-up delay-100">
              <ClubCoordinator club={club} />
            </div>

            {/* Events Conducted */}
            {conductedEvents.length > 0 && (
              <section aria-labelledby="conducted-title" className="animate-fade-up delay-200 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
                <SectionTitle
                  title="Events Conducted"
                  icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 12l2 2 4-4" /><circle cx="12" cy="12" r="9" /></svg>}
                />
                <ul className="space-y-3">
                  {conductedEvents.map((event) => (
                    <li key={event.id}>
                      <Link
                        to={`/events/${event.id}`}
                        className="group flex items-center justify-between rounded-2xl bg-slate-50 px-5 py-3 transition-colors hover:bg-brand-50"
                      >
                        <div>
                          <span className="text-sm font-semibold text-brand-950">{event.title}</span>
                          <p className="text-xs text-slate-500">{event.date}</p>
                        </div>
                        <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${STATUS_STYLE[event.status]}`}>
                          {event.status}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>

        {/* Upcoming Club Events */}
        <section aria-labelledby="upcoming-club-events" className="mt-14 border-t border-slate-200/80 pt-14 md:pt-16">
          <SectionTitle
            title="Upcoming Club Events"
            icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="17" rx="3" /><path d="M8 2v4M16 2v4M3 10h18" /></svg>}
          />
          <ClubEvents events={upcomingEvents} />
        </section>

        {/* Back to Clubs */}
        <div className="mt-14 flex animate-fade-up justify-center">
          <Link
            to="/clubs"
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-700 ring-1 ring-slate-200 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-50 hover:ring-brand-300"
          >
            <Icon name="arrowRight" size="sm" className="rotate-180" />
            Back to Clubs
          </Link>
        </div>
      </div>
    </main>
  );
}

export default function ClubDetailsPage() {
  const { clubId } = useParams();
  const {
    data: club,
    loading,
    error,
  } = useAsyncData(() => fetchClubById(clubId), [clubId]);
  const { data: allEvents } = useAsyncData(fetchAllEvents, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [clubId]);

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-50 pb-20 pt-[4.5rem]">
        <LoadingState label="Loading Club…" />
      </main>
    );
  }

  if (error) {
    return (
      <main className="min-h-screen bg-slate-50 pb-20 pt-[4.5rem]">
        <ErrorState />
      </main>
    );
  }

  if (!club) {
    return (
      <main className="inline-flex min-h-screen w-full items-center justify-center bg-slate-50 px-4 pt-[4.5rem]">
        <div className="relative w-full max-w-lg overflow-hidden rounded-[2.5rem] bg-white px-6 py-16 text-center shadow-xl shadow-brand-900/5 ring-1 ring-slate-100">
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div className="absolute -left-20 -top-20 h-56 w-56 rounded-full bg-brand-600/10 blur-3xl" />
            <div className="absolute -bottom-24 -right-16 h-56 w-56 rounded-full bg-accent-400/15 blur-3xl" />
          </div>
          <span className="relative mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-gradient-to-br from-brand-600 to-brand-800 text-white shadow-lg shadow-brand-900/20">
            <Icon name="layers" size="xl" />
          </span>
          <h1 className="relative mt-7 font-display text-3xl font-bold text-brand-950 md:text-4xl">Club Not Found</h1>
          <p className="relative mx-auto mt-4 max-w-sm text-slate-600">
            Sorry, the club you are looking for is unavailable.
          </p>
          <Link
            to="/clubs"
            className="relative mt-9 inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-700"
          >
            <Icon name="arrowRight" size="sm" className="rotate-180" />
            Back to Clubs
          </Link>
        </div>
      </main>
    );
  }

  return <ClubDetailsBody club={club} allEvents={allEvents ?? []} />;
}