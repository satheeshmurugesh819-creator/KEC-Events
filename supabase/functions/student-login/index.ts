/**
 * student-login — the student sign-in flow (Hall Ticket Number only).
 *
 * A student supplies ONLY their Hall Ticket Number. This function looks the
 * number up on the admin-managed public.students roster (an active row), then
 * mints a one-time session token with admin.generateLink() and returns its hash.
 * The client exchanges that hash for a real session via
 * supabase.auth.verifyOtp({ type: 'magiclink', token_hash }). NO email is sent
 * and no code is required.
 *
 * The student never sees or supplies an email. Each roster row carries an
 * internal `email` column that is used purely as the Supabase Auth identity for
 * that student; if a row has none, a deterministic address derived from the hall
 * ticket is used server-side.
 *
 * Deploy WITHOUT JWT verification — it is called by unauthenticated visitors:
 *   supabase functions deploy student-login --no-verify-jwt
 *
 * SECURITY:
 *   * Only the service role can read the roster, so the raw roster is never
 *     exposed to the browser.
 *   * Because a hall ticket number is not a secret credential, this endpoint is
 *     rate-limited per hall ticket AND per client IP via
 *     public.student_login_attempts, which is service-role only.
 *   * Input is restricted to alphanumeric hall tickets so it cannot be abused as
 *     a wildcard/pattern lookup.
 */

import { createClient } from 'npm:@supabase/supabase-js@2';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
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

const HT_RATE_LIMIT_MAX = 10;
const IP_RATE_LIMIT_MAX = 40;
const RATE_LIMIT_WINDOW_MINUTES = 15;
const HT_PATTERN = /^[A-Z0-9]{3,32}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FALLBACK_EMAIL_DOMAIN = 'students.kec.local';

/** Hall ticket numbers are stored/compared uppercase with no spaces. */
function cleanHallTicket(value) {
  return typeof value === 'string' ? value.trim().toUpperCase().replace(/\s+/g, '') : '';
}

function cleanEmail(value) {
  return typeof value === 'string' ? value.trim().toLowerCase() : '';
}

/** Deterministic internal Auth email for a roster row that has no email. */
function emailFor(hallTicket, storedEmail) {
  const stored = typeof storedEmail === 'string' ? storedEmail.trim().toLowerCase() : '';
  if (stored) return stored;
  return `${hallTicket.toLowerCase()}@${FALLBACK_EMAIL_DOMAIN}`;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: CORS_HEADERS });
  }

  if (req.method !== 'POST') {
    return json({ error: 'Method not allowed' }, 405);
  }

  const url = Deno.env.get('SUPABASE_URL');
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!url || !serviceKey) {
    return json({ error: 'Student login is not configured.' }, 500);
  }

  let payload;
  try {
    payload = await req.json();
  } catch {
    return json({ error: 'Invalid request.' }, 400);
  }

  const hallTicket = cleanHallTicket(
    payload?.hallTicket ?? payload?.hall_ticket_no ?? payload?.ht,
  );
  const enteredEmail = cleanEmail(payload?.email);

  if (!enteredEmail || !hallTicket) {
    return json({ error: 'Please enter your email and hall ticket number.' }, 400);
  }

  if (!EMAIL_REGEX.test(enteredEmail)) {
    return json({ error: 'Please enter a valid email address.' }, 400);
  }

  if (!HT_PATTERN.test(hallTicket)) {
    return json({ error: 'Please enter a valid hall ticket number.' }, 400);
  }

  const admin = createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || null;
  const since = new Date(Date.now() - RATE_LIMIT_WINDOW_MINUTES * 60 * 1000).toISOString();

  // --- Rate limiting: per hall ticket ----------------------------------------
  const { count: htCount } = await admin
    .from('student_login_attempts')
    .select('id', { count: 'exact', head: true })
    .eq('hall_ticket_no', hallTicket)
    .gte('created_at', since);

  if (typeof htCount === 'number' && htCount >= HT_RATE_LIMIT_MAX) {
    return json(
      { error: 'Too many attempts. Please wait a few minutes and try again.' },
      429,
    );
  }

  // --- Rate limiting: per client IP ------------------------------------------
  if (ip) {
    const { count: ipCount } = await admin
      .from('student_login_attempts')
      .select('id', { count: 'exact', head: true })
      .eq('ip', ip)
      .gte('created_at', since);

    if (typeof ipCount === 'number' && ipCount >= IP_RATE_LIMIT_MAX) {
      return json(
        { error: 'Too many attempts. Please wait a few minutes and try again.' },
        429,
      );
    }
  }

  // Record the attempt before doing any work (best-effort).
  await admin.from('student_login_attempts').insert({ hall_ticket_no: hallTicket, ip });

  // --- Roster check (email + hall ticket) ------------------------------------
  const { data: student, error: lookupError } = await admin
    .from('students')
    .select('id, email, full_name, hall_ticket_no')
    .ilike('hall_ticket_no', hallTicket)
    .ilike('email', enteredEmail)
    .eq('is_active', true)
    .maybeSingle();

  if (lookupError) {
    return json({ error: 'Something went wrong. Please try again.' }, 500);
  }

  if (!student) {
    return json(
      { error: 'Invalid email or hall ticket number. Please contact the college office.' },
      401,
    );
  }

  const email = emailFor(hallTicket, student.email);

  // --- Ensure a Supabase Auth user exists for this student --------------------
  const { error: createError } = await admin.auth.admin.createUser({
    email,
    email_confirm: true,
    user_metadata: {
      full_name: student.full_name || '',
      hall_ticket_no: student.hall_ticket_no || hallTicket,
    },
  });

  // "User already registered" is success for our purposes. Anything else is a
  // real failure, but we keep the message generic.
  if (createError && !/already|registered|exists/i.test(createError.message || '')) {
    return json({ error: 'Something went wrong. Please try again.' }, 500);
  }

  // --- Mint a one-time session token (no email is sent) ----------------------
  const { data: linkData, error: linkError } = await admin.auth.admin.generateLink({
    type: 'magiclink',
    email,
  });

  const tokenHash = linkData?.properties?.hashed_token;
  if (linkError || !tokenHash) {
    return json({ error: 'Something went wrong. Please try again.' }, 500);
  }

  return json({ ok: true, tokenHash });
});
