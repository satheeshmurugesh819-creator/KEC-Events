const STATUS_BADGE = {
  Upcoming: 'bg-emerald-500/90 text-white',
  Ongoing: 'bg-brand-500/90 text-white',
  Completed: 'bg-slate-700/85 text-white',
};

export default function EventDetailsHero({ event }) {
  return (
    <section className="relative overflow-hidden rounded-[2rem] shadow-2xl shadow-brand-950/25 ring-1 ring-slate-900/10">
      <div className="animate-hero-reveal">
        <img
          src={event.image}
          alt={`${event.title} poster`}
          className="aspect-[16/10] w-full object-cover sm:aspect-[16/8] md:aspect-[21/9]"
          decoding="async"
        />
      </div>

      <div className="absolute inset-0 animate-fade-up bg-gradient-to-t from-brand-950/90 via-brand-950/35 to-transparent delay-200" />

      <div className="absolute inset-x-0 bottom-0 flex flex-col justify-end p-6 sm:p-10">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white ring-1 ring-white/25 backdrop-blur-sm">
            {event.category}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold backdrop-blur-sm ring-1 ring-white/25 ${STATUS_BADGE[event.status]}`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-white" />
            {event.status}
          </span>
        </div>

        <h1 className="mt-4 max-w-3xl font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl">
          {event.title}
        </h1>

        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
          {event.description}
        </p>
      </div>
    </section>
  );
}