import WinnerCard from './WinnerCard.jsx';

export default function FeaturedWinners({ results }) {
  if (results.length === 0) return null;

  return (
    <section className="animate-fade-up" aria-labelledby="featured-winners">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2
          id="featured-winners"
          className="font-display text-lg font-bold text-brand-950"
        >
          Featured Winners
        </h2>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 ring-1 ring-amber-200">
          🏆 Spotlight
        </span>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {results.map((result, index) => (
          <WinnerCard key={result.id} result={result} delay={index * 70} />
        ))}
      </div>
    </section>
  );
}