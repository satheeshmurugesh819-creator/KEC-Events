import { Link } from 'react-router-dom';

function albumPhotoCount(album, photosById) {
  return photosById.get(album.id)?.length ?? 0;
}

export default function RecentGallery({ albums, photosById }) {
  const recent = albums.slice(0, 6);

  return (
    <section className="animate-fade-up" aria-labelledby="recent-gallery">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="recent-gallery" className="font-display text-lg font-bold text-brand-950">
          Recent Event Moments
        </h2>
        <Link
          to="/gallery"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 transition-colors hover:text-brand-800"
        >
          View All Albums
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
          >
            <path d="M5 12h14" />
            <path d="m13 6 6 6-6 6" />
          </svg>
        </Link>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {recent.map((album, index) => (
          <article
            key={album.id}
            className="group relative overflow-hidden rounded-3xl shadow-sm ring-1 ring-slate-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-900/10"
            style={{ animationDelay: `${index * 45}ms` }}
          >
            <img
              src={album.image}
              alt={album.eventName}
              loading="lazy"
              decoding="async"
              className="h-44 w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-950/85 via-brand-950/15 to-transparent" />
            <div className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-brand-950 shadow-sm backdrop-blur-sm">
              {albumPhotoCount(album, photosById)} Photos
            </div>
            <div className="absolute inset-x-0 bottom-0 p-5">
              <span className="inline-flex items-center rounded-full bg-white/15 px-2.5 py-0.5 text-[0.65rem] font-semibold text-white ring-1 ring-white/20 backdrop-blur-sm">
                {album.category}
              </span>
              <h3 className="mt-2 font-display text-base font-bold text-white">
                {album.eventName}
              </h3>
              <p className="mt-0.5 text-xs text-white/80">{album.date}</p>
              <Link
                to={`/gallery/${album.id}`}
                className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold text-brand-700 transition-all duration-300 hover:bg-accent-400 hover:text-brand-950"
              >
                View Album
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}