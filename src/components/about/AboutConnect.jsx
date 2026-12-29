import { Link } from 'react-router-dom';
import Icon from '../ui/Icon.jsx';

const LINKS = [
  {
    title: 'Explore Events',
    description: 'Browse upcoming and past events happening across campus.',
    icon: 'calendar',
    href: '/events',
    tint: { bg: 'bg-brand-50', text: 'text-brand-700', hover: 'hover:ring-brand-300' },
  },
  {
    title: 'View Clubs',
    description: 'Discover student clubs and the activities they organize.',
    icon: 'layers',
    href: '/clubs',
    tint: { bg: 'bg-accent-500/10', text: 'text-accent-600', hover: 'hover:ring-accent-400' },
  },
  {
    title: 'Read Announcements',
    description: 'Stay informed with the latest campus news and notices.',
    icon: 'megaphone',
    href: '/announcements',
    tint: { bg: 'bg-emerald-50', text: 'text-emerald-600', hover: 'hover:ring-emerald-300' },
  },
  {
    title: 'View Results',
    description: 'See winners and results from recent competitions.',
    icon: 'trophy',
    href: '/results',
    tint: { bg: 'bg-rose-50', text: 'text-rose-600', hover: 'hover:ring-rose-300' },
  },
  {
    title: 'Explore Gallery',
    description: 'View memorable photographs from events across campus.',
    icon: 'gallery',
    href: '/gallery',
    tint: { bg: 'bg-brand-50', text: 'text-brand-700', hover: 'hover:ring-brand-300' },
  },
];

export default function AboutConnect() {
  return (
    <section className="relative bg-white py-14 sm:py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center font-display text-2xl font-bold text-brand-950 md:text-3xl">
          Explore More
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-sm text-slate-600 md:text-base">
          Continue exploring the KEC events platform and discover everything campus life has to offer.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {LINKS.map((link, i) => (
            <Link
              key={link.title}
              to={link.href}
              className={`group animate-fade-up rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-900/5 ${link.tint.hover} hover:ring-2`}
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <span
                className={`grid h-11 w-11 place-items-center rounded-2xl ${link.tint.bg} ${link.tint.text} transition-transform duration-300 group-hover:scale-110`}
              >
                <Icon name={link.icon} size="md" />
              </span>
              <h3 className="mt-4 font-display text-base font-bold text-brand-950">
                {link.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {link.description}
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 transition-colors duration-300 group-hover:text-brand-600">
                View page
                <Icon
                  name="arrowRight"
                  size="xs"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
