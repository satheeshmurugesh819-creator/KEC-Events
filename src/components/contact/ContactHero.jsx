export default function ContactHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-950 via-brand-800 to-brand-700 pt-[4.5rem] pb-14 text-white sm:pb-20 md:pt-[5rem] md:pb-28">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -right-24 top-1/4 h-96 w-96 rounded-full bg-accent-400/10 blur-3xl" />
        <div className="absolute -left-16 bottom-1/4 h-72 w-72 rounded-full bg-brand-400/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-accent-300 backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-accent-400" />
          Contact
        </span>

        <h1 className="mx-auto mt-6 max-w-3xl animate-fade-up font-display text-3xl font-bold leading-tight sm:text-4xl md:text-5xl lg:text-[3.5rem]">
          Contact KEC
        </h1>

        <p className="mx-auto mt-6 max-w-2xl animate-fade-up delay-100 text-base leading-relaxed text-brand-200/90 md:text-lg">
          Have a question about an event, club, announcement or college activity? Get in touch with
          Kuppam Engineering College.
        </p>
      </div>
    </section>
  );
}