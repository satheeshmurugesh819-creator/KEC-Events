import { SITE } from '../../data/site.js';

export default function Logo({ variant = 'light', inline = false, className = '' }) {
  const textClass = variant === 'light' ? 'text-white' : 'text-brand-950';
  const subClass = variant === 'light' ? 'text-brand-200' : 'text-slate-500';
  const boxClass = inline ? 'h-9 w-9' : 'h-11 w-11';
  const imgClass = inline ? 'h-8 w-8' : 'h-10 w-10';
  return (
    <a href="/" className={`group flex items-center gap-3 ${className}`} aria-label="KEC Home">
      <span
        className={`relative grid ${boxClass} shrink-0 place-items-center overflow-hidden rounded-xl ${
          variant === 'light'
            ? 'bg-white shadow-lg shadow-brand-900/20 ring-1 ring-white/30'
            : 'ring-1 ring-slate-200'
        }`}
      >
        <img
          src="/images/logo.png"
          alt="Kuppam Engineering College logo"
          width={44}
          height={44}
          className={`${imgClass} object-contain`}
        />
      </span>
      {inline ? (
        <span
          className={`whitespace-nowrap font-display text-[15px] font-bold uppercase tracking-tight xl:text-base ${textClass}`}
        >
          {SITE.shortName} College Events
        </span>
      ) : (
        <span className="leading-none">
          <span className={`block font-display text-lg font-bold tracking-tight ${textClass}`}>
            {SITE.shortName}
          </span>
          <span className={`mt-1 block text-[0.62rem] font-medium uppercase tracking-[0.16em] ${subClass}`}>
            College Events
          </span>
        </span>
      )}
    </a>
  );
}