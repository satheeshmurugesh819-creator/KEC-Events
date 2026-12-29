function PillRow({ label, options, value, onChange }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">{label}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((option) => {
          const isActive = option === value;
          return (
            <button
              key={option}
              type="button"
              onClick={() => onChange(option)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-brand-600 text-white shadow-md shadow-brand-600/25'
                  : 'bg-slate-50 text-slate-600 ring-1 ring-slate-200 hover:bg-brand-50 hover:text-brand-700 hover:ring-brand-300'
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

export default function ResultsFilters({ category, year, position, years, onChange }) {
  return (
    <div className="space-y-5">
      <PillRow
        label="Category"
        options={[
          'All',
          'Technical',
          'Cultural',
          'Sports',
          'Hackathons',
          'Workshops',
          'Competitions',
          'Club Events',
          'Other',
        ]}
        value={category}
        onChange={(v) => onChange({ type: 'category', value: v })}
      />
      <PillRow
        label="Year"
        options={['All Years', ...years]}
        value={year}
        onChange={(v) => onChange({ type: 'year', value: v })}
      />
      <PillRow
        label="Position"
        options={['All', 'Winner', 'Runner-up', 'Third Place', 'Special Award']}
        value={position}
        onChange={(v) => onChange({ type: 'position', value: v })}
      />
    </div>
  );
}