import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { parseStudentFile, downloadStudentTemplate } from '../../utils/studentImport.js';
import { importStudents } from '../../services/studentsService.js';
import { useToast } from '../ui/Toast.jsx';

function CountCard({ label, value, tone }) {
  const tones = {
    total: 'bg-slate-100 text-slate-700',
    imported: 'bg-emerald-50 text-emerald-700',
    duplicates: 'bg-amber-50 text-amber-700',
    invalid: 'bg-rose-50 text-rose-700',
  };
  return (
    <div className={`rounded-2xl px-4 py-3 ${tones[tone] ?? tones.total}`}>
      <p className="text-2xl font-extrabold leading-tight">{value}</p>
      <p className="text-xs font-semibold uppercase tracking-wide opacity-80">{label}</p>
    </div>
  );
}

export default function AdminStudentImportPage() {
  const { toast } = useToast();
  const inputRef = useRef(null);

  const [fileName, setFileName] = useState('');
  const [parsing, setParsing] = useState(false);
  const [parsed, setParsed] = useState(null);
  const [importing, setImporting] = useState(false);
  const [result, setResult] = useState(null);

  const resetInput = () => {
    if (inputRef.current) inputRef.current.value = '';
  };

  const handleTemplate = async () => {
    try {
      await downloadStudentTemplate();
    } catch {
      toast('Could not generate the template. Please try again.', 'error');
    }
  };

  const handleFile = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    setParsed(null);
    setResult(null);
    setParsing(true);

    const outcome = await parseStudentFile(file);
    setParsing(false);

    if (outcome.error) {
      toast(outcome.error, 'error');
      resetInput();
      setFileName('');
      return;
    }

    setParsed(outcome);
  };

  const handleImport = async () => {
    if (!parsed || parsed.headerError || parsed.rows.length === 0) return;

    setImporting(true);
    const { data, error } = await importStudents(parsed.rows);
    setImporting(false);

    if (error) {
      toast('Import failed. Please try again.', 'error');
      return;
    }

    const errors = [
      ...parsed.invalid.map((e) => ({ ...e, kind: 'invalid', message: e.message })),
      ...parsed.duplicates.map((e) => ({
        ...e,
        kind: 'duplicate',
        message: 'Duplicate hall ticket number within the file.',
      })),
      ...data.dbDuplicates.map((e) => ({
        ...e,
        kind: 'duplicate',
        message: 'Hall ticket number already exists in the roster.',
      })),
      ...data.rowErrors.map((e) => ({ ...e, kind: 'invalid', message: e.message })),
    ].sort((a, b) => a.rowNumber - b.rowNumber);

    setResult({
      total: parsed.total,
      imported: data.imported,
      duplicates: parsed.duplicates.length + data.dbDuplicates.length,
      invalid: parsed.invalid.length + data.rowErrors.length,
      errors,
    });

    toast(`Import complete — ${data.imported} student(s) added.`, 'success');
    setParsed(null);
    resetInput();
    setFileName('');
  };

  const canImport = parsed && !parsed.headerError && parsed.rows.length > 0 && !importing;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-xl font-bold text-brand-950">Bulk Upload Students</h2>
        <Link to="/admin/students" className="text-sm font-semibold text-brand-600 hover:text-brand-800">
          Back to Students
        </Link>
      </div>

      <div className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-100">
        <h3 className="text-sm font-bold text-brand-950">1. Download the template</h3>
        <p className="mt-1 text-sm leading-relaxed text-slate-500">
          The file needs a <span className="font-semibold text-slate-700">HT Number</span> column (a{' '}
          <span className="font-semibold text-slate-700">Student Name</span> column is optional). Format the
          HT Number column as text so leading zeros are preserved.
        </p>
        <button
          type="button"
          onClick={handleTemplate}
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-brand-700 ring-1 ring-brand-200 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-50"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v12m0 0 4-4m-4 4-4-4" /><path d="M5 21h14" /></svg>
          Download Sample Excel Template
        </button>
      </div>

      <div className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-100">
        <h3 className="text-sm font-bold text-brand-950">2. Upload the file</h3>
        <p className="mt-1 text-sm leading-relaxed text-slate-500">
          Supported formats: .xlsx, .xls and .csv. Duplicate hall ticket numbers are skipped automatically.
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <input
            ref={inputRef}
            id="student-file"
            type="file"
            accept=".xlsx,.xls,.csv"
            onChange={handleFile}
            className="sr-only"
          />
          <label
            htmlFor="student-file"
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-brand-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-700"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21V9m0 0 4 4m-4-4-4 4" /><path d="M5 3h14" /></svg>
            Choose File
          </label>
          {fileName && <span className="truncate text-sm font-semibold text-slate-600">{fileName}</span>}
        </div>

        {parsing && (
          <p className="mt-4 text-sm font-semibold text-slate-500">Reading file…</p>
        )}

        {parsed?.headerError && (
          <div role="alert" className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">
            {parsed.headerError}
          </div>
        )}

        {parsed && !parsed.headerError && (
          <div className="mt-5 space-y-5">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <CountCard label="Total Rows" value={parsed.total} tone="total" />
              <CountCard label="Ready to Import" value={parsed.rows.length} tone="imported" />
              <CountCard label="Duplicates in File" value={parsed.duplicates.length} tone="duplicates" />
              <CountCard label="Invalid Rows" value={parsed.invalid.length} tone="invalid" />
            </div>

            {parsed.invalid.length > 0 && (
              <div className="rounded-2xl border border-rose-100 bg-rose-50/50 p-4">
                <p className="text-xs font-bold uppercase tracking-wide text-rose-700">Rows needing attention</p>
                <ul className="mt-2 space-y-1 text-sm text-rose-700">
                  {parsed.invalid.map((row) => (
                    <li key={`inv-${row.rowNumber}`}>
                      Row {row.rowNumber}: {row.message}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <button
              type="button"
              onClick={handleImport}
              disabled={!canImport}
              className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-brand-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {importing && <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />}
              {importing ? 'Importing…' : `Import ${parsed.rows.length} Student${parsed.rows.length === 1 ? '' : 's'}`}
            </button>
            {parsed.rows.length === 0 && (
              <p className="text-sm font-semibold text-slate-500">No new valid rows to import.</p>
            )}
          </div>
        )}
      </div>

      {result && (
        <div className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-100">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-emerald-100 text-emerald-600">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
            </span>
            <div>
              <h3 className="text-sm font-bold text-brand-950">Import Summary</h3>
              <p className="text-sm text-slate-500">The file was processed.</p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <CountCard label="Total Rows" value={result.total} tone="total" />
            <CountCard label="Imported" value={result.imported} tone="imported" />
            <CountCard label="Duplicates Skipped" value={result.duplicates} tone="duplicates" />
            <CountCard label="Invalid Rows" value={result.invalid} tone="invalid" />
          </div>

          {result.errors.length > 0 && (
            <div className="mt-5 overflow-hidden rounded-2xl ring-1 ring-slate-100">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-4 py-2.5 font-semibold text-slate-600">Row</th>
                    <th className="px-4 py-2.5 font-semibold text-slate-600">HT Number</th>
                    <th className="px-4 py-2.5 font-semibold text-slate-600">Issue</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {result.errors.map((row, i) => (
                    <tr key={`err-${row.rowNumber}-${i}`}>
                      <td className="px-4 py-2.5 font-mono text-slate-500">{row.rowNumber}</td>
                      <td className="px-4 py-2.5 font-mono text-slate-500">{row.hallTicketNo || '—'}</td>
                      <td className={`px-4 py-2.5 font-medium ${row.kind === 'duplicate' ? 'text-amber-700' : 'text-rose-700'}`}>{row.message}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/admin/students" className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-brand-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-700">
              View Students
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
