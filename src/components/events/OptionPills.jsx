export default function OptionPills({ label, options, value, onChange }) {
  return (
    <div role="group" aria-label={label}>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const active = value === option;
          return (
            <button
              key={option}
              type="button"
              onClick={() => onChange(option)}
              aria-pressed={active}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                active
                  ? 'bg-brand-600 text-white shadow-md shadow-brand-600/25'
                  : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-brand-50 hover:text-brand-700 hover:ring-brand-300'
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}