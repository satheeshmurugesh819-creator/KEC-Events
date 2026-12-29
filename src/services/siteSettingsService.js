import { supabase, isSupabaseConfigured } from '../lib/supabase.js';

/**
 * Admin read/write for public.site_settings.
 *
 * The public contact details (address, college email, contact number, WhatsApp
 * number, college Instagram page and college website) are stored once, in the
 * database. The public website reads them through the `site-config` Edge
 * Function (see siteConfigService.js).
 * RLS permits the anon role to SELECT only; updates require an admin session.
 *
 * This row is the single source of truth — no frontend module hardcodes a
 * contact number, email, address or college link.
 */

function toSettings(row) {
  return {
    address: row?.address ?? null,
    email: row?.email ?? null,
    contactNumber: row?.contact_number ?? null,
    whatsappNumber: row?.whatsapp_number ?? null,
    instagramUrl: row?.instagram_url ?? null,
    websiteUrl: row?.website_url ?? null,
  };
}

export async function fetchSiteSettings() {
  if (!isSupabaseConfigured || !supabase) {
    return { data: null, error: new Error('Supabase is not configured.') };
  }

  const { data, error } = await supabase
    .from('site_settings')
    .select('*')
    .eq('id', true)
    .maybeSingle();

  if (error) return { data: null, error };
  return { data: toSettings(data), error: null };
}

/**
 * Saves every editable field in one request. Blank values are stored as NULL so
 * the corresponding link is simply not rendered on the public site.
 */
export async function updateSiteSettings({
  address,
  email,
  contactNumber,
  whatsappNumber,
  instagramUrl,
  websiteUrl,
}) {
  if (!isSupabaseConfigured || !supabase) {
    return { data: null, error: new Error('Supabase is not configured.') };
  }

  const clean = (value) => {
    const trimmed = (value ?? '').trim();
    return trimmed || null;
  };

  // The row is a singleton created by the migration, so update it in place.
  const { data, error } = await supabase
    .from('site_settings')
    .update({
      address: clean(address),
      email: clean(email),
      contact_number: clean(contactNumber),
      whatsapp_number: clean(whatsappNumber),
      instagram_url: clean(instagramUrl),
      website_url: clean(websiteUrl),
    })
    .eq('id', true)
    .select()
    .maybeSingle();

  if (error) return { data: null, error };
  return { data: toSettings(data), error: null };
}
