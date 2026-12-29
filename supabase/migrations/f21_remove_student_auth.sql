-- =============================================================================
-- Feature 21 — Remove public student login / registration
--
-- The public College Events portal is now fully open (no student sign-in).
-- The Admin Panel keeps its own Supabase Auth login, which relies on the
-- public.profiles table and the public.is_admin() gate — those are preserved.
--
-- This migration removes the student-only backend pieces that are no longer
-- used:  the login_logs tracking table, its RPCs, the profile registration /
-- login-tracking columns, and the registration-field sync trigger.
--
-- Idempotent & non-destructive to content and admin data. Run this file in the
-- Supabase SQL Editor on any database that previously had student auth enabled.
-- =============================================================================

-- 1. Login tracking: drop statistics + tracking RPCs
drop function if exists public.get_total_users_logged_in();
drop function if exists public.get_user_login_statistics();
drop function if exists public.record_user_login(uuid, text, text, text);
drop function if exists public.count_registered_users();

-- 2. Drop the login_logs table (student-only tracking)
drop table if exists public.login_logs;

-- 3. Drop the registration-field sync trigger + helper
drop trigger if exists trg_profiles_sync_reg_fields on public.profiles;
drop function if exists public.sync_profile_reg_fields();

-- 4. Drop student-only columns from profiles (admin row uses none of these)
drop index if exists public.idx_profiles_roll_number;
drop index if exists public.idx_profiles_registration_number;
drop index if exists public.idx_profiles_reg_number_unique;
drop index if exists public.idx_profiles_roll_number_unique;

alter table public.profiles
  drop column if exists roll_number,
  drop column if exists registration_number,
  drop column if exists last_login_at,
  drop column if exists login_count;

-- 5. Students could previously insert their own profile row; that path is gone.
drop policy if exists "Users insert own profile" on public.profiles;

-- 6. Re-point the auto-profile trigger at the simplified profiles schema.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_name text;
begin
  v_name := coalesce(
    nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''),
    nullif(trim(new.raw_user_meta_data ->> 'name'), ''),
    ''
  );

  insert into public.profiles (id, full_name, role, created_at, updated_at)
  values (new.id, v_name, 'user', now(), now())
  on conflict (id) do update
  set full_name = case when excluded.full_name <> '' then excluded.full_name else profiles.full_name end,
      updated_at = now();
  return new;
end;
$$;
