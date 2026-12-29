import { Link } from 'react-router-dom';

export default function FeaturedGallery({ photos }) {
  if (photos.length === 0) return null;

  const [primary, ...rest] = photos;

  return (
    <section className="animate-fade-up" aria-labelledby="featured-gallery">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="featured-gallery" className="font-display text-lg font-bold text-brand-950">
          Featured Gallery
        </h2>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 ring-1 ring-amber-200">
          ✨ Highlights
        </span>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        <article className="group relative overflow-hidden rounded-3xl lg:col-span-2 lg:row-span-2 shadow-lg ring-1 ring-slate-100">
          <img
            src={primary.image}
            alt={primary.eventName}
            loading="lazy"
            decoding="async"
            className="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-105 lg:h-full"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-950/85 via-brand-950/20 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
            <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white ring-1 ring-white/20 backdrop-blur-sm">
              {primary.category}
            </span>
            <h3 className="mt-3 font-display text-2xl font-bold text-white">{primary.eventName}</h3>
            <p className="mt-1 text-sm text-white/80">{primary.date}</p>
            <Link
              to={`/gallery/${primary.albumId}`}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-brand-700 transition-all duration-300 hover:bg-accent-400 hover:text-brand-950"
            >
              View Gallery
            </Link>
          </div>
        </article>

        {rest.map((photo) => (
          <article
            key={photo.id}
            className="group relative overflow-hidden rounded-3xl shadow-sm ring-1 ring-slate-100"
          >
            <img
              src={photo.image}
              alt={photo.eventName}
              loading="lazy"
              decoding="async"
              className="h-44 w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-950/85 via-brand-950/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <span className="inline-flex items-center rounded-full bg-white/15 px-2.5 py-0.5 text-[0.65rem] font-semibold text-white ring-1 ring-white/20 backdrop-blur-sm">
                {photo.category}
              </span>
              <h3 className="mt-2 font-display text-base font-bold text-white">
                {photo.eventName}
              </h3>
              <p className="mt-0.5 text-xs text-white/80">{photo.date}</p>
              <Link
                to={`/gallery/${photo.albumId}`}
                className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold text-brand-700 transition-all duration-300 hover:bg-accent-400 hover:text-brand-950"
              >
                View Gallery
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}