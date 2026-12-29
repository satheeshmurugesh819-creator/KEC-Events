import { Link } from 'react-router-dom';

function Chevron() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0 text-slate-400"
      aria-hidden="true"
    >
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}

export default function Breadcrumbs({ current }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm">
        <li>
          <Link to="/" className="font-medium text-brand-600 transition-colors hover:text-brand-700">
            Home
          </Link>
        </li>
        <li aria-hidden="true">
          <Chevron />
        </li>
        <li>
          <Link
            to="/events"
            className="font-medium text-brand-600 transition-colors hover:text-brand-700"
          >
            Events
          </Link>
        </li>
        <li aria-hidden="true">
          <Chevron />
        </li>
        <li aria-current="page" className="max-w-[12rem] truncate font-medium text-slate-500">
          {current}
        </li>
      </ol>
    </nav>
  );
}