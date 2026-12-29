import { studentSupabase, isSupabaseConfigured } from '../lib/supabase.js';
import { normalizeEmail, normalizeHallTicket } from './studentsService.js';

/**
 * Asks the student-login edge function to confirm the Email + Hall Ticket
 * Number pair is on the active roster. On success the function returns a
 * one-time session token hash (no email is sent and no code is required).
 */
async function verifyRoster(email, hallTicket) {
  if (!isSupabaseConfigured || !studentSupabase) {
    return { error: 'Student login is not configured yet.' };
  }

  const { data, error } = await studentSupabase.functions.invoke('student-login', {
    body: { email, hallTicket },
  });

  if (error) {
    // Non-2xx responses carry the JSON body on error.context. Fall back to a
    // generic message so we never surface a raw network error to the student.
    let message = 'Something went wrong. Please try again.';
    try {
      const body = await error.context?.json?.();
      if (body?.error) message = body.error;
    } catch {
      /* keep the generic message */
    }
    return { error: message };
  }

  if (data?.error) return { error: data.error };
  if (!data?.tokenHash) return { error: 'Something went wrong. Please try again.' };

  return { tokenHash: data.tokenHash, error: null };
}

/**
 * Sign a student in: verify the roster, then exchange the minted token hash for
 * a real Supabase session on the student client. No email OTP is sent or
 * required. The student session is stored under its own key, independent of any
 * admin session on the same browser.
 */
export async function loginStudent(email, hallTicket) {
  const normalizedEmail = normalizeEmail(email);
  const normalizedHall = normalizeHallTicket(hallTicket);

  const roster = await verifyRoster(normalizedEmail, normalizedHall);
  if (roster.error) return { error: roster.error };

  const { data, error } = await studentSupabase.auth.verifyOtp({
    type: 'magiclink',
    token_hash: roster.tokenHash,
  });

  if (error || !data?.session) {
    return { error: 'Could not sign you in. Please try again.' };
  }

  return { error: null };
}

/**
 * The caller's own roster row (or null). This is the post-login guard: even if
 * someone obtains a session by other means, no roster row means no site access.
 */
export async function fetchCurrentStudent() {
  if (!isSupabaseConfigured || !studentSupabase) return null;

  const { data, error } = await studentSupabase.rpc('current_student_profile');
  if (error || !data) return null;
  return data;
}

export async function studentLogout() {
  if (isSupabaseConfigured && studentSupabase) {
    await studentSupabase.auth.signOut().catch(() => {});
  }
}
