import Icon from '../ui/Icon.jsx';

const CAPABILITIES = [
  {
    icon: 'calendar',
    text: 'Discover upcoming events across campus',
  },
  {
    icon: 'sparkle',
    text: 'Explore detailed event information',
  },
  {
    icon: 'heart',
    text: 'Find and learn about student clubs',
  },
  {
    icon: 'megaphone',
    text: 'Stay updated with the latest announcements',
  },
  {
    icon: 'trophy',
    text: 'View competition results and winners',
  },
  {
    icon: 'gallery',
    text: 'Explore memorable event photographs',
  },
];

export default function PlatformPurpose() {
  return (
    <section className="relative bg-white py-14 sm:py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-brand-950 via-brand-800 to-brand-700 p-8 text-white shadow-2xl shadow-brand-900/25 md:p-12">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-accent-300 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-400" />
              About this platform
            </span>

            <h2 className="mt-6 font-display text-2xl font-bold leading-snug md:text-3xl lg:text-[1.75rem]">
              About This Events Platform
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-brand-200/90 md:text-base">
              The KEC College Events platform brings college events, announcements, clubs, results
              and memorable event moments together in one easy-to-use public platform. It is built
              to help students and visitors stay connected with everything happening on campus.
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-3xl gap-4 sm:grid-cols-2">
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.text}
                className="flex items-start gap-3 rounded-2xl bg-white/5 p-4 backdrop-blur-sm"
              >
                <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/10 text-accent-300">
                  <Icon name={cap.icon} size="sm" />
                </span>
                <span className="text-sm leading-relaxed text-brand-200/90">
                  {cap.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
