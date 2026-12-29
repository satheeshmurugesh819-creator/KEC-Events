import { Link } from 'react-router-dom';
import Icon from '../ui/Icon.jsx';
import { isNewAnnouncement } from '../../utils/announcementUtils.js';

export default function FeaturedAnnouncements({ announcements }) {
  if (announcements.length === 0) return null;

  return (
    <section className="animate-fade-up" aria-labelledby="featured-announcements">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2
          id="featured-announcements"
          className="font-display text-lg font-bold text-brand-950"
        >
          Featured Announcements
        </h2>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-50 px-3 py-1 text-xs font-semibold text-accent-700 ring-1 ring-accent-200">
          <Icon name="sparkle" size="xs" />
          Keep an eye on these
        </span>
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-3">
        {announcements.map((announcement, index) => {
          const isFirst = index === 0;
          const isNew = isNewAnnouncement(announcement);
          return (
            <article
              key={announcement.id}
              className={`group relative flex flex-col overflow-hidden rounded-3xl p-7 shadow-lg transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl animate-fade-up ${
                isFirst
                  ? 'bg-gradient-to-br from-brand-700 to-brand-950 text-white'
                  : 'bg-white ring-1 ring-slate-100'
              }`}
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
                    isFirst
                      ? 'bg-white/15 text-white ring-1 ring-white/20'
                      : 'bg-brand-50 text-brand-700 ring-1 ring-brand-200'
                  }`}
                >
                  {announcement.category}
                </span>
                {announcement.important && (
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${
                      isFirst
                        ? 'bg-accent-400 text-brand-950'
                        : 'bg-red-600 text-white'
                    }`}
                  >
                    Important
                  </span>
                )}
                {isNew && (
                  <span className="inline-flex items-center rounded-full bg-accent-400 px-2.5 py-1 text-[0.65rem] font-extrabold uppercase tracking-wider text-brand-950 shadow-sm shadow-accent-500/25">
                    New
                  </span>
                )}
              </div>

              <h3
                className={`mt-4 font-display text-lg font-bold leading-snug ${
                  isFirst ? 'text-white' : 'text-brand-950'
                }`}
              >
                {announcement.title}
              </h3>

              <p
                className={`mt-2 text-sm leading-relaxed line-clamp-2 ${
                  isFirst ? 'text-white/80' : 'text-slate-600'
                }`}
              >
                {announcement.description}
              </p>

              <p
                className={`mt-4 text-xs font-medium ${
                  isFirst ? 'text-white/70' : 'text-slate-500'
                }`}
              >
                {announcement.publishedDate}
              </p>

              <Link
                to={`/announcements/${announcement.id}`}
                className={`mt-5 inline-flex w-fit items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                  isFirst
                    ? 'bg-white text-brand-700 hover:bg-accent-400 hover:text-brand-950'
                    : 'bg-brand-50 text-brand-700 hover:bg-brand-600 hover:text-white'
                }`}
              >
                Read More
                <Icon
                  name="arrowRight"
                  size="sm"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}