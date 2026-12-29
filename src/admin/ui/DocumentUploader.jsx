import { useRef, useState } from 'react';
import Icon from '../../components/ui/Icon.jsx';
import { isSupabaseConfigured } from '../../lib/supabase.js';
import { uploadAnnouncementDocument, validateDocumentFile } from '../../services/announcementsService.js';

export default function DocumentUploader({ value, onChange, label = 'Document (PDF)', bucket = 'gallery-images' }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const inputRef = useRef(null);

  const fileName = (() => {
    if (!value) return '';
    try {
      const clean = decodeURIComponent(value.split('?')[0].split('/').pop() || '');
      return clean.replace(/^\d+-/, '');
    } catch {
      return '';
    }
  })();

  const handleFile = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setError('');

    const validationError = validateDocumentFile(file);
    if (validationError) {
      setError(validationError);
      event.target.value = '';
      return;
    }

    if (!isSupabaseConfigured) {
      setError('Document upload requires Supabase Storage to be configured. Paste a document URL instead.');
      event.target.value = '';
      return;
    }

    setUploading(true);
    const { url, error: uploadError } = await uploadAnnouncementDocument(file, bucket);
    setUploading(false);

    if (uploadError) {
      setError(uploadError.message || 'Upload failed. Please try again.');
    } else if (url) {
      onChange(url);
    }
    event.target.value = '';
  };

  return (
    <div>
      <span className="mb-1.5 block text-sm font-semibold text-slate-700">{label}</span>
      <div className="rounded-2xl bg-slate-50 p-3 ring-1 ring-slate-200">
        {value ? (
          <div className="mb-3 flex items-center gap-3 rounded-xl bg-white px-3.5 py-2.5 ring-1 ring-slate-200">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-700">
              <Icon name="layers" size="sm" />
            </span>
            <span className="min-w-0 flex-1 truncate text-sm font-medium text-slate-700">
              {fileName || 'Attached document'}
            </span>
            <a
              href={value}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 text-xs font-semibold text-brand-600 hover:text-brand-800"
            >
              Open
            </a>
          </div>
        ) : (
          <p className="mb-3 text-xs font-medium text-slate-400">No document attached.</p>
        )}

        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={inputRef}
            type="file"
            accept="application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            className="hidden"
            onChange={handleFile}
            aria-label={`Upload ${label}`}
          />
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={uploading}
            className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {uploading && (
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />
            )}
            {uploading ? 'Uploading…' : value ? 'Replace Document' : 'Upload Document'}
          </button>
          {value && (
            <button
              type="button"
              onClick={() => onChange('')}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-600 ring-1 ring-slate-200 transition-colors hover:text-rose-600 hover:ring-rose-300"
            >
              <Icon name="close" size="xs" />
              Remove
            </button>
          )}
        </div>

        <input
          type="url"
          value={value ?? ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder="…or paste a document URL"
          aria-label={`${label} URL`}
          className="mt-3 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-brand-950 shadow-sm outline-none transition-all focus:border-brand-500 focus:ring-2 focus:ring-brand-500/25"
        />
        {error && (
          <p role="alert" className="mt-2 text-xs font-medium text-rose-600">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
