const ACTIVITY_ICONS = [
  'workshop',
  'trophy',
  'sparkle',
  'layers',
  'code',
  'flag',
  'calendar',
  'gallery',
];

export default function ClubActivities({ activities }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {activities.map((activity, index) => {
        const iconName = ACTIVITY_ICONS[index % ACTIVITY_ICONS.length];
        return (
          <div
            key={activity}
            className="group flex items-center gap-4 rounded-2xl bg-white p-5 ring-1 ring-slate-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-brand-900/5"
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600 transition-transform duration-300 group-hover:scale-110">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m8 4 8 4-8 4Z" />
                <path d="M4 12v6a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6" />
              </svg>
            </span>
            <span className="font-medium text-brand-950">{activity}</span>
          </div>
        );
      })}
    </div>
  );
}