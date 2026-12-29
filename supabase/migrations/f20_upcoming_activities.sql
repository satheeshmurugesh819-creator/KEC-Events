-- =============================================================================
-- Feature 20: Upcoming Activities — homepage countdown + official link
--
-- Admins publish activities with a start time, end time and official website
-- URL. The public homepage shows ONLY a live countdown (to the end time) and
-- an "Explore Now" button for the nearest active/upcoming activity. Titles and
-- descriptions are stored for admin reference and are never shown publicly.
--
-- Reuses the existing public.is_admin() authorization gate and set_updated_at()
-- helper. Run this file in the Supabase SQL Editor.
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

-- -----------------------------------------------------------------------------
-- Row Level Security: public reads published rows; admins manage everything.
-- -----------------------------------------------------------------------------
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

-- -----------------------------------------------------------------------------
-- Realtime: lets the homepage banner refresh automatically when an admin
-- publishes, edits, or deletes an activity. Falls back to polling clientside.
-- -----------------------------------------------------------------------------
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
