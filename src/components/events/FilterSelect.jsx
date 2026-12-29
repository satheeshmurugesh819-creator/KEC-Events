function Chevron() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="pointer-events-none shrink-0 text-slate-400"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export default function FilterSelect({ label, value, onChange, options, defaultValue }) {
  const items = options.map((option) =>
    typeof option === 'string' ? { value: option, label: option } : option,
  );

  return (
    <label className="inline-flex items-center gap-2 rounded-full bg-white py-2.5 pl-5 pr-3 ring-1 ring-slate-200 transition-colors hover:ring-brand-300">
      <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none bg-transparent pr-6 text-sm font-medium text-brand-950 outline-none transition-colors hover:text-brand-700"
        aria-label={label}
      >
        {!items.some((item) => item.value === value) && defaultValue && (
          <option value={defaultValue}>{defaultValue}</option>
        )}
        {items.map((item) => (
          <option key={item.value} value={item.value}>
            {item.label}
          </option>
        ))}
      </select>
      <Chevron />
    </label>
  );
}