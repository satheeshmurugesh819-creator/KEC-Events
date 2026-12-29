import SectionHeading from '../ui/SectionHeading.jsx';
import Icon from '../ui/Icon.jsx';

const BENEFITS = [
  {
    icon: 'sparkle',
    title: 'Learn beyond classrooms',
    text: 'Gain hands-on experience through practical activities, workshops and real-world projects.',
  },
  {
    icon: 'code',
    title: 'Develop technical skills',
    text: 'Sharpen your abilities in coding, engineering, problem-solving and emerging technologies.',
  },
  {
    icon: 'megaphone',
    title: 'Improve communication',
    text: 'Present ideas, collaborate in teams and build confidence in public speaking.',
  },
  {
    icon: 'heart',
    title: 'Build teamwork',
    text: 'Work alongside peers, share responsibilities and achieve goals together.',
  },
  {
    icon: 'layers',
    title: 'Show creativity',
    text: 'Express originality through cultural performances, design challenges and creative projects.',
  },
  {
    icon: 'workshop',
    title: 'Gain practical experience',
    text: 'Apply classroom knowledge in competitions, hackathons and live events.',
  },
  {
    icon: 'pin',
    title: 'Meet other students',
    text: 'Connect with students from different departments and years across the campus.',
  },
  {
    icon: 'trophy',
    title: 'Participate in competitions',
    text: 'Challenge yourself and showcase your talent in inter-college and intra-college contests.',
  },
  {
    icon: 'flag',
    title: 'Discover leadership',
    text: 'Take initiative, lead teams and develop skills that prepare you for future roles.',
  },
];

const TINTS = [
  { bg: 'bg-brand-50', text: 'text-brand-700', border: 'hover:ring-brand-300' },
  { bg: 'bg-accent-500/10', text: 'text-accent-600', border: 'hover:ring-accent-400' },
  { bg: 'bg-emerald-50', text: 'text-emerald-600', border: 'hover:ring-emerald-300' },
  { bg: 'bg-rose-50', text: 'text-rose-600', border: 'hover:ring-rose-300' },
];

export default function WhyEventsMatter() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white py-14 sm:py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why it matters"
          title="Why KEC Events Matter"
          subtitle="College events help students grow in ways that textbooks alone cannot — building skills, confidence and lasting connections."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((benefit, i) => {
            const tint = TINTS[i % TINTS.length];
            return (
              <div
                key={benefit.title}
                className={`group animate-fade-up relative overflow-hidden rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-900/5 ${tint.border} hover:ring-2`}
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <span
                  className={`grid h-11 w-11 place-items-center rounded-2xl ${tint.bg} ${tint.text} transition-transform duration-300 group-hover:scale-110`}
                >
                  <Icon name={benefit.icon} size="md" />
                </span>
                <h3 className="mt-5 font-display text-base font-bold text-brand-950">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {benefit.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
