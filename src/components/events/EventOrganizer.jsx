import Icon from '../ui/Icon.jsx';

export default function EventOrganizer({ event }) {
  return (
    <div className="rounded-3xl bg-gradient-to-br from-brand-800 to-brand-950 p-7 text-white shadow-2xl shadow-brand-900/20">
      <h2 className="font-display text-xl font-bold">Event Organizer</h2>
      <p className="mt-1 font-display text-lg font-bold text-accent-400">{event.organizer}</p>

      <dl className="mt-5 space-y-4">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/10 text-accent-400">
            <Icon name="atSign" size="sm" />
          </span>
          <div className="min-w-0">
            <dt className="text-[0.68rem] font-semibold uppercase tracking-wider text-brand-300">
              Coordinator
            </dt>
            <dd className="truncate text-sm font-medium">{event.coordinator}</dd>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/10 text-accent-400">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.5 2.9.7a2 2 0 0 1 1.6 2Z" />
            </svg>
          </span>
          <div className="min-w-0">
            <dt className="text-[0.68rem] font-semibold uppercase tracking-wider text-brand-300">
              Contact Number
            </dt>
            <dd className="truncate text-sm font-medium">{event.contact}</dd>
          </div>
        </div>

        <a
          href={`mailto:${event.email}`}
          className="flex items-center gap-3 rounded-xl p-0 transition-colors"
        >
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/10 text-accent-400">
            <Icon name="atSign" size="sm" />
          </span>
          <div className="min-w-0">
            <dt className="text-[0.68rem] font-semibold uppercase tracking-wider text-brand-300">
              Email
            </dt>
            <dd className="truncate text-sm font-medium text-white underline-offset-2 hover:underline">
              {event.email}
            </dd>
          </div>
        </a>
      </dl>
    </div>
  );
}