import Icon from '../../components/ui/Icon.jsx';

const fieldClass =
  'w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-brand-950 shadow-sm outline-none transition-all focus:border-brand-500 focus:ring-2 focus:ring-brand-500/25';

function toItem(value) {
  if (value && typeof value === 'object') {
    return { time: value.time ?? '', activity: value.activity ?? '' };
  }
  return { time: '', activity: String(value ?? '') };
}

// Schedule is stored as [{ time, activity }], so it needs paired inputs rather
// than the single-line list editor used for plain string arrays.
export default function ScheduleEditor({ label, values, onChange }) {
  const items = Array.isArray(values) ? values : [];

  const commit = (next) => onChange(next);

  const addItem = () => {
    commit([...items, { time: '', activity: '' }]);
  };

  const updateField = (index, field, value) => {
    commit(
      items.map((item, i) => (i === index ? { ...toItem(item), [field]: value } : toItem(item))),
    );
  };

  const removeItem = (index) => {
    commit(items.filter((_, i) => i !== index));
  };

  const move = (index, delta) => {
    const target = index + delta;
    if (target < 0 || target >= items.length) return;
    const next = items.map(toItem);
    [next[index], next[target]] = [next[target], next[index]];
    commit(next);
  };

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <span className="text-sm font-semibold text-slate-700">{label}</span>
        <button
          type="button"
          onClick={addItem}
          className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-700 transition-colors hover:bg-brand-100"
        >
          <Icon name="sparkle" size="xs" />
          Add Item
        </button>
      </div>
      <div className="space-y-2">
        {items.length === 0 && (
          <p className="rounded-xl border border-dashed border-slate-200 px-4 py-3 text-xs text-slate-400">
            No items yet. Click “Add Item” to begin.
          </p>
        )}
        {items.map((rawItem, index) => {
          const item = toItem(rawItem);
          return (
            <div key={index} className="flex items-start gap-2">
              <input
                type="text"
                value={item.time}
                onChange={(e) => updateField(index, 'time', e.target.value)}
                placeholder="09:00 AM"
                aria-label={`${label} item ${index + 1} time`}
                className={`${fieldClass} sm:max-w-[9rem] shrink-0`}
              />
              <input
                type="text"
                value={item.activity}
                onChange={(e) => updateField(index, 'activity', e.target.value)}
                placeholder="Activity"
                aria-label={`${label} item ${index + 1} activity`}
                className={fieldClass}
              />
              <div className="flex shrink-0 gap-1">
                <button
                  type="button"
                  onClick={() => move(index, -1)}
                  disabled={index === 0}
                  aria-label={`Move ${label} item ${index + 1} up`}
                  className="grid h-9 w-9 place-items-center rounded-xl bg-slate-50 text-slate-500 ring-1 ring-slate-200 transition-colors hover:bg-slate-100 hover:text-brand-700 hover:ring-slate-300 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Icon name="chevronUp" size="sm" />
                </button>
                <button
                  type="button"
                  onClick={() => move(index, 1)}
                  disabled={index === items.length - 1}
                  aria-label={`Move ${label} item ${index + 1} down`}
                  className="grid h-9 w-9 place-items-center rounded-xl bg-slate-50 text-slate-500 ring-1 ring-slate-200 transition-colors hover:bg-slate-100 hover:text-brand-700 hover:ring-slate-300 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Icon name="chevronDown" size="sm" />
                </button>
                <button
                  type="button"
                  onClick={() => removeItem(index)}
                  aria-label={`Remove ${label} item ${index + 1}`}
                  className="grid h-9 w-9 place-items-center rounded-xl bg-slate-50 text-slate-500 ring-1 ring-slate-200 transition-colors hover:bg-rose-50 hover:text-rose-600 hover:ring-rose-300"
                >
                  <Icon name="close" size="sm" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
