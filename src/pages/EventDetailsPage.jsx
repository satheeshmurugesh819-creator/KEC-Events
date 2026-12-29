import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import Breadcrumbs from '../components/events/Breadcrumbs.jsx';
import EventDetailsHero from '../components/events/EventDetailsHero.jsx';
import EventInfo from '../components/events/EventInfo.jsx';
import EventOrganizer from '../components/events/EventOrganizer.jsx';
import EventNotice from '../components/events/EventNotice.jsx';
import EventSchedule from '../components/events/EventSchedule.jsx';
import EventRules from '../components/events/EventRules.jsx';
import SectionTitle from '../components/ui/SectionTitle.jsx';
import Icon from '../components/ui/Icon.jsx';
import { LoadingState, ErrorState } from '../components/ui/StatusStates.jsx';
import RelatedEvents from '../components/events/RelatedEvents.jsx';
import { fetchAllEvents, fetchEventById } from '../services/eventsService.js';
import { useAsyncData } from '../hooks/useAsyncData.js';
import { isSafeHttpUrl } from '../utils/url.js';

function EventDetailsBody({ event, allEvents }) {
  return (
    <main className="bg-slate-50 pb-20 pt-[4.5rem] md:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="animate-fade-up">
          <Breadcrumbs current={event.title} />
        </div>

        <div className="mt-6 md:mt-8">
          <EventDetailsHero event={event} />
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-10">
            <section aria-labelledby="about-title">
              <div className="animate-fade-up">
                <SectionTitle id="about-title" title="About This Event" icon={<Icon name="flag" size="md" />} />
              </div>
              <div className="animate-fade-up delay-100">
                <p className="max-w-2xl text-base leading-relaxed text-slate-600">
                  {event.description}
                </p>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
                  This event is organized by {event.organizer} to give students a platform to
                  learn, compete and celebrate together. Additional announcements and updates
                  will be shared through the official college channels as the event approaches.
                </p>
              </div>
            </section>

            <section aria-labelledby="schedule-title">
              <div className="animate-fade-up delay-100">
                <SectionTitle id="schedule-title" title="Event Schedule" icon={<Icon name="calendar" size="md" />} />
              </div>
              <div className="animate-fade-up delay-200 rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-100">
                <EventSchedule schedule={event.schedule} />
              </div>
            </section>
          </div>

          <div className="space-y-6">
            <div className="animate-fade-up delay-100">
              <EventInfo event={event} />
            </div>
            <div className="animate-fade-up delay-200">
              <EventOrganizer event={event} />
            </div>
            {event.notice && (
              <div className="animate-fade-up delay-300">
                <EventNotice notice={event.notice} />
              </div>
            )}

            <div className="animate-fade-up delay-300 flex flex-wrap gap-3">
              <Link
                to="/events"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-700 ring-1 ring-slate-200 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-50 hover:ring-brand-300"
              >
                <Icon name="arrowRight" size="sm" className="rotate-180" />
                Back to Events
              </Link>
              {isSafeHttpUrl(event.officialLink) && (
                <a
                  href={event.officialLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-brand-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-lg"
                >
                  <Icon name="external" size="sm" />
                  Official Event Website
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          <section aria-labelledby="eligibility-title" className="animate-fade-up">
            <SectionTitle
              id="eligibility-title"
              title="Eligibility"
              icon={
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M9 11.5 11.5 14 15.5 9.5" />
                  <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" />
                </svg>
              }
            />
            <ul className="space-y-3">
              {event.eligibility.map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-sm text-slate-600">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="mt-0.5 shrink-0 text-emerald-500"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="m8.5 12.5 2.5 2.5 4.5-5" />
                  </svg>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="rules-title" className="animate-fade-up delay-100">
            <SectionTitle
              id="rules-title"
              title="Rules & Guidelines"
              icon={
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M9 12h6M9 16h6M9 8h2" />
                  <rect x="4" y="3" width="16" height="18" rx="3" />
                </svg>
              }
            />
            <EventRules rules={event.rules} />
          </section>
        </div>

        <RelatedEvents
          events={[
            ...allEvents.filter((e) => e.id !== event.id && e.category === event.category),
            ...allEvents.filter(
              (e) =>
                e.id !== event.id &&
                e.category !== event.category &&
                e.status === 'Upcoming',
            ),
          ]
            .filter((e, i, arr) => arr.findIndex((x) => x.id === e.id) === i)
            .slice(0, 3)}
        />
      </div>
    </main>
  );
}

export default function EventDetailsPage() {
  const { eventId } = useParams();
  const {
    data: event,
    loading,
    error,
  } = useAsyncData(() => fetchEventById(eventId), [eventId]);
  const { data: allEvents } = useAsyncData(fetchAllEvents, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [eventId]);

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-50 pb-20 pt-[4.5rem]">
        <LoadingState label="Loading Event…" />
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

  if (!event) {
    return (
      <main className="inline-flex min-h-screen w-full items-center justify-center bg-slate-50 px-4 pt-[4.5rem]">
        <div className="relative w-full max-w-lg overflow-hidden rounded-[2.5rem] bg-white px-6 py-16 text-center shadow-xl shadow-brand-900/5 ring-1 ring-slate-100">
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div className="absolute -left-20 -top-20 h-56 w-56 rounded-full bg-brand-600/10 blur-3xl" />
            <div className="absolute -bottom-24 -right-16 h-56 w-56 rounded-full bg-accent-400/15 blur-3xl" />
          </div>
          <span className="relative mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-gradient-to-br from-brand-600 to-brand-800 text-white shadow-lg shadow-brand-900/20">
            <Icon name="calendar" size="xl" />
          </span>
          <h1 className="relative mt-7 font-display text-3xl font-bold text-brand-950 md:text-4xl">
            Event Not Found
          </h1>
          <p className="relative mx-auto mt-4 max-w-sm text-slate-600">
            Sorry, the event you are looking for is unavailable.
          </p>
          <Link
            to="/events"
            className="relative mt-9 inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-700"
          >
            <Icon name="arrowRight" size="sm" className="rotate-180" />
            Back to Events
          </Link>
        </div>
      </main>
    );
  }

  return <EventDetailsBody event={event} allEvents={allEvents ?? []} />;
}