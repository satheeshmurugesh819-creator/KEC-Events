import EventCard from '../events/EventCard.jsx';
import Icon from '../ui/Icon.jsx';

export default function ClubEvents({ events }) {
  if (events.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-slate-100 text-slate-400">
          <Icon name="calendar" size="lg" />
        </span>
        <h3 className="mt-4 font-display text-lg font-bold text-slate-600">No upcoming events yet</h3>
        <p className="mt-1 text-sm text-slate-400">
          Check back soon — this club will announce events here.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {events.map((event, index) => (
        <EventCard key={event.id} event={event} delay={index * 45} />
      ))}
    </div>
  );
}