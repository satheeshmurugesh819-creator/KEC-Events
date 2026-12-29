import Icon from './Icon.jsx';

export default function PlaceholderCard({ icon = 'calendar', title, subtitle }) {
  return (
    <div className="group relative overflow-hidden rounded-3xl border border-dashed border-slate-300 bg-white p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-lg hover:shadow-brand-900/5">
      <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-slate-100 text-slate-400 transition-colors duration-300 group-hover:bg-brand-50 group-hover:text-brand-600">
        <Icon name={icon} size="lg" />
      </span>
      <h3 className="mt-5 font-display text-lg font-bold text-slate-500">{title}</h3>
      <p className="mt-1.5 text-sm text-slate-400">{subtitle}</p>
      <span className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-wider text-slate-400">
        <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
        Coming soon
      </span>
    </div>
  );
}