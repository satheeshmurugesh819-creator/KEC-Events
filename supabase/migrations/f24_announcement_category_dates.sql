-- =============================================================================
-- f24: Category-specific date fields for announcements
--   * Holidays: holiday period + optional college reopening date.
--   * Exam Updates: exam name/schedule + optional hall ticket & results dates.
--   * Circulars: issue date + optional effective-from & submission deadline.
--
-- Backward compatible:
--   * Every new column is nullable, so existing rows keep working untouched.
--   * No table is renamed or dropped and no existing record is modified.
--   * RLS policies are unchanged (new columns inherit existing row policies).
-- =============================================================================

alter table public.announcements
  add column if not exists holiday_start_date       date,
  add column if not exists holiday_end_date         date,
  add column if not exists college_reopening_date   date,
  add column if not exists exam_name                text,
  add column if not exists exam_start_date          date,
  add column if not exists exam_end_date            date,
  add column if not exists hall_ticket_release_date date,
  add column if not exists results_expected_date    date,
  add column if not exists exam_instructions        text,
  add column if not exists circular_issue_date      date,
  add column if not exists effective_from_date      date,
  add column if not exists submission_deadline      date;

-- Ordering constraints (null-safe, so legacy rows are unaffected).
do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'announcements_holiday_dates_check') then
    alter table public.announcements
      add constraint announcements_holiday_dates_check
      check (holiday_start_date is null or holiday_end_date is null
             or holiday_end_date >= holiday_start_date);
  end if;

  if not exists (select 1 from pg_constraint where conname = 'announcements_holiday_reopening_check') then
    alter table public.announcements
      add constraint announcements_holiday_reopening_check
      check (college_reopening_date is null or holiday_end_date is null
             or college_reopening_date >= holiday_end_date);
  end if;

  if not exists (select 1 from pg_constraint where conname = 'announcements_exam_dates_check') then
    alter table public.announcements
      add constraint announcements_exam_dates_check
      check (exam_start_date is null or exam_end_date is null
             or exam_end_date >= exam_start_date);
  end if;
end $$;
