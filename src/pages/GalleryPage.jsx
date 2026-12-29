import { useEffect, useMemo, useState, useCallback } from 'react';
import GalleryHeader from '../components/gallery/GalleryHeader.jsx';
import GallerySearch from '../components/gallery/GallerySearch.jsx';
import GalleryFilter from '../components/gallery/GalleryFilter.jsx';
import GalleryGrid from '../components/gallery/GalleryGrid.jsx';
import GalleryLightbox from '../components/gallery/GalleryLightbox.jsx';
import FeaturedGallery from '../components/gallery/FeaturedGallery.jsx';
import RecentGallery from '../components/gallery/RecentGallery.jsx';
import { LoadingState, ErrorState } from '../components/ui/StatusStates.jsx';
import { GALLERY_CATEGORIES } from '../data/gallery.js';
import { fetchGalleryAlbums, fetchGalleryPhotos } from '../services/galleryService.js';
import { useAsyncData } from '../hooks/useAsyncData.js';

const toDateValue = (dateString) => new Date(dateString).getTime();

function normalizeText(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

function filterPhotos(photos, { query, category }) {
  const q = normalizeText(query);
  return photos.filter((photo) => {
    if (category !== 'All' && photo.category !== category) return false;
    if (q) {
      const haystack = normalizeText(
        [photo.eventName, photo.category, photo.caption].join(' '),
      );
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}

export default function GalleryPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const {
    data: photos,
    loading,
    error,
  } = useAsyncData(fetchGalleryPhotos, []);
  const { data: albums } = useAsyncData(fetchGalleryAlbums, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const featuredPhotos = useMemo(
    () =>
      (photos ?? [])
        .filter((p) => p.featured)
        .sort((a, b) => toDateValue(b.date) - toDateValue(a.date))
        .slice(0, 4),
    [photos],
  );

  const recentAlbums = useMemo(
    () => (albums ?? []).slice().sort((a, b) => toDateValue(b.date) - toDateValue(a.date)),
    [albums],
  );

  const photosById = useMemo(() => {
    const map = new Map();
    for (const photo of photos ?? []) {
      if (!map.has(photo.albumId)) map.set(photo.albumId, []);
      map.get(photo.albumId).push(photo);
    }
    return map;
  }, [photos]);

  const filtered = useMemo(
    () => filterPhotos(photos ?? [], { query, category }),
    [photos, query, category],
  );

  const clearFilters = useCallback(() => {
    setQuery('');
    setCategory('All');
  }, []);

  const openLightbox = useCallback(
    (index) => setLightboxIndex(index),
    [],
  );

  const goPrev = useCallback(() => {
    setLightboxIndex((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length));
  }, [filtered.length]);

  const goNext = useCallback(() => {
    setLightboxIndex((i) => (i === null ? null : (i + 1) % filtered.length));
  }, [filtered.length]);

  return (
    <main className="min-h-screen bg-slate-50 pt-[4.5rem]">
      <GalleryHeader />

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        {loading ? (
          <LoadingState label="Loading Gallery…" />
        ) : error ? (
          <ErrorState />
        ) : (
          <>
            {featuredPhotos.length > 0 && (
              <div className="mb-6">
                <FeaturedGallery photos={featuredPhotos} />
              </div>
            )}

            <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-100">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <GallerySearch value={query} onChange={setQuery} />
                {query.trim() !== '' && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-50 px-4 py-2.5 text-sm font-semibold text-brand-700 ring-1 ring-brand-200 transition-all duration-200 hover:bg-brand-100"
                  >
                    Clear Search
                  </button>
                )}
              </div>

              <div className="mt-5">
                <GalleryFilter
                  options={GALLERY_CATEGORIES}
                  value={category}
                  onChange={setCategory}
                />
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <p className="font-display text-sm font-bold text-brand-950">
                {filtered.length} {filtered.length === 1 ? 'Photo' : 'Photos'}
              </p>
            </div>

            <div className="mt-6">
              <GalleryGrid
                key={`${category}-${query.trim().toLowerCase()}`}
                photos={filtered}
                onOpen={(photo) => openLightbox(filtered.indexOf(photo))}
                onClearSearch={clearFilters}
              />
            </div>

            {recentAlbums.length > 0 && (
              <div className="mt-16 border-t border-slate-200 pt-12 md:mt-20">
                <RecentGallery albums={recentAlbums} photosById={photosById} />
              </div>
            )}
          </>
        )}
      </section>

      {lightboxIndex !== null && filtered[lightboxIndex] && (
        <GalleryLightbox
          photo={filtered[lightboxIndex]}
          onClose={() => setLightboxIndex(null)}
          onPrev={goPrev}
          onNext={goNext}
        />
      )}
    </main>
  );
}