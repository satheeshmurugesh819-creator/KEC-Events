-- =============================================================================
-- f23: Announcements enhancement
--   * Categories: Circulars / Exam Updates / Holidays (stored in existing
--     `category` column; legacy categories keep working).
--   * Year + semester scoping (year/semester filters on the student site).
--   * Priority (Normal / Important / Urgent).
--   * Publish / unpublish status.
--   * Optional expiry date, optional PDF/document attachment.
--
-- Backward compatible:
--   * Every new column is nullable or has a safe default.
--   * is_published defaults to TRUE, so the 16 existing announcements stay
--     visible on the public site after this migration.
--   * No table is renamed or dropped and no existing record is touched.
-- =============================================================================

alter table public.announcements
  add column if not exists applicable_year text,
  add column if not exists applicable_semester text,
  add column if not exists priority text not null default 'Normal',
  add column if not exists is_published boolean not null default true,
  add column if not exists expiry_date date,
  add column if not exists document_url text;

-- Constraints (guarded so re-running the migration is idempotent).
do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'announcements_year_check') then
    alter table public.announcements
      add constraint announcements_year_check
      check (applicable_year is null or applicable_year in
        ('1st Year', '2nd Year', '3rd Year', '4th Year', 'All Years'));
  end if;

  if not exists (select 1 from pg_constraint where conname = 'announcements_semester_check') then
    alter table public.announcements
      add constraint announcements_semester_check
      check (applicable_semester is null or applicable_semester in
        ('Semester 1', 'Semester 2', 'All Semesters', 'Not Applicable'));
  end if;

  if not exists (select 1 from pg_constraint where conname = 'announcements_priority_check') then
    alter table public.announcements
      add constraint announcements_priority_check
      check (priority in ('Normal', 'Important', 'Urgent'));
  end if;

  -- 4th Year must never carry Semester 2.
  if not exists (select 1 from pg_constraint where conname = 'announcements_year_semester_check') then
    alter table public.announcements
      add constraint announcements_year_semester_check
      check (not (applicable_year = '4th Year' and applicable_semester = 'Semester 2'));
  end if;
end $$;

create index if not exists idx_announcements_is_published on public.announcements (is_published);
create index if not exists idx_announcements_year on public.announcements (applicable_year);
create index if not exists idx_announcements_semester on public.announcements (applicable_semester);
create index if not exists idx_announcements_priority on public.announcements (priority);
create index if not exists idx_announcements_expiry on public.announcements (expiry_date);

-- -----------------------------------------------------------------------------
-- RLS: the public (anon) and signed-in students read PUBLISHED notices only;
-- admins keep full read/write. Existing admin insert/update/delete policies are
-- left untouched.
-- -----------------------------------------------------------------------------
drop policy if exists "Public read announcements" on public.announcements;
drop policy if exists "Public read published announcements" on public.announcements;
drop policy if exists "Authenticated read announcements" on public.announcements;

create policy "Public read published announcements" on public.announcements
  for select to anon using (is_published = true);
create policy "Authenticated read announcements" on public.announcements
  for select to authenticated using (is_published = true or public.is_admin());
