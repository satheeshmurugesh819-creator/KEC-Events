import SectionHeading from '../ui/SectionHeading.jsx';
import Icon from '../ui/Icon.jsx';

export default function CampusHubHeader() {
  return (
    <header className="relative overflow-hidden bg-gradient-to-b from-white via-white to-slate-50 pt-14 pb-10 md:pt-16 md:pb-14">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-24 top-8 h-64 w-64 rounded-full bg-brand-600/8 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-64 w-64 rounded-full bg-accent-400/10 blur-3xl" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="animate-fade-up">
          <SectionHeading
            eyebrow="One place for campus life"
            title="Campus Hub"
            subtitle="Discover college events, club activities and upcoming programs — with details and registration links, all organised in one place."
          />
        </div>

        <div className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-2">
          <div className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
              <Icon name="calendar" size="md" />
            </span>
            <div>
              <p className="font-display text-sm font-bold text-brand-950">Events & Programs</p>
              <p className="text-xs text-slate-500">Fests, workshops, sports & seminars</p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
              <Icon name="users" size="md" />
            </span>
            <div>
              <p className="font-display text-sm font-bold text-brand-950">Clubs & Communities</p>
              <p className="text-xs text-slate-500">Student clubs and their activities</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
