import Icon from '../ui/Icon.jsx';
import { useSiteConfig } from '../../context/SiteConfigContext.jsx';
import { COLLEGE_INFO, PLACEHOLDER_TEXT } from '../../data/contact.js';

export default function ContactDetails() {
  // Every value here is admin-controlled and served by the backend, so this
  // panel never hardcodes an email address, phone number or address.
  const {
    address,
    email,
    mailtoHref,
    contactNumber,
    telHref,
    whatsappNumber,
    whatsappHref,
  } = useSiteConfig();

  const DETAILS = [
    {
      icon: 'phone',
      label: 'Phone',
      text: contactNumber || PLACEHOLDER_TEXT,
      href: telHref,
    },
    {
      icon: 'megaphone',
      label: 'WhatsApp',
      text: whatsappNumber || PLACEHOLDER_TEXT,
      href: whatsappHref,
      external: true,
    },
    {
      icon: 'atSign',
      label: 'General Enquiries',
      text: email || PLACEHOLDER_TEXT,
      href: mailtoHref,
    },
    {
      icon: 'pin',
      label: 'Address',
      text: address ? `${COLLEGE_INFO.name}, ${address}` : PLACEHOLDER_TEXT,
    },
  ];

  return (
    <div className="rounded-3xl bg-gradient-to-br from-brand-950 via-brand-800 to-brand-700 p-8 text-white shadow-2xl shadow-brand-900/25 md:p-9">
      <p className="font-display text-lg font-bold leading-snug">
        College Contact Details
      </p>
      <p className="mt-2 text-sm text-brand-200/80">
        The quickest way to reach the college for general and event-related queries.
      </p>

      <ul className="mt-7 space-y-5">
        {DETAILS.map((item) => (
          <li key={item.label} className="flex items-start gap-3.5">
            <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10 text-accent-300">
              <Icon name={item.icon} size="md" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-300">
                {item.label}
              </p>
              {item.href ? (
                <a
                  href={item.href}
                  {...(item.external
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                  className="mt-1 inline-block text-sm leading-relaxed text-brand-100 underline-offset-4 transition-colors duration-200 hover:text-accent-300 hover:underline"
                >
                  {item.text}
                </a>
              ) : (
                <p className="mt-1 text-sm leading-relaxed text-brand-100">{item.text}</p>
              )}
            </div>
          </li>
        ))}
      </ul>

      <p className="mt-7 rounded-2xl bg-white/10 px-4 py-3 text-xs leading-relaxed text-brand-100/90 ring-1 ring-white/10">
        Have a question? Use the form to send us a message — it goes straight to the
        college team.
      </p>
    </div>
  );
}
