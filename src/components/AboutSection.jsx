import SectionHeading from './ui/SectionHeading.jsx';
import Icon from './ui/Icon.jsx';

const HIGHLIGHTS = [
  {
    icon: 'sparkle',
    title: 'Something for everyone',
    text: 'From technical festivals to cultural nights, every student finds their stage.',
  },
  {
    icon: 'layers',
    title: 'Hands-on learning',
    text: 'Workshops, seminars and competitions that go beyond the classroom.',
  },
  {
    icon: 'heart',
    title: 'Campus community',
    text: 'Clubs and teams that make campus life vibrant and memorable.',
  },
];

const STATS = [
  { value: '25+', label: 'Events every year' },
  { value: '20+', label: 'Active clubs' },
  { value: '2,000+', label: 'Student participants' },
];

export default function AboutSection() {
  return (
    <section id="about" className="relative bg-slate-50 py-14 sm:py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About KEC Events"
          title="A campus that always has something happening"
          subtitle="Kuppam Engineering College brings students together through a year-round calendar of events — celebrating talent, knowledge and community."
        />

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="group rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-900/5">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-600/10 text-brand-700 transition-transform duration-300 group-hover:scale-110">
                <Icon name={HIGHLIGHTS[0].icon} size="lg" />
              </span>
              <h3 className="mt-5 font-display text-lg font-bold text-brand-950">
                {HIGHLIGHTS[0].title}
              </h3>
              <p className="mt-2 text-sm text-slate-600">{HIGHLIGHTS[0].text}</p>
            </div>
            <div className="mt-8 sm:mt-12 group flex h-fit rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-900/5">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent-500/15 text-accent-600 transition-transform duration-300 group-hover:scale-110">
                <Icon name={HIGHLIGHTS[1].icon} size="lg" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-brand-950">
                  {HIGHLIGHTS[1].title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{HIGHLIGHTS[1].text}</p>
              </div>
            </div>
            <div className="group flex h-fit rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-900/5">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-600/10 text-brand-700 transition-transform duration-300 group-hover:scale-110">
                <Icon name={HIGHLIGHTS[2].icon} size="lg" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-brand-950">
                  {HIGHLIGHTS[2].title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{HIGHLIGHTS[2].text}</p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-brand-800 to-brand-950 p-6 text-white shadow-2xl shadow-brand-900/25 sm:p-8 md:p-10">
            <p className="font-display text-xl font-bold leading-snug sm:text-2xl md:text-[1.7rem]">
              “Every event at KEC is an opportunity to discover a passion, build a skill, and make
              a friendship that lasts beyond graduation.”
            </p>
            <div className="mt-8 grid grid-cols-3 divide-x divide-white/10 rounded-2xl bg-white/5 py-5 backdrop-blur-sm sm:py-6">
              {STATS.map((stat) => (
                <div key={stat.label} className="min-w-0 px-2 text-center sm:px-4">
                  <p className="font-display text-xl font-extrabold text-accent-400 sm:text-2xl md:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[0.7rem] font-medium leading-tight text-brand-200 sm:text-xs">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}