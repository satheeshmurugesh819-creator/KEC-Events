import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../ui/Icon.jsx';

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

export default function CampusUpdateCard({ update, delay = 0 }) {
  const [mainImgError, setMainImgError] = useState(false);
  const [guestImgError, setGuestImgError] = useState(false);

  const catStyle = CATEGORY_STYLE[update.category] || CATEGORY_STYLE.General;
  const hasGuestInfo = Boolean(update.guestName || update.guestDesignation || update.guestOrganization);
  const hasGuestImg = Boolean(update.guestImageUrl && !guestImgError);

  const mainImageSrc = !mainImgError && update.imageUrl ? update.imageUrl : FALLBACK_MAIN;

  return (
    <article
      className="group flex animate-fade-up flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-100 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-brand-900/10"
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Featured Main Image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
        <img
          src={mainImageSrc}
          alt={update.title}
          onError={() => setMainImgError(true)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />
        <span
          className={`absolute left-4 top-4 inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold backdrop-blur-md shadow-sm ${catStyle}`}
        >
          {update.category}
        </span>
        {update.date && (
          <span className="absolute bottom-3 right-4 inline-flex items-center gap-1.5 rounded-full bg-brand-950/75 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
            <svg
              width="12"
              height="12"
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

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg font-bold leading-snug text-brand-950 group-hover:text-brand-700 transition-colors">
          {update.title}
        </h3>

        {update.shortDescription && (
          <p className="mt-2 text-sm leading-relaxed text-slate-600 line-clamp-3">
            {update.shortDescription}
          </p>
        )}

        {/* Guest / Person Information (Rendered ONLY if guest info exists) */}
        {hasGuestInfo && (
          <div className="mt-4 rounded-2xl bg-slate-50 p-3.5 ring-1 ring-slate-100">
            <div className="flex items-center gap-3">
              {hasGuestImg && (
                <img
                  src={update.guestImageUrl}
                  alt={update.guestName || 'Guest'}
                  onError={() => setGuestImgError(true)}
                  className="h-12 w-12 shrink-0 rounded-full object-cover ring-2 ring-brand-200 shadow-sm"
                />
              )}
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-bold uppercase tracking-wider text-brand-600">
                  Guest / Dignitary
                </p>
                {update.guestName && (
                  <p className="truncate text-sm font-bold text-slate-900">
                    {update.guestName}
                  </p>
                )}
                {(update.guestDesignation || update.guestOrganization) && (
                  <p className="truncate text-xs text-slate-500">
                    {[update.guestDesignation, update.guestOrganization].filter(Boolean).join(' • ')}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="mt-auto pt-6">
          <Link
            to={`/campus-updates/${update.id}`}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-600/20 transition-all duration-300 hover:bg-brand-700 hover:shadow-lg hover:shadow-brand-600/30"
          >
            View Details
            <Icon
              name="arrowRight"
              size="sm"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
