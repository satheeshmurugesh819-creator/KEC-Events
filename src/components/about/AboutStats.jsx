import { fetchAllEvents } from '../../services/eventsService.js';
import { fetchAllClubs } from '../../services/clubsService.js';
import { fetchGalleryPhotos } from '../../services/galleryService.js';
import { useAsyncData } from '../../hooks/useAsyncData.js';

export default function AboutStats() {
  const { data: events } = useAsyncData(fetchAllEvents, []);
  const { data: clubs } = useAsyncData(fetchAllClubs, []);
  const { data: photos } = useAsyncData(fetchGalleryPhotos, []);

  const uniqueCategories = new Set((events ?? []).map((event) => event.category)).size;

  const STATS = [
    { value: events ? events.length : null, label: 'Events' },
    { value: clubs ? clubs.length : null, label: 'Clubs' },
    { value: photos ? photos.length : null, label: 'Gallery Moments' },
    { value: events ? uniqueCategories : null, label: 'Event Categories' },
  ];

  return (
    <section className="relative overflow-hidden bg-slate-50 py-14 sm:py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-100 sm:p-10 md:p-12">
          <h2 className="text-center font-display text-2xl font-bold text-brand-950 md:text-3xl">
            KEC Events at a Glance
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-sm text-slate-600 md:text-base">
            A snapshot of what the KEC events platform brings together for students and visitors.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8">
            {STATS.map((stat, i) => (
              <div
                key={stat.label}
                className="animate-fade-up text-center"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <p className="font-display text-3xl font-extrabold text-brand-700 md:text-4xl">
                  {stat.value ?? '—'}
                </p>
                <p className="mt-2 text-sm font-medium text-slate-500">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
