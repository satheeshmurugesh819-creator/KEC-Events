import SectionHeading from '../ui/SectionHeading.jsx';

export default function CampusUpdateHeader() {
  return (
    <header className="relative overflow-hidden bg-gradient-to-b from-white via-white to-slate-50 pt-14 pb-10 md:pt-16 md:pb-14">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-24 top-8 h-64 w-64 rounded-full bg-brand-600/8 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-64 w-64 rounded-full bg-accent-400/10 blur-3xl" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="animate-fade-up">
          <SectionHeading
            eyebrow="Campus Life & Events"
            title="Campus Updates"
            subtitle="Discover campus programs, celebrations, distinguished guest visits, faculty highlights, and student achievements at Kuppam Engineering College."
          />
        </div>
      </div>
    </header>
  );
}
