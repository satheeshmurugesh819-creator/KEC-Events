import { Link } from 'react-router-dom';
import Logo from './ui/Logo.jsx';
import Icon from './ui/Icon.jsx';
import { SITE, NAV_LINKS, EVENT_CATEGORIES } from '../data/site.js';
import { useSiteConfig, toDisplayUrl } from '../context/SiteConfigContext.jsx';

const SOCIAL_ICONS = {
  Instagram: (
    <path d="M12 2.2c3.2 0 3.6 0 4.8.07 1.2.06 1.9.25 2.3.42.6.22 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.36 1.1.42 2.3.07 1.2.07 1.6.07 4.8s0 3.6-.07 4.8c-.06 1.2-.25 1.9-.42 2.3-.22.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1.1.36-2.3.42-1.2.07-1.6.07-4.8.07s-3.6 0-4.8-.07c-1.2-.06-1.9-.25-2.3-.42-.6-.22-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.36-1.1-.42-2.3C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.8c.06-1.2.25-1.9.42-2.3.22-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1.1-.36 2.3-.42C8.4 2.2 8.8 2.2 12 2.2m0 3A6.8 6.8 0 1 0 12 18.8 6.8 6.8 0 0 0 12 5.2m0 2.5a4.3 4.3 0 1 1 0 8.6 4.3 4.3 0 0 1 0-8.6m5.6-3.5a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2" />
  ),
  Website: (
    <>
      <path d="M12 2.2a9.8 9.8 0 1 0 0 19.6 9.8 9.8 0 0 0 0-19.6m0 1.8c1.5 0 3.2 1 4.4 2.5.3.4.6.8.8 1.2H6.8c.2-.4.5-.8.8-1.2 1.2-1.5 2.9-2.5 4.4-2.5M5.4 9.7h13.2c.1.4.2.9.2 1.3s-.1.9-.2 1.3H5.4c-.1-.4-.2-.9-.2-1.3s.1-.9.2-1.3m-.6 4.4h12.4c-.2.4-.5.8-.8 1.2-1.2 1.5-2.9 2.5-4.4 2.5s-3.2-1-4.4-2.5c-.3-.4-.6-.8-.8-1.2m14.4-1.8c.1.4.2.9.2 1.3s-.1.9-.2 1.3h1.6c.1-.4.2-.9.2-1.3s-.1-.9-.2-1.3z" />
    </>
  ),
  LinkedIn: (
    <path d="M20.4 20.4h-3.5v-5.6c0-1.3 0-3-1.9-3-1.9 0-2.2 1.4-2.2 2.9v5.7H9.4V9h3.3v1.6h.1a3.6 3.6 0 0 1 3.2-1.8c3.5 0 4.1 2.3 4.1 5.2v6.4ZM5.3 7.4a2 2 0 1 1 0-4.1 2 2 0 0 1 0 4.1Zm1.7 13H3.5V9h3.5v11.4Zm15-20.4H2C.9 0 0 .9 0 2v20c0 1.1.9 2 2 2h20a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2Z" />
  ),
  YouTube: (
    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.4-1.9.5-3.8.5-5.8s-.1-3.9-.5-5.8ZM9.6 15.6V8.4l6.2 3.6Z" />
  ),
};

const SOCIAL_LINK_CLASS =
  'grid h-10 w-10 place-items-center rounded-full border border-white/10 text-brand-200 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-400 hover:text-accent-400';

