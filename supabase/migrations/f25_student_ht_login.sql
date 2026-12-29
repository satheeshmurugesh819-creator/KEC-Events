-- =============================================================================
-- Feature 25 — Hall-Ticket-only student login
--
-- Students now sign in with ONLY their Hall Ticket Number. The roster
-- (public.students) is unchanged in shape: an admin still adds a student by
-- name + hall ticket. The `email` column is retained as the INTERNAL Supabase
-- Auth identity for that student; the login edge function derives/uses it
-- server-side and it is never shown to or asked of the student.
--
-- Because a hall ticket number alone is not a secret credential, the login
-- edge function is rate-limited per hall ticket AND per client IP. This
-- migration extends public.student_login_attempts to record the hall ticket
-- that was attempted (email is no longer supplied by the caller, so it becomes
-- nullable).
--
-- Idempotent & non-destructive. Run this file in the Supabase SQL Editor, or it
-- is applied automatically by the app tooling.
-- =============================================================================

-- Record which hall ticket was attempted (login no longer carries an email).
alter table public.student_login_attempts
  add column if not exists hall_ticket_no text;

-- The caller never sends an email any more; keep the column for audit/back-compat
-- but allow it to be empty.
alter table public.student_login_attempts
  alter column email drop not null;

-- Rate-limit lookups by hall ticket and by IP.
create index if not exists idx_student_login_attempts_ht_created
  on public.student_login_attempts (hall_ticket_no, created_at desc);
create index if not exists idx_student_login_attempts_ip_created
  on public.student_login_attempts (ip, created_at desc);

-- No policies are added: student_login_attempts remains service-role only.
