export default function EventNotice({ notice }) {
  if (!notice) return null;

  return (
    <div className="flex items-start gap-4 rounded-3xl border border-accent-400/30 bg-accent-400/10 p-5">
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="mt-0.5 shrink-0 text-accent-600"
        aria-hidden="true"
      >
        <path d="m3 11 18-5v12L3 13v-2Z" />
        <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
      </svg>
      <div>
        <p className="font-display text-sm font-bold text-brand-950">Important Notice</p>
        <p className="mt-1 text-sm leading-relaxed text-brand-900/80">{notice}</p>
      </div>
    </div>
  );
}