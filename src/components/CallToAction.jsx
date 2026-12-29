import Icon from './ui/Icon.jsx';

export default function CallToAction() {
  return (
    <section className="relative py-14 sm:py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 via-brand-800 to-brand-950 px-5 py-12 text-center shadow-2xl shadow-brand-900/25 sm:rounded-[2.5rem] sm:px-6 sm:py-16 md:px-16 md:py-24">
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-accent-400/20 blur-3xl" />
            <div className="absolute -bottom-28 -right-20 h-80 w-80 rounded-full bg-brand-400/20 blur-3xl" />
            <div className="absolute left-1/2 top-1/2 h-[120%] w-[10px] -translate-x-1/2 -translate-y-1/2 bg-white/8 blur-sm" />
          </div>

          <div className="relative mx-auto max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-brand-100 backdrop-blur-sm">
              <Icon name="megaphone" size="sm" />
              Be part of the celebration
            </span>
            <h2 className="mt-6 font-display text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl">
              Don't miss what's coming next at KEC
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-brand-200/90">
              Events, clubs and celebrations are just getting started. Check back soon for the
              full college events experience.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#upcoming-events"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-brand-800 shadow-xl shadow-brand-950/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl"
              >
                <span className="absolute inset-y-0 w-1/4 bg-brand-600/10 blur-md animate-shine" />
                <Icon name="calendar" size="sm" className="text-brand-600" />
                <span className="relative">View Upcoming Events</span>
              </a>
              <a
                href="#event-categories"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/10"
              >
                Explore Categories
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}