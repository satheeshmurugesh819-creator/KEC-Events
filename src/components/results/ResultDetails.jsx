import Icon from '../ui/Icon.jsx';

const ICON_SPAN = 'grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600';

function ResultRow({ label, value, children }) {
  return (
    <div className="flex items-center gap-3">
      <span className={ICON_SPAN}>{children}</span>
      <div className="min-w-0">
        <p className="text-[0.68rem] font-semibold uppercase tracking-wider text-brand-600">{label}</p>
        <p className="truncate text-sm font-medium text-brand-950">{value}</p>
      </div>
    </div>
  );
}

export default function ResultDetails({ result }) {
  return (
    <>
      <section aria-label="Result overview" className="mt-8 animate-fade-up delay-100">
        <h2 className="font-display text-lg font-bold text-brand-950">Result Overview</h2>
        <div className="mt-4 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
          <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
            <ResultRow label="Category" value={result.category}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m8 4 8 4-8 4Z" /><path d="M4 12v6a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6" /></svg>
            </ResultRow>
            <ResultRow label="Date" value={result.date}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="17" rx="3" /><path d="M8 2v4M16 2v4M3 10h18" /></svg>
            </ResultRow>
            <ResultRow label="Venue" value={result.venue}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
            </ResultRow>
            <ResultRow label="Prize" value={result.prize}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a3 3 0 0 0-3 3v1h6V6a3 3 0 0 0-3-3Z" /><path d="M4 20h16" /></svg>
            </ResultRow>
            <ResultRow label="Organizer" value={result.organizer}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 0-9 9" /><path d="M21 12 12 9l3 9 9-3Z" /></svg>
            </ResultRow>
            <ResultRow label="Winner Department" value={result.winnerDepartment}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></svg>
            </ResultRow>
          </dl>
        </div>
      </section>

      <section aria-label="Winners" className="mt-10 animate-fade-up delay-200">
        <h2 className="font-display text-lg font-bold text-brand-950">Winners & Podium</h2>
        <div className="mt-4 overflow-hidden rounded-3xl bg-white ring-1 ring-slate-100">
          {[
            { medal: '🥇', label: 'Winner', name: result.winner, image: result.winnerImage },
            { medal: '🥈', label: 'Runner-up', name: result.runnerUp, image: result.runnerUpImage },
            { medal: '🥉', label: 'Third Place', name: result.thirdPlace, image: result.thirdPlaceImage },
          ]
            .filter((row) => row.name)
            .map((row, index) => (
              <div
                key={row.label}
                className={`flex items-center gap-4 p-5 ${index !== 0 ? 'border-t border-slate-100' : ''}`}
              >
                <span className="text-2xl" aria-hidden="true">{row.medal}</span>
                <img
                  src={row.image}
                  alt={row.name}
                  className="h-12 w-12 rounded-2xl object-cover ring-2 ring-white shadow-md"
                  loading="lazy"
                  decoding="async"
                />
                <div className="min-w-0">
                  <p className="text-[0.68rem] font-semibold uppercase tracking-wider text-slate-400">
                    {row.label}
                  </p>
                  <p className="truncate font-display text-sm font-bold text-brand-950">{row.name}</p>
                </div>
              </div>
            ))}
        </div>
      </section>

      {result.specialAwards.length > 0 && (
        <section aria-label="Special awards" className="mt-10 animate-fade-up delay-200">
          <h2 className="font-display text-lg font-bold text-brand-950">Special Awards</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {result.specialAwards.map((award) => (
              <div
                key={award.title}
                className="rounded-2xl bg-gradient-to-br from-accent-400/10 to-amber-500/10 p-5 ring-1 ring-amber-200"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">
                  {award.title}
                </p>
                <p className="mt-2 font-display text-sm font-bold text-brand-950">{award.name}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section aria-label="About this result" className="mt-10 animate-fade-up delay-200">
        <h2 className="font-display text-lg font-bold text-brand-950">About the Event</h2>
        <p className="mt-4 text-base leading-relaxed text-slate-600">{result.description}</p>
      </section>

      {result.clubId && (
        <div className="mt-8 animate-fade-up delay-200 flex items-center gap-2 rounded-2xl bg-brand-50 px-5 py-4 text-sm text-brand-800">
          <Icon name="flag" size="sm" className="shrink-0 text-brand-600" />
          Organized by {result.organizer}.
        </div>
      )}
    </>
  );
}