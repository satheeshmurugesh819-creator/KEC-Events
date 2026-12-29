import { Link, useLocation } from 'react-router-dom';
import Icon from '../components/ui/Icon.jsx';

const LABELS = {
  '/events': 'Events',
  '/clubs': 'Clubs',
  '/announcements': 'Announcements',
  '/results': 'Results',
  '/gallery': 'Gallery',
  '/about': 'About',
  '/contact': 'Contact',
};

export default function ComingSoon() {
  const { pathname } = useLocation();
  const label = LABELS[pathname] ?? 'This area';

  return (
    <main className="inline-flex min-h-screen w-full items-center justify-center bg-slate-50 px-4 pt-[4.5rem]">
      <div className="relative overflow-hidden rounded-3xl bg-white px-5 py-12 text-center shadow-xl shadow-brand-900/5 ring-1 ring-slate-100 sm:rounded-[2.5rem] sm:px-16 sm:py-16 md:py-20">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -left-20 -top-20 h-56 w-56 rounded-full bg-brand-600/10 blur-3xl" />
          <div className="absolute -bottom-24 -right-16 h-56 w-56 rounded-full bg-accent-400/15 blur-3xl" />
        </div>

        <span className="relative mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-gradient-to-br from-brand-600 to-brand-800 text-white shadow-lg shadow-brand-900/20">
          <Icon name="flag" size="xl" />
        </span>

        <h1 className="relative mt-7 font-display text-2xl font-bold text-brand-950 sm:text-3xl md:text-4xl">
          {label} is coming soon
        </h1>
        <p className="relative mx-auto mt-4 max-w-md text-slate-600">
          The {label.toLowerCase()} section of the KEC events portal is being prepared. Please
          check back shortly.
        </p>

        <Link
          to="/"
          className="relative mt-9 inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-700"
        >
          <Icon name="arrowRight" size="sm" className="rotate-180" />
          Back to Home
        </Link>
      </div>
    </main>
  );
}