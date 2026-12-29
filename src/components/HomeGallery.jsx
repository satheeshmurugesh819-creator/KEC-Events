import { Link } from 'react-router-dom';
import SectionHeading from './ui/SectionHeading.jsx';
import Icon from './ui/Icon.jsx';
import { LoadingState, ErrorState } from './ui/StatusStates.jsx';
import { fetchGalleryPhotos } from '../services/galleryService.js';
import { useAsyncData } from '../hooks/useAsyncData.js';

export default function HomeGallery() {
  const { data: photos, loading, error } = useAsyncData(fetchGalleryPhotos, []);
  const featured = (photos ?? []).filter((p) => p.featured).slice(0, 4);

  return (
    <section id="event-gallery" className="relative bg-white py-14 sm:py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Gallery"
          title="Moments from KEC Events"
          subtitle="Explore memorable moments from technical, cultural, sports, workshops and other college events."
        />

        {featured.length > 0 && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((photo, index) => (
              <Link
                key={photo.id}
                to={`/gallery/${photo.albumId}`}
                className="group animate-fade-up relative overflow-hidden rounded-3xl shadow-sm ring-1 ring-slate-100 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-brand-900/10"
                style={{ animationDelay: `${index * 70}ms` }}
              >
                <img
                  src={photo.image}
                  alt={photo.eventName}
                  loading="lazy"
                  decoding="async"
                  className={`w-full object-cover transition-transform duration-700 group-hover:scale-110 ${
                    index === 1 ? 'aspect-[3/4]' : 'aspect-[4/3]'
                  }`}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-950/85 via-brand-950/15 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <span className="inline-flex items-center rounded-full bg-white/15 px-2.5 py-0.5 text-[0.65rem] font-semibold text-white ring-1 ring-white/20 backdrop-blur-sm">
                    {photo.category}
                  </span>
                  <p className="mt-2 font-display text-sm font-bold text-white">
                    {photo.eventName}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}

        {loading && <LoadingState label="Loading Gallery…" />}

        {error && <ErrorState />}

        <div className="mt-14 flex justify-center">
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-xl hover:shadow-brand-600/30"
          >
            View Full Gallery
            <Icon
              name="arrowRight"
              size="sm"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}