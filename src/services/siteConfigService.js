/**
 * Public college contact details, served by the `site-config` Supabase Edge Function.
 *
 * These values live in exactly ONE place — the backend, in the single row of
 * public.site_settings, editable by an admin at /admin/settings.
 *
 * The public site reads them through the `site-config` Edge Function so no
 * database table is exposed to anonymous visitors beyond those public values.
 * This module is the only place the frontend reads them from. Components must
 * never hardcode a phone number or a college link; they consume `useSiteConfig()`.
 */

import { supabase, isSupabaseConfigured } from '../lib/supabase.js';

const FUNCTION_NAME = 'site-config';

const EMPTY = {
  address: null,
  email: null,
  contactNumber: null,
  whatsappNumber: null,
  instagramUrl: null,
  websiteUrl: null,
};

function clean(value) {
  return typeof value === 'string' && value.trim() ? value.trim() : null;
}

/**
 * @returns {Promise<{ data: { address: string|null, email: string|null, contactNumber: string|null, whatsappNumber: string|null, instagramUrl: string|null, websiteUrl: string|null }, error: Error|null }>}
 */
export async function fetchSiteConfig() {
  if (!isSupabaseConfigured || !supabase) {
    return { data: EMPTY, error: null };
  }

  // `method: 'GET'` is required. The function rejects anything but GET with a
  // 405, and supabase-js defaults to POST when no method is passed, which would
  // make every contact value resolve to EMPTY and render nothing on the site.
  const { data, error } = await supabase.functions.invoke(FUNCTION_NAME, { method: 'GET' });

  if (error) return { data: EMPTY, error };

  return {
    data: {
      address: clean(data?.address),
      email: clean(data?.email),
      contactNumber: clean(data?.contactNumber),
      whatsappNumber: clean(data?.whatsappNumber),
      instagramUrl: clean(data?.instagramUrl),
      websiteUrl: clean(data?.websiteUrl),
    },
    error: null,
  };
}
