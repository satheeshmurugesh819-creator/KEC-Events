import { Link } from 'react-router-dom';
import Icon from '../ui/Icon.jsx';

const POSITION_STYLE = {
  Winner: 'bg-gradient-to-r from-accent-400 to-amber-500 text-white shadow-md shadow-amber-500/30',
  'Runner-up': 'bg-slate-200 text-slate-800',
  'Third Place': 'bg-orange-200/70 text-orange-800',
};

const POSITION_EMOJI = {
  Winner: '🏆',
  'Runner-up': '🥈',
  'Third Place': '🥉',
};

export default function WinnerCard({ result, position = 'Winner', delay = 0 }) {
  const isWinner = position === 'Winner';
  const posStyle = POSITION_STYLE[position] || POSITION_STYLE.Winner;

  return (
    <article
      className={`group flex animate-fade-up flex-col overflow-hidden rounded-3xl bg-white ring-1 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${
        isWinner
          ? 'shadow-lg shadow-brand-900/10 ring-amber-200'
          : 'shadow-sm ring-slate-100 hover:shadow-brand-900/10'
      }`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className={`relative ${isWinner ? 'bg-gradient-to-br from-amber-100 via-white to-white' : 'bg-gradient-to-br from-slate-50 to-white'}`}>
        <img
          src={result.winnerImage}
          alt={result.winner}
          className="mx-auto h-40 w-40 object-cover"
          loading="lazy"
          decoding="async"
        />
        <span
          className={`absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-3 py-1 text-xs font-bold ${posStyle}`}
        >
          {POSITION_EMOJI[position]} {position}
        </span>
      </div>

      <div className="flex flex-1 flex-col items-center p-6 text-center">
        <h3 className="font-display text-lg font-bold text-brand-950">{result.winner}</h3>
        <p className="mt-1 text-sm font-medium text-brand-600">{result.eventName}</p>
        <p className="mt-2 text-xs text-slate-500">
          {result.winnerDepartment} · {result.winnerYear}
        </p>

        <Link
          to={`/results/${result.id}`}
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-600/20 transition-all duration-300 hover:bg-brand-700 hover:shadow-lg"
        >
          View Result
          <Icon
            name="arrowRight"
            size="sm"
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      </div>
    </article>
  );
}