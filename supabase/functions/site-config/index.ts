/**
 * site-config — serves the public college contact details to the site.
 *
 * SOURCE OF TRUTH: the single row in public.site_settings, edited by an admin
 * at /admin/settings. site.config.ts is only a fallback used when the database
 * is unreachable, so the site never renders empty details.
 *
 * SECURITY: returns only the six public strings the site already displays —
 * the contact number, the WhatsApp number, the address, the college email, the
 * college website and the college Instagram page. It never returns any other
 * setting, environment variable, database credential or secret. The only
 * credential used is the built-in anon key, and RLS on public.site_settings
 * allows the anon role to SELECT only — never write.
 */

import {
  CONTACT_NUMBER as FALLBACK_CONTACT_NUMBER,
  WHATSAPP_NUMBER as FALLBACK_WHATSAPP_NUMBER,
  INSTAGRAM_URL as FALLBACK_INSTAGRAM_URL,
  WEBSITE_URL as FALLBACK_WEBSITE_URL,
} from './site.config.ts';
import { createClient } from 'npm:@supabase/supabase-js@2';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
};

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...CORS_HEADERS,
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
    },
  });
}

/** Returns a trimmed non-empty string, or null. */
function clean(value) {
  return typeof value === 'string' && value.trim() ? value.trim() : null;
}

async function readSettings() {
  const url = Deno.env.get('SUPABASE_URL');
  const anonKey = Deno.env.get('SUPABASE_ANON_KEY');
  if (!url || !anonKey) return {};

  const client = createClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { data, error } = await client
    .from('site_settings')
    .select('contact_number, whatsapp_number, address, email, instagram_url, website_url')
    .eq('id', true)
    .maybeSingle();

  if (error) return {};

  return {
    contactNumber: clean(data?.contact_number),
    whatsappNumber: clean(data?.whatsapp_number),
    address: clean(data?.address),
    email: clean(data?.email),
    instagramUrl: clean(data?.instagram_url),
    websiteUrl: clean(data?.website_url),
  };
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: CORS_HEADERS });
  }

  if (req.method !== 'GET') {
    return json({ error: 'Method not allowed' }, 405);
  }

  const fromDatabase = await readSettings();

  // Database value wins; the config constant is only an offline fallback.
  // `pick` distinguishes "database had no value" from "database was
  // unreachable", so a deliberately cleared field is not silently repopulated.
  const dbReachable = Object.keys(fromDatabase).length > 0;
  const pick = (dbValue, fallback) => dbValue ?? (dbReachable ? null : clean(fallback));

  return json({
    contactNumber: pick(fromDatabase.contactNumber, FALLBACK_CONTACT_NUMBER),
    whatsappNumber: pick(fromDatabase.whatsappNumber, FALLBACK_WHATSAPP_NUMBER),
    address: pick(fromDatabase.address, null),
    email: pick(fromDatabase.email, null),
    instagramUrl: pick(fromDatabase.instagramUrl, FALLBACK_INSTAGRAM_URL),
    websiteUrl: pick(fromDatabase.websiteUrl, FALLBACK_WEBSITE_URL),
  });
});
