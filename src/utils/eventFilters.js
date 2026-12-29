export const DEFAULT_CATEGORY = 'All';
export const DEFAULT_STATUS = 'All';
export const DEFAULT_DATE_FILTER = 'All Dates';
export const DEFAULT_VENUE = 'All Venues';
export const DEFAULT_SORT = 'date-nearest';

export const DATE_FILTERS = ['All Dates', 'Today', 'This Week', 'This Month', 'Upcoming', 'Completed'];

export const SORT_OPTIONS = [
  { value: 'date-nearest', label: 'Date: Nearest First' },
  { value: 'date-latest', label: 'Date: Latest First' },
  { value: 'name-az', label: 'Event Name: A–Z' },
  { value: 'name-za', label: 'Event Name: Z–A' },
  { value: 'upcoming-first', label: 'Upcoming First' },
];

const pad = (n) => String(n).padStart(2, '0');

export function getTodayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function getWeekRange() {
  const now = new Date();
  const day = (now.getDay() + 6) % 7;
  const start = new Date(now);
  start.setDate(now.getDate() - day);
  const end = new Date(start);
  end.setDate(start.getDate() + 6);
  return {
    start: `${start.getFullYear()}-${pad(start.getMonth() + 1)}-${pad(start.getDate())}`,
    end: `${end.getFullYear()}-${pad(end.getMonth() + 1)}-${pad(end.getDate())}`,
  };
}

function getMonthKey() {
  const d = new Date();
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;
}

export function matchesDateRange(dateISO, dateFilter) {
  const today = getTodayKey();
  switch (dateFilter) {
    case 'Today':
      return dateISO === today;
    case 'This Week': {
      const { start, end } = getWeekRange();
      return dateISO >= start && dateISO <= end;
    }
    case 'This Month':
      return dateISO.startsWith(getMonthKey());
    case 'Upcoming':
      return dateISO >= today;
    case 'Completed':
      return dateISO < today;
    default:
      return true;
  }
}

export function normalizeText(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

export function filterEvents(events, filters) {
  const {
    query = '',
    category = DEFAULT_CATEGORY,
    status = DEFAULT_STATUS,
    dateFilter = DEFAULT_DATE_FILTER,
    venue = DEFAULT_VENUE,
  } = filters;

  const q = normalizeText(query);

  return events.filter((event) => {
    if (category !== DEFAULT_CATEGORY && event.category !== category) return false;
    if (status !== DEFAULT_STATUS && event.status !== status) return false;
    if (venue !== DEFAULT_VENUE && event.venue !== venue) return false;
    if (dateFilter !== DEFAULT_DATE_FILTER && !matchesDateRange(event.dateISO, dateFilter)) {
      return false;
    }
    if (q) {
      const haystack = normalizeText(
        [event.title, event.category, event.venue, event.organizer, event.description].join(' '),
      );
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}

export function sortEvents(events, sortBy = DEFAULT_SORT) {
  const list = [...events];
  const today = getTodayKey();
  const isPast = (e) => e.dateISO < today;

  switch (sortBy) {
    case 'name-az':
      return list.sort((a, b) => a.title.localeCompare(b.title));
    case 'name-za':
      return list.sort((a, b) => b.title.localeCompare(a.title));
    case 'date-latest':
      return list.sort((a, b) => b.dateISO.localeCompare(a.dateISO));
    case 'upcoming-first':
      return list.sort((a, b) => {
        const order = { Upcoming: 0, Ongoing: 1, Completed: 2 };
        if (a.status !== b.status) return order[a.status] - order[b.status];
        return a.dateISO.localeCompare(b.dateISO);
      });
    case 'date-nearest':
    default:
      return list.sort((a, b) => {
        const aPast = isPast(a);
        const bPast = isPast(b);
        if (aPast !== bPast) return aPast ? 1 : -1;
        return aPast
          ? b.dateISO.localeCompare(a.dateISO)
          : a.dateISO.localeCompare(b.dateISO);
      });
  }
}

export function deriveVenueOptions(events) {
  return [...new Set(events.map((event) => event.venue))].sort((a, b) => a.localeCompare(b));
}

export function countActiveFilters(filters) {
  const {
    query = '',
    category = DEFAULT_CATEGORY,
    status = DEFAULT_STATUS,
    dateFilter = DEFAULT_DATE_FILTER,
    venue = DEFAULT_VENUE,
  } = filters;
  let count = 0;
  if (query.trim() !== '') count += 1;
  if (category !== DEFAULT_CATEGORY) count += 1;
  if (status !== DEFAULT_STATUS) count += 1;
  if (dateFilter !== DEFAULT_DATE_FILTER) count += 1;
  if (venue !== DEFAULT_VENUE) count += 1;
  return count;
}