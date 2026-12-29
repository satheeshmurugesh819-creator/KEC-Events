export default function SectionTitle({ title, icon, id }) {
  return (
    <div className="mb-6 flex items-center gap-3">
      {icon && (
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-600/10 text-brand-700">
          {icon}
        </span>
      )}
      <h2 id={id} className="font-display text-xl font-bold text-brand-950 md:text-2xl">
        {title}
      </h2>
    </div>
  );
}