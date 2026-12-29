export const inputClass = (hasError = false) =>
  `w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-brand-950 shadow-sm outline-none transition-all duration-200 focus:ring-2 focus:ring-brand-500/25 ${
    hasError ? 'border-rose-300 focus:border-rose-400' : 'border-slate-200 focus:border-brand-500'
  }`;

export const labelClass = 'mb-1.5 block text-sm font-semibold text-slate-700';

export const selectClass = (hasError = false) => inputClass(hasError);

export function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-xs font-medium text-rose-600">
      {message}
    </p>
  );
}

export function FormField({ label, required, htmlFor, error, hint, children }) {
  return (
    <div>
      <label htmlFor={htmlFor} className={labelClass}>
        {label}
        {required && <span className="ml-1 text-rose-500" aria-hidden="true">*</span>}
      </label>
      {children}
      {hint && <p className="mt-1.5 text-xs text-slate-400">{hint}</p>}
      <FieldError id={`${htmlFor}-error`} message={error} />
    </div>
  );
}

export function Toggle({ label, checked, onChange, description }) {
  return (
    <label className="flex cursor-pointer items-start gap-3">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={`relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200 ${
          checked ? 'bg-brand-600' : 'bg-slate-300'
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform duration-200 ${
            checked ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </button>
      <span>
        <span className="block text-sm font-semibold text-slate-700">{label}</span>
        {description && <span className="block text-xs text-slate-400">{description}</span>}
      </span>
    </label>
  );
}

export function optionalListToText(list) {
  return Array.isArray(list) ? list : [];
}

export function textToList(text) {
  return String(text || '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

export function listToText(list) {
  return optionalListToText(list).join('\n');
}