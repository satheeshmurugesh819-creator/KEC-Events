import { useCallback, useEffect, useState } from 'react';
import SectionHeading from './ui/SectionHeading.jsx';
import Icon from './ui/Icon.jsx';
import { LoadingState, ErrorState, EmptyState } from './ui/StatusStates.jsx';
import {
  fetchPublishedUpcomingActivities,
  subscribeToUpcomingActivities,
} from '../services/upcomingActivitiesService.js';
import { useAsyncData } from '../hooks/useAsyncData.js';
import { isSafeHttpUrl } from '../utils/url.js';

const INITIAL_VISIBLE = 4;
const PAGE_STEP = 4;

const DATE_OPTS = {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
};

function formatRange(startAt, endAt) {
  const start = new Date(startAt);
  const end = new Date(endAt);
  if (Number.isNaN(start.getTime())) return '';

  const startText = start.toLocaleString(undefined, DATE_OPTS);
  if (Number.isNaN(end.getTime())) return startText;

  const sameDay = start.toDateString() === end.toDateString();
  const endText = end.toLocaleString(
    undefined,
    sameDay ? { hour: 'numeric', minute: '2-digit' } : DATE_OPTS,
  );
  return `${startText} — ${endText}`;
}

function activityStatus(item, nowMs) {
  const start = new Date(item.startAt).getTime();
  const end = new Date(item.endAt).getTime();
  if (Number.isFinite(start) && nowMs < start) return 'upcoming';
  if (Number.isFinite(end) && nowMs > end) return 'ended';
  return 'live';
}

function StatusBadge({ status }) {
  if (status === 'live') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-white">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
        Live now
      </span>
    );
  }
  if (status === 'ended') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-500 px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-white">
        Ended
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-600 px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-white">
      <Icon name="calendar" size="xs" />
      Upcoming
    </span>
  );
}

function ActivityCard({ activity, nowMs, delay }) {
  const status = activityStatus(activity, nowMs);
  const range = formatRange(activity.startAt, activity.endAt);

  return (
    <article
      className="group flex h-full animate-fade-up flex-col rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-900/5 sm:p-7"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex flex-wrap items-center gap-2">
        <StatusBadge status={status} />
        {range && (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <Icon name="calendar" size="xs" className="text-brand-500" />
            {range}
          </span>
        )}
      </div>

      <h3 className="mt-4 break-words font-display text-lg font-bold leading-snug text-brand-950 sm:text-xl">
        {activity.title}
      </h3>

      {activity.description ? (
        <p className="mt-3 whitespace-pre-line break-words text-sm leading-relaxed text-slate-600">
          {activity.description}
        </p>
      ) : null}

      {isSafeHttpUrl(activity.websiteUrl) ? (
        <a
          href={activity.websiteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-700 sm:mt-auto"
        >
          Explore Now
          <Icon
            name="arrowUpRight"
            size="sm"
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>
      ) : null}
    </article>
  );
}

export default function UpcomingActivities() {
  const { data, loading, error, setData } = useAsyncData(fetchPublishedUpcomingActivities, []);
  const [visible, setVisible] = useState(INITIAL_VISIBLE);
  const [nowMs, setNowMs] = useState(() => Date.now());

  const refresh = useCallback(() => {
    fetchPublishedUpcomingActivities().then(({ data: fresh, error: refreshError }) => {
      if (!refreshError) setData(fresh);
    });
  }, [setData]);

  useEffect(() => subscribeToUpcomingActivities(refresh), [refresh]);

  useEffect(() => {
    const tick = setInterval(() => setNowMs(Date.now()), 30000);
    return () => clearInterval(tick);
  }, []);

  const activities = (data ?? []).filter(
    (item) => new Date(item.endAt).getTime() >= nowMs,
  );
  const shown = activities.slice(0, visible);
  const hasMore = activities.length > shown.length;

  return (
    <section
      id="upcoming-activities"
      className="relative overflow-hidden bg-gradient-to-b from-white to-slate-50 py-14 sm:py-20 md:py-28"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -right-28 top-10 h-72 w-72 rounded-full bg-accent-400/10 blur-3xl" />
        <div className="absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-brand-600/8 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-md shadow-brand-600/25">
            <Icon name="megaphone" size="sm" />
            What&apos;s Next
          </span>
        </div>

        <div className="mt-6">
          <SectionHeading
            eyebrow="Plan ahead"
            title="Upcoming Activities"
            subtitle="Every published activity happening soon at KEC — with dates, details and links to take part."
          />
        </div>

        {loading ? (
          <LoadingState label="Loading Upcoming Activities…" />
        ) : error ? (
          <ErrorState label="Unable to load upcoming activities right now. Please try again." />
        ) : activities.length === 0 ? (
          <EmptyState label="No upcoming activities are published yet. Please check back soon." />
        ) : (
          <>
            <div className="grid gap-5 sm:gap-6 md:grid-cols-2">
              {shown.map((activity, index) => (
                <ActivityCard
                  key={activity.id}
                  activity={activity}
                  nowMs={nowMs}
                  delay={index * 50}
                />
              ))}
            </div>

            <div className="mt-10 flex flex-col items-center gap-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Showing {shown.length} of {activities.length}
              </p>
              {hasMore && (
                <button
                  type="button"
                  onClick={() => setVisible((v) => v + PAGE_STEP)}
                  className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-6 py-3 text-sm font-semibold text-brand-700 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-300 hover:bg-brand-50"
                >
                  <Icon name="chevronDown" size="sm" />
                  Show more activities
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
