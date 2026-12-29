const CATEGORY_BADGE = 'bg-white/15 text-white ring-1 ring-white/25';

export default function ClubDetailsHero({ club }) {
  return (
    <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-700 via-brand-800 to-brand-950 p-8 text-white shadow-2xl shadow-brand-900/25 md:p-12">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-accent-400/10 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-brand-400/15 blur-3xl" />
      </div>

      <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:gap-10">
        <div className="animate-hero-reveal shrink-0 overflow-hidden rounded-2xl bg-white/10 shadow-lg ring-1 ring-white/20">
          <img
            src={club.image}
            alt={`${club.name} logo`}
            className="h-36 w-36 object-cover md:h-44 md:w-44"
          />
        </div>

        <div className="flex-1 animate-fade-up delay-100">
          <span className={`inline-flex items-center rounded-full px-3.5 py-1.5 text-xs font-semibold backdrop-blur-sm ${CATEGORY_BADGE}`}>
            {club.category}
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight sm:text-4xl">
            {club.name}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85">
            {club.shortDescription}
          </p>
        </div>
      </div>
    </section>
  );
}