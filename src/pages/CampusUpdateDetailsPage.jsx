import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Icon from '../components/ui/Icon.jsx';
import { LoadingState, ErrorState } from '../components/ui/StatusStates.jsx';
import { fetchCampusUpdateById } from '../services/campusUpdatesService.js';
import { useAsyncData } from '../hooks/useAsyncData.js';

const CATEGORY_STYLE = {
  Celebrations: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200',
  'Cultural Programs': 'bg-pink-50 text-pink-700 ring-1 ring-pink-200',
  'Sports Day': 'bg-teal-50 text-teal-700 ring-1 ring-teal-200',
  'Guest Visits': 'bg-purple-50 text-purple-700 ring-1 ring-purple-200',
  Workshops: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200',
  'Student Activities': 'bg-blue-50 text-blue-700 ring-1 ring-blue-200',
  'Academic & Faculty': 'bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200',
  General: 'bg-slate-100 text-slate-700 ring-1 ring-slate-200',
};

const FALLBACK_MAIN = '/images/college-campus-hero.jpg';

function CampusUpdateDetailsBody({ update }) {
  const [mainImgError, setMainImgError] = useState(false);
  const [guestImgError, setGuestImgError] = useState(false);

  const catStyle = CATEGORY_STYLE[update.category] || CATEGORY_STYLE.General;
  const hasGuestInfo = Boolean(update.guestName || update.guestDesignation || update.guestOrganization || (update.guestImageUrl && !guestImgError));
  const hasGuestImg = Boolean(update.guestImageUrl && !guestImgError);
  const mainImageSrc = !mainImgError && update.imageUrl ? update.imageUrl : FALLBACK_MAIN;

  return (
    <div className="mx-auto max-w-4xl">
      {/* Breadcrumb navigation */}
      <nav className="animate-fade-up" aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1.5 text-sm">
          <li>
            <Link to="/" className="font-medium text-brand-600 transition-colors hover:text-brand-700">
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-slate-400">
              <path d="m9 6 6 6-6 6" />
            </svg>
          </li>
          <li>
            <Link to="/campus-updates" className="font-medium text-brand-600 transition-colors hover:text-brand-700">
              Campus Updates
            </Link>
          </li>
          <li aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-slate-400">
              <path d="m9 6 6 6-6 6" />
            </svg>
          </li>
          <li aria-current="page" className="max-w-[14rem] truncate font-medium text-slate-500">
            {update.title}
          </li>
        </ol>
      </nav>

      <article className="mt-6 md:mt-8">
        {/* Header section */}
        <header className="animate-fade-up delay-100">
          <div className="flex flex-wrap items-center gap-3">
            <span className={`inline-flex items-center rounded-full px-3.5 py-1 text-xs font-semibold ${catStyle}`}>
              {update.category}
            </span>
            {update.date && (
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500">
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
                  <rect x="3" y="4" width="18" height="17" rx="3" />
                  <path d="M8 2v4M16 2v4M3 10h18" />
                </svg>
                {update.date}
              </span>
            )}
          </div>

          <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight text-brand-950 sm:text-4xl">
            {update.title}
          </h1>

          {update.shortDescription && (
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              {update.shortDescription}
            </p>
          )}
        </header>

        {/* Featured Image */}
        {mainImageSrc && (
          <div className="mt-8 overflow-hidden rounded-3xl bg-slate-100 shadow-md ring-1 ring-slate-100 animate-fade-up delay-200">
            <img
              src={mainImageSrc}
              alt={update.title}
              onError={() => setMainImgError(true)}
              className="max-h-[30rem] w-full object-cover"
            />
          </div>
        )}

        {/* Guest / Person Information Card (Rendered only if data exists) */}
        {hasGuestInfo && (
          <section className="mt-8 rounded-3xl bg-gradient-to-br from-brand-900 via-brand-950 to-brand-900 p-6 md:p-8 text-white shadow-xl shadow-brand-950/20 ring-1 ring-brand-800 animate-fade-up delay-300">
            <div className="flex items-center gap-2 text-accent-300 text-xs font-bold uppercase tracking-wider">
              <Icon name="sparkle" size="xs" />
              <span>Guest & Dignitary Information</span>
            </div>

            <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-center">
              {hasGuestImg && (
                <div className="shrink-0">
                  <img
                    src={update.guestImageUrl}
                    alt={update.guestName || 'Guest'}
                    onError={() => setGuestImgError(true)}
                    className="h-24 w-24 rounded-2xl object-cover ring-4 ring-white/20 shadow-lg sm:h-28 sm:w-28"
                  />
                </div>
              )}

              <div className="min-w-0 flex-1 space-y-1">
                {update.guestName && (
                  <h3 className="font-display text-xl font-bold text-white md:text-2xl">
                    {update.guestName}
                  </h3>
                )}
                {update.guestDesignation && (
                  <p className="text-sm font-semibold text-brand-200">
                    {update.guestDesignation}
                  </p>
                )}
                {update.guestOrganization && (
                  <p className="text-sm text-brand-300/80">
                    {update.guestOrganization}
                  </p>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Description / Content */}
        {update.description && (
          <div className="mt-8 rounded-3xl bg-white p-7 md:p-10 shadow-sm ring-1 ring-slate-100 animate-fade-up delay-400">
            <h2 className="font-display text-xl font-bold text-brand-950">
              About This Update
            </h2>
            <div className="mt-4 whitespace-pre-line text-base leading-relaxed text-slate-700">
              {update.description}
            </div>
          </div>
        )}
      </article>

      <div className="mt-12 flex animate-fade-up justify-center">
        <Link
          to="/campus-updates"
          className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-700 ring-1 ring-slate-200 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-50 hover:ring-brand-300"
        >
          <Icon name="arrowRight" size="sm" className="rotate-180" />
          Back to Campus Updates
        </Link>
      </div>
    </div>
  );
}

export default function CampusUpdateDetailsPage() {
  const { updateId } = useParams();
  const {
    data: update,
    loading,
    error,
  } = useAsyncData(() => fetchCampusUpdateById(updateId), [updateId]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [updateId]);

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-50 pb-20 pt-[4.5rem]">
        <LoadingState label="Loading Campus Update…" />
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

  if (!update) {
    return (
      <main className="inline-flex min-h-screen w-full items-center justify-center bg-slate-50 px-4 pt-[4.5rem]">
        <div className="relative w-full max-w-lg overflow-hidden rounded-[2.5rem] bg-white px-6 py-16 text-center shadow-xl shadow-brand-900/5 ring-1 ring-slate-100">
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div className="absolute -left-20 -top-20 h-56 w-56 rounded-full bg-brand-600/10 blur-3xl" />
            <div className="absolute -bottom-24 -right-16 h-56 w-56 rounded-full bg-accent-400/15 blur-3xl" />
          </div>
          <span className="relative mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-gradient-to-br from-brand-600 to-brand-800 text-white shadow-lg shadow-brand-900/20">
            <Icon name="sparkle" size="xl" />
          </span>
          <h1 className="relative mt-7 font-display text-3xl font-bold text-brand-950 md:text-4xl">
            Update Not Found
          </h1>
          <p className="relative mx-auto mt-4 max-w-sm text-slate-600">
            Sorry, the campus update you are looking for is unavailable or unpublished.
          </p>
          <Link
            to="/campus-updates"
            className="relative mt-9 inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-700"
          >
            <Icon name="arrowRight" size="sm" className="rotate-180" />
            Back to Campus Updates
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 pb-20 pt-[4.5rem] md:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <CampusUpdateDetailsBody update={update} />
      </div>
    </main>
  );
}
