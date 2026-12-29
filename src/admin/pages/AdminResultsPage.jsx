import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchAllResults, deleteResult } from '../../services/resultsService.js';
import { useAsyncData } from '../../hooks/useAsyncData.js';
import { useToast } from '../ui/Toast.jsx';
import SearchInput from '../ui/SearchInput.jsx';
import ConfirmDialog from '../ui/ConfirmDialog.jsx';
import Pagination from '../ui/Pagination.jsx';
import { RESULT_CATEGORIES } from '../../data/results.js';

const PAGE_SIZE = 10;
const CATEGORY_OPTIONS = RESULT_CATEGORIES.filter((c) => c !== 'All');

export default function AdminResultsPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [page, setPage] = useState(1);
  const [refreshKey, setRefreshKey] = useState(0);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const { data: results, loading, error } = useAsyncData(fetchAllResults, [refreshKey]);
  const { toast } = useToast();

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return (results ?? []).filter((r) => {
      if (category !== 'All' && r.category !== category) return false;
      if (q && ![r.eventName, r.winner, r.runnerUp, r.category].join(' ').toLowerCase().includes(q)) return false;
      return true;
    });
  }, [results, search, category]);

  const pageCount = Math.ceil(filtered.length / PAGE_SIZE);
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    const { error } = await deleteResult(deleteTarget.id);
    setDeleting(false);
    setDeleteTarget(null);
    if (error) return toast('Failed to delete result.', 'error');
    toast('Result deleted successfully.', 'success');
    setRefreshKey((k) => k + 1);
    setPage(1);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <SearchInput value={search} onChange={(v) => { setSearch(v); setPage(1); }} placeholder="Search results…" label="Search results" />
        <select value={category} onChange={(e) => { setCategory(e.target.value); setPage(1); }} className="rounded-full border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 shadow-sm outline-none transition-all focus:border-brand-500 focus:ring-2 focus:ring-brand-500/25">
          <option value="All">All Categories</option>
          {CATEGORY_OPTIONS.map((c) => <option key={c}>{c}</option>)}
        </select>
        <Link to="/admin/results/new" className="ml-auto inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-brand-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-700">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
          Add Result
        </Link>
      </div>

      {loading ? (
        <div className="py-20 text-center text-sm font-semibold text-slate-500">Loading results…</div>
      ) : error ? (
        <div role="alert" className="rounded-3xl bg-rose-50 px-6 py-4 text-sm font-medium text-rose-700 ring-1 ring-rose-200">
          Could not load results. Please refresh and try again.
        </div>
      ) : paged.length === 0 ? (
        <div className="rounded-3xl bg-white p-10 text-center shadow-sm ring-1 ring-slate-100">
          <p className="text-sm font-semibold text-slate-500">No results found.</p>
          <Link to="/admin/results/new" className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-brand-700">Add Result</Link>
        </div>
      ) : (
        <>
          <div className="rounded-3xl bg-white shadow-sm ring-1 ring-slate-100">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead><tr className="border-b border-slate-100">
                  <th className="px-4 py-3.5 font-semibold text-slate-600">Event</th>
                  <th className="px-4 py-3.5 font-semibold text-slate-600">Winner</th>
                  <th className="px-4 py-3.5 font-semibold text-slate-600">Category</th>
                  <th className="px-4 py-3.5 text-right font-semibold text-slate-600">Actions</th>
                </tr></thead>
                <tbody className="divide-y divide-slate-100">
                  {paged.map((r) => (
                    <tr key={r.id} className="transition-colors hover:bg-slate-50/60">
                      <td className="max-w-[18rem] truncate px-4 py-3 font-semibold text-brand-950">{r.eventName}</td>
                      <td className="px-4 py-3 text-slate-600">{r.winner || '—'}</td>
                      <td className="px-4 py-3"><span className="inline-flex items-center rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700">{r.category}</span></td>
                      <td className="whitespace-nowrap px-4 py-3 text-right">
                        <Link to={`/admin/results/${r.id}/edit`} className="mr-2 inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-brand-700 ring-1 ring-brand-200 transition-colors hover:bg-brand-50">Edit</Link>
                        <button type="button" onClick={() => setDeleteTarget(r)} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-rose-600 ring-1 ring-rose-200 transition-colors hover:bg-rose-50">Delete</button>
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

      <ConfirmDialog open={Boolean(deleteTarget)} title="Delete this result?" message={`Are you sure you want to delete the result for "${deleteTarget?.eventName ?? ''}"?`} confirmLabel="Delete" loading={deleting} onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} />
    </div>
  );
}