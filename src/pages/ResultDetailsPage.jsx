import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import ResultDetails from '../components/results/ResultDetails.jsx';
import ResultsPodium from '../components/results/ResultsPodium.jsx';
import ResultRelatedEvent from '../components/results/ResultRelatedEvent.jsx';
import ResultRelatedClub from '../components/results/ResultRelatedClub.jsx';
import Icon from '../components/ui/Icon.jsx';
import { LoadingState, ErrorState } from '../components/ui/StatusStates.jsx';
import { fetchResultById } from '../services/resultsService.js';
import { fetchAllEvents } from '../services/eventsService.js';
import { fetchAllClubs } from '../services/clubsService.js';
import { useAsyncData } from '../hooks/useAsyncData.js';

function ResultDetailsBody({ result, allEvents, allClubs }) {
  const relatedEvent = result.eventId
    ? allEvents.find((e) => e.id === result.eventId)
    : null;
  const relatedClub = result.clubId
    ? allClubs.find((c) => c.id === result.clubId)
    : null;
  const heroImage = relatedEvent?.image || result.winnerImage;

  return (
    <div className="mx-auto max-w-6xl">
      <nav className="animate-fade-up" aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1.5 text-sm">
          <li>
            <Link to="/" className="font-medium text-brand-600 transition-colors hover:text-brand-700">Home</Link>
          </li>
          <li aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-slate-400"><path d="m9 6 6 6-6 6" /></svg>
          </li>
          <li>
            <Link to="/results" className="font-medium text-brand-600 transition-colors hover:text-brand-700">Results</Link>
          </li>
          <li aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-slate-400"><path d="m9 6 6 6-6 6" /></svg>
          </li>
          <li aria-current="page" className="max-w-[16rem] truncate font-medium text-slate-500">
            {result.eventName}
          </li>
        </ol>
      </nav>

      <header className="mt-6 overflow-hidden rounded-[2rem] bg-white shadow-sm ring-1 ring-slate-100 md:mt-8">
        <div className="flex flex-col md:flex-row">
          <div className="relative h-52 w-full shrink-0 md:h-auto md:w-80">
            <img
              src={heroImage}
              alt={result.eventName}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="flex-1 p-6 md:p-10">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 ring-1 ring-brand-200">
                {result.category}
              </span>
              <span className="inline-flex items-center rounded-full bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600 ring-1 ring-slate-200">
                {result.date}
              </span>
              <span className="inline-flex items-center rounded-full bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600 ring-1 ring-slate-200">
                {result.venue}
              </span>
            </div>
            <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight text-brand-950 sm:text-4xl">
              {result.eventName}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
              {result.description}
            </p>
          </div>
        </div>
      </header>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <ResultDetails result={result} />
        </div>

        <aside className="space-y-6">
          <ResultsPodium result={result} />
          <ResultRelatedEvent event={relatedEvent} />
          <ResultRelatedClub club={relatedClub} />
        </aside>
      </div>

      <div className="mt-14 flex animate-fade-up justify-center">
        <Link
          to="/results"
          className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-700 ring-1 ring-slate-200 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-50 hover:ring-brand-300"
        >
          <Icon name="arrowRight" size="sm" className="rotate-180" />
          Back to Results
        </Link>
      </div>
    </div>
  );
}

export default function ResultDetailsPage() {
  const { resultId } = useParams();
  const {
    data: result,
    loading,
    error,
  } = useAsyncData(() => fetchResultById(resultId), [resultId]);
  const { data: allEvents } = useAsyncData(fetchAllEvents, []);
  const { data: allClubs } = useAsyncData(fetchAllClubs, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [resultId]);

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-50 pb-20 pt-[4.5rem]">
        <LoadingState label="Loading Result…" />
      </main>
    );
  }

  if (error) {
    return (
      <main className="min-h-screen bg-slate-50 pb-20 pt-[4.5rem]">
        <ErrorState />
      </main>
    );
  }

  if (!result) {
    return (
      <main className="inline-flex min-h-screen w-full items-center justify-center bg-slate-50 px-4 pt-[4.5rem]">
        <div className="relative w-full max-w-lg overflow-hidden rounded-[2.5rem] bg-white px-6 py-16 text-center shadow-xl shadow-brand-900/5 ring-1 ring-slate-100">
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div className="absolute -left-20 -top-20 h-56 w-56 rounded-full bg-brand-600/10 blur-3xl" />
            <div className="absolute -bottom-24 -right-16 h-56 w-56 rounded-full bg-accent-400/15 blur-3xl" />
          </div>
          <span className="relative mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-gradient-to-br from-brand-600 to-brand-800 text-white shadow-lg shadow-brand-900/20">
            <Icon name="layers" size="xl" />
          </span>
          <h1 className="relative mt-7 font-display text-3xl font-bold text-brand-950 md:text-4xl">
            Result Not Found
          </h1>
          <p className="relative mx-auto mt-4 max-w-sm text-slate-600">
            Sorry, the result you are looking for is unavailable.
          </p>
          <Link
            to="/results"
            className="relative mt-9 inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-700"
          >
            <Icon name="arrowRight" size="sm" className="rotate-180" />
            Back to Results
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 pb-20 pt-[4.5rem] md:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ResultDetailsBody
          result={result}
          allEvents={allEvents ?? []}
          allClubs={allClubs ?? []}
        />
      </div>
    </main>
  );
}