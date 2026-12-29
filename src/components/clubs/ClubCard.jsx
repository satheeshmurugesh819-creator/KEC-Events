import { Link } from 'react-router-dom';
import Icon from '../ui/Icon.jsx';

const CATEGORY_TAG = 'bg-brand-50 text-brand-700';
const ACTIVITY_TAG = 'bg-slate-100 text-slate-600';

export default function ClubCard({ club, delay = 0 }) {
  return (
    <article
      className="group flex animate-fade-up flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-100 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-brand-900/10"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="relative h-44 overflow-hidden bg-gradient-to-br from-slate-50 to-white">
        <img
          src={club.image}
          alt={`${club.name} logo`}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
          decoding="async"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-950/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <span
          className={`inline-flex w-fit items-center rounded-full px-3 py-1 text-xs font-semibold ${CATEGORY_TAG}`}
        >
          {club.category}
        </span>

        <h3 className="mt-3 font-display text-lg font-bold leading-snug text-brand-950">
          {club.name}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-slate-600">{club.shortDescription}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {club.activities.slice(0, 3).map((activity) => (
            <span
              key={activity}
              className={`rounded-full px-3 py-1 text-xs font-medium ${ACTIVITY_TAG}`}
            >
              {activity}
            </span>
          ))}
          {club.activities.length > 3 && (
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-400">
              +{club.activities.length - 3} more
            </span>
          )}
        </div>

        <Link
          to={`/clubs/${club.id}`}
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-600/20 transition-all duration-300 hover:bg-brand-700 hover:shadow-lg hover:shadow-brand-600/30"
        >
          View Club
          <Icon
            name="arrowRight"
            size="sm"
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      </div>
    </article>
  );
}