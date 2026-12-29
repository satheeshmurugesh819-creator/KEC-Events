// Freshness helpers for announcements.
//
// Announcement publication dates are stored as human-readable strings (for
// example "10 October 2026"), so we parse them safely and treat unparsable
// values as "not new" rather than throwing.

const NEW_WINDOW_DAYS = 7;
const DAY_IN_MS = 24 * 60 * 60 * 1000;

export function parseAnnouncementDate(value) {
  if (!value) return null;
  const time = new Date(value).getTime();
  return Number.isNaN(time) ? null : time;
}

export function isNewAnnouncement(announcement, withinDays = NEW_WINDOW_DAYS) {
  const value =
    typeof announcement === 'string'
      ? announcement
      : announcement?.publishedDate;
  const time = parseAnnouncementDate(value);
  if (time === null) return false;

  const elapsed = Date.now() - time;
  return elapsed >= 0 && elapsed <= withinDays * DAY_IN_MS;
}

// "Pinned" notices reuse the existing admin-managed `important` flag so no
// database column or admin control has to change.
export function isPinnedAnnouncement(announcement) {
  return Boolean(announcement?.important);
}

// True once the optional expiry date has passed. Expiry is inclusive of the
// whole day, so a notice expires only after its date ends.
export function isAnnouncementExpired(announcement, now = Date.now()) {
  const value = announcement?.expiryDate;
  if (!value) return false;
  const time = parseAnnouncementDate(value);
  if (time === null) return false;
  return now > time + DAY_IN_MS - 1;
}

// e.g. "2nd Year - Semester 1", "All Years". Empty when no scope is set.
export function announcementScopeLabel(announcement) {
  const year = announcement?.applicableYear;
  const semester = announcement?.applicableSemester;
  if (!year && !semester) return '';
  if (year && semester) return `${year} - ${semester}`;
  return year || semester || '';
}

// Formats a date value (<input type="date"> gives yyyy-mm-dd, but legacy values
// may be human-readable strings). Unparsable values are shown verbatim.
export function formatAnnouncementDate(value) {
  if (!value) return '';
  const time = new Date(value).getTime();
  if (Number.isNaN(time)) return String(value);
  return new Date(time).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function dateRange(startValue, endValue) {
  const start = formatAnnouncementDate(startValue);
  const end = formatAnnouncementDate(endValue);
  if (start && end) return `${start} – ${end}`;
  return start || end;
}

// Category-specific dates shown to students. Only supplied dates are returned
// and repeated values are collapsed, so a card/detail page never shows an empty
// label or the same date twice. Legacy categories return an empty list.
export function announcementScheduleRows(announcement) {
  if (!announcement) return [];
  const rows = [];
  const add = (label, value) => {
    if (value && !rows.some((row) => row.value === value)) {
      rows.push({ label, value });
    }
  };

  switch (announcement.category) {
    case 'Holidays':
      add('Holiday period', dateRange(announcement.holidayStartDate, announcement.holidayEndDate));
      add('College reopens', formatAnnouncementDate(announcement.collegeReopeningDate));
      break;
    case 'Exam Updates':
      if (announcement.examName) add('Exam', announcement.examName);
      add('Exam starts', formatAnnouncementDate(announcement.examStartDate));
      add('Exam ends', formatAnnouncementDate(announcement.examEndDate));
      add('Hall ticket release', formatAnnouncementDate(announcement.hallTicketReleaseDate));
      add('Results expected', formatAnnouncementDate(announcement.resultsExpectedDate));
      break;
    case 'Circulars':
      add('Issue date', formatAnnouncementDate(announcement.circularIssueDate));
      add('Effective from', formatAnnouncementDate(announcement.effectiveFromDate));
      add('Submission deadline', formatAnnouncementDate(announcement.submissionDeadline));
      break;
    default:
      break;
  }

  return rows;
}

// True when the announcement is one of the categories that carry their own
// dates, so callers can fall back to the generic published date otherwise.
export function hasCategorySchedule(announcement) {
  return announcementScheduleRows(announcement).length > 0;
}

