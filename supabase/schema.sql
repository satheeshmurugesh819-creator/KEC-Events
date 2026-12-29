-- =============================================================================
-- Kuppam Engineering College (KEC) College Events — Supabase Schema
-- Database: public website data (Features 1–11) + public contact enquiries
-- Run this file in the Supabase SQL Editor.
--
-- Tables: clubs, events, announcements, results, gallery_albums,
--         gallery_photos, contacts
-- Relationships, indexes and Row Level Security (RLS) included.
-- =============================================================================

create extension if not exists "pgcrypto";

-- -----------------------------------------------------------------------------
-- updated_at trigger helper
-- -----------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = public
as $$
begin
  -- Guarded: a mismatch between a trigger and its table's columns would
  -- otherwise break every write on that table.
  if tg_op = 'UPDATE' and to_jsonb(new) ? 'updated_at' then
    new.updated_at := now();
  end if;
  return new;
end;
$$;

-- =============================================================================
-- 1. CLUBS
-- =============================================================================
create table if not exists public.clubs (
  id                 text primary key,
  name               text not null,
  slug               text,
  category           text not null,
  image              text,
  short_description  text,
  description        text,
  mission            text,
  activities         jsonb not null default '[]'::jsonb,
  coordinator        text,
  department         text,
  contact            text,
  email              text,
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now()
);

create index if not exists idx_clubs_category on public.clubs (category);
create index if not exists idx_clubs_slug on public.clubs (slug);

alter table public.clubs enable row level security;
-- RLS policies for all content tables are created together in section 8.

