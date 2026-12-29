import Icon from '../../components/ui/Icon.jsx';

export default function ListEditor({ label, values, onChange }) {
  const addItem = () => {
    onChange([...(values ?? []), '']);
  };

  const updateItem = (index, value) => {
    onChange((values ?? []).map((item, i) => (i === index ? value : item)));
  };

  const removeItem = (index) => {
    onChange((values ?? []).filter((_, i) => i !== index));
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
        {(values ?? []).length === 0 && (
          <p className="rounded-xl border border-dashed border-slate-200 px-4 py-3 text-xs text-slate-400">
            No items yet. Click “Add Item” to begin.
          </p>
        )}
        {(values ?? []).map((item, index) => (
          <div key={index} className="flex items-center gap-2">
            <input
              type="text"
              value={item}
              onChange={(e) => updateItem(index, e.target.value)}
              placeholder="Item text"
              aria-label={`${label} item ${index + 1}`}
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-brand-950 shadow-sm outline-none transition-all focus:border-brand-500 focus:ring-2 focus:ring-brand-500/25"
            />
            <button
              type="button"
              onClick={() => removeItem(index)}
              aria-label={`Remove ${label} item`}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-slate-50 text-slate-500 ring-1 ring-slate-200 transition-colors hover:bg-rose-50 hover:text-rose-600 hover:ring-rose-300"
            >
              <Icon name="close" size="sm" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}