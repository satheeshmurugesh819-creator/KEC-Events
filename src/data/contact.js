import { SITE } from './site.js';

export const PLACEHOLDER_TEXT = 'Official contact details will be added here.';

export const COLLEGE_INFO = {
  name: SITE.name,
  shortName: SITE.shortName,
  address: SITE.location,
  email: SITE.email,
  // Phone, website and Instagram are not defined here on purpose: they are
  // served by the backend (supabase/functions/site-config) and read via
  // useSiteConfig(), so there is exactly one place to edit them.
  website: null,
};

const MAP_QUERY = 'Kuppam Engineering College, Kuppam, Chittoor District, Andhra Pradesh, India';

export const MAP_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&output=embed`;

export const MAP_DIRECTIONS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_QUERY)}`;

export const CONTACT_REASONS = [
  'Event Information',
  'Club Information',
  'Workshop Information',
  'Competition Information',
  'Results',
  'Gallery',
  'General Enquiry',
  'Other',
];