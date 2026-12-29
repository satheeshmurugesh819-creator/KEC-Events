import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { fetchSiteConfig } from '../services/siteConfigService.js';

const SiteConfigContext = createContext(null);

/** Strips formatting so `+91 98765 43210` -> `+919876543210`. */
export function toDialable(number) {
  if (!number) return null;
  const trimmed = String(number).trim();
  if (!trimmed) return null;
  const hasPlus = trimmed.startsWith('+');
  const digits = trimmed.replace(/\D/g, '');
  if (!digits) return null;
  return hasPlus ? `+${digits}` : digits;
}

/** `tel:` href for a phone link. */
export function toTelHref(number) {
  const dialable = toDialable(number);
  return dialable ? `tel:${dialable}` : null;
}

/** `wa.me` href for a WhatsApp link. */
export function toWhatsAppHref(number, message = 'I would like to know more about your events.') {
  const dialable = toDialable(number);
  if (!dialable) return null;
  return `https://wa.me/${dialable.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
}

/**
 * `mailto:` href for the college email address.
 *
 * Strips any accidental whitespace so the address typed in the admin panel can
 * never produce a broken mailto: link. The address itself is admin-controlled
 * and is never hardcoded here.
 */
export function toMailtoHref(email) {
  if (!email) return null;
  const cleaned = String(email).trim().replace(/\s+/g, '');
  if (!cleaned) return null;
  // Require something@something.tld so a typo can never be stored as a live link.
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) return null;
  return `mailto:${cleaned}`;
}

/**
 * Normalises a link typed by an admin into an absolute URL.
 *
 * These render as external links, so a bare `kec.ac.in` would otherwise resolve
 * relative to this site and 404. Rejects anything that is not http(s) so a
 * typo like `javascript:...` can never be stored and rendered as a live href.
 */
export function toAbsoluteUrl(value) {
  if (!value) return null;
  const trimmed = String(value).trim();
  if (!trimmed) return null;

  const withScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;

  try {
    const parsed = new URL(withScheme);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;
    if (!parsed.hostname.includes('.')) return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

/** Shortens a URL for display, e.g. `https://www.instagram.com/kec` -> `instagram.com/kec`. */
export function toDisplayUrl(value) {
  const absolute = toAbsoluteUrl(value);
  if (!absolute) return null;
  try {
    const parsed = new URL(absolute);
    const path = parsed.pathname.replace(/\/+$/, '');
    return `${parsed.hostname.replace(/^www\./, '')}${path}`;
  } catch {
    return null;
  }
}

export function SiteConfigProvider({ children }) {
  const [config, setConfig] = useState({
    address: null,
    email: null,
    contactNumber: null,
    whatsappNumber: null,
    instagramUrl: null,
    websiteUrl: null,
  });

  useEffect(() => {
    let active = true;
    fetchSiteConfig().then(({ data }) => {
      if (!active) return;
      setConfig(data);
    });
    return () => {
      active = false;
    };
  }, []);

  const value = useMemo(
    () => ({
      address: config.address,
      email: config.email,
      mailtoHref: toMailtoHref(config.email),
      contactNumber: config.contactNumber,
      telHref: toTelHref(config.contactNumber),
      // The WhatsApp number is its own admin-controlled field, so it is read
      // from whatsapp_number rather than reusing the contact number.
      whatsappNumber: config.whatsappNumber,
      whatsappHref: toWhatsAppHref(config.whatsappNumber),
      instagramUrl: toAbsoluteUrl(config.instagramUrl),
      websiteUrl: toAbsoluteUrl(config.websiteUrl),
    }),
    [config],
  );

  return <SiteConfigContext.Provider value={value}>{children}</SiteConfigContext.Provider>;
}

export function useSiteConfig() {
  const ctx = useContext(SiteConfigContext);
  if (!ctx) {
    throw new Error('useSiteConfig must be used within a SiteConfigProvider.');
  }
  return ctx;
}
