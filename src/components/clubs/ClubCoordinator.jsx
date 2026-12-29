import Icon from '../ui/Icon.jsx';

const ROWS = [
  { key: 'coordinator', label: 'Coordinator', icon: <Icon name="atSign" size="sm" /> },
  { key: 'department', label: 'Department' },
  { key: 'contact', label: 'Contact Number' },
  { key: 'email', label: 'Email' },
];

export default function ClubCoordinator({ club }) {
  return (
    <div className="rounded-3xl bg-gradient-to-br from-brand-800 to-brand-950 p-7 text-white shadow-2xl shadow-brand-900/20">
      <h2 className="font-display text-xl font-bold">Club Coordinator</h2>
      <dl className="mt-5 space-y-4">
        {ROWS.map((row) => {
          const isEmail = row.key === 'email';
          const Wrapper = isEmail ? 'a' : 'div';
          const wrapperProps = isEmail
            ? { href: `mailto:${club[row.key]}`, className: 'hover:underline underline-offset-2' }
            : {};
          return (
            <div key={row.key} className="flex items-center gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/10 text-accent-400">
                {row.icon ?? (
                  <Icon name="atSign" size="sm" />
                )}
              </span>
              <div className="min-w-0">
                <dt className="text-[0.68rem] font-semibold uppercase tracking-wider text-brand-300">
                  {row.label}
                </dt>
                <Wrapper {...wrapperProps}>
                  <dd className="truncate text-sm font-medium">
                    {club[row.key]}
                  </dd>
                </Wrapper>
              </div>
            </div>
          );
        })}
      </dl>
    </div>
  );
}