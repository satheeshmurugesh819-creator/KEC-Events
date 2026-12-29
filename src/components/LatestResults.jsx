import { Link } from 'react-router-dom';
import SectionHeading from './ui/SectionHeading.jsx';
import Icon from './ui/Icon.jsx';
import { LoadingState, ErrorState } from './ui/StatusStates.jsx';
import { fetchAllResults } from '../services/resultsService.js';
import { useAsyncData } from '../hooks/useAsyncData.js';

const MEDALS = { Winner: '🥇', 'Runner-up': '🥈', 'Third Place': '🥉' };

export default function LatestResults() {
  const { data: results, loading, error } = useAsyncData(fetchAllResults, []);
  const latest = (results ?? [])
    .slice()
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 3);

  return (
    <section id="latest-results" className="relative bg-slate-50 py-14 sm:py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Hall of Fame"
          title="Latest Results"
          subtitle="Recent winners and achievements from KEC events and competitions."
        />

        {loading ? (
          <LoadingState label="Loading Results…" />
        ) : error ? (
          <ErrorState />
        ) : (
          <div className="grid gap-6 md:grid-cols-3">
            {latest.map((result) => (
            <article
              key={result.id}
              className="group flex animate-fade-up flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-100 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-brand-900/10"
            >
              <div className="relative h-40 overflow-hidden">
                <img
                  src={result.winnerImage}
                  alt={result.winner}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-950/40 to-transparent" />
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-brand-950 shadow-sm backdrop-blur-sm">
                  {MEDALS.Winner} {result.winner}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="inline-flex w-fit items-center rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                  {result.category}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold leading-snug text-brand-950">
                  {result.eventName}
                </h3>
                <p className="mt-2 text-xs font-medium text-slate-500">{result.date}</p>
                <Link
                  to={`/results/${result.id}`}
                  className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-brand-50 px-5 py-2.5 text-sm font-semibold text-brand-700 transition-all duration-300 hover:bg-brand-600 hover:text-white"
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
          ))}
          </div>
        )}

        <div className="mt-14 flex justify-center">
          <Link
            to="/results"
            className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-xl hover:shadow-brand-600/30"
          >
            View All Results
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