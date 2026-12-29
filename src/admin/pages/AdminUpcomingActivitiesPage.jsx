import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  fetchAllUpcomingActivities,
  deleteUpcomingActivity,
} from '../../services/upcomingActivitiesService.js';
import { useAsyncData } from '../../hooks/useAsyncData.js';
import { useToast } from '../ui/Toast.jsx';
import SearchInput from '../ui/SearchInput.jsx';
import ConfirmDialog from '../ui/ConfirmDialog.jsx';
import Pagination from '../ui/Pagination.jsx';

const PAGE_SIZE = 10;

function formatDateTime(value) {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString(undefined, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function liveState(activity) {
  const now = Date.now();
  const start = new Date(activity.startAt).getTime();
  const end = new Date(activity.endAt).getTime();
  if (!Number.isFinite(start) || !Number.isFinite(end)) return { label: 'Invalid', cls: 'bg-slate-100 text-slate-600 ring-slate-200' };
  if (now > end) return { label: 'Ended', cls: 'bg-slate-100 text-slate-600 ring-slate-200' };
  if (now < start) return { label: 'Upcoming', cls: 'bg-amber-50 text-amber-700 ring-amber-200' };
  return { label: 'Live now', cls: 'bg-emerald-50 text-emerald-700 ring-emerald-200' };
}

export default function AdminUpcomingActivitiesPage() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [refreshKey, setRefreshKey] = useState(0);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const { data: items, loading, error } = useAsyncData(
    () => fetchAllUpcomingActivities(true),
    [refreshKey],
  );
  const { toast } = useToast();

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return items ?? [];
    return (items ?? []).filter((a) =>
      [a.title, a.websiteUrl]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
        .includes(q),
    );
  }, [items, search]);

  const pageCount = Math.ceil(filtered.length / PAGE_SIZE);
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    const { error } = await deleteUpcomingActivity(deleteTarget.id);
    setDeleting(false);
    setDeleteTarget(null);
    if (error) return toast(error.message || 'Failed to delete activity.', 'error');
    toast('Upcoming activity deleted successfully.', 'success');
    setRefreshKey((k) => k + 1);
    setPage(1);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <SearchInput
          value={search}
          onChange={(v) => {
            setSearch(v);
            setPage(1);
          }}
          placeholder="Search upcoming activities…"
          label="Search upcoming activities"
        />
        <Link
          to="/admin/upcoming-activities/new"
          className="ml-auto inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-brand-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-700"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 5v14M5 12h14" />
          </svg>
          Add Activity
        </Link>
      </div>

      {loading ? (
        <div className="py-20 text-center text-sm font-semibold text-slate-500">
          Loading upcoming activities…
        </div>
      ) : error ? (
        <div role="alert" className="rounded-3xl bg-rose-50 px-6 py-4 text-sm font-medium text-rose-700 ring-1 ring-rose-200">
          Could not load upcoming activities. Please refresh and try again.
        </div>
      ) : paged.length === 0 ? (
        <div className="rounded-3xl bg-white p-10 text-center shadow-sm ring-1 ring-slate-100">
          <p className="text-sm font-semibold text-slate-500">
            No upcoming activities found.
          </p>
          <Link
            to="/admin/upcoming-activities/new"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-brand-700"
          >
            Add Upcoming Activity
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
                    <th className="px-4 py-3.5 font-semibold text-slate-600">Starts</th>
                    <th className="px-4 py-3.5 font-semibold text-slate-600">Ends</th>
                    <th className="px-4 py-3.5 font-semibold text-slate-600">Timing</th>
                    <th className="px-4 py-3.5 font-semibold text-slate-600">Status</th>
                    <th className="px-4 py-3.5 text-right font-semibold text-slate-600">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {paged.map((a) => {
                    const state = liveState(a);
                    return (
                      <tr key={a.id} className="transition-colors hover:bg-slate-50/60">
                        <td className="max-w-[16rem] px-4 py-3">
                          <p className="truncate font-semibold text-brand-950">{a.title}</p>
                          {a.websiteUrl ? (
                            <a
                              href={a.websiteUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-0.5 block max-w-[16rem] truncate text-xs text-brand-600 hover:text-brand-800"
                            >
                              {a.websiteUrl}
                            </a>
                          ) : (
                            <span className="mt-0.5 block text-xs text-slate-400">
                              No link
                            </span>
                          )}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-slate-600">
                          {formatDateTime(a.startAt)}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-slate-600">
                          {formatDateTime(a.endAt)}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3">
                          <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ${state.cls}`}>
                            {state.label}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-4 py-3">
                          {a.isPublished ? (
                            <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
                              Published
                            </span>
                          ) : (
                            <span className="inline-flex items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-700 ring-1 ring-amber-200">
                              Unpublished
                            </span>
                          )}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-right">
                          <Link
                            to={`/admin/upcoming-activities/${a.id}/edit`}
                            className="mr-2 inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-brand-700 ring-1 ring-brand-200 transition-colors hover:bg-brand-50"
                          >
                            Edit
                          </Link>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(a)}
                            className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-rose-600 ring-1 ring-rose-200 transition-colors hover:bg-rose-50"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
          <Pagination page={page} pageCount={pageCount} onPageChange={setPage} />
        </>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete this upcoming activity?"
        message={`Are you sure you want to delete "${deleteTarget?.title ?? ''}"? This action cannot be undone.`}
        confirmLabel="Delete"
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
