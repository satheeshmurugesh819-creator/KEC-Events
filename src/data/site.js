export const SITE = {
  name: 'Kuppam Engineering College',
  shortName: 'KEC',
  tagline: 'Discover. Participate. Celebrate.',
  description:
    'Explore the latest events, activities and celebrations at Kuppam Engineering College.',
  // College campus photo (source: college website).
  collegeImage: '/images/college-campus.jpg',
  collegeImageHero: '/images/college-campus-hero.jpg',
  // NOTE: `location` and `email` are PRE-LOAD FALLBACKS only, so the Contact
  // section never flashes empty while the config request is in flight. They are
  // NOT the source of truth — the admin-editable single row in
  // public.site_settings wins as soon as it loads. Change the address or email
  // in Admin Dashboard -> Settings, not here.
  location: 'Kuppam, Chittoor District, Andhra Pradesh, India',
  email: 'events@kec.ac.in',
};

// Navigation is intentionally grouped: "Campus Hub" combines Events + Clubs
// into one destination, while "Announcements" stays a separate, emphasised
// entry because it carries official notices and urgent updates.
// The standalone /events and /clubs routes are still available (kept for
// backwards compatibility and deep links) — they are simply not top-level tabs.
export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Campus Hub', to: '/campus-hub' },
  { label: 'Announcements', to: '/announcements', emphasis: true },
  { label: 'Campus Updates', to: '/campus-updates' },
  { label: 'Results', to: '/results' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export const EVENT_CATEGORIES = [
  {
    title: 'Technical Festivals',
    description: 'Hackathons, coding contests and innovation showcases.',
    icon: 'code',
  },
  {
    title: 'Cultural Fests',
    description: 'Music, dance, drama and talent nights.',
    icon: 'music',
  },
  {
    title: 'Sports & Games',
    description: 'Inter-college tournaments and athletic meets.',
    icon: 'trophy',
  },
  {
    title: 'Workshops & Seminars',
    description: 'Skill sessions, expert talks and industry visits.',
    icon: 'workshop',
  },
];

export const PLACEHOLDER_EVENTS = [
  {
    title: 'Upcoming Event',
    subtitle: 'Details announced soon',
    icon: 'calendar',
  },
  {
    title: 'Upcoming Event',
    subtitle: 'Details announced soon',
    icon: 'calendar',
  },
  {
    title: 'Upcoming Event',
    subtitle: 'Details announced soon',
    icon: 'calendar',
  },
];