-- =============================================================================
-- 2. EVENTS
-- =============================================================================
create table if not exists public.events (
  id           text primary key,
  title        text not null,
  slug         text,
  category     text not null,
  image        text,
  date         text,
  date_iso     text,
  time         text,
  venue        text,
  description  text,
  status       text,
  organizer    text,
  coordinator  text,
  contact      text,
  email        text,
  schedule     jsonb not null default '[]'::jsonb,
  eligibility  jsonb not null default '[]'::jsonb,
  rules        jsonb not null default '[]'::jsonb,
  notice       text,
  official_link text,
  club_id      text references public.clubs(id) on delete set null,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create index if not exists idx_events_category on public.events (category);
create index if not exists idx_events_date on public.events (date_iso);
create index if not exists idx_events_status on public.events (status);
create index if not exists idx_events_slug on public.events (slug);
create index if not exists idx_events_club on public.events (club_id);

alter table public.events enable row level security;

-- =============================================================================
-- 3. ANNOUNCEMENTS
-- =============================================================================
create table if not exists public.announcements (
  id               text primary key,
  title            text not null,
  slug             text,
  category         text not null,
  description      text,
  full_description text,
  published_date   text,
  updated_date     text,
  department       text,
  organizer        text,
  important        boolean not null default false,
  featured         boolean not null default false,
  event_id         text references public.events(id) on delete set null,
  club_id          text references public.clubs(id) on delete set null,
  official_link    text,
  -- Feature 23 (announcements enhancement). Nullable / defaulted so rows that
  -- predate the new fields keep working; is_published defaults to true.
  applicable_year     text,
  applicable_semester text,
  priority         text not null default 'Normal',
  is_published     boolean not null default true,
  expiry_date      date,
  document_url     text,
  -- Feature 24 (category-specific dates). All nullable so legacy rows are
  -- unaffected; only the relevant category's fields are shown/edited in admin.
  holiday_start_date       date,
  holiday_end_date         date,
  college_reopening_date   date,
  exam_name                text,
  exam_start_date          date,
  exam_end_date            date,
  hall_ticket_release_date date,
  results_expected_date    date,
  exam_instructions        text,
  circular_issue_date      date,
  effective_from_date      date,
  submission_deadline      date,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now(),
  constraint announcements_year_check
    check (applicable_year is null or applicable_year in
      ('1st Year', '2nd Year', '3rd Year', '4th Year', 'All Years')),
  constraint announcements_semester_check
    check (applicable_semester is null or applicable_semester in
      ('Semester 1', 'Semester 2', 'All Semesters', 'Not Applicable')),
  constraint announcements_priority_check
    check (priority in ('Normal', 'Important', 'Urgent')),
  constraint announcements_year_semester_check
    check (not (applicable_year = '4th Year' and applicable_semester = 'Semester 2')),
  constraint announcements_holiday_dates_check
    check (holiday_start_date is null or holiday_end_date is null
           or holiday_end_date >= holiday_start_date),
  constraint announcements_holiday_reopening_check
    check (college_reopening_date is null or holiday_end_date is null
           or college_reopening_date >= holiday_end_date),
  constraint announcements_exam_dates_check
    check (exam_start_date is null or exam_end_date is null
           or exam_end_date >= exam_start_date)
);

create index if not exists idx_announcements_category on public.announcements (category);
create index if not exists idx_announcements_published on public.announcements (published_date);
create index if not exists idx_announcements_important on public.announcements (important);
create index if not exists idx_announcements_featured on public.announcements (featured);
create index if not exists idx_announcements_created_at on public.announcements (created_at);
create index if not exists idx_announcements_is_published on public.announcements (is_published);
create index if not exists idx_announcements_year on public.announcements (applicable_year);
create index if not exists idx_announcements_semester on public.announcements (applicable_semester);
create index if not exists idx_announcements_priority on public.announcements (priority);
create index if not exists idx_announcements_expiry on public.announcements (expiry_date);

alter table public.announcements enable row level security;

-- =============================================================================
-- 4. RESULTS
-- =============================================================================
create table if not exists public.results (
  id                text primary key,
  event_id          text references public.events(id) on delete set null,
  event_name        text not null,
  category          text not null,
  date              text,
  venue             text,
  winner            text,
  winner_image      text,
  winner_department text,
  winner_year       text,
  runner_up         text,
  runner_up_image   text,
  third_place       text,
  third_place_image text,
  special_awards    jsonb not null default '[]'::jsonb,
  prize             text,
  description       text,
  organizer         text,
  club_id           text references public.clubs(id) on delete set null,
  featured          boolean not null default false,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

create index if not exists idx_results_category on public.results (category);
create index if not exists idx_results_date on public.results (date);
create index if not exists idx_results_event_id on public.results (event_id);
create index if not exists idx_results_club_id on public.results (club_id);

alter table public.results enable row level security;

-- =============================================================================
-- 5. GALLERY ALBUMS
-- =============================================================================
create table if not exists public.gallery_albums (
  id          text primary key,
  event_id    text references public.events(id) on delete set null,
  event_name  text not null,
  category    text not null,
  date        text,
  venue       text,
  description text,
  image       text,
  club_id     text references public.clubs(id) on delete set null,
  featured    boolean not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index if not exists idx_gallery_albums_category on public.gallery_albums (category);
create index if not exists idx_gallery_albums_date on public.gallery_albums (date);
create index if not exists idx_gallery_albums_event_id on public.gallery_albums (event_id);
create index if not exists idx_gallery_albums_featured on public.gallery_albums (featured);

alter table public.gallery_albums enable row level security;

-- =============================================================================
-- 6. GALLERY PHOTOS
-- =============================================================================
create table if not exists public.gallery_photos (
  id          text primary key,
  album_id    text references public.gallery_albums(id) on delete cascade,
  event_id    text references public.events(id) on delete set null,
  event_name  text not null,
  category    text not null,
  date        text,
  venue       text,
  image       text,
  thumbnail   text,
  caption     text,
  club_id     text references public.clubs(id) on delete set null,
  featured    boolean not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index if not exists idx_gallery_photos_category on public.gallery_photos (category);
create index if not exists idx_gallery_photos_date on public.gallery_photos (date);
create index if not exists idx_gallery_photos_event_id on public.gallery_photos (event_id);
create index if not exists idx_gallery_photos_album_id on public.gallery_photos (album_id);
create index if not exists idx_gallery_photos_featured on public.gallery_photos (featured);

alter table public.gallery_photos enable row level security;

-- =============================================================================
-- 7. CONTACTS (public contact form enquiries — INSERT only for the public)
-- =============================================================================
create table if not exists public.contacts (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  email      text not null,
  subject    text not null,
  reason     text,
  message    text not null,
  status     text not null default 'unread' check (status in ('unread', 'read')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.contacts add column if not exists status text not null default 'unread';
-- Required by trg_contacts_updated_at below; without it every UPDATE on a
-- contact (e.g. marking it read) fails with 42703.
alter table public.contacts add column if not exists updated_at timestamptz not null default now();

create index if not exists idx_contacts_created_at on public.contacts (created_at desc);
create index if not exists idx_contacts_status on public.contacts (status);

alter table public.contacts enable row level security;
-- Public SELECT / UPDATE / DELETE deliberately denied (no SELECT policy created for the public).
-- The insert + admin policies are created in section 8.

-- =============================================================================
-- 8. CAMPUS UPDATES (Feature 15)
-- =============================================================================
create table if not exists public.campus_updates (
  id                  text primary key,
  title               text not null,
  slug                text,
  short_description   text,
  description         text,
  date                text,
  category            text not null default 'General',
  image_url           text,
  guest_name          text,
  guest_designation   text,
  guest_organization  text,
  guest_image_url     text,
  is_published        boolean not null default true,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

create index if not exists idx_campus_updates_category on public.campus_updates (category);
create index if not exists idx_campus_updates_date on public.campus_updates (date);
create index if not exists idx_campus_updates_published on public.campus_updates (is_published);
create index if not exists idx_campus_updates_created_at on public.campus_updates (created_at desc);

alter table public.campus_updates enable row level security;

-- -----------------------------------------------------------------------------
-- updated_at triggers (used by the future Feature 12 admin panel)
-- -----------------------------------------------------------------------------
drop trigger if exists trg_clubs_updated_at on public.clubs;
drop trigger if exists trg_events_updated_at on public.events;
drop trigger if exists trg_announcements_updated_at on public.announcements;
drop trigger if exists trg_results_updated_at on public.results;
drop trigger if exists trg_gallery_albums_updated_at on public.gallery_albums;
drop trigger if exists trg_gallery_photos_updated_at on public.gallery_photos;
drop trigger if exists trg_contacts_updated_at on public.contacts;
drop trigger if exists trg_campus_updates_updated_at on public.campus_updates;

create trigger trg_clubs_updated_at before update on public.clubs
  for each row execute function public.set_updated_at();
create trigger trg_events_updated_at before update on public.events
  for each row execute function public.set_updated_at();
create trigger trg_announcements_updated_at before update on public.announcements
  for each row execute function public.set_updated_at();
create trigger trg_results_updated_at before update on public.results
  for each row execute function public.set_updated_at();
create trigger trg_gallery_albums_updated_at before update on public.gallery_albums
  for each row execute function public.set_updated_at();
create trigger trg_gallery_photos_updated_at before update on public.gallery_photos
  for each row execute function public.set_updated_at();
create trigger trg_contacts_updated_at before update on public.contacts
  for each row execute function public.set_updated_at();
create trigger trg_campus_updates_updated_at before update on public.campus_updates
  for each row execute function public.set_updated_at();

-- =============================================================================
-- 8. ADMIN AUTHORIZATION (Feature 12)
--    Only users with a profile row where role = 'admin' can manage content.
--    Authorization is ENFORCED by Row Level Security — never only on the client.
-- =============================================================================

-- is_admin() can read profiles regardless of RLS via SECURITY DEFINER.
-- This is the single authorization gate used by every admin policy.
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles where id = auth.uid() and role = 'admin'
  );
$$;

revoke all on function public.is_admin() from public;
revoke all on function public.is_admin() from anon;
grant execute on function public.is_admin() to authenticated;

-- NOTE: student/public user auth was removed. The profiles table now only
-- backs the Admin Panel's authorization gate (role = 'admin').

create table if not exists public.profiles (
  id                  uuid primary key references auth.users(id) on delete cascade,
  full_name           text not null default '',
  role                text not null default 'user' check (role in ('user', 'admin')),
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

create index if not exists idx_profiles_role on public.profiles (role);

-- Auto-create a profile (role 'user') whenever a new auth user signs up.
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

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Keep updated_at in sync (helper is defined elsewhere in this file).
drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at before update on public.profiles
  for each row execute function public.set_updated_at();

-- Trigger/helper functions are never callable directly over PostgREST RPC.
revoke all on function public.handle_new_user() from public;
revoke all on function public.handle_new_user() from anon;
revoke all on function public.handle_new_user() from authenticated;
revoke all on function public.set_updated_at() from public;
revoke all on function public.set_updated_at() from anon;
revoke all on function public.set_updated_at() from authenticated;

alter table public.profiles enable row level security;
drop policy if exists "Users read own profile" on public.profiles;
drop policy if exists "Users insert own profile" on public.profiles;
drop policy if exists "Admins insert profiles" on public.profiles;
drop policy if exists "Admins update profiles" on public.profiles;
drop policy if exists "Admins delete profiles" on public.profiles;

create policy "Users read own profile" on public.profiles
  for select to authenticated using (auth.uid() = id);
create policy "Admins insert profiles" on public.profiles
  for insert to authenticated with check (public.is_admin());
create policy "Admins update profiles" on public.profiles
  for update to authenticated using (public.is_admin())
  with check (public.is_admin());
create policy "Admins delete profiles" on public.profiles
  for delete to authenticated using (public.is_admin());

-- -----------------------------------------------------------------------------
-- Content tables: explicit public read + admin-only writes.
-- Policies are role-scoped so the `anon` role only ever evaluates `using (true)`
-- and never needs EXECUTE on is_admin().
-- -----------------------------------------------------------------------------
do $$
declare
  t text;
begin
  foreach t in array array['clubs','events','results','gallery_albums','gallery_photos']
  loop
    execute format('drop policy if exists "Public read %1$s" on public.%1$I', t);
    execute format('drop policy if exists "Admins insert %1$s" on public.%1$I', t);
    execute format('drop policy if exists "Admins update %1$s" on public.%1$I', t);
    execute format('drop policy if exists "Admins delete %1$s" on public.%1$I', t);
    execute format('drop policy if exists "Admins manage %1$s" on public.%1$I', t);

    execute format(
      'create policy "Public read %1$s" on public.%1$I
         for select to anon, authenticated using (true)', t);
    execute format(
      'create policy "Admins insert %1$s" on public.%1$I
         for insert to authenticated with check (public.is_admin())', t);
    execute format(
      'create policy "Admins update %1$s" on public.%1$I
         for update to authenticated using (public.is_admin())
         with check (public.is_admin())', t);
    execute format(
      'create policy "Admins delete %1$s" on public.%1$I
         for delete to authenticated using (public.is_admin())', t);
  end loop;
end;
$$;

-- Announcements: public/students read PUBLISHED notices only; admins read and
-- manage everything. is_published defaults to true so legacy rows stay visible.
drop policy if exists "Public read announcements" on public.announcements;
drop policy if exists "Public read published announcements" on public.announcements;
drop policy if exists "Authenticated read announcements" on public.announcements;
drop policy if exists "Admins insert announcements" on public.announcements;
drop policy if exists "Admins update announcements" on public.announcements;
drop policy if exists "Admins delete announcements" on public.announcements;

create policy "Public read published announcements" on public.announcements
  for select to anon using (is_published = true);
create policy "Authenticated read announcements" on public.announcements
  for select to authenticated using (is_published = true or public.is_admin());
create policy "Admins insert announcements" on public.announcements
  for insert to authenticated with check (public.is_admin());
create policy "Admins update announcements" on public.announcements
  for update to authenticated using (public.is_admin())
  with check (public.is_admin());
create policy "Admins delete announcements" on public.announcements
  for delete to authenticated using (public.is_admin());

-- Contacts: public INSERT only. Admins may read, update and delete.
drop policy if exists "Public insert contacts" on public.contacts;
drop policy if exists "Admins select contacts" on public.contacts;
drop policy if exists "Admins update contacts" on public.contacts;
drop policy if exists "Admins delete contacts" on public.contacts;

create policy "Public insert contacts" on public.contacts
  for insert to anon, authenticated with check (true);
create policy "Admins select contacts" on public.contacts
  for select to authenticated using (public.is_admin());
create policy "Admins update contacts" on public.contacts
  for update to authenticated using (public.is_admin())
  with check (public.is_admin());
create policy "Admins delete contacts" on public.contacts
  for delete to authenticated using (public.is_admin());

-- Campus Updates: public reads published, admin manages all.
drop policy if exists "Public read published campus_updates" on public.campus_updates;
drop policy if exists "Authenticated read campus_updates" on public.campus_updates;
drop policy if exists "Admins insert campus_updates" on public.campus_updates;
drop policy if exists "Admins update campus_updates" on public.campus_updates;
drop policy if exists "Admins delete campus_updates" on public.campus_updates;

create policy "Public read published campus_updates" on public.campus_updates
  for select to anon using (is_published = true);
create policy "Authenticated read campus_updates" on public.campus_updates
  for select to authenticated using (is_published = true or public.is_admin());
create policy "Admins insert campus_updates" on public.campus_updates
  for insert to authenticated with check (public.is_admin());
create policy "Admins update campus_updates" on public.campus_updates
  for update to authenticated using (public.is_admin())
  with check (public.is_admin());
create policy "Admins delete campus_updates" on public.campus_updates
  for delete to authenticated using (public.is_admin());

-- -----------------------------------------------------------------------------
-- Storage: public gallery-images bucket (public read) + admin-only writes.
-- -----------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('gallery-images', 'gallery-images', true)
on conflict (id) do nothing;

drop policy if exists "Admins upload gallery images" on storage.objects;
drop policy if exists "Admins update gallery images" on storage.objects;
drop policy if exists "Admins delete gallery images" on storage.objects;

create policy "Admins upload gallery images" on storage.objects
  for insert to authenticated with check (bucket_id = 'gallery-images' and public.is_admin());
create policy "Admins update gallery images" on storage.objects
  for update to authenticated using (bucket_id = 'gallery-images' and public.is_admin())
  with check (bucket_id = 'gallery-images' and public.is_admin());
create policy "Admins delete gallery images" on storage.objects
  for delete to authenticated using (bucket_id = 'gallery-images' and public.is_admin());

-- =============================================================================
-- 8b. UPCOMING ACTIVITIES (Feature 20)
--     Homepage countdown + official link. Public reads published rows only;
--     admins manage everything via the existing is_admin() gate.
-- =============================================================================
create table if not exists public.upcoming_activities (
  id            text primary key,
  title         text not null,
  description   text,
  start_at      timestamptz not null,
  end_at        timestamptz not null,
  website_url   text not null,
  is_published  boolean not null default true,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  constraint upcoming_activities_time_check check (end_at > start_at)
);

create index if not exists idx_upcoming_activities_published on public.upcoming_activities (is_published);
create index if not exists idx_upcoming_activities_start_at on public.upcoming_activities (start_at);
create index if not exists idx_upcoming_activities_end_at on public.upcoming_activities (end_at);

drop trigger if exists trg_upcoming_activities_updated_at on public.upcoming_activities;
create trigger trg_upcoming_activities_updated_at before update on public.upcoming_activities
  for each row execute function public.set_updated_at();

alter table public.upcoming_activities enable row level security;

drop policy if exists "Public read published upcoming_activities" on public.upcoming_activities;
drop policy if exists "Authenticated read upcoming_activities" on public.upcoming_activities;
drop policy if exists "Admins insert upcoming_activities" on public.upcoming_activities;
drop policy if exists "Admins update upcoming_activities" on public.upcoming_activities;
drop policy if exists "Admins delete upcoming_activities" on public.upcoming_activities;

create policy "Public read published upcoming_activities" on public.upcoming_activities
  for select to anon using (is_published = true);
create policy "Authenticated read upcoming_activities" on public.upcoming_activities
  for select to authenticated using (is_published = true or public.is_admin());
create policy "Admins insert upcoming_activities" on public.upcoming_activities
  for insert to authenticated with check (public.is_admin());
create policy "Admins update upcoming_activities" on public.upcoming_activities
  for update to authenticated using (public.is_admin())
  with check (public.is_admin());
create policy "Admins delete upcoming_activities" on public.upcoming_activities
  for delete to authenticated using (public.is_admin());

alter table public.upcoming_activities replica identity full;

do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'upcoming_activities'
  ) then
    alter publication supabase_realtime add table public.upcoming_activities;
  end if;
end;
$$;

-- =============================================================================
-- 8c. STUDENTS — admin-controlled student login (Features 22 & 25)
--     The public portal is gated behind a student login. There is NO public
--     registration: an admin maintains public.students, and a student signs in
--     with ONLY their Hall Ticket Number (no email, name or password).
--     Each row's `email` is the student's internal Supabase Auth identity and is
--     never shown to or asked of the student.
--     The roster is admin-only; see f22_students.sql and f25_student_ht_login.sql.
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

create unique index if not exists idx_students_email_unique
  on public.students (lower(email));
create unique index if not exists idx_students_hall_ticket_unique
  on public.students (upper(hall_ticket_no));
create index if not exists idx_students_active on public.students (is_active);

drop trigger if exists trg_students_updated_at on public.students;
create trigger trg_students_updated_at before update on public.students
  for each row execute function public.set_updated_at();

alter table public.students enable row level security;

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

create table if not exists public.student_login_attempts (
  id             bigint generated always as identity primary key,
  hall_ticket_no text,
  email          text,
  ip             text,
  created_at     timestamptz not null default now()
);

create index if not exists idx_student_login_attempts_email_created
  on public.student_login_attempts (email, created_at desc);
create index if not exists idx_student_login_attempts_ht_created
  on public.student_login_attempts (hall_ticket_no, created_at desc);
create index if not exists idx_student_login_attempts_ip_created
  on public.student_login_attempts (ip, created_at desc);

alter table public.student_login_attempts enable row level security;
-- Intentionally no policies: only the service role (edge function) may touch it.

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