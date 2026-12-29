-- =============================================================================
-- Site settings — address, college email and WhatsApp number
--
-- Completes public.site_settings so EVERY value shown in the website's Contact
-- and Quick Links sections is admin-editable and stored in the database as the
-- single source of truth.
--
-- Before this migration the address and email were hardcoded in the frontend
-- (src/data/site.js -> src/data/contact.js) and the WhatsApp link was derived
-- from the contact number, so neither could be changed from the admin panel.
--
-- Non-destructive: only adds nullable columns. Re-running never overwrites an
-- admin's edit, because each seed is guarded by `where <col> is null`.
-- =============================================================================

alter table public.site_settings
  add column if not exists address text,
  add column if not exists email text,
  add column if not exists whatsapp_number text;

-- Seed the two known-good public values only where the column is still empty.
-- contact_number, whatsapp_number, instagram_url and website_url are left
-- untouched: those are admin-controlled and must never be guessed here.
update public.site_settings
   set address = 'Kuppam, Chittoor District, Andhra Pradesh, India'
 where address is null;

update public.site_settings
   set email = 'events@kec.ac.in'
 where email is null;

-- RLS is already enabled with the four policies from f13 (public SELECT,
-- admin-only INSERT/UPDATE/DELETE via public.is_admin()), and adding columns
-- does not change any of them, so no policy changes are required here.