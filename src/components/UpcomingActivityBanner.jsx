import { useCallback, useEffect, useState } from 'react';
import Icon from './ui/Icon.jsx';
import {
  fetchActiveUpcomingActivity,
  subscribeToUpcomingActivities,
} from '../services/upcomingActivitiesService.js';
import { isSafeHttpUrl } from '../utils/url.js';

const POLL_MS = 30000;

function remainingFrom(targetMs, nowMs) {
  const total = Math.max(0, targetMs - nowMs);
  const totalSeconds = Math.floor(total / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    total,
  };
}

const pad = (n) => String(Math.max(0, n)).padStart(2, '0');

/**
 * Premium glass countdown integrated into the KEC hero. Shows the nearest
 * eligible published activity's title plus the live countdown to its end time,
 * and an "Explore Now" link only when the admin configured a safe URL.
 */
export default function UpcomingActivityBanner() {
  const [activity, setActivity] = useState(null);
  const [loaded, setLoaded] = useState(false);
  const [now, setNow] = useState(() => Date.now());

  const load = useCallback(async () => {
    const { data } = await fetchActiveUpcomingActivity();
    setActivity(data || null);
    setLoaded(true);
  }, []);

  useEffect(() => {
    let active = true;
    const safeLoad = () => {
      if (active) load();
    };

    safeLoad();

    const unsubscribe = subscribeToUpcomingActivities(safeLoad);
    const poll = setInterval(safeLoad, POLL_MS);
    const onVisibility = () => {
      if (document.visibilityState === 'visible') safeLoad();
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      active = false;
      unsubscribe();
      clearInterval(poll);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [load]);

  useEffect(() => {
    if (!activity) return undefined;
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [activity]);

  const targetMs = activity ? new Date(activity.endAt).getTime() : 0;
  const remaining = activity ? remainingFrom(targetMs, now) : null;
  const expired = Boolean(activity && remaining && remaining.total <= 0);

  useEffect(() => {
    if (expired) load();
  }, [expired, load]);

  if (!loaded) return null;

  if (!activity) {
    return (
      <div className="animate-fade-up delay-500 mt-8 w-full max-w-lg">
        <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-white/10 p-4 shadow-xl shadow-brand-950/30 backdrop-blur-md sm:p-5">
          <p className="relative flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-accent-300">
            <Icon name="calendar" size="xs" />
            Upcoming Events
          </p>
          <p className="relative mt-1.5 text-sm font-medium text-brand-100/90">
            No upcoming events scheduled right now. Please check back soon.
          </p>
        </div>
      </div>
    );
  }

  if (!remaining || remaining.total <= 0) return null;

  const isLive = new Date(activity.startAt).getTime() <= now;
  const hasLink = isSafeHttpUrl(activity.websiteUrl);
  const units = [
    { label: 'Days', value: remaining.days },
    { label: 'Hours', value: remaining.hours },
    { label: 'Minutes', value: remaining.minutes },
    { label: 'Seconds', value: remaining.seconds },
  ];

  return (
    <div className="animate-fade-up delay-500 mt-8 w-full max-w-lg">
      <div className="group relative overflow-hidden rounded-2xl border border-white/15 bg-white/10 p-4 shadow-xl shadow-brand-950/30 backdrop-blur-md transition-all duration-300 hover:border-white/25 hover:bg-white/[0.14] sm:p-5">
        <div
          className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-accent-400/20 blur-2xl transition-opacity duration-300 group-hover:opacity-80"
          aria-hidden="true"
        />

        <div className="relative">
          <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-accent-300">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-400" />
            </span>
            {isLive ? 'Ends in' : 'Starts soon'}
          </p>

          <h3 className="mt-2 break-words font-display text-base font-bold leading-snug text-white sm:text-lg">
            {activity.title}
          </h3>

          {activity.description ? (
            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-brand-200/85 sm:text-sm">
              {activity.description}
            </p>
          ) : null}

          <div className="mt-3.5 flex flex-wrap items-end justify-between gap-3">
            <div className="flex items-end gap-1.5 sm:gap-2">
              {units.map((u) => (
                <div key={u.label} className="text-center">
                  <span className="block min-w-[2.35rem] rounded-lg bg-white/10 px-1.5 py-1.5 font-display text-lg font-extrabold tabular-nums text-white ring-1 ring-white/10 sm:min-w-[2.6rem] sm:text-xl">
                    {pad(u.value)}
                  </span>
                  <span className="mt-1 block text-[10px] font-semibold uppercase tracking-wider text-brand-200/80">
                    {u.label}
                  </span>
                </div>
              ))}
            </div>

            {hasLink ? (
              <a
                href={activity.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn relative inline-flex shrink-0 items-center gap-2 overflow-hidden rounded-full bg-accent-500 px-5 py-3 text-sm font-bold text-brand-950 shadow-lg shadow-accent-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-400 hover:shadow-xl hover:shadow-accent-500/30"
              >
                <span className="absolute inset-0 -z-0 overflow-hidden rounded-full">
                  <span className="absolute inset-y-0 w-1/3 bg-white/40 blur-md animate-shine" />
                </span>
                <span className="relative">Explore Now</span>
                <Icon
                  name="arrowRight"
                  size="xs"
                  className="relative transition-transform duration-300 group-hover/btn:translate-x-0.5"
                />
              </a>
            ) : (
              <p className="text-xs font-semibold text-brand-200/80">
                Official link not available yet.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
