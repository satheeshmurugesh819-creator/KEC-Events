import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import GalleryCard from '../components/gallery/GalleryCard.jsx';
import GalleryLightbox from '../components/gallery/GalleryLightbox.jsx';
import Icon from '../components/ui/Icon.jsx';
import { LoadingState, ErrorState } from '../components/ui/StatusStates.jsx';
import {
  fetchGalleryAlbumById,
  fetchGalleryPhotosByAlbum,
} from '../services/galleryService.js';
import { fetchAllEvents } from '../services/eventsService.js';
import { fetchAllClubs } from '../services/clubsService.js';
import { useAsyncData } from '../hooks/useAsyncData.js';

function GalleryAlbumBody({ album, photos, relatedEvent, relatedClub }) {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const goPrev = useCallback(() => {
    setLightboxIndex((i) => (i === null ? null : (i - 1 + photos.length) % photos.length));
  }, [photos.length]);

  const goNext = useCallback(() => {
    setLightboxIndex((i) => (i === null ? null : (i + 1) % photos.length));
  }, [photos.length]);

  return (
    <div className="mx-auto max-w-6xl">
      <nav className="animate-fade-up" aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1.5 text-sm">
          <li>
            <Link to="/" className="font-medium text-brand-600 transition-colors hover:text-brand-700">Home</Link>
          </li>
          <li aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-slate-400"><path d="m9 6 6 6-6 6" /></svg>
          </li>
          <li>
            <Link to="/gallery" className="font-medium text-brand-600 transition-colors hover:text-brand-700">Gallery</Link>
          </li>
          <li aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-slate-400"><path d="m9 6 6 6-6 6" /></svg>
          </li>
          <li aria-current="page" className="max-w-[16rem] truncate font-medium text-slate-500">
            {album.eventName}
          </li>
        </ol>
      </nav>

      <header className="mt-6 overflow-hidden rounded-[2rem] bg-white shadow-sm ring-1 ring-slate-100 md:mt-8">
        <div className="flex flex-col md:flex-row">
          <div className="relative h-56 w-full shrink-0 md:h-auto md:w-96">
            <img
              src={album.image}
              alt={album.eventName}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="flex-1 p-6 md:p-10">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 ring-1 ring-brand-200">
                {album.category}
              </span>
              <span className="inline-flex items-center rounded-full bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600 ring-1 ring-slate-200">
                {album.date}
              </span>
              <span className="inline-flex items-center rounded-full bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600 ring-1 ring-slate-200">
                {photos.length} Photos
              </span>
            </div>
            <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight text-brand-950 sm:text-4xl">
              {album.eventName}
            </h1>
            <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-slate-500">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
              {album.venue}
            </p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
              {album.description}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {relatedEvent && (
                <Link
                  to={`/events/${relatedEvent.id}`}
                  className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-600/20 transition-all duration-300 hover:bg-brand-700 hover:shadow-lg"
                >
                  View Event Details
                  <Icon name="arrowUpRight" size="sm" />
                </Link>
              )}
              {relatedClub && (
                <Link
                  to={`/clubs/${relatedClub.id}`}
                  className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-5 py-2.5 text-sm font-semibold text-brand-700 transition-all duration-300 hover:bg-brand-600 hover:text-white"
                >
                  Organized by {relatedClub.name}
                  <Icon name="arrowUpRight" size="sm" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="mt-10">
        <h2 className="font-display text-lg font-bold text-brand-950">
          Album Photos
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Click any photo to preview it in full screen.
        </p>
      </div>

      <div className="mt-6 columns-1 gap-5 sm:columns-2 lg:columns-3 xl:columns-4">
        {photos.map((photo, index) => (
          <div key={photo.id} className="mb-5 break-inside-avoid">
            <GalleryCard
              photo={photo}
              onOpen={() => setLightboxIndex(index)}
              tall={index % 4 === 0}
            />
          </div>
        ))}
      </div>

      <div className="mt-14 flex animate-fade-up justify-center">
        <Link
          to="/gallery"
          className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-700 ring-1 ring-slate-200 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-50 hover:ring-brand-300"
        >
          <Icon name="arrowRight" size="sm" className="rotate-180" />
          Back to Gallery
        </Link>
      </div>

      {lightboxIndex !== null && photos[lightboxIndex] && (
        <GalleryLightbox
          photo={photos[lightboxIndex]}
          onClose={() => setLightboxIndex(null)}
          onPrev={goPrev}
          onNext={goNext}
        />
      )}
    </div>
  );
}

export default function GalleryAlbumPage() {
  const { galleryId } = useParams();
  const {
    data: album,
    loading,
    error,
  } = useAsyncData(() => fetchGalleryAlbumById(galleryId), [galleryId]);
  const { data: photos } = useAsyncData(
    () => fetchGalleryPhotosByAlbum(galleryId),
    [galleryId],
  );
  const { data: allEvents } = useAsyncData(fetchAllEvents, []);
  const { data: allClubs } = useAsyncData(fetchAllClubs, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [galleryId]);

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-50 pb-20 pt-[4.5rem]">
        <LoadingState label="Loading Album…" />
      </main>
    );
  }

  if (error) {
    return (
      <main className="min-h-screen bg-slate-50 pb-20 pt-[4.5rem]">
        <ErrorState />
      </main>
    );
  }

  if (!album) {
    return (
      <main className="inline-flex min-h-screen w-full items-center justify-center bg-slate-50 px-4 pt-[4.5rem]">
        <div className="relative w-full max-w-lg overflow-hidden rounded-[2.5rem] bg-white px-6 py-16 text-center shadow-xl shadow-brand-900/5 ring-1 ring-slate-100">
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div className="absolute -left-20 -top-20 h-56 w-56 rounded-full bg-brand-600/10 blur-3xl" />
            <div className="absolute -bottom-24 -right-16 h-56 w-56 rounded-full bg-accent-400/15 blur-3xl" />
          </div>
          <span className="relative mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-gradient-to-br from-brand-600 to-brand-800 text-white shadow-lg shadow-brand-900/20">
            <Icon name="gallery" size="xl" />
          </span>
          <h1 className="relative mt-7 font-display text-3xl font-bold text-brand-950 md:text-4xl">
            Gallery Not Found
          </h1>
          <p className="relative mx-auto mt-4 max-w-sm text-slate-600">
            Sorry, the gallery album you are looking for is unavailable.
          </p>
          <Link
            to="/gallery"
            className="relative mt-9 inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-700"
          >
            <Icon name="arrowRight" size="sm" className="rotate-180" />
            Back to Gallery
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 pb-20 pt-[4.5rem] md:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <GalleryAlbumBody
          album={album}
          photos={photos ?? []}
          relatedEvent={
            album.eventId ? (allEvents ?? []).find((e) => e.id === album.eventId) : null
          }
          relatedClub={
            album.clubId ? (allClubs ?? []).find((c) => c.id === album.clubId) : null
          }
        />
      </div>
    </main>
  );
}