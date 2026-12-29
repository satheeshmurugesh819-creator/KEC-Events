export default function SectionHeading({ eyebrow, title, subtitle, align = 'center' }) {
  const alignCls = align === 'center' ? 'text-center mx-auto' : 'text-left';
  return (
    <div className={`max-w-2xl ${alignCls} mb-10 md:mb-16`}>
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-700">
          <span className="h-1.5 w-1.5 rounded-full bg-accent-400" />
          {eyebrow}
        </span>
      )}
      <h2 className="mt-5 font-display text-2xl font-bold leading-tight text-brand-950 sm:text-3xl md:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-base text-slate-600 md:text-lg">{subtitle}</p>}
    </div>
  );
}