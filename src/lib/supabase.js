import { createClient } from '@supabase/supabase-js';

const getEnv = (key) => {
  if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env[key]) {
    return import.meta.env[key];
  }
  if (typeof process !== 'undefined' && process.env && process.env[key]) {
    return process.env[key];
  }
  return '';
};

const supabaseUrl = getEnv('VITE_SUPABASE_URL');
const supabaseAnonKey = getEnv('VITE_SUPABASE_ANON_KEY');

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

/**
 * Auth options shared by every client.
 *
 * These are the supabase-js defaults, stated explicitly so the intent is clear:
 * the session is written to localStorage and the access token is refreshed in
 * the background. A signed-in user therefore stays signed in across page
 * refreshes, tab/browser restarts and later visits — until they explicitly sign
 * out or the refresh token itself is rejected.
 */
function persistentAuth() {
  return {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  };
}

/** The project ref supabase-js uses to build its default storage key: `sb-<ref>-auth-token`. */
function projectRef(url) {
  try {
    return new URL(url).hostname.split('.')[0];
  } catch {
    return 'kec-events';
  }
}

const storageKeyPrefix = `sb-${projectRef(supabaseUrl)}`;

/**
 * Primary client. Carries the staff/admin session and powers every content
 * read and write. Public content is readable by the `anon` role and contact
 * messages are publicly insertable, so this client works with or without a
 * session; admin-only reads/writes require the admin session it also holds.
 *
 * It deliberately keeps supabase-js's default storage key so existing staff
 * sessions are not invalidated by this change.
 */
export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, { auth: persistentAuth() })
  : null;

/**
 * Student client. A SEPARATE session store, under its own storage key, so a
 * student session and an admin session can live on the same browser without
 * one signing the other out. Only student authentication uses this client —
 * the public site needs no privileged session because all content is publicly
 * readable.
 */
export const studentSupabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        ...persistentAuth(),
        storageKey: `${storageKeyPrefix}-student-auth-token`,
      },
    })
  : null;
