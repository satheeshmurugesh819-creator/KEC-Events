import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase, isSupabaseConfigured } from '../../lib/supabase.js';

const CARDS = [
  { key: 'events', label: 'Total Events', href: '/admin/events', color: 'from-brand-500 to-brand-700' },
  { key: 'eventsUpcoming', label: 'Upcoming Events', href: '/admin/events', color: 'from-emerald-500 to-emerald-700' },
  { key: 'clubs', label: 'Total Clubs', href: '/admin/clubs', color: 'from-violet-500 to-violet-700' },
  { key: 'announcements', label: 'Announcements', href: '/admin/announcements', color: 'from-amber-500 to-amber-700' },
  { key: 'campusUpdates', label: 'Campus Updates', href: '/admin/campus-updates', color: 'from-pink-500 to-pink-700' },
  { key: 'results', label: 'Results', href: '/admin/results', color: 'from-rose-500 to-rose-700' },
  { key: 'galleryPhotos', label: 'Gallery Photos', href: '/admin/gallery', color: 'from-cyan-500 to-cyan-700' },
  { key: 'contacts', label: 'New Messages', href: '/admin/contacts', color: 'from-brand-600 to-brand-800' },
];

async function count(table, filters = {}) {
  if (!isSupabaseConfigured || !supabase) return { value: 0, error: null };
  try {
    let q = supabase.from(table).select('*', { count: 'exact', head: true });
    for (const [key, value] of Object.entries(filters)) q = q.eq(key, value);
    const { count: c, error } = await q;
    if (error) {
      if (error.code === 'PGRST205' || error.message?.includes('schema cache') || error.message?.includes('does not exist')) {
        return { value: 0, error: null };
      }
      return { value: null, error };
    }
    return { value: c ?? 0, error: null };
  } catch (err) {
    return { value: null, error: err };
  }
}

async function fetchRecent(table, columns = '*', opts = {}) {
  if (!isSupabaseConfigured || !supabase) return { data: [], error: null };
  try {
    let q = supabase.from(table).select(columns).order(opts.orderBy ?? 'created_at', { ascending: false }).limit(opts.limit ?? 5);
    const { data, error } = await q;
    if (error) {
      if (error.code === 'PGRST205' || error.message?.includes('schema cache') || error.message?.includes('does not exist')) {
        return { data: [], error: null };
      }
      return { data: [], error };
    }
    return { data: data ?? [], error: null };
  } catch (err) {
    return { data: [], error: err };
  }
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  const [recentEvents, setRecentEvents] = useState([]);
  const [recentAnnouncements, setRecentAnnouncements] = useState([]);
  const [recentCampusUpdates, setRecentCampusUpdates] = useState([]);
  const [recentResults, setRecentResults] = useState([]);
  const [loadError, setLoadError] = useState(null);

  useEffect(() => {
    let active = true;
    async function load() {
      const results = await Promise.all([
        count('events'),
        count('events', { status: 'Upcoming' }),
        count('clubs'),
        count('announcements'),
        count('campus_updates'),
        count('results'),
        count('gallery_photos'),
        count('contacts', { status: 'unread' }),
        fetchRecent('events', 'id, title, status, created_at'),
        fetchRecent('announcements', 'id, title, category, published_date'),
        fetchRecent('campus_updates', 'id, title, category, date'),
        fetchRecent('results', 'id, event_name, category, date'),
      ]);
      if (!active) return;
      const failed = results.find((r) => r?.error);
      if (failed) {
        setLoadError(failed.error.message || 'Could not load dashboard data.');
        return;
      }
      setLoadError(null);
      setStats({
        events: results[0].value,
        eventsUpcoming: results[1].value,
        clubs: results[2].value,
        announcements: results[3].value,
        campusUpdates: results[4].value,
        results: results[5].value,
        galleryPhotos: results[6].value,
        contacts: results[7].value,
      });
      setRecentEvents(results[8].data);
      setRecentAnnouncements(results[9].data);
      setRecentCampusUpdates(results[10].data);
      setRecentResults(results[11].data);
    }
    load();
    return () => { active = false; };
  }, []);

  if (!isSupabaseConfigured) return null;

  if (loadError) {
    return (
      <div role="alert" className="rounded-3xl bg-rose-50 p-7 ring-1 ring-rose-200">
        <h2 className="font-display text-lg font-bold text-rose-900">Dashboard could not be loaded</h2>
        <p className="mt-2 text-sm text-rose-700">{loadError}</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-rose-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-rose-700"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Top Overview Cards */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {CARDS.map((card) => (
          <Link
            key={card.key}
            to={card.href}
            className="group relative overflow-hidden rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-brand-900/10"
          >
            <span className={`absolute -right-6 -top-6 h-20 w-20 rounded-full bg-gradient-to-br opacity-10 blur-xl transition-opacity group-hover:opacity-20 ${card.color}`} />
            <p className="text-sm font-semibold text-slate-500">{card.label}</p>
            <p className="mt-2 font-display text-3xl font-extrabold text-brand-950">
              {stats ? (stats[card.key] ?? 0).toLocaleString() : '—'}
            </p>
          </Link>
        ))}
      </section>

      {/* Content Overview Lists */}
      <section className="grid gap-6 lg:grid-cols-2 xl:grid-cols-4">
        <RecentList
          title="Recent Events"
          href="/admin/events"
          items={recentEvents}
          renderItem={(e) => (
            <>
              <span className="font-semibold text-brand-950">{e.title}</span>
              <span className="text-xs text-slate-400">{e.status}</span>
            </>
          )}
        />
        <RecentList
          title="Recent Announcements"
          href="/admin/announcements"
          items={recentAnnouncements}
          renderItem={(a) => (
            <>
              <span className="font-semibold text-brand-950">{a.title}</span>
              <span className="text-xs text-slate-400">{a.published_date}</span>
            </>
          )}
        />
        <RecentList
          title="Recent Campus Updates"
          href="/admin/campus-updates"
          items={recentCampusUpdates}
          renderItem={(u) => (
            <>
              <span className="font-semibold text-brand-950">{u.title}</span>
              <span className="text-xs text-slate-400">{u.category}</span>
            </>
          )}
        />
        <RecentList
          title="Recent Results"
          href="/admin/results"
          items={recentResults}
          renderItem={(r) => (
            <>
              <span className="font-semibold text-brand-950">{r.event_name}</span>
              <span className="text-xs text-slate-400">{r.category}</span>
            </>
          )}
        />
      </section>
    </div>
  );
}

function RecentList({ title, href, items, renderItem }) {
  return (
    <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-100">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-sm font-bold text-brand-950">{title}</h2>
        <Link to={href} className="text-xs font-semibold text-brand-600 hover:text-brand-800">View all</Link>
      </div>
      <div className="mt-4 space-y-3">
        {items.length === 0 && (
          <p className="text-xs text-slate-400">No items yet.</p>
        )}
        {items.map((item) => (
          <div key={item.id} className="flex items-center justify-between gap-2 rounded-2xl bg-slate-50 px-3.5 py-2.5 ring-1 ring-slate-100">
            <span className="min-w-0 truncate text-sm">{renderItem(item)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}