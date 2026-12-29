import { Link } from 'react-router-dom';
import SectionHeading from './ui/SectionHeading.jsx';
import Icon from './ui/Icon.jsx';
import AnnouncementCard from './announcements/AnnouncementCard.jsx';
import { LoadingState, ErrorState } from './ui/StatusStates.jsx';
import { fetchAllAnnouncements } from '../services/announcementsService.js';
import { useAsyncData } from '../hooks/useAsyncData.js';
import { isNewAnnouncement, isAnnouncementExpired, announcementScheduleRows } from '../utils/announcementUtils.js';

const PINNED_STYLE = 'bg-rose-50 text-rose-700 ring-1 ring-rose-200';

function PinnedNotice({ announcement, delay = 0 }) {
  const schedule = announcementScheduleRows(announcement);
  const dateSummary =
    schedule.length > 0
      ? schedule
          .map((row) => (row.label ? `${row.label}: ${row.value}` : row.value))
          .join(' • ')
      : announcement.publishedDate;

  return (
    <article
      className="group flex animate-fade-up items-start gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-rose-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-rose-900/5"
      style={{ animationDelay: `${delay}ms` }}
    >
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-rose-600 text-white shadow-md shadow-rose-600/25">
        <Icon name="pin" size="md" />
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[0.65rem] font-bold uppercase tracking-wider bg-rose-600 text-white">
            Pinned
          </span>
          <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[0.65rem] font-semibold ${PINNED_STYLE}`}>
            {announcement.category}
          </span>
          {isNewAnnouncement(announcement) && (
            <span className="inline-flex items-center rounded-full bg-accent-400 px-2 py-0.5 text-[0.65rem] font-extrabold uppercase tracking-wider text-brand-950">
              New
            </span>
          )}
        </div>

        <h3 className="mt-2 font-display text-base font-bold leading-snug text-brand-950 line-clamp-2">
          {announcement.title}
        </h3>

        <p className="mt-1 text-xs font-medium text-slate-500">
          {dateSummary}
          {announcement.department ? ` • ${announcement.department}` : ''}
        </p>

        <Link
          to={`/announcements/${announcement.id}`}
          className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 transition-colors hover:text-brand-900"
        >
          Read notice
          <Icon
            name="arrowRight"
            size="xs"
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      </div>
    </article>
  );
}

export default function LatestAnnouncements() {
  const { data: announcements, loading, error } = useAsyncData(fetchAllAnnouncements, []);

  const sorted = (announcements ?? [])
    .filter((item) => item.isPublished !== false && !isAnnouncementExpired(item))
    .slice()
    .sort((a, b) => new Date(b.publishedDate) - new Date(a.publishedDate));

  const pinned = sorted.filter((item) => item.important).slice(0, 2);
  const pinnedIds = new Set(pinned.map((item) => item.id));
  const latest = sorted.filter((item) => !pinnedIds.has(item.id)).slice(0, 3);

  return (
    <section
      id="latest-announcements"
      className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white py-14 sm:py-20 md:py-24"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-32 top-10 h-72 w-72 rounded-full bg-brand-600/8 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-64 w-64 rounded-full bg-accent-400/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-rose-600 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-md shadow-rose-600/25">
            <Icon name="megaphone" size="sm" />
            Notice Board
          </span>
        </div>

        <div className="mt-6">
          <SectionHeading
            eyebrow="Stay informed"
            title="Announcements & Notices"
            subtitle="Official circulars, holidays, exam schedules, timetable changes and urgent college notices — all in one place."
          />
        </div>

        {loading ? (
          <LoadingState label="Loading Announcements…" />
        ) : error ? (
          <ErrorState />
        ) : (
          <>
            {pinned.length > 0 && (
              <div className="mb-10 rounded-3xl border border-rose-100 bg-rose-50/60 p-5 sm:p-6">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <h3 className="inline-flex items-center gap-2 font-display text-base font-bold text-rose-800">
                    <Icon name="pin" size="sm" />
                    Pinned Notices
                  </h3>
                  <span className="text-xs font-semibold uppercase tracking-wider text-rose-500">
                    Important updates
                  </span>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  {pinned.map((announcement, index) => (
                    <PinnedNotice
                      key={announcement.id}
                      announcement={announcement}
                      delay={index * 70}
                    />
                  ))}
                </div>
              </div>
            )}

            <div className="grid gap-6 md:grid-cols-3">
              {latest.map((announcement, index) => (
                <AnnouncementCard
                  key={announcement.id}
                  announcement={announcement}
                  delay={index * 45}
                />
              ))}
            </div>
          </>
        )}

        <div className="mt-14 flex justify-center">
          <Link
            to="/announcements"
            className="group inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-xl"
          >
            View All Announcements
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
