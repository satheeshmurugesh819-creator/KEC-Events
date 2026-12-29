import EmptyState from './EmptyState.jsx';
import EventCard from './EventCard.jsx';

export default function EventGrid({ events, onReset, registerLinkFor }) {
  if (events.length === 0) {
    return <EmptyState onReset={onReset} />;
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {events.map((event, index) => (
        <EventCard
          key={event.id}
          event={event}
          delay={index * 45}
          registerLink={registerLinkFor ? registerLinkFor(event) : null}
        />
      ))}
    </div>
  );
}