function SocialIcon({ label, href }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className={SOCIAL_LINK_CLASS}
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        {SOCIAL_ICONS[label]}
      </svg>
    </a>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  const { address, email, mailtoHref, contactNumber, telHref, whatsappNumber, whatsappHref, instagramUrl, websiteUrl } = useSiteConfig();

  // College links come from the admin panel. A link is only rendered once an
  // admin has set it, so the footer never shows a dead or invented destination.
  const configuredSocials = [
    instagramUrl && { label: 'Instagram', href: instagramUrl },
    websiteUrl && { label: 'Website', href: websiteUrl },
  ].filter(Boolean);

  return (
    <footer className="relative overflow-hidden bg-brand-950 text-brand-200">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-32 left-1/4 h-72 w-72 rounded-full bg-brand-600/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 lg:px-8 md:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Logo variant="dark" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-brand-300/80">
              {SITE.tagline} Explore the events, activities and celebrations that make{' '}
              {SITE.name} a vibrant campus community.
            </p>
            {configuredSocials.length > 0 && (
              <div className="mt-7 flex gap-3">
                {configuredSocials.map((social) => (
                  <SocialIcon key={social.label} label={social.label} href={social.href} />
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {NAV_LINKS.slice(1, 5).map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-brand-300/80 transition-colors duration-200 hover:text-accent-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              {/* Official College Instagram. The exact URL saved by the admin in
                  /admin/settings is used as-is; nothing is hardcoded here, and
                  the link only appears once an admin has set it. */}
              {instagramUrl && (
                <li>
                  <a
                    href={instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-300/80 transition-colors duration-200 hover:text-accent-400"
                  >
                    Instagram
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Explore
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {EVENT_CATEGORIES.map((cat) => (
                <li key={cat.title}>
                  <Link
                    to="/campus-hub"
                    className="text-brand-300/80 transition-colors duration-200 hover:text-accent-400"
                  >
                    {cat.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Official college website gets its own dedicated section, separate
              from Quick Links, so the URL is readable as text instead of only
              appearing as an unlabelled globe icon. Like every other contact
              value it is admin-controlled and renders only once an admin has
              saved it — nothing here is hardcoded. */}
          {websiteUrl && (
            <div className="lg:col-span-2">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
                Official Website
              </h3>
              <ul className="mt-5 space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <Icon name="external" size="sm" className="mt-0.5 shrink-0 text-accent-400" />
                  <a
                    href={websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="break-words text-brand-300/80 transition-colors duration-200 hover:text-accent-400"
                  >
                    {toDisplayUrl(websiteUrl) || websiteUrl}
                  </a>
                </li>
              </ul>
            </div>
          )}

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Contact
            </h3>
            <ul className="mt-5 space-y-4 text-sm">
              {address && (
                <li className="flex items-start gap-3">
                  <Icon name="pin" size="sm" className="mt-0.5 shrink-0 text-accent-400" />
                  <span className="text-brand-300/80">{address}</span>
                </li>
              )}
              {email && mailtoHref && (
                <li className="flex items-center gap-3">
                  <Icon name="atSign" size="sm" className="shrink-0 text-accent-400" />
                  <a
                    href={mailtoHref}
                    className="text-brand-300/80 transition-colors duration-200 hover:text-accent-400"
                  >
                    {email}
                  </a>
                </li>
              )}
              {contactNumber && telHref && (
                <li className="flex items-center gap-3">
                  <Icon name="phone" size="sm" className="shrink-0 text-accent-400" />
                  <a
                    href={telHref}
                    className="text-brand-300/80 transition-colors duration-200 hover:text-accent-400"
                  >
                    {contactNumber}
                  </a>
                </li>
              )}
              {whatsappNumber && whatsappHref && (
                <li className="flex items-center gap-3">
                  <Icon name="megaphone" size="sm" className="shrink-0 text-accent-400" />
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-300/80 transition-colors duration-200 hover:text-accent-400"
                  >
                    {whatsappNumber}
                  </a>
                </li>
              )}
            </ul>

            {/* Developer credit — rightmost footer column (Contact area). */}
            <div className="mt-6 flex flex-col items-start lg:items-end">
              <span
                className="mb-3 block h-px w-12 rounded-full bg-gradient-to-r from-accent-400/60 to-transparent"
                aria-hidden="true"
              />
              <p className="flex items-center gap-2 text-xs font-medium tracking-wide text-brand-200/90">
                <Icon name="code" size="xs" strokeWidth={2} className="shrink-0 text-accent-400" />
                <span>
                  Developed by <span className="font-semibold text-brand-100">M Satheesh</span>
                </span>
              </p>
              <p className="mt-1 pl-[22px] text-xs font-medium tracking-wide text-brand-300/80">
                III Year | CSM Department
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-brand-300/70 sm:flex-row">
          <p>
            © {year} {SITE.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5">
            Made with
            <span className="text-accent-400">♥</span>
            for the KEC campus community
          </p>
        </div>
      </div>
    </footer>
  );
}