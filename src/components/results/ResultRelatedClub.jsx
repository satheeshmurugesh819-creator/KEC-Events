import { Link } from 'react-router-dom';

export default function ResultRelatedClub({ club }) {
  if (!club) return null;

  return (
    <div className="overflow-hidden rounded-3xl bg-white ring-1 ring-slate-100">
      <div className="flex flex-col sm:flex-row">
        <div className="relative h-40 w-full shrink-0 sm:h-auto sm:w-48">
          <img
            src={club.image}
            alt={club.name}
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">Organized By</p>
          <h3 className="mt-2 font-display text-lg font-bold leading-snug text-brand-950">
            {club.name}
          </h3>
          <p className="mt-2 text-xs font-medium text-slate-500">{club.category}</p>
          <Link
            to={`/clubs/${club.id}`}
            className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-brand-50 px-5 py-2.5 text-sm font-semibold text-brand-700 transition-all duration-300 hover:bg-brand-600 hover:text-white hover:shadow-lg"
          >
            View Club
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M7 7h10v10" />
              <path d="M7 17 17 7" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}