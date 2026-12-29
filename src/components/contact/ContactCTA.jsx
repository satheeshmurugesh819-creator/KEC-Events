import { Link } from 'react-router-dom';
import Icon from '../ui/Icon.jsx';

const SECTIONS = [
  {
    icon: 'calendar',
    title: 'Need Information About an Event?',
    text: 'Explore event details, schedules, venues and organizers before contacting the college.',
    buttons: [
      { label: 'Explore Events', to: '/events', primary: true },
      { label: 'View Announcements', to: '/announcements', primary: false },
    ],
    tint: { bg: 'bg-brand-50', text: 'text-brand-700' },
  },
  {
    icon: 'heart',
    title: 'Looking for a Student Club?',
    text: 'Explore KEC clubs and discover their activities and events.',
    buttons: [{ label: 'Explore Clubs', to: '/clubs', primary: true }],
    tint: { bg: 'bg-accent-500/10', text: 'text-accent-600' },
  },
];

export default function ContactCTA() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white py-14 sm:py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          {SECTIONS.map((section) => (
            <div
              key={section.title}
              className="animate-fade-up rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-100 md:p-9"
            >
              <span
                className={`grid h-12 w-12 place-items-center rounded-2xl ${section.tint.bg} ${section.tint.text}`}
              >
                <Icon name={section.icon} size="lg" />
              </span>
              <h2 className="mt-5 font-display text-xl font-bold text-brand-950">
                {section.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{section.text}</p>

              <div className="mt-6 flex flex-wrap gap-3">
                {section.buttons.map((button) =>
                  button.primary ? (
                    <Link
                      key={button.label}
                      to={button.to}
                      className="group inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-xl hover:shadow-brand-600/30"
                    >
                      {button.label}
                      <Icon
                        name="arrowRight"
                        size="sm"
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </Link>
                  ) : (
                    <Link
                      key={button.label}
                      to={button.to}
                      className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-600 ring-1 ring-slate-200 transition-all duration-200 hover:bg-brand-50 hover:text-brand-700 hover:ring-brand-300"
                    >
                      {button.label}
                      <Icon name="arrowRight" size="sm" />
                    </Link>
                  ),
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-col items-center justify-center gap-3 rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-100 md:flex-row md:gap-5">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-700">
            <Icon name="sparkle" size="md" />
          </span>
          <p className="text-center text-sm font-medium text-slate-700 md:text-left md:text-base">
            Want to know more about the KEC events platform and how it works?
          </p>
          <Link
            to="/about"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-50 px-6 py-2.5 text-sm font-semibold text-brand-700 ring-1 ring-brand-200/70 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-600 hover:text-white hover:shadow-lg hover:shadow-brand-600/25"
          >
            Learn More About KEC Events
            <Icon name="arrowRight" size="sm" />
          </Link>
        </div>
      </div>
    </section>
  );
}