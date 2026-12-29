import SectionHeading from '../ui/SectionHeading.jsx';
import Icon from '../ui/Icon.jsx';

const EXPERIENCES = [
  {
    icon: 'code',
    title: 'Technical Learning',
    text: 'Explore emerging technologies through workshops, coding sessions and project-based learning.',
    tint: { bg: 'bg-brand-50', text: 'text-brand-700' },
  },
  {
    icon: 'music',
    title: 'Cultural Activities',
    text: 'Celebrate creativity through music, dance, drama and annual cultural festivals.',
    tint: { bg: 'bg-rose-50', text: 'text-rose-600' },
  },
  {
    icon: 'trophy',
    title: 'Sports & Fitness',
    text: 'Stay active through inter-college tournaments, sports meets and fitness events.',
    tint: { bg: 'bg-emerald-50', text: 'text-emerald-600' },
  },
  {
    icon: 'heart',
    title: 'Student Clubs',
    text: 'Join like-minded peers in technical, cultural, social and special-interest clubs.',
    tint: { bg: 'bg-accent-500/10', text: 'text-accent-600' },
  },
  {
    icon: 'layers',
    title: 'Competitions',
    text: 'Challenge yourself in hackathons, contests and inter-college competitive events.',
    tint: { bg: 'bg-brand-50', text: 'text-brand-700' },
  },
  {
    icon: 'sparkle',
    title: 'Innovation & Creativity',
    text: 'Bring ideas to life through creative projects, design challenges and collaborative events.',
    tint: { bg: 'bg-accent-500/10', text: 'text-accent-600' },
  },
];

export default function CampusExperience() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white py-14 sm:py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Life at KEC"
          title="Campus Experience"
          subtitle="A glimpse into the many dimensions of campus life at Kuppam Engineering College."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {EXPERIENCES.map((exp, i) => (
            <div
              key={exp.title}
              className="group animate-fade-up rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-900/5"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <span
                className={`grid h-11 w-11 place-items-center rounded-2xl ${exp.tint.bg} ${exp.tint.text} transition-transform duration-300 group-hover:scale-110`}
              >
                <Icon name={exp.icon} size="md" />
              </span>
              <h3 className="mt-5 font-display text-base font-bold text-brand-950">
                {exp.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {exp.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
