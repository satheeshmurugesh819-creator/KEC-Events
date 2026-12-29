-- =============================================================================
-- Feature 12 — Admin Panel migration (run once in the Supabase SQL Editor)
-- Use this file if you already applied supabase/schema.sql before Feature 12.
-- For a fresh setup, supabase/schema.sql already contains everything below.
-- =============================================================================

-- 1. Contacts: add status column (default 'unread'), idempotent for existing DBs
alter table public.contacts add column if not exists status text not null default 'unread';
create index if not exists idx_contacts_status on public.contacts (status);
drop trigger if exists trg_contacts_updated_at on public.contacts;
create trigger trg_contacts_updated_at before update on public.contacts
  for each row execute function public.set_updated_at();

-- 2. Admin authorization gate (single source of truth backed by RLS)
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
grant execute on function public.is_admin() to authenticated;

create table if not exists public.profiles (
  id         uuid primary key references auth.users(id) on delete cascade,
  role       text not null default 'user' check (role in ('user', 'admin')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
create policy "Users read own profile" on public.profiles for select using (auth.uid() = id);
create policy "Admins insert profiles" on public.profiles for insert with check (public.is_admin());
create policy "Admins update profiles" on public.profiles for update using (public.is_admin());
create policy "Admins delete profiles" on public.profiles for delete using (public.is_admin());

-- 3. Admin write/read policies on content tables
create policy "Admins manage clubs" on public.clubs
  for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins manage events" on public.events
  for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins manage announcements" on public.announcements
  for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins manage results" on public.results
  for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins manage gallery albums" on public.gallery_albums
  for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins manage gallery photos" on public.gallery_photos
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Admins select contacts" on public.contacts
  for select using (public.is_admin());
create policy "Admins update contacts" on public.contacts
  for update using (public.is_admin());
create policy "Admins delete contacts" on public.contacts
  for delete using (public.is_admin());

-- 4. Storage bucket for gallery image uploads (public read, admin writes)
insert into storage.buckets (id, name, public)
values ('gallery-images', 'gallery-images', true)
on conflict (id) do nothing;

create policy "Admins upload gallery images" on storage.objects
  for insert with check (bucket_id = 'gallery-images' and public.is_admin());
create policy "Admins update gallery images" on storage.objects
  for update using (bucket_id = 'gallery-images' and public.is_admin());
create policy "Admins delete gallery images" on storage.objects
  for delete using (bucket_id = 'gallery-images' and public.is_admin());