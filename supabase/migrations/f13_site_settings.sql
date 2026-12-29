-- =============================================================================
-- Site settings — single source of truth for the website contact number
--
-- One singleton row holds the college contact number. The public website reads
-- it through the `site-config` Edge Function; admins edit it in the admin
-- panel at /admin/settings.
-- =============================================================================

create table if not exists public.site_settings (
  id             boolean primary key default true check (id),
  contact_number text,
  updated_at     timestamptz not null default now()
);

-- Guarantee a single row exists so reads never come back empty.
insert into public.site_settings (id, contact_number)
values (true, '+91 85702 56966')
on conflict (id) do nothing;

drop trigger if exists trg_site_settings_updated_at on public.site_settings;
create trigger trg_site_settings_updated_at before update on public.site_settings
  for each row execute function public.set_updated_at();

alter table public.site_settings enable row level security;

-- Everyone may read: the contact number is public information (it is printed
-- in the website footer). Writes are admin-only and enforced by RLS.
drop policy if exists "Public read site_settings" on public.site_settings;
drop policy if exists "Admins insert site_settings" on public.site_settings;
drop policy if exists "Admins update site_settings" on public.site_settings;
drop policy if exists "Admins delete site_settings" on public.site_settings;

create policy "Public read site_settings" on public.site_settings
  for select to anon, authenticated using (true);
create policy "Admins insert site_settings" on public.site_settings
  for insert to authenticated with check (public.is_admin());
create policy "Admins update site_settings" on public.site_settings
  for update to authenticated using (public.is_admin())
  with check (public.is_admin());
create policy "Admins delete site_settings" on public.site_settings
  for delete to authenticated using (public.is_admin());
