import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchAllEvents, deleteEvent } from '../../services/eventsService.js';
import { useAsyncData } from '../../hooks/useAsyncData.js';
import { useToast } from '../ui/Toast.jsx';
import SearchInput from '../ui/SearchInput.jsx';
import ConfirmDialog from '../ui/ConfirmDialog.jsx';
import Pagination from '../ui/Pagination.jsx';
import { CATEGORY_FILTERS, EVENT_STATUSES } from '../../data/events.js';

const PAGE_SIZE = 10;

const CATEGORY_OPTIONS = CATEGORY_FILTERS.filter((c) => c !== 'All');

export default function AdminEventsPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [status, setStatus] = useState('All');
  const [page, setPage] = useState(1);
  const [refreshKey, setRefreshKey] = useState(0);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const { data: events, loading, error } = useAsyncData(fetchAllEvents, [refreshKey]);
  const { toast } = useToast();

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return (events ?? []).filter((e) => {
      if (category !== 'All' && e.category !== category) return false;
      if (status !== 'All' && e.status !== status) return false;
      if (q) {
        const hay = [e.title, e.category, e.venue].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [events, search, category, status]);

  const pageCount = Math.ceil(filtered.length / PAGE_SIZE);
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    const { error } = await deleteEvent(deleteTarget.id);
    setDeleting(false);
    setDeleteTarget(null);
    if (error) return toast('Failed to delete event.', 'error');
    toast('Event deleted successfully.', 'success');
    setRefreshKey((k) => k + 1);
    setPage(1);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <SearchInput
          value={search}
          onChange={(v) => { setSearch(v); setPage(1); }}
          placeholder="Search events…"
          label="Search events"
        />
        <select
          value={category}
          onChange={(e) => { setCategory(e.target.value); setPage(1); }}
          className="rounded-full border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 shadow-sm outline-none transition-all focus:border-brand-500 focus:ring-2 focus:ring-brand-500/25"
        >
          {CATEGORY_OPTIONS.map((c) => <option key={c} value={c}>{c}</option>)}
          <option value="All">All Categories</option>
        </select>
        <select
          value={status}
          onChange={(e) => { setStatus(e.target.value); setPage(1); }}
          className="rounded-full border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 shadow-sm outline-none transition-all focus:border-brand-500 focus:ring-2 focus:ring-brand-500/25"
        >
          <option value="All">All Statuses</option>
          {EVENT_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <Link
          to="/admin/events/new"
          className="ml-auto inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-brand-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-700"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 5v14M5 12h14" />
          </svg>
          Add Event
        </Link>
      </div>

      {loading ? (
        <div className="py-20 text-center text-sm font-semibold text-slate-500">Loading events…</div>
      ) : error ? (
        <div role="alert" className="rounded-3xl bg-rose-50 px-6 py-4 text-sm font-medium text-rose-700 ring-1 ring-rose-200">
          Could not load events. Please refresh and try again.
        </div>
      ) : paged.length === 0 ? (
        <div className="rounded-3xl bg-white p-10 text-center shadow-sm ring-1 ring-slate-100">
          <p className="text-sm font-semibold text-slate-500">No events found.</p>
          <Link to="/admin/events/new" className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-brand-700">
            Add Event
          </Link>
        </div>
      ) : (
        <>
          <div className="rounded-3xl bg-white shadow-sm ring-1 ring-slate-100">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-100">
                    <th className="px-4 py-3.5 font-semibold text-slate-600">Title</th>
                    <th className="px-4 py-3.5 font-semibold text-slate-600">Category</th>
                    <th className="px-4 py-3.5 font-semibold text-slate-600">Date</th>
                    <th className="px-4 py-3.5 font-semibold text-slate-600">Status</th>
                    <th className="px-4 py-3.5 text-right font-semibold text-slate-600">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {paged.map((e) => (
                    <tr key={e.id} className="transition-colors hover:bg-slate-50/60">
                      <td className="max-w-[18rem] truncate px-4 py-3 font-semibold text-brand-950">{e.title}</td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700">{e.category}</span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-slate-500">{e.date}</td>
                      <td className="px-4 py-3">
                        <StatusBadge status={e.status} />
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-right">
                        <Link
                          to={`/admin/events/${e.id}/edit`}
                          className="mr-2 inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-brand-700 ring-1 ring-brand-200 transition-colors hover:bg-brand-50"
                        >
                          Edit
                        </Link>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(e)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-rose-600 ring-1 ring-rose-200 transition-colors hover:bg-rose-50"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <Pagination page={page} pageCount={pageCount} onPageChange={setPage} />
        </>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete this event?"
        message={`Are you sure you want to delete "${deleteTarget?.title ?? ''}"? This action cannot be undone.`}
        confirmLabel="Delete"
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}

function StatusBadge({ status }) {
  const style =
    status === 'Upcoming'
      ? 'bg-emerald-50 text-emerald-700 ring-emerald-200'
      : status === 'Ongoing'
        ? 'bg-brand-50 text-brand-700 ring-brand-200'
        : 'bg-slate-100 text-slate-600 ring-slate-200';
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ${style}`}>
      {status}
    </span>
  );
}