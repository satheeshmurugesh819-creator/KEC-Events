import Icon from '../ui/Icon.jsx';

function ClockIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function UsersIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
      aria-hidden="true"
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

const DEFAULT_STATUS_META = { dot: 'bg-slate-400', text: 'text-slate-500' };

const STATUS_META = {
  Upcoming: { dot: 'bg-emerald-500', text: 'text-emerald-600' },
  Ongoing: { dot: 'animate-pulse bg-brand-500', text: 'text-brand-600' },
  Completed: { dot: 'bg-slate-400', text: 'text-slate-500' },
};

const ROWS = [
  { key: 'date', label: 'Date', icon: <Icon name="calendar" size="md" /> },
  { key: 'time', label: 'Time', icon: <ClockIcon /> },
  { key: 'venue', label: 'Venue', icon: <Icon name="pin" size="md" /> },
  { key: 'category', label: 'Category', icon: <Icon name="layers" size="md" /> },
];

export default function EventInfo({ event }) {
  const status = STATUS_META[event.status] ?? DEFAULT_STATUS_META;

  return (
    <div className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-100">
      <h2 className="font-display text-xl font-bold text-brand-950">Event Information</h2>
      <dl className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2">
        {ROWS.map((row) => (
          <div key={row.key} className="flex items-start gap-3.5">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-700">
              {row.icon}
            </span>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                {row.label}
              </dt>
              <dd className="mt-1 text-sm font-medium leading-snug text-brand-950">
                {event[row.key]}
              </dd>
            </div>
          </div>
        ))}

        <div className="flex items-start gap-3.5">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-700">
            <Icon name="flag" size="md" />
          </span>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">Status</dt>
            <dd className={`mt-1 inline-flex items-center gap-1.5 text-sm font-semibold ${status.text}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} />
              {event.status}
            </dd>
          </div>
        </div>

        <div className="flex items-start gap-3.5">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-700">
            <UsersIcon />
          </span>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">Organizer</dt>
            <dd className="mt-1 text-sm font-medium text-brand-950">{event.organizer}</dd>
          </div>
        </div>
      </dl>
    </div>
  );
}