function PodiumColumn({ result, position, emoji, stepClass, accent }) {
  return (
    <div
      className="flex min-w-0 animate-fade-up flex-col items-center"
      style={{ animationDelay: `${position === 1 ? 0 : position === 2 ? 100 : 200}ms` }}
    >
      <span className="text-2xl" aria-hidden="true">{emoji}</span>
      <img
        src={result.image}
        alt={result.name}
        className={`mt-1 ${position === 1 ? 'h-16 w-16' : 'h-12 w-12'} rounded-2xl object-cover ring-2 ring-white shadow-md`}
        loading="lazy"
        decoding="async"
      />
      <p className="mt-2 max-w-[5.5rem] break-words text-center text-xs font-bold text-brand-950 sm:max-w-[7rem]">{result.name}</p>
      <p className="text-[0.65rem] text-slate-500">{result.sub}</p>
      <div
        className={`mt-3 w-full max-w-[5.5rem] rounded-t-2xl border-t border-white/40 sm:max-w-[9rem] ${stepClass} ${accent} flex items-start justify-center pt-3 shadow-inner`}
      >
        <span className="rounded-md bg-white/25 px-2 py-0.5 text-[0.65rem] font-bold text-white">
          {result.place}
        </span>
      </div>
    </div>
  );
}

export default function ResultsPodium({ result }) {
  const podium = [
    {
      position: 1,
      name: result.winner,
      image: result.winnerImage,
      sub: result.winnerDepartment,
      place: 'Winner',
    },
    {
      position: 2,
      name: result.runnerUp,
      image: result.runnerUpImage,
      sub: result.runnerUp ? 'Runner-up' : '',
      place: 'Runner-up',
    },
    {
      position: 3,
      name: result.thirdPlace,
      image: result.thirdPlaceImage,
      sub: result.thirdPlace ? 'Third Place' : '',
      place: 'Third Place',
    },
  ].filter((p) => p.name);

  // Order: 2nd, 1st, 3rd
  const columns = [podium.find((p) => p.position === 2), podium.find((p) => p.position === 1), podium.find((p) => p.position === 3)].filter(
    (p) => p,
  );

  return (
    <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-brand-800 via-brand-900 to-brand-950 p-5 text-white shadow-xl shadow-brand-900/25 sm:p-10">
      <p className="text-center text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-white/60">
        Podium
      </p>
      <div className="mt-8 flex items-end justify-center gap-2 sm:gap-10">
        {columns.map((col) => {
          const height =
            col.position === 1 ? 'h-28 sm:h-36' : col.position === 2 ? 'h-20 sm:h-28' : 'h-16 sm:h-24';
          const gradient =
            col.position === 1
              ? 'bg-gradient-to-b from-accent-400 to-amber-600'
              : col.position === 2
                ? 'bg-gradient-to-b from-slate-300 to-slate-400'
                : 'bg-gradient-to-b from-orange-300 to-orange-500';
          const emoji = col.position === 1 ? '🥇' : col.position === 2 ? '🥈' : '🥉';
          return (
            <PodiumColumn
              key={col.position}
              result={col}
              position={col.position}
              emoji={emoji}
              stepClass={`${height} ${gradient}`}
              accent=""
            />
          );
        })}
      </div>
    </div>
  );
}