import Icon from '../ui/Icon.jsx';
import { useSiteConfig, toDisplayUrl } from '../../context/SiteConfigContext.jsx';
import {
  COLLEGE_INFO,
  MAP_DIRECTIONS_URL,
  PLACEHOLDER_TEXT,
} from '../../data/contact.js';

function AddressValue() {
  // Address is admin-controlled and served by the backend, so it is read from
  // useSiteConfig() rather than a hardcoded frontend constant.
  const { address } = useSiteConfig();

  return (
    <p className="text-sm leading-relaxed text-slate-600">
      {COLLEGE_INFO.name}
      <br />
      {address || PLACEHOLDER_TEXT}
    </p>
  );
}

function PhoneValue() {
  const { contactNumber, telHref } = useSiteConfig();

  if (contactNumber && telHref) {
    return (
      <a
        href={telHref}
        className="text-sm text-slate-600 underline-offset-4 transition-colors duration-200 hover:text-brand-700 hover:underline"
      >
        {contactNumber}
      </a>
    );
  }
  return <p className="text-sm italic text-slate-400">{PLACEHOLDER_TEXT}</p>;
}

function WhatsAppValue() {
  const { whatsappNumber, whatsappHref } = useSiteConfig();

  if (whatsappNumber && whatsappHref) {
    return (
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm text-slate-600 underline-offset-4 transition-colors duration-200 hover:text-brand-700 hover:underline"
      >
        {whatsappNumber}
      </a>
    );
  }
  return <p className="text-sm italic text-slate-400">{PLACEHOLDER_TEXT}</p>;
}

function EmailValue() {
  const { email, mailtoHref } = useSiteConfig();

  if (email && mailtoHref) {
    return (
      <a
        href={mailtoHref}
        className="text-sm text-slate-600 underline-offset-4 transition-colors duration-200 hover:text-brand-700 hover:underline"
      >
        {email}
      </a>
    );
  }
  return <p className="text-sm italic text-slate-400">{PLACEHOLDER_TEXT}</p>;
}

function WebsiteValue() {
  const { websiteUrl } = useSiteConfig();

  if (websiteUrl) {
    return (
      <a
        href={websiteUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm text-slate-600 underline-offset-4 transition-colors duration-200 hover:text-brand-700 hover:underline"
      >
        {toDisplayUrl(websiteUrl)}
      </a>
    );
  }
  return <p className="text-sm italic text-slate-400">{PLACEHOLDER_TEXT}</p>;
}

function InstagramValue() {
  const { instagramUrl } = useSiteConfig();

  if (instagramUrl) {
    return (
      <a
        href={instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm text-slate-600 underline-offset-4 transition-colors duration-200 hover:text-brand-700 hover:underline"
      >
        {toDisplayUrl(instagramUrl)}
      </a>
    );
  }
  return <p className="text-sm italic text-slate-400">{PLACEHOLDER_TEXT}</p>;
}

function buildCards({ telHref, whatsappHref, mailtoHref, websiteUrl, instagramUrl }) {
  return [
  {
    icon: 'pin',
    title: 'Address',
    tint: { bg: 'bg-brand-50', text: 'text-brand-700', ring: 'hover:ring-brand-300' },
    render: () => <AddressValue />,
    action: MAP_DIRECTIONS_URL
      ? { label: 'Open Map', href: MAP_DIRECTIONS_URL, external: true }
      : null,
  },
  {
    icon: 'phone',
    title: 'Phone',
    tint: { bg: 'bg-accent-500/10', text: 'text-accent-600', ring: 'hover:ring-accent-400' },
    render: () => <PhoneValue />,
    action: telHref ? { label: 'Call Now', href: telHref } : null,
  },
  {
    icon: 'megaphone',
    title: 'WhatsApp',
    tint: { bg: 'bg-green-50', text: 'text-green-600', ring: 'hover:ring-green-300' },
    render: () => <WhatsAppValue />,
    action: whatsappHref ? { label: 'Chat on WhatsApp', href: whatsappHref, external: true } : null,
  },
  {
    icon: 'atSign',
    title: 'Email',
    tint: { bg: 'bg-emerald-50', text: 'text-emerald-600', ring: 'hover:ring-emerald-300' },
    render: () => <EmailValue />,
    action: mailtoHref ? { label: 'Send Email', href: mailtoHref } : null,
  },
  {
    icon: 'external',
    title: 'Website',
    tint: { bg: 'bg-rose-50', text: 'text-rose-600', ring: 'hover:ring-rose-300' },
    render: () => <WebsiteValue />,
    action: websiteUrl ? { label: 'Visit Website', href: websiteUrl, external: true } : null,
  },
  {
    icon: 'camera',
    title: 'Instagram',
    tint: { bg: 'bg-fuchsia-50', text: 'text-fuchsia-600', ring: 'hover:ring-fuchsia-300' },
    render: () => <InstagramValue />,
    action: instagramUrl ? { label: 'Follow on Instagram', href: instagramUrl, external: true } : null,
  },
  ];
}

export default function ContactInfoCards() {
  const { telHref, whatsappHref, mailtoHref, websiteUrl, instagramUrl } = useSiteConfig();
  const cards = buildCards({ telHref, whatsappHref, mailtoHref, websiteUrl, instagramUrl });

  return (
    <section className="relative bg-slate-50 py-14 sm:py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card, i) => (
            <div
              key={card.title}
              className={`group animate-fade-up rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-900/5 ${card.tint.ring} hover:ring-2`}
              style={{ animationDelay: `${i * 70}ms` }}
            >
              <span
                className={`grid h-12 w-12 place-items-center rounded-2xl ${card.tint.bg} ${card.tint.text} transition-transform duration-300 group-hover:scale-110`}
              >
                <Icon name={card.icon} size="lg" />
              </span>
              <h2 className="mt-5 font-display text-base font-bold text-brand-950">
                {card.title}
              </h2>
              <div className="mt-2">{card.render()}</div>

              {card.action &&
                (card.action.external ? (
                  <a
                    href={card.action.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 transition-colors duration-200 hover:text-brand-800"
                  >
                    {card.action.label}
                    <Icon
                      name="arrowUpRight"
                      size="xs"
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                ) : (
                  <a
                    href={card.action.href}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 transition-colors duration-200 hover:text-brand-800"
                  >
                    {card.action.label}
                    <Icon
                      name="arrowRight"
                      size="xs"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </a>
                ))}

              {card.action === null && <div className="mt-4" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}