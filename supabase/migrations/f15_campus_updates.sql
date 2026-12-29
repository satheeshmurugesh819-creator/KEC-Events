-- =============================================================================
-- Feature 15: Campus Updates & Guest/Person Information
--
-- Separate section for campus-related activities, celebrations, programs,
-- workshops, guest visits, and updates.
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

drop trigger if exists trg_campus_updates_updated_at on public.campus_updates;
create trigger trg_campus_updates_updated_at before update on public.campus_updates
  for each row execute function public.set_updated_at();

alter table public.campus_updates enable row level security;

-- -----------------------------------------------------------------------------
-- Row Level Security policies:
-- Public can read only published updates.
-- Authenticated users who are admins can read all, create, update, and delete.
-- -----------------------------------------------------------------------------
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
