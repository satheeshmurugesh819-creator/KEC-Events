import { supabase, isSupabaseConfigured } from '../lib/supabase.js';
import { ANNOUNCEMENTS as STATIC_ANNOUNCEMENTS } from '../data/announcements.js';

function toAnnouncement(row) {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    category: row.category,
    description: row.description,
    fullDescription: row.full_description,
    publishedDate: row.published_date,
    updatedDate: row.updated_date,
    department: row.department,
    organizer: row.organizer,
    important: row.important,
    featured: row.featured,
    eventId: row.event_id,
    clubId: row.club_id,
    officialLink: row.official_link,
    applicableYear: row.applicable_year || '',
    applicableSemester: row.applicable_semester || '',
    priority: row.priority || 'Normal',
    isPublished: row.is_published !== false,
    expiryDate: row.expiry_date || '',
    documentUrl: row.document_url || '',
    holidayStartDate: row.holiday_start_date || '',
    holidayEndDate: row.holiday_end_date || '',
    collegeReopeningDate: row.college_reopening_date || '',
    examName: row.exam_name || '',
    examStartDate: row.exam_start_date || '',
    examEndDate: row.exam_end_date || '',
    hallTicketReleaseDate: row.hall_ticket_release_date || '',
    resultsExpectedDate: row.results_expected_date || '',
    examInstructions: row.exam_instructions || '',
    circularIssueDate: row.circular_issue_date || '',
    effectiveFromDate: row.effective_from_date || '',
    submissionDeadline: row.submission_deadline || '',
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function fetchAllAnnouncements() {
  if (!isSupabaseConfigured || !supabase) {
    return { data: STATIC_ANNOUNCEMENTS, error: null };
  }

  const { data, error } = await supabase
    .from('announcements')
    .select('*')
    .order('published_date', { ascending: false });

  if (error) return { data: null, error };

  return { data: (data ?? []).map(toAnnouncement), error: null };
}

export async function fetchAnnouncementById(id) {
  if (!id) return { data: null, error: null };
  if (!isSupabaseConfigured || !supabase) {
    return { data: STATIC_ANNOUNCEMENTS.find((a) => a.id === id) ?? null, error: null };
  }

  const { data, error } = await supabase
    .from('announcements')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) return { data: null, error };
  return { data: data ? toAnnouncement(data) : null, error: null };
}

function toAnnouncementRow(v) {
  return {
    id: v.id,
    title: v.title,
    slug: v.slug || null,
    category: v.category,
    description: v.description || null,
    full_description: v.fullDescription || null,
    published_date: v.publishedDate || null,
    updated_date: v.updatedDate || null,
    department: v.department || null,
    organizer: v.organizer || null,
    important: Boolean(v.important),
    featured: Boolean(v.featured),
    event_id: v.eventId || null,
    club_id: v.clubId || null,
    official_link: v.officialLink || null,
    applicable_year: v.applicableYear || null,
    applicable_semester: v.applicableSemester || null,
    priority: v.priority || 'Normal',
    is_published: v.isPublished !== false,
    expiry_date: v.expiryDate || null,
    document_url: v.documentUrl || null,
    holiday_start_date: v.holidayStartDate || null,
    holiday_end_date: v.holidayEndDate || null,
    college_reopening_date: v.collegeReopeningDate || null,
    exam_name: v.examName || null,
    exam_start_date: v.examStartDate || null,
    exam_end_date: v.examEndDate || null,
    hall_ticket_release_date: v.hallTicketReleaseDate || null,
    results_expected_date: v.resultsExpectedDate || null,
    exam_instructions: v.examInstructions || null,
    circular_issue_date: v.circularIssueDate || null,
    effective_from_date: v.effectiveFromDate || null,
    submission_deadline: v.submissionDeadline || null,
  };
}

function requireConfig() {
  if (!isSupabaseConfigured || !supabase) {
    return { data: null, error: new Error('Supabase is not configured.') };
  }
  return null;
}

export async function createAnnouncement(values) {
  const guard = requireConfig();
  if (guard) return guard;

  const id = values.id || crypto.randomUUID();
  const { data, error } = await supabase
    .from('announcements')
    .insert(toAnnouncementRow({ ...values, id }))
    .select()
    .single();

  if (error) return { data: null, error };
  return { data: data ? toAnnouncement(data) : null, error: null };
}

export async function updateAnnouncement(id, values) {
  const guard = requireConfig();
  if (guard) return guard;

  const { data, error } = await supabase
    .from('announcements')
    .update(toAnnouncementRow(values))
    .eq('id', id)
    .select()
    .single();

  if (error) return { data: null, error };
  return { data: data ? toAnnouncement(data) : null, error: null };
}

// Toggles only the publish column, leaving every other field untouched.
export async function setAnnouncementPublished(id, isPublished) {
  const guard = requireConfig();
  if (guard) return guard;

  const { data, error } = await supabase
    .from('announcements')
    .update({ is_published: Boolean(isPublished) })
    .eq('id', id)
    .select()
    .single();

  if (error) return { data: null, error };
  return { data: data ? toAnnouncement(data) : null, error: null };
}

export async function deleteAnnouncement(id) {
  const guard = requireConfig();
  if (guard) return guard;

  const { error } = await supabase.from('announcements').delete().eq('id', id);
  return { data: null, error };
}

const ALLOWED_DOCUMENT_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];
const MAX_DOCUMENT_SIZE = 10 * 1024 * 1024;

export function validateDocumentFile(file) {
  if (!ALLOWED_DOCUMENT_TYPES.includes(file.type)) {
    return 'Only PDF or Word documents are allowed.';
  }
  if (file.size > MAX_DOCUMENT_SIZE) {
    return 'Document is too large. Please choose a file under 10 MB.';
  }
  return null;
}

// Reuses the existing public 'gallery-images' bucket (admin-only writes) under
// an announcements/documents prefix, so no new bucket or policy is required.
export async function uploadAnnouncementDocument(file, bucket = 'gallery-images') {
  const guard = requireConfig();
  if (guard) return { url: null, error: guard.error };

  const validationError = validateDocumentFile(file);
  if (validationError) return { url: null, error: new Error(validationError) };

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_').slice(-80);
  const path = `announcements/documents/${Date.now()}-${safeName}`;

  const { error } = await supabase.storage
    .from(bucket)
    .upload(path, file, { cacheControl: '3600', upsert: false });

  if (error) return { url: null, error };

  const { data } = supabase.storage.from(bucket).getPublicUrl(path);
  return { url: data.publicUrl, error: null };
}
