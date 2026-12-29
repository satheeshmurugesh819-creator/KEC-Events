import { supabase, isSupabaseConfigured } from '../lib/supabase.js';
import { EVENTS as STATIC_EVENTS } from '../data/events.js';

function toEvent(row) {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    category: row.category,
    image: row.image,
    date: row.date,
    dateISO: row.date_iso,
    clubId: row.club_id,
    time: row.time,
    venue: row.venue,
    description: row.description,
    status: row.status,
    organizer: row.organizer,
    coordinator: row.coordinator,
    contact: row.contact,
    email: row.email,
    schedule: row.schedule ?? [],
    eligibility: row.eligibility ?? [],
    rules: row.rules ?? [],
    notice: row.notice,
    officialLink: row.official_link,
  };
}

export async function fetchAllEvents() {
  if (!isSupabaseConfigured || !supabase) {
    return { data: STATIC_EVENTS, error: null };
  }

  const { data, error } = await supabase
    .from('events')
    .select('*')
    .order('date_iso', { ascending: true });

  if (error) return { data: null, error };

  return { data: (data ?? []).map(toEvent), error: null };
}

export async function fetchEventById(id) {
  if (!id) return { data: null, error: null };
  if (!isSupabaseConfigured || !supabase) {
    return { data: STATIC_EVENTS.find((e) => e.id === id) ?? null, error: null };
  }

  const { data, error } = await supabase.from('events').select('*').eq('id', id).maybeSingle();

  if (error) return { data: null, error };
  return { data: data ? toEvent(data) : null, error: null };
}

function toEventRow(v) {
  return {
    id: v.id,
    title: v.title,
    slug: v.slug || null,
    category: v.category,
    image: v.image || null,
    date: v.date || null,
    date_iso: v.dateISO || null,
    time: v.time || null,
    venue: v.venue || null,
    description: v.description || null,
    status: v.status || 'Upcoming',
    organizer: v.organizer || null,
    coordinator: v.coordinator || null,
    contact: v.contact || null,
    email: v.email || null,
    schedule: v.schedule ?? [],
    eligibility: v.eligibility ?? [],
    rules: v.rules ?? [],
    notice: v.notice || null,
    official_link: v.officialLink || null,
    club_id: v.clubId || null,
  };
}

function requireConfig() {
  if (!isSupabaseConfigured || !supabase) {
    return { data: null, error: new Error('Supabase is not configured.') };
  }
  return null;
}

export async function createEvent(values) {
  const guard = requireConfig();
  if (guard) return guard;

  const id = values.id || crypto.randomUUID();
  const { data, error } = await supabase
    .from('events')
    .insert(toEventRow({ ...values, id }))
    .select()
    .single();

  if (error) return { data: null, error };
  return { data: toEvent(data), error: null };
}

export async function updateEvent(id, values) {
  const guard = requireConfig();
  if (guard) return guard;

  const { data, error } = await supabase
    .from('events')
    .update(toEventRow(values))
    .eq('id', id)
    .select()
    .single();

  if (error) return { data: null, error };
  return { data: data ? toEvent(data) : null, error: null };
}

export async function deleteEvent(id) {
  const guard = requireConfig();
  if (guard) return guard;

  const { error } = await supabase.from('events').delete().eq('id', id);
  return { data: null, error };
}