import { useMemo, useRef, useState } from 'react';
import {
  fetchAllStudents,
  createStudent,
  deleteStudent,
  importStudents,
  normalizeEmail,
  normalizeHallTicket,
} from '../../services/studentsService.js';
import { parseStudentFile, downloadStudentTemplate } from '../../utils/studentImport.js';
import { useAsyncData } from '../../hooks/useAsyncData.js';
import { useToast } from '../ui/Toast.jsx';
import ConfirmDialog from '../ui/ConfirmDialog.jsx';
import Pagination from '../ui/Pagination.jsx';

const PAGE_SIZE = 15;
const HT_PATTERN = /^[A-Z0-9]{3,32}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ctrlClass =
  'h-9 rounded-lg border border-slate-200 bg-white px-3 text-xs text-brand-950 shadow-sm outline-none transition-colors focus:border-brand-500 focus:ring-1 focus:ring-brand-500/30';

export default function AdminStudentsPage() {
  const { toast } = useToast();
  const fileRef = useRef(null);

  const [hallTicket, setHallTicket] = useState('');
  const [email, setEmail] = useState('');
  const [adding, setAdding] = useState(false);

  const [uploading, setUploading] = useState(false);
  const [uploadSummary, setUploadSummary] = useState(null);
  const [uploadError, setUploadError] = useState('');

  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [refreshKey, setRefreshKey] = useState(0);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const { data: students, loading, error } = useAsyncData(fetchAllStudents, [refreshKey]);

  const list = students ?? [];
  const total = list.length;

  const existingHtSet = useMemo(
    () => new Set(list.map((s) => normalizeHallTicket(s.hallTicketNo))),
    [list],
  );

  const existingEmailSet = useMemo(
    () => new Set(list.map((s) => normalizeEmail(s.email))),
    [list],
  );

  const filtered = useMemo(() => {
    const qHt = normalizeHallTicket(search);
    const qEmail = normalizeEmail(search);
    if (!qHt && !qEmail) return list;
    return list.filter(
      (s) =>
        (qHt && normalizeHallTicket(s.hallTicketNo).includes(qHt)) ||
        (qEmail && normalizeEmail(s.email).includes(qEmail)),
    );
  }, [list, search]);

  const pageCount = Math.ceil(filtered.length / PAGE_SIZE);
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const resetFileInput = () => {
    if (fileRef.current) fileRef.current.value = '';
  };

  const handleAdd = async (event) => {
    event.preventDefault();
    const ht = normalizeHallTicket(hallTicket);
    const mail = normalizeEmail(email);

    if (!ht || !mail) {
      toast('Please enter both student email and hall ticket number.', 'error');
      return;
    }
    if (!EMAIL_REGEX.test(mail)) {
      toast('Please enter a valid student email address.', 'error');
      return;
    }
    if (!HT_PATTERN.test(ht)) {
      toast('Hall ticket number must contain only letters and digits (3–32 characters).', 'error');
      return;
    }
    if (existingHtSet.has(ht)) {
      toast('That hall ticket number is already registered.', 'error');
      return;
    }
    if (existingEmailSet.has(mail)) {
      toast('That student email is already registered.', 'error');
      return;
    }

    setAdding(true);
    const { error: insertError } = await createStudent({ email: mail, hallTicketNo: ht });
    setAdding(false);

    if (insertError) {
      const duplicate = /duplicate|unique/i.test(insertError.message || '');
      toast(
        duplicate
          ? 'That hall ticket number or email is already registered.'
          : 'Failed to add student. Please try again.',
        'error',
      );
      return;
    }

    toast('Student added successfully.', 'success');
    setHallTicket('');
    setEmail('');
    setRefreshKey((k) => k + 1);
  };

  const handleFile = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploadError('');
    setUploadSummary(null);
    setUploading(true);

    const parsed = await parseStudentFile(file);

    if (parsed.error || parsed.headerError) {
      setUploading(false);
      resetFileInput();
      const message = parsed.error || parsed.headerError;
      setUploadError(message);
      toast(message, 'error');
      return;
    }

    const { data, error: importError } = await importStudents(parsed.rows);
    setUploading(false);
    resetFileInput();

    if (importError) {
      setUploadError('Upload failed. Please try again.');
      toast('Upload failed. Please try again.', 'error');
      return;
    }

    const summary = {
      total: parsed.total,
      imported: data.imported,
      duplicates: parsed.duplicates.length + data.dbDuplicates.length,
      invalid: parsed.invalid.length + data.rowErrors.length,
    };
    setUploadSummary(summary);

    if (summary.imported > 0) {
      toast(`${summary.imported} student${summary.imported === 1 ? '' : 's'} uploaded successfully.`, 'success');
      setRefreshKey((k) => k + 1);
    } else if (summary.duplicates > 0 && summary.invalid === 0) {
      toast('No new students added — every row was a duplicate.', 'error');
    } else {
      toast('No valid student records were found in the file.', 'error');
    }
  };

  const handleTemplate = async () => {
    try {
      await downloadStudentTemplate();
    } catch {
      toast('Could not generate the template. Please try again.', 'error');
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    const { error: deleteError } = await deleteStudent(deleteTarget.id);
    setDeleting(false);
    setDeleteTarget(null);
    if (deleteError) {
      toast('Failed to delete student.', 'error');
      return;
    }
    toast('Student removed successfully.', 'success');
    setRefreshKey((k) => k + 1);
    setPage(1);
  };

  return (
    <div className="space-y-4">
      {/* Heading + total count */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-display text-base font-bold text-brand-950">Manage Students</h2>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 ring-1 ring-brand-100">
          Total Students
          <span className="grid h-5 min-w-5 place-items-center rounded-full bg-brand-600 px-1.5 text-[11px] font-bold text-white">
            {total}
          </span>
        </span>
      </div>

      {/* Compact add / upload toolbar */}
      <div className="rounded-2xl bg-white p-3 shadow-sm ring-1 ring-slate-100">
        <form onSubmit={handleAdd} className="flex flex-wrap items-center gap-2">
          <input
            type="email"
            inputMode="email"
            autoComplete="off"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter Student Email"
            aria-label="Student Email"
            className={`${ctrlClass} w-full min-w-[12rem] flex-1 sm:w-auto`}
          />
          <input
            type="text"
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            value={hallTicket}
            onChange={(e) => setHallTicket(e.target.value.toUpperCase())}
            placeholder="Enter Hall Ticket Number"
            aria-label="Hall Ticket Number"
            className={`${ctrlClass} w-full min-w-[12rem] flex-1 uppercase tracking-wide sm:w-auto`}
          />
          <button
            type="submit"
            disabled={adding}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand-600 px-3.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {adding && (
              <span className="h-3 w-3 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />
            )}
            {adding ? 'Adding…' : 'Add'}
          </button>

          <input
            ref={fileRef}
            id="student-file"
            type="file"
            accept=".xlsx,.xls,.csv"
            onChange={handleFile}
            disabled={uploading}
            className="sr-only"
          />
          <label
            htmlFor="student-file"
            className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg px-3 text-xs font-semibold shadow-sm ring-1 transition-colors ${
              uploading
                ? 'cursor-not-allowed bg-slate-50 text-slate-400 ring-slate-200'
                : 'bg-white text-brand-700 ring-brand-200 hover:bg-brand-50'
            }`}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 21V9m0 0 4 4m-4-4-4 4" />
              <path d="M5 3h14" />
            </svg>
            {uploading ? 'Reading…' : 'Upload Excel'}
          </label>

          <button
            type="button"
            onClick={handleTemplate}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-white px-3 text-xs font-semibold text-slate-600 ring-1 ring-slate-200 transition-colors hover:bg-slate-50"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3v12m0 0 4-4m-4 4-4-4" />
              <path d="M5 21h14" />
            </svg>
            Download Template
          </button>
        </form>

        {uploadError && (
          <p role="alert" className="mt-2 text-xs font-medium text-rose-600">
            {uploadError}
          </p>
        )}

        {uploadSummary && (
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs">
            <span className="font-semibold text-emerald-600">Added {uploadSummary.imported}</span>
            <span className="text-slate-300">•</span>
            <span className="font-medium text-amber-600">Duplicates {uploadSummary.duplicates}</span>
            <span className="text-slate-300">•</span>
            <span className="font-medium text-rose-600">Invalid {uploadSummary.invalid}</span>
            <span className="text-slate-400">of {uploadSummary.total} rows</span>
          </div>
        )}
      </div>

      {/* Search + results meta */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative w-full max-w-xs">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="search"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            placeholder="Search HT No or Email…"
            aria-label="Search students by hall ticket number or email"
            className={`${ctrlClass} pl-8`}
          />
        </div>
        <span className="ml-auto text-xs font-medium text-slate-500">
          {search ? `${filtered.length} of ${total} shown` : `${total} student${total === 1 ? '' : 's'}`}
        </span>
      </div>

      {/* Roster table */}
      {loading ? (
        <div className="rounded-2xl bg-white py-12 text-center text-xs font-medium text-slate-500 shadow-sm ring-1 ring-slate-100">
          Loading students…
        </div>
      ) : error ? (
        <div role="alert" className="rounded-2xl bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700 ring-1 ring-rose-200">
          Could not load students. Please refresh and try again.
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl bg-white px-4 py-10 text-center shadow-sm ring-1 ring-slate-100">
          <p className="text-xs font-semibold text-slate-500">
            {search ? 'No students match your search.' : 'No students registered yet.'}
          </p>
          <p className="mt-0.5 text-xs text-slate-400">
            {search ? 'Try a different hall ticket number or email.' : 'Add a student email and hall ticket number or upload a file above.'}
          </p>
        </div>
      ) : (
        <>
          <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[18rem] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-slate-50 text-slate-600">
                    <th scope="col" className="w-14 border-b border-slate-200 px-3 py-2 text-center text-xs font-semibold">
                      S.No
                    </th>
                    <th scope="col" className="border-b border-l border-slate-200 px-3 py-2 text-xs font-semibold">
                      Hall Ticket Number (HT No)
                    </th>
                    <th scope="col" className="border-b border-l border-slate-200 px-3 py-2 text-xs font-semibold">
                      Student Email
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {paged.map((s, i) => (
                    <tr key={s.id} className="transition-colors hover:bg-slate-50/70">
                      <td className="px-3 py-1.5 text-center text-xs font-medium text-slate-400">
                        {(page - 1) * PAGE_SIZE + i + 1}
                      </td>
                      <td className="border-l border-slate-100 px-3 py-1.5">
                        <span className="font-mono text-xs font-semibold uppercase tracking-wide text-brand-950">
                          {s.hallTicketNo}
                        </span>
                      </td>
                      <td className="border-l border-slate-100 px-3 py-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-medium text-slate-700">
                            {s.email}
                          </span>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(s)}
                            aria-label={`Delete ${s.hallTicketNo}`}
                            className="inline-flex h-6 items-center gap-1 rounded-md bg-white px-2 text-[11px] font-semibold text-rose-600 ring-1 ring-rose-200 transition-colors hover:bg-rose-50"
                          >
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
                            </svg>
                            Delete
                          </button>
                        </div>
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
        title="Remove this student?"
        message={`Are you sure you want to remove "${deleteTarget?.hallTicketNo || ''}" from the roster? They will lose access immediately.`}
        confirmLabel="Remove"
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
