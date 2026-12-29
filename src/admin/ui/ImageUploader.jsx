import { useRef, useState } from 'react';
import Icon from '../../components/ui/Icon.jsx';
import { isSupabaseConfigured } from '../../lib/supabase.js';
import { uploadImageToStorage, validateImageFile } from '../../services/galleryService.js';

const FALLBACK_IMAGE = '/images/events/other.svg';

export default function ImageUploader({ value, onChange, label = 'Image', bucket = 'gallery-images' }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [brokenSrc, setBrokenSrc] = useState(null);
  const inputRef = useRef(null);

  // A failed preview swaps to the placeholder exactly once. Reassigning src in
  // onError without this guard re-fires onError whenever the placeholder is
  // itself missing, producing an endless request loop.
  const handlePreviewError = (e) => {
    if (brokenSrc) return;
    setBrokenSrc(value);
    e.currentTarget.onerror = null;
    e.currentTarget.src = FALLBACK_IMAGE;
  };

  const handleFile = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setError('');

    const validationError = validateImageFile(file);
    if (validationError) {
      setError(validationError);
      event.target.value = '';
      return;
    }

    if (!isSupabaseConfigured) {
      setError('Image upload requires Supabase Storage to be configured. Paste an image URL instead.');
      event.target.value = '';
      return;
    }

    setUploading(true);
    const { url, error: uploadError } = await uploadImageToStorage(file, bucket);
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
      <div className="overflow-hidden rounded-2xl bg-slate-50 ring-1 ring-slate-200">
        {value ? (
          <div className="relative aspect-video w-full">
            <img
              src={value}
              alt={label}
              className="h-full w-full object-cover"
              onError={handlePreviewError}
            />
          </div>
        ) : (
          <div className="grid aspect-video w-full place-items-center bg-slate-100/70 text-slate-400">
            <span className="flex flex-col items-center gap-2 text-xs font-medium">
              <Icon name="gallery" size="lg" />
              No image selected
            </span>
          </div>
        )}
        <div className="flex flex-col gap-3 border-t border-slate-200 bg-white p-3">
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={inputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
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
              {uploading ? 'Uploading…' : 'Upload Image'}
            </button>
            {value && onChange && (
              <button
                type="button"
                onClick={() => onChange(null)}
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
            onChange={(e) => onChange(e.target.value || null)}
            placeholder="…or paste an image URL"
            aria-label={`${label} URL`}
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-brand-950 shadow-sm outline-none transition-all focus:border-brand-500 focus:ring-2 focus:ring-brand-500/25"
          />
          {error && (
            <p role="alert" className="text-xs font-medium text-rose-600">
              {error}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}