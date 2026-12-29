import { useMemo, useState } from 'react';
import { fetchAllContacts, updateContactStatus, deleteContact } from '../../services/contactService.js';
import { useAsyncData } from '../../hooks/useAsyncData.js';
import { useToast } from '../ui/Toast.jsx';
import SearchInput from '../ui/SearchInput.jsx';
import ConfirmDialog from '../ui/ConfirmDialog.jsx';
import Pagination from '../ui/Pagination.jsx';

const PAGE_SIZE = 10;

export default function AdminContactsPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [refreshKey, setRefreshKey] = useState(0);
  const [viewTarget, setViewTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  const { data: contacts, loading, error } = useAsyncData(fetchAllContacts, [refreshKey]);
  const { toast } = useToast();

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return (contacts ?? []).filter((c) => {
      if (statusFilter === 'unread' && c.status !== 'unread') return false;
      if (statusFilter === 'read' && c.status !== 'read') return false;
      if (q && ![c.name, c.email, c.subject, c.reason, c.message].join(' ').toLowerCase().includes(q)) return false;
      return true;
    });
  }, [contacts, search, statusFilter]);

  const unreadCount = (contacts ?? []).filter((c) => c.status === 'unread').length;
  const pageCount = Math.ceil(filtered.length / PAGE_SIZE);
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleToggleStatus = async (contact) => {
    const newStatus = contact.status === 'unread' ? 'read' : 'unread';
    const { error } = await updateContactStatus(contact.id, newStatus);
    if (error) return toast('Failed to update status.', 'error');
    toast(newStatus === 'read' ? 'Marked as read.' : 'Marked as unread.', 'success');
    setRefreshKey((k) => k + 1);
    if (viewTarget?.id === contact.id) setViewTarget((prev) => prev ? { ...prev, status: newStatus } : null);
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setActionLoading(true);
    const { error } = await deleteContact(deleteTarget.id);
    setActionLoading(false);
    setDeleteTarget(null);
    if (error) return toast('Failed to delete contact.', 'error');
    toast('Contact deleted.', 'success');
    setRefreshKey((k) => k + 1);
    setPage(1);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <SearchInput value={search} onChange={(v) => { setSearch(v); setPage(1); }} placeholder="Search contacts…" label="Search contacts" />
        <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }} className="rounded-full border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 shadow-sm outline-none transition-all focus:border-brand-500 focus:ring-2 focus:ring-brand-500/25">
          <option value="all">All Status</option>
          <option value="unread">Unread {unreadCount > 0 ? `(${unreadCount})` : ''}</option>
          <option value="read">Read</option>
        </select>
      </div>

      {loading ? (
        <div className="py-20 text-center text-sm font-semibold text-slate-500">Loading contacts…</div>
      ) : error ? (
        <div role="alert" className="rounded-3xl bg-rose-50 px-6 py-4 text-sm font-medium text-rose-700 ring-1 ring-rose-200">
          Could not load contact messages. Please refresh and try again.
        </div>
      ) : paged.length === 0 ? (
        <div className="rounded-3xl bg-white p-10 text-center shadow-sm ring-1 ring-slate-100">
          <p className="text-sm font-semibold text-slate-500">No contact messages found.</p>
        </div>
      ) : (
        <>
          <div className="rounded-3xl bg-white shadow-sm ring-1 ring-slate-100">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead><tr className="border-b border-slate-100">
                  <th className="px-4 py-3.5 font-semibold text-slate-600">From</th>
                  <th className="px-4 py-3.5 font-semibold text-slate-600">Subject</th>
                  <th className="px-4 py-3.5 font-semibold text-slate-600">Reason</th>
                  <th className="px-4 py-3.5 font-semibold text-slate-600">Status</th>
                  <th className="px-4 py-3.5 text-right font-semibold text-slate-600">Actions</th>
                </tr></thead>
                <tbody className="divide-y divide-slate-100">
                  {paged.map((c) => (
                    <tr key={c.id} className={`transition-colors hover:bg-slate-50/60 ${c.status === 'unread' ? 'bg-brand-50/30' : ''}`}>
                      <td className="max-w-[14rem] px-4 py-3">
                        <span className={`block truncate font-semibold ${c.status === 'unread' ? 'text-brand-950' : 'text-slate-700'}`}>{c.name}</span>
                        <span className="block truncate text-xs text-slate-500">{c.email}</span>
                      </td>
                      <td className={`max-w-[14rem] truncate px-4 py-3 ${c.status === 'unread' ? 'font-semibold text-brand-950' : 'text-slate-700'}`}>{c.subject}</td>
                      <td className="px-4 py-3"><span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600">{c.reason}</span></td>
                      <td className="px-4 py-3">
                        <button type="button" onClick={() => handleToggleStatus(c)} className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors ${c.status === 'unread' ? 'bg-amber-100 text-amber-700 hover:bg-amber-200' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}>
                          {c.status === 'unread' ? '● Unread' : '○ Read'}
                        </button>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-right">
                        <button type="button" onClick={() => setViewTarget(c)} className="mr-2 inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-brand-700 ring-1 ring-brand-200 transition-colors hover:bg-brand-50">View</button>
                        <button type="button" onClick={() => setDeleteTarget(c)} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-rose-600 ring-1 ring-rose-200 transition-colors hover:bg-rose-50">Delete</button>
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

      {viewTarget && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4" onClick={() => setViewTarget(null)}>
          <div className="absolute inset-0 bg-brand-950/40 backdrop-blur-sm" aria-hidden="true" />
          <div className="relative w-full max-w-lg rounded-3xl bg-white p-7 shadow-2xl ring-1 ring-slate-100" onClick={(e) => e.stopPropagation()}>
            <div className="mb-5 flex items-start justify-between">
              <div>
                <h3 className="font-display text-lg font-bold text-brand-950">{viewTarget.subject}</h3>
                <p className="mt-1 text-sm text-slate-500">From {viewTarget.name} &lt;{viewTarget.email}&gt;</p>
              </div>
              <button type="button" onClick={() => setViewTarget(null)} className="grid h-8 w-8 place-items-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18M6 6l12 12" /></svg>
              </button>
            </div>
            <div className="mb-4 flex flex-wrap gap-2">
              <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600">{viewTarget.reason}</span>
              <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${viewTarget.status === 'unread' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-50 text-emerald-700'}`}>
                {viewTarget.status === 'unread' ? 'Unread' : 'Read'}
              </span>
            </div>
            <div className="max-h-60 overflow-y-auto rounded-2xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-700">
              {viewTarget.message}
            </div>
            <div className="mt-5 flex gap-3">
              <button type="button" onClick={() => { handleToggleStatus(viewTarget); }} className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-semibold text-slate-700 ring-1 ring-slate-200 transition-colors hover:bg-slate-50">
                {viewTarget.status === 'unread' ? 'Mark as Read' : 'Mark as Unread'}
              </button>
              <button type="button" onClick={() => setViewTarget(null)} className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2 text-sm font-bold text-white transition-colors hover:bg-brand-700">Close</button>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog open={Boolean(deleteTarget)} title="Delete this contact?" message={`Are you sure you want to delete the message from "${deleteTarget?.name ?? ''}"?`} confirmLabel="Delete" loading={actionLoading} onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} />
    </div>
  );
}