import SectionHeading from './ui/SectionHeading.jsx';
import Icon from './ui/Icon.jsx';
import { EVENT_CATEGORIES } from '../data/site.js';

const TINTS = [
  { bg: 'bg-brand-50', text: 'text-brand-700', hover: 'hover:ring-brand-300' },
  { bg: 'bg-accent-500/10', text: 'text-accent-600', hover: 'hover:ring-accent-400' },
  { bg: 'bg-emerald-50', text: 'text-emerald-600', hover: 'hover:ring-emerald-300' },
  { bg: 'bg-rose-50', text: 'text-rose-600', hover: 'hover:ring-rose-300' },
];

export default function EventCategories() {
  return (
    <section
      id="event-categories"
      className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white py-14 sm:py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Browse by category"
          title="Event Categories"
          subtitle="A preview of the kinds of events you can expect across the campus."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {EVENT_CATEGORIES.map((cat, i) => {
            const tint = TINTS[i % TINTS.length];
            return (
              <div
                key={cat.title}
                className={`group relative overflow-hidden rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-100 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-brand-900/10 ${tint.hover} hover:ring-2`}
              >
                <div
                  className={`absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-60 blur-2xl transition-opacity duration-500 group-hover:opacity-100 ${tint.bg}`}
                  aria-hidden="true"
                />
<span
                  className={`relative grid h-12 w-12 place-items-center rounded-2xl ${tint.bg} ${tint.text} transition-transform duration-300 group-hover:scale-110`}
                >
                  <Icon name={cat.icon} size="lg" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-brand-950">
                  {cat.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{cat.description}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400">
                  Full listing coming soon
                  <Icon
                    name="arrowRight"
                    size="xs"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}