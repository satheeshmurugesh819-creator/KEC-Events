-- =============================================================================
-- Site settings — add the college Instagram page and college website
--
-- Extends the singleton public.site_settings row so these links are editable by
-- an admin at /admin/settings instead of being hardcoded in the frontend,
-- matching how the contact number already works.
--
-- Non-destructive: adds two nullable columns. No existing value is overwritten.
-- =============================================================================

alter table public.site_settings
  add column if not exists instagram_url text,
  add column if not exists website_url text;

-- Seed the official college website only where the column is still empty, so
-- re-running this migration never overwrites an admin's edit.
-- instagram_url is deliberately left null: the official handle must be
-- confirmed by the college and entered in the admin panel, never guessed here.
update public.site_settings
   set website_url = 'https://kec.ac.in/'
 where website_url is null;
