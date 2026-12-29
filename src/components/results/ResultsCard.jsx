import { Link } from 'react-router-dom';
import Icon from '../ui/Icon.jsx';

const CATEGORY_BADGE = {
  Technical: 'bg-brand-50 text-brand-700 ring-1 ring-brand-200',
  Cultural: 'bg-fuchsia-50 text-fuchsia-700 ring-1 ring-fuchsia-200',
  Sports: 'bg-teal-50 text-teal-700 ring-1 ring-teal-200',
  Hackathons: 'bg-violet-50 text-violet-700 ring-1 ring-violet-200',
  Workshops: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200',
  Competitions: 'bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200',
  'Club Events': 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200',
  Other: 'bg-slate-100 text-slate-600 ring-1 ring-slate-200',
};

const MEDALS = {
  Winner: '🥇',
  'Runner-up': '🥈',
  'Third Place': '🥉',
};

export default function ResultsCard({ result, delay = 0 }) {
  const badgeStyle = CATEGORY_BADGE[result.category] || CATEGORY_BADGE.Other;

  return (
    <article
      className="group flex animate-fade-up flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-100 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-brand-900/10"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${badgeStyle}`}
          >
            {result.category}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600 ring-1 ring-slate-200">
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="4" width="18" height="17" rx="3" />
              <path d="M8 2v4M16 2v4M3 10h18" />
            </svg>
            {result.date}
          </span>
        </div>

        <h3 className="mt-4 font-display text-lg font-bold leading-snug text-brand-950">
          {result.eventName}
        </h3>

        <div className="mt-4 space-y-2.5 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-100">
          <div className="flex items-center gap-3">
            <span className="text-base" aria-hidden="true">{MEDALS.Winner}</span>
            <div className="min-w-0">
              <p className="text-[0.65rem] font-semibold uppercase tracking-wider text-slate-400">
                Winner
              </p>
              <p className="truncate text-sm font-semibold text-brand-950">{result.winner}</p>
            </div>
          </div>
          {result.runnerUp && (
            <div className="flex items-center gap-3">
              <span className="text-base" aria-hidden="true">{MEDALS['Runner-up']}</span>
              <div className="min-w-0">
                <p className="text-[0.65rem] font-semibold uppercase tracking-wider text-slate-400">
                  Runner-up
                </p>
                <p className="truncate text-sm font-medium text-slate-700">{result.runnerUp}</p>
              </div>
            </div>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 3" />
            </svg>
            {result.winnerDepartment}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 3a3 3 0 0 0-3 3v1h6V6a3 3 0 0 0-3-3Z" />
              <path d="M4 20h16" />
            </svg>
            Prize: <span className="font-semibold text-brand-950">{result.prize}</span>
          </span>
        </div>

        <Link
          to={`/results/${result.id}`}
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-600/20 transition-all duration-300 hover:bg-brand-700 hover:shadow-lg hover:shadow-brand-600/30"
        >
          View Result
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