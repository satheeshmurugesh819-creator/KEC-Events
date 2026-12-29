import { Link } from 'react-router-dom';
import SectionHeading from '../ui/SectionHeading.jsx';
import Icon from '../ui/Icon.jsx';

const CATEGORIES = [
  {
    title: 'Technical',
    description: 'Coding competitions, tech talks and hands-on tech workshops.',
    icon: 'code',
    href: '/events?category=Technical',
    tint: { bg: 'bg-brand-50', text: 'text-brand-700', hover: 'hover:ring-brand-300' },
  },
  {
    title: 'Cultural',
    description: 'Music, dance, art and cultural celebrations across campus.',
    icon: 'music',
    href: '/events?category=Cultural',
    tint: { bg: 'bg-rose-50', text: 'text-rose-600', hover: 'hover:ring-rose-300' },
  },
  {
    title: 'Sports',
    description: 'Athletic meets, tournaments and fitness events.',
    icon: 'trophy',
    href: '/events?category=Sports',
    tint: { bg: 'bg-emerald-50', text: 'text-emerald-600', hover: 'hover:ring-emerald-300' },
  },
  {
    title: 'Workshops',
    description: 'Skill-building sessions led by industry experts and faculty.',
    icon: 'workshop',
    href: '/events?category=Workshops',
    tint: { bg: 'bg-accent-500/10', text: 'text-accent-600', hover: 'hover:ring-accent-400' },
  },
  {
    title: 'Hackathons',
    description: 'Intensive innovation sprints to solve real problems.',
    icon: 'sparkle',
    href: '/events?category=Hackathons',
    tint: { bg: 'bg-brand-50', text: 'text-brand-700', hover: 'hover:ring-brand-300' },
  },
  {
    title: 'Seminars',
    description: 'Guest lectures, panel discussions and industry insights.',
    icon: 'megaphone',
    href: '/events?category=Seminars',
    tint: { bg: 'bg-accent-500/10', text: 'text-accent-600', hover: 'hover:ring-accent-400' },
  },
  {
    title: 'Club Events',
    description: 'Activity-driven events organized by student clubs.',
    icon: 'heart',
    href: '/events?category=Club Events',
    tint: { bg: 'bg-rose-50', text: 'text-rose-600', hover: 'hover:ring-rose-300' },
  },
  {
    title: 'College Fest',
    description: 'Flagship celebrations bringing the entire campus together.',
    icon: 'flag',
    href: '/events?q=fest',
    tint: { bg: 'bg-emerald-50', text: 'text-emerald-600', hover: 'hover:ring-emerald-300' },
  },
  {
    title: 'Competitions',
    description: 'Inter and intra-college contests across disciplines.',
    icon: 'layers',
    href: '/events?q=competition',
    tint: { bg: 'bg-brand-50', text: 'text-brand-700', hover: 'hover:ring-brand-300' },
  },
];

export default function AboutExploreEvents() {
  return (
    <section className="relative bg-white py-14 sm:py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Browse by category"
          title="Explore Our Events"
          subtitle="Find events that match your interests — from technical challenges to cultural celebrations."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((cat, i) => (
            <Link
              key={cat.title}
              to={cat.href}
              className={`group animate-fade-up relative overflow-hidden rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-900/5 ${cat.tint.hover} hover:ring-2`}
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <span
                className={`grid h-11 w-11 place-items-center rounded-2xl ${cat.tint.bg} ${cat.tint.text} transition-transform duration-300 group-hover:scale-110`}
              >
                <Icon name={cat.icon} size="md" />
              </span>
              <h3 className="mt-5 font-display text-base font-bold text-brand-950">
                {cat.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {cat.description}
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 transition-colors duration-300 group-hover:text-brand-600">
                View events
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
