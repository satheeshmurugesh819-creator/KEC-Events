export default function EventRules({ rules }) {
  return (
    <ol className="space-y-3">
      {rules.map((rule, index) => (
        <li key={index} className="flex items-start gap-3 rounded-2xl bg-white p-4 ring-1 ring-slate-100">
          <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-600/10 text-xs font-bold text-brand-700">
            {index + 1}
          </span>
          <p className="text-sm leading-relaxed text-slate-600">{rule}</p>
        </li>
      ))}
    </ol>
  );
}