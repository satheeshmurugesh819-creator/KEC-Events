import SectionTitle from '../ui/SectionTitle.jsx';
import EventCard from './EventCard.jsx';

export default function RelatedEvents({ events }) {
  if (events.length === 0) return null;

  return (
    <section
      aria-label="Related events"
      className="border-t border-slate-200/80 pt-14 md:pt-16"
    >
      <SectionTitle title="Related Events" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {events.map((event, index) => (
          <EventCard key={event.id} event={event} delay={index * 45} />
        ))}
      </div>
    </section>
  );
}