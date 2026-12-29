-- =============================================================================
-- Feature 22 — Admin-controlled student login
--
-- The public College Events portal is now gated behind a student login. There is
-- NO public registration: an admin maintains the roster in public.students, and
-- a student signs in with only their Email + Hall Ticket Number, then confirms a
-- one-time code (OTP) sent by Supabase Auth before the site unlocks.
--
-- Authorization is ENFORCED in the database:
--   * public.students is readable/writable ONLY by admins (is_admin()). Students
--     never read the raw roster — the login edge function checks it with the
--     service role, and the RPCs below expose only the caller's own row.
--   * public.student_login_attempts backs edge-function rate limiting and has no
--     client policies at all (service role only).
--
-- Idempotent & non-destructive. Run this file in the Supabase SQL Editor.
-- =============================================================================

create extension if not exists "pgcrypto";

-- =============================================================================
-- 1. STUDENTS (admin-managed roster)
-- =============================================================================
create table if not exists public.students (
  id             uuid primary key default gen_random_uuid(),
  full_name      text not null default '',
  email          text not null,
  hall_ticket_no text not null,
  department     text,
  year           text,
  phone          text,
  is_active      boolean not null default true,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

-- Case-insensitive uniqueness: emails are compared/served lowercased and hall
-- ticket numbers uppercased, so "ABC@x.com"/"abc@x.com" cannot both exist.
create unique index if not exists idx_students_email_unique
  on public.students (lower(email));
create unique index if not exists idx_students_hall_ticket_unique
  on public.students (upper(hall_ticket_no));

create index if not exists idx_students_active on public.students (is_active);

drop trigger if exists trg_students_updated_at on public.students;
create trigger trg_students_updated_at before update on public.students
  for each row execute function public.set_updated_at();

alter table public.students enable row level security;

-- Admin-only access. No anon/student SELECT policy exists on purpose.
drop policy if exists "Admins read students" on public.students;
drop policy if exists "Admins insert students" on public.students;
drop policy if exists "Admins update students" on public.students;
drop policy if exists "Admins delete students" on public.students;

create policy "Admins read students" on public.students
  for select to authenticated using (public.is_admin());
create policy "Admins insert students" on public.students
  for insert to authenticated with check (public.is_admin());
create policy "Admins update students" on public.students
  for update to authenticated using (public.is_admin())
  with check (public.is_admin());
create policy "Admins delete students" on public.students
  for delete to authenticated using (public.is_admin());

-- =============================================================================
-- 2. STUDENT LOGIN ATTEMPTS (edge-function rate limiting; service role only)
-- =============================================================================
create table if not exists public.student_login_attempts (
  id         bigint generated always as identity primary key,
  email      text not null,
  ip         text,
  created_at timestamptz not null default now()
);

create index if not exists idx_student_login_attempts_email_created
  on public.student_login_attempts (email, created_at desc);

alter table public.student_login_attempts enable row level security;
-- Intentionally no policies: only the service role (edge function) may touch it.

-- =============================================================================
-- 3. CALLER-SCOPED RPCs (never expose the whole roster)
-- =============================================================================

-- True when the signed-in auth user's email matches an active roster row.
create or replace function public.is_active_student()
returns boolean
language sql
stable
security definer
set search_path = public, auth
as $$
  select exists (
    select 1
    from public.students s
    where s.is_active = true
      and lower(s.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

-- Returns the caller's own roster row (or null). Used by the client to greet the
-- student and to confirm access after OTP verification.
create or replace function public.current_student_profile()
returns jsonb
language sql
stable
security definer
set search_path = public, auth
as $$
  select to_jsonb(s)
  from (
    select full_name, email, hall_ticket_no, department, year
    from public.students
    where is_active = true
      and lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
    limit 1
  ) s;
$$;

revoke all on function public.is_active_student() from public;
revoke all on function public.is_active_student() from anon;
grant execute on function public.is_active_student() to authenticated;

revoke all on function public.current_student_profile() from public;
revoke all on function public.current_student_profile() from anon;
grant execute on function public.current_student_profile() to authenticated;
