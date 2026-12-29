import { Link } from 'react-router-dom';
import Icon from '../ui/Icon.jsx';

const STATUS_BADGE = {
  Upcoming: 'bg-emerald-100 text-emerald-700',
  Ongoing: 'bg-brand-100 text-brand-700',
  Completed: 'bg-slate-200/80 text-slate-600',
};

const STATUS_DOT = {
  Upcoming: 'bg-emerald-500',
  Ongoing: 'animate-pulse bg-brand-500',
  Completed: 'bg-slate-400',
};

const PRIMARY_BTN =
  'inline-flex items-center justify-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-600/20 transition-all duration-300 hover:bg-brand-700 hover:shadow-lg hover:shadow-brand-600/30';

const REGISTER_BTN =
  'inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-brand-700 ring-1 ring-brand-200 transition-all duration-300 hover:bg-brand-50 hover:ring-brand-300';

function isExternalLink(href) {
  return /^(https?:|mailto:|tel:)/i.test(href ?? '');
}

function ClockIcon({ size = 15 }) {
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

export default function EventCard({ event, delay = 0, registerLink = null }) {
  const external = isExternalLink(registerLink);

  return (
    <article
      className="group flex animate-fade-up flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-100 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-brand-900/10"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="relative overflow-hidden">
        <img
          src={event.image}
          alt={`${event.title} poster`}
          className="aspect-[16/9] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-950/30 to-transparent opacity-60" />
        <span
          className={`absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold shadow-sm backdrop-blur-sm ${STATUS_BADGE[event.status]}`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${STATUS_DOT[event.status]}`} />
          {event.status}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
          {event.category}
        </span>

        <h3 className="mt-3 font-display text-lg font-bold leading-snug text-brand-950">
          {event.title}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-slate-600">{event.description}</p>

        <ul className="mt-5 space-y-2 text-sm text-slate-600">
          <li className="flex items-center gap-2.5">
            <Icon name="calendar" size="sm" className="shrink-0 text-brand-600" />
            {event.date}
          </li>
          <li className="flex items-center gap-2.5">
            <ClockIcon />
            <span className="shrink-0 text-slate-500">{event.time}</span>
          </li>
          <li className="flex items-center gap-2.5">
            <Icon name="pin" size="sm" className="shrink-0 text-brand-600" />
            {event.venue}
          </li>
        </ul>

        {registerLink ? (
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link to={`/events/${event.id}`} className={`${PRIMARY_BTN} flex-1`}>
              View Details
              <Icon
                name="arrowRight"
                size="sm"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
            {external ? (
              <a
                href={registerLink}
                target="_blank"
                rel="noopener noreferrer"
                className={REGISTER_BTN}
              >
                <Icon name="external" size="sm" />
                Register
              </a>
            ) : (
              <Link to={registerLink} className={REGISTER_BTN}>
                <Icon name="arrowUpRight" size="sm" />
                Register
              </Link>
            )}
          </div>
        ) : (
          <Link to={`/events/${event.id}`} className={`mt-6 ${PRIMARY_BTN}`}>
            View Details
            <Icon
              name="arrowRight"
              size="sm"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        )}
      </div>
    </article>
  );
}