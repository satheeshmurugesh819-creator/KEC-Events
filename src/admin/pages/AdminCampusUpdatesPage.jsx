import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchAllCampusUpdates, deleteCampusUpdate } from '../../services/campusUpdatesService.js';
import { useAsyncData } from '../../hooks/useAsyncData.js';
import { useToast } from '../ui/Toast.jsx';
import SearchInput from '../ui/SearchInput.jsx';
import ConfirmDialog from '../ui/ConfirmDialog.jsx';
import Pagination from '../ui/Pagination.jsx';
import { CAMPUS_UPDATE_CATEGORIES } from '../../data/campusUpdates.js';

const PAGE_SIZE = 10;
const CATEGORY_OPTIONS = CAMPUS_UPDATE_CATEGORIES.filter((c) => c !== 'All');

export default function AdminCampusUpdatesPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [page, setPage] = useState(1);
  const [refreshKey, setRefreshKey] = useState(0);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const { data: items, loading, error } = useAsyncData(
    () => fetchAllCampusUpdates(true),
    [refreshKey]
  );
  const { toast } = useToast();

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return (items ?? []).filter((u) => {
      if (category !== 'All' && u.category !== category) return false;
      if (
        q &&
        ![u.title, u.category, u.guestName, u.guestOrganization, u.shortDescription]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [items, search, category]);

  const pageCount = Math.ceil(filtered.length / PAGE_SIZE);
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    const { error } = await deleteCampusUpdate(deleteTarget.id);
    setDeleting(false);
    setDeleteTarget(null);
    if (error) return toast('Failed to delete campus update.', 'error');
    toast('Campus update deleted successfully.', 'success');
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
          placeholder="Search campus updates…"
          label="Search campus updates"
        />
        <select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setPage(1);
          }}
          className="rounded-full border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 shadow-sm outline-none transition-all focus:border-brand-500 focus:ring-2 focus:ring-brand-500/25"
        >
          <option value="All">All Categories</option>
          {CATEGORY_OPTIONS.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <Link
          to="/admin/campus-updates/new"
          className="ml-auto inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-brand-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-700"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
          Add Campus Update
        </Link>
      </div>

      {loading ? (
        <div className="py-20 text-center text-sm font-semibold text-slate-500">
          Loading campus updates…
        </div>
      ) : error ? (
        <div role="alert" className="rounded-3xl bg-rose-50 px-6 py-4 text-sm font-medium text-rose-700 ring-1 ring-rose-200">
          Could not load campus updates. Please refresh and try again.
        </div>
      ) : paged.length === 0 ? (
        <div className="rounded-3xl bg-white p-10 text-center shadow-sm ring-1 ring-slate-100">
          <p className="text-sm font-semibold text-slate-500">
            No campus updates found.
          </p>
          <Link
            to="/admin/campus-updates/new"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-brand-700"
          >
            Add Campus Update
          </Link>
        </div>
      ) : (
        <>
          <div className="rounded-3xl bg-white shadow-sm ring-1 ring-slate-100">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-100">
                    <th className="px-4 py-3.5 font-semibold text-slate-600">
                      Title
                    </th>
                    <th className="px-4 py-3.5 font-semibold text-slate-600">
                      Category
                    </th>
                    <th className="px-4 py-3.5 font-semibold text-slate-600">
                      Date
                    </th>
                    <th className="px-4 py-3.5 font-semibold text-slate-600">
                      Guest / Person
                    </th>
                    <th className="px-4 py-3.5 font-semibold text-slate-600">
                      Status
                    </th>
                    <th className="px-4 py-3.5 text-right font-semibold text-slate-600">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {paged.map((u) => (
                    <tr
                      key={u.id}
                      className="transition-colors hover:bg-slate-50/60"
                    >
                      <td className="max-w-[16rem] truncate px-4 py-3 font-semibold text-brand-950">
                        <div className="flex items-center gap-3">
                          {u.imageUrl ? (
                            <img
                              src={u.imageUrl}
                              alt=""
                              className="h-9 w-9 rounded-lg object-cover ring-1 ring-slate-200"
                            />
                          ) : (
                            <span className="grid h-9 w-9 place-items-center rounded-lg bg-slate-100 text-xs text-slate-400">
                              IMG
                            </span>
                          )}
                          <span className="truncate">{u.title}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700">
                          {u.category}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-slate-500">
                        {u.date || '—'}
                      </td>
                      <td className="max-w-[12rem] truncate px-4 py-3 text-slate-700">
                        {u.guestName ? (
                          <div className="flex items-center gap-2">
                            {u.guestImageUrl && (
                              <img
                                src={u.guestImageUrl}
                                alt=""
                                className="h-6 w-6 rounded-full object-cover ring-1 ring-brand-300"
                              />
                            )}
                            <span className="truncate font-medium">{u.guestName}</span>
                          </div>
                        ) : (
                          <span className="text-slate-400">—</span>
                        )}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3">
                        {u.isPublished ? (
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
                          to={`/admin/campus-updates/${u.id}/edit`}
                          className="mr-2 inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-brand-700 ring-1 ring-brand-200 transition-colors hover:bg-brand-50"
                        >
                          Edit
                        </Link>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(u)}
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
          <Pagination
            page={page}
            pageCount={pageCount}
            onPageChange={setPage}
          />
        </>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete this campus update?"
        message={`Are you sure you want to delete "${deleteTarget?.title ?? ''}"? This action cannot be undone.`}
        confirmLabel="Delete"
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
