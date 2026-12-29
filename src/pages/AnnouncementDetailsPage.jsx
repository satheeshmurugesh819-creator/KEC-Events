import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import AnnouncementDetails from '../components/announcements/AnnouncementDetails.jsx';
import RelatedEvent from '../components/announcements/RelatedEvent.jsx';
import RelatedClub from '../components/announcements/RelatedClub.jsx';
import Icon from '../components/ui/Icon.jsx';
import { LoadingState, ErrorState } from '../components/ui/StatusStates.jsx';
import { fetchAnnouncementById } from '../services/announcementsService.js';
import { fetchAllEvents } from '../services/eventsService.js';
import { fetchAllClubs } from '../services/clubsService.js';
import { useAsyncData } from '../hooks/useAsyncData.js';
import { isNewAnnouncement } from '../utils/announcementUtils.js';

function AnnouncementDetailsBody({ announcement, allEvents, allClubs }) {
  const relatedEvent = announcement.eventId
    ? allEvents.find((e) => e.id === announcement.eventId)
    : null;
  const relatedClub = announcement.clubId
    ? allClubs.find((c) => c.id === announcement.clubId)
    : null;

  return (
    <div className="mx-auto max-w-4xl">
      <nav className="animate-fade-up" aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1.5 text-sm">
          <li>
            <Link to="/" className="font-medium text-brand-600 transition-colors hover:text-brand-700">Home</Link>
          </li>
          <li aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-slate-400"><path d="m9 6 6 6-6 6" /></svg>
          </li>
          <li>
            <Link to="/announcements" className="font-medium text-brand-600 transition-colors hover:text-brand-700">Announcements</Link>
          </li>
          <li aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-slate-400"><path d="m9 6 6 6-6 6" /></svg>
          </li>
          <li aria-current="page" className="max-w-[14rem] truncate font-medium text-slate-500">
            {announcement.title}
          </li>
        </ol>
      </nav>

      <article className="mt-6 md:mt-8">
        <header className="animate-fade-up delay-100">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 ring-1 ring-brand-200">
              {announcement.category}
            </span>
            {announcement.important && (
              <span className="inline-flex items-center rounded-full bg-red-600 px-3 py-1 text-xs font-bold text-white shadow-sm shadow-red-600/25">
                Important
              </span>
            )}
            {isNewAnnouncement(announcement) && (
              <span className="inline-flex items-center rounded-full bg-accent-400 px-2.5 py-1 text-[0.65rem] font-extrabold uppercase tracking-wider text-brand-950 shadow-sm shadow-accent-500/25">
                New
              </span>
            )}
          </div>
          <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight text-brand-950 sm:text-4xl">
            {announcement.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            {announcement.description}
          </p>
        </header>

        <div className="mt-8">
          <AnnouncementDetails announcement={announcement} />
        </div>

        <div className="mt-12 grid gap-8 border-t border-slate-200 pt-12 sm:grid-cols-2">
          <RelatedEvent event={relatedEvent} />
          <RelatedClub club={relatedClub} />
        </div>
      </article>

      <div className="mt-12 flex animate-fade-up justify-center">
        <Link
          to="/announcements"
          className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-700 ring-1 ring-slate-200 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-50 hover:ring-brand-300"
        >
          <Icon name="arrowRight" size="sm" className="rotate-180" />
          Back to Announcements
        </Link>
      </div>
    </div>
  );
}

export default function AnnouncementDetailsPage() {
  const { announcementId } = useParams();
  const {
    data: announcement,
    loading,
    error,
  } = useAsyncData(() => fetchAnnouncementById(announcementId), [announcementId]);
  const { data: allEvents } = useAsyncData(fetchAllEvents, []);
  const { data: allClubs } = useAsyncData(fetchAllClubs, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [announcementId]);

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-50 pb-20 pt-[4.5rem]">
        <LoadingState label="Loading Announcement…" />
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

  if (!announcement) {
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
          <h1 className="relative mt-7 font-display text-3xl font-bold text-brand-950 md:text-4xl">
            Announcement Not Found
          </h1>
          <p className="relative mx-auto mt-4 max-w-sm text-slate-600">
            Sorry, the announcement you are looking for is unavailable.
          </p>
          <Link
            to="/announcements"
            className="relative mt-9 inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-700"
          >
            <Icon name="arrowRight" size="sm" className="rotate-180" />
            Back to Announcements
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 pb-20 pt-[4.5rem] md:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnnouncementDetailsBody
          announcement={announcement}
          allEvents={allEvents ?? []}
          allClubs={allClubs ?? []}
        />
      </div>
    </main>
  );
}