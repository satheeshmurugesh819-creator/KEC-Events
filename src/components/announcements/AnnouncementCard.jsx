import { Link } from 'react-router-dom';
import Icon from '../ui/Icon.jsx';
import { isNewAnnouncement, announcementScopeLabel, announcementScheduleRows } from '../../utils/announcementUtils.js';

function CalendarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="17" rx="3" />
      <path d="M8 2v4M16 2v4M3 10h18" />
    </svg>
  );
}

const CATEGORY_STYLE = {
  Circulars: 'bg-brand-50 text-brand-700 ring-1 ring-brand-200',
  'Exam Updates': 'bg-blue-50 text-blue-700 ring-1 ring-blue-200',
  Holidays: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200',
  Important: 'bg-red-50 text-red-700 ring-1 ring-red-200',
  Events: 'bg-brand-50 text-brand-700 ring-1 ring-brand-200',
  Workshops: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200',
  Competitions: 'bg-violet-50 text-violet-700 ring-1 ring-violet-200',
  Clubs: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200',
  Sports: 'bg-teal-50 text-teal-700 ring-1 ring-teal-200',
  Academic: 'bg-blue-50 text-blue-700 ring-1 ring-blue-200',
  General: 'bg-slate-100 text-slate-600 ring-1 ring-slate-200',
};

const PRIORITY_STYLE = {
  Urgent: 'bg-rose-600 text-white shadow-sm shadow-rose-600/25',
  Important: 'bg-amber-100 text-amber-800 ring-1 ring-amber-300',
};

const hasUsableLink = (url) => Boolean(url) && url !== '#';

export default function AnnouncementCard({ announcement, delay = 0 }) {
  const catStyle =
    CATEGORY_STYLE[announcement.category] || CATEGORY_STYLE.General;
  const isNew = isNewAnnouncement(announcement);
  const scope = announcementScopeLabel(announcement);
  const priority = announcement.priority && announcement.priority !== 'Normal'
    ? announcement.priority
    : null;
  const documentUrl = hasUsableLink(announcement.documentUrl) ? announcement.documentUrl : '';
  const officialLink = hasUsableLink(announcement.officialLink) ? announcement.officialLink : '';
  // Category-specific dates (Holidays / Exam Updates / Circulars). Legacy
  // categories keep showing their published date.
  const schedule = announcementScheduleRows(announcement);
  const dateRows =
    schedule.length > 0
      ? schedule
      : announcement.publishedDate
        ? [{ label: '', value: announcement.publishedDate }]
        : [];

  return (
    <article
      className="group flex animate-fade-up flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-100 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-brand-900/10"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${catStyle}`}
          >
            {announcement.category}
          </span>
          {priority && (
            <span
              className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${PRIORITY_STYLE[priority] || PRIORITY_STYLE.Important}`}
            >
              {priority}
            </span>
          )}
          {announcement.important && (
            <span className="inline-flex items-center gap-1 rounded-full bg-rose-600 px-3 py-1 text-xs font-bold text-white shadow-sm shadow-rose-600/25">
              <span className="h-1.5 w-1.5 rounded-full bg-white" aria-hidden="true" />
              Pinned
            </span>
          )}
          {isNew && (
            <span className="inline-flex items-center rounded-full bg-accent-400 px-2.5 py-1 text-[0.65rem] font-extrabold uppercase tracking-wider text-brand-950 shadow-sm shadow-accent-500/25">
              New
            </span>
          )}
        </div>

        <h3 className="mt-4 font-display text-lg font-bold leading-snug text-brand-950">
          {announcement.title}
        </h3>

        {announcement.description && (
          <p className="mt-2 text-sm leading-relaxed text-slate-600 line-clamp-2">
            {announcement.description}
          </p>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500">
          {dateRows.map((row, index) => (
            <span key={`${row.label}-${row.value}-${index}`} className="inline-flex items-center gap-1.5">
              <CalendarIcon />
              {row.label && <span className="font-semibold text-slate-600">{row.label}:</span>}
              <span>{row.value}</span>
            </span>
          ))}
          {scope && (
            <span className="inline-flex items-center gap-1.5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
              </svg>
              {scope}
            </span>
          )}
          {announcement.department && (
            <span className="inline-flex items-center gap-1.5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 3" />
              </svg>
              {announcement.department}
            </span>
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <Link
            to={`/announcements/${announcement.id}`}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-600/20 transition-all duration-300 hover:bg-brand-700 hover:shadow-lg hover:shadow-brand-600/30"
          >
            View Details
            <Icon
              name="arrowRight"
              size="sm"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
          {documentUrl && (
            <a
              href={documentUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download attachment"
              title="Download attachment"
              className="grid h-10 w-10 place-items-center rounded-full bg-white text-brand-700 ring-1 ring-slate-200 transition-colors hover:bg-brand-50 hover:ring-brand-300"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3v12M7 10l5 5 5-5" />
                <path d="M5 21h14" />
              </svg>
            </a>
          )}
          {officialLink && (
            <a
              href={officialLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open official link"
              title="Open official link"
              className="grid h-10 w-10 place-items-center rounded-full bg-white text-brand-700 ring-1 ring-slate-200 transition-colors hover:bg-brand-50 hover:ring-brand-300"
            >
              <Icon name="external" size="sm" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
