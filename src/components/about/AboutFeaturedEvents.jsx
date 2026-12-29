import { Link } from 'react-router-dom';
import SectionHeading from '../ui/SectionHeading.jsx';
import Icon from '../ui/Icon.jsx';
import EventCard from '../events/EventCard.jsx';
import { LoadingState, ErrorState } from '../ui/StatusStates.jsx';
import { fetchAllEvents } from '../../services/eventsService.js';
import { useAsyncData } from '../../hooks/useAsyncData.js';

export default function AboutFeaturedEvents() {
  const { data: events, loading, error } = useAsyncData(fetchAllEvents, []);
  const list = events ?? [];
  const upcoming = list.filter((event) => event.status === 'Upcoming');
  const featured = upcoming.length > 0 ? upcoming.slice(0, 4) : list.slice(-4);

  return (
    <section className="relative bg-slate-50 py-14 sm:py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What's happening"
          title="Explore What's Happening"
          subtitle="See what's coming up at KEC and find events you won't want to miss."
        />

        {featured.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {featured.map((event, index) => (
              <EventCard key={event.id} event={event} delay={index * 60} />
            ))}
          </div>
        )}

        {loading && <LoadingState label="Loading Events…" />}

        {error && <ErrorState />}

        <div className="mt-14 flex justify-center">
          <Link
            to="/events"
            className="group inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-xl hover:shadow-brand-600/30"
          >
            View All Events
            <Icon
              name="arrowRight"
              size="sm"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
