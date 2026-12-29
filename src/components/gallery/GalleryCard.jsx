import { useState } from 'react';

const FALLBACK_IMAGE = '/images/events/other.svg';

export default function GalleryCard({ photo, onOpen, tall = false }) {
  const [errored, setErrored] = useState(false);
  const [loaded, setLoaded] = useState(false);

  return (
    <figure
      className="group relative animate-fade-up overflow-hidden rounded-3xl bg-slate-100 shadow-sm ring-1 ring-slate-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-900/10"
      style={{ animationDelay: '0ms' }}
    >
      <button
        type="button"
        onClick={() => onOpen(photo)}
        className="block w-full cursor-pointer"
        aria-label={`Open photo: ${photo.caption || photo.eventName}`}
      >
        <div className={`relative overflow-hidden ${loaded ? 'opacity-100' : 'opacity-0'}`}>
          <img
            src={errored ? FALLBACK_IMAGE : photo.thumbnail || photo.image || FALLBACK_IMAGE}
            alt={photo.caption || `${photo.eventName} photo`}
            loading="lazy"
            decoding="async"
            onLoad={() => setLoaded(true)}
            onError={() => setErrored(true)}
            className={`w-full object-cover transition-transform duration-700 group-hover:scale-110 ${
              tall ? 'aspect-[3/4]' : 'aspect-[4/3]'
            }`}
          />

          {!loaded && !errored && (
            <div className="absolute inset-0 grid place-items-center bg-slate-100">
              <span className="h-7 w-7 animate-spin rounded-full border-2 border-slate-300 border-t-brand-600" />
            </div>
          )}

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-950/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

          <span className="absolute right-3 top-3 grid h-9 w-9 translate-y-1 place-items-center rounded-full bg-white/90 text-brand-700 opacity-0 shadow-md backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="10.5" cy="10.5" r="5.5" />
              <path d="m20 20-4.5-4.5M8 10.5h5M10.5 8v5" />
            </svg>
          </span>
        </div>
      </button>

      <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 p-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
        <p className="truncate text-sm font-semibold text-white">{photo.eventName}</p>
        {photo.caption && (
          <p className="mt-0.5 line-clamp-1 text-xs text-white/75">{photo.caption}</p>
        )}
      </figcaption>
    </figure>
  );
}