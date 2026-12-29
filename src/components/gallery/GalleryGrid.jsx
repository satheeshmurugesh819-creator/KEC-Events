import GalleryCard from './GalleryCard.jsx';

function EmptyGallery({ onClearSearch }) {
  return (
    <div className="flex flex-col items-center rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-20 text-center">
      <span className="grid h-16 w-16 place-items-center rounded-2xl bg-brand-50 text-brand-400">
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="5" width="18" height="14" rx="3" />
          <circle cx="9" cy="10" r="1.5" />
          <path d="m4 18 5-5 3 3 3-3 5 5" />
        </svg>
      </span>
      <h3 className="mt-6 font-display text-xl font-bold text-brand-950">
        No gallery photos found.
      </h3>
      <p className="mt-2 max-w-sm text-sm text-slate-500">
        Try changing your search or category.
      </p>
      <button
        type="button"
        onClick={onClearSearch}
        className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-600/25 transition-all duration-300 hover:bg-brand-700 hover:shadow-lg"
      >
        Clear Search
      </button>
    </div>
  );
}

export default function GalleryGrid({ photos, onOpen, indexOffset = 0, onClearSearch }) {
  if (photos.length === 0) {
    return <EmptyGallery onClearSearch={onClearSearch} />;
  }

  return (
    <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 xl:columns-4">
      {photos.map((photo, index) => (
        <div key={photo.id} className="mb-5 break-inside-avoid">
          <GalleryCard
            photo={photo}
            onOpen={onOpen}
            tall={(indexOffset + index) % 4 === 0}
          />
        </div>
      ))}
    </div>
  );
}