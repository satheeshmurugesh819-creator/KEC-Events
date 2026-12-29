import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchAllAnnouncements, deleteAnnouncement, setAnnouncementPublished } from '../../services/announcementsService.js';
import { useAsyncData } from '../../hooks/useAsyncData.js';
import { useToast } from '../ui/Toast.jsx';
import SearchInput from '../ui/SearchInput.jsx';
import ConfirmDialog from '../ui/ConfirmDialog.jsx';
import Pagination from '../ui/Pagination.jsx';
import { ANNOUNCEMENT_CATEGORIES } from '../../data/announcements.js';
import { announcementScopeLabel } from '../../utils/announcementUtils.js';

const PAGE_SIZE = 10;
const CATEGORY_OPTIONS = ANNOUNCEMENT_CATEGORIES.filter((c) => c !== 'All');

const PRIORITY_STYLE = {
  Urgent: 'bg-rose-600 text-white',
  Important: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200',
  Normal: 'bg-slate-100 text-slate-600 ring-1 ring-slate-200',
};

export default function AdminAnnouncementsPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [page, setPage] = useState(1);
  const [refreshKey, setRefreshKey] = useState(0);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [busyId, setBusyId] = useState(null);

  const { data: items, loading, error } = useAsyncData(fetchAllAnnouncements, [refreshKey]);
  const { toast } = useToast();

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return (items ?? []).filter((a) => {
      if (category !== 'All' && a.category !== category) return false;
      if (q && ![a.title, a.category, a.department, a.applicableYear, a.applicableSemester].join(' ').toLowerCase().includes(q)) return false;
      return true;
    });
  }, [items, search, category]);

  const pageCount = Math.ceil(filtered.length / PAGE_SIZE);
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    const { error } = await deleteAnnouncement(deleteTarget.id);
    setDeleting(false);
    setDeleteTarget(null);
    if (error) return toast('Failed to delete announcement.', 'error');
    toast('Announcement deleted successfully.', 'success');
    setRefreshKey((k) => k + 1);
    setPage(1);
  };

  const handleTogglePublish = async (announcement) => {
    setBusyId(announcement.id);
    const { error } = await setAnnouncementPublished(announcement.id, !announcement.isPublished);
    setBusyId(null);
    if (error) return toast('Failed to update publication status.', 'error');
    toast(announcement.isPublished ? 'Announcement unpublished.' : 'Announcement published.', 'success');
    setRefreshKey((k) => k + 1);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <SearchInput value={search} onChange={(v) => { setSearch(v); setPage(1); }} placeholder="Search announcements…" label="Search announcements" />
        <select value={category} onChange={(e) => { setCategory(e.target.value); setPage(1); }} className="rounded-full border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 shadow-sm outline-none transition-all focus:border-brand-500 focus:ring-2 focus:ring-brand-500/25">
          <option value="All">All Categories</option>
          {CATEGORY_OPTIONS.map((c) => <option key={c}>{c}</option>)}
        </select>
        <Link to="/admin/announcements/new" className="ml-auto inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-brand-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-700">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
          Add Announcement
        </Link>
      </div>

      {loading ? (
        <div className="py-20 text-center text-sm font-semibold text-slate-500">Loading announcements…</div>
      ) : error ? (
        <div role="alert" className="rounded-3xl bg-rose-50 px-6 py-4 text-sm font-medium text-rose-700 ring-1 ring-rose-200">
          Could not load announcements. Please refresh and try again.
        </div>
      ) : paged.length === 0 ? (
        <div className="rounded-3xl bg-white p-10 text-center shadow-sm ring-1 ring-slate-100">
          <p className="text-sm font-semibold text-slate-500">No announcements found.</p>
          <Link to="/admin/announcements/new" className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-brand-700">Add Announcement</Link>
        </div>
      ) : (
        <>
          <div className="rounded-3xl bg-white shadow-sm ring-1 ring-slate-100">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead><tr className="border-b border-slate-100">
                  <th className="px-4 py-3.5 font-semibold text-slate-600">Title</th>
                  <th className="px-4 py-3.5 font-semibold text-slate-600">Category</th>
                  <th className="px-4 py-3.5 font-semibold text-slate-600">Applies To</th>
                  <th className="px-4 py-3.5 font-semibold text-slate-600">Published</th>
                  <th className="px-4 py-3.5 font-semibold text-slate-600">Status</th>
                  <th className="px-4 py-3.5 text-right font-semibold text-slate-600">Actions</th>
                </tr></thead>
                <tbody className="divide-y divide-slate-100">
                  {paged.map((a) => {
                    const scope = announcementScopeLabel(a);
                    return (
                      <tr key={a.id} className="transition-colors hover:bg-slate-50/60">
                        <td className="max-w-[18rem] truncate px-4 py-3 font-semibold text-brand-950">
                          {a.title}
                          {a.priority && a.priority !== 'Normal' && (
                            <span className={`ml-2 rounded-full px-2 py-0.5 text-[0.65rem] font-bold ${PRIORITY_STYLE[a.priority] || PRIORITY_STYLE.Normal}`}>{a.priority}</span>
                          )}
                          {a.important && <span className="ml-2 rounded-full bg-rose-600 px-2 py-0.5 text-[0.65rem] font-bold text-white">Important</span>}
                        </td>
                        <td className="px-4 py-3"><span className="inline-flex items-center rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700">{a.category}</span></td>
                        <td className="whitespace-nowrap px-4 py-3 text-slate-500">{scope || '—'}</td>
                        <td className="whitespace-nowrap px-4 py-3 text-slate-500">{a.publishedDate || '—'}</td>
                        <td className="whitespace-nowrap px-4 py-3">
                          <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${a.isPublished ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200' : 'bg-slate-100 text-slate-500 ring-1 ring-slate-200'}`}>
                            {a.isPublished ? 'Published' : 'Draft'}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-right">
                          <Link to={`/admin/announcements/${a.id}/edit`} className="mr-2 inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-brand-700 ring-1 ring-brand-200 transition-colors hover:bg-brand-50">Edit</Link>
                          <button type="button" disabled={busyId === a.id} onClick={() => handleTogglePublish(a)} className="mr-2 inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200 transition-colors hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-60">
                            {a.isPublished ? 'Unpublish' : 'Publish'}
                          </button>
                          <button type="button" onClick={() => setDeleteTarget(a)} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-rose-600 ring-1 ring-rose-200 transition-colors hover:bg-rose-50">Delete</button>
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

      <ConfirmDialog open={Boolean(deleteTarget)} title="Delete this announcement?" message={`Are you sure you want to delete "${deleteTarget?.title ?? ''}"? This cannot be undone.`} confirmLabel="Delete" loading={deleting} onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} />
    </div>
  );
}
