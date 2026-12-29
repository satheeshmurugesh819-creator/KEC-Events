import { supabase, isSupabaseConfigured } from '../lib/supabase.js';
import { RESULTS as STATIC_RESULTS } from '../data/results.js';

function toResult(row) {
  return {
    id: row.id,
    eventId: row.event_id,
    eventName: row.event_name,
    category: row.category,
    date: row.date,
    venue: row.venue,
    winner: row.winner,
    winnerImage: row.winner_image,
    winnerDepartment: row.winner_department,
    winnerYear: row.winner_year,
    runnerUp: row.runner_up,
    runnerUpImage: row.runner_up_image,
    thirdPlace: row.third_place,
    thirdPlaceImage: row.third_place_image,
    specialAwards: row.special_awards ?? [],
    prize: row.prize,
    description: row.description,
    organizer: row.organizer,
    clubId: row.club_id,
    featured: row.featured,
  };
}

export async function fetchAllResults() {
  if (!isSupabaseConfigured || !supabase) {
    return { data: STATIC_RESULTS, error: null };
  }

  const { data, error } = await supabase
    .from('results')
    .select('*')
    .order('date', { ascending: false });

  if (error) return { data: null, error };

  return { data: (data ?? []).map(toResult), error: null };
}

export async function fetchResultById(id) {
  if (!id) return { data: null, error: null };
  if (!isSupabaseConfigured || !supabase) {
    return { data: STATIC_RESULTS.find((r) => r.id === id) ?? null, error: null };
  }

  const { data, error } = await supabase
    .from('results')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) return { data: null, error };
  return { data: data ? toResult(data) : null, error: null };
}

function toResultRow(v) {
  return {
    id: v.id,
    event_id: v.eventId || null,
    event_name: v.eventName,
    category: v.category,
    date: v.date || null,
    venue: v.venue || null,
    winner: v.winner || null,
    winner_image: v.winnerImage || null,
    winner_department: v.winnerDepartment || null,
    winner_year: v.winnerYear || null,
    runner_up: v.runnerUp || null,
    runner_up_image: v.runnerUpImage || null,
    third_place: v.thirdPlace || null,
    third_place_image: v.thirdPlaceImage || null,
    special_awards: v.specialAwards ?? [],
    prize: v.prize || null,
    description: v.description || null,
    organizer: v.organizer || null,
    club_id: v.clubId || null,
    featured: Boolean(v.featured),
  };
}

function requireConfig() {
  if (!isSupabaseConfigured || !supabase) {
    return { data: null, error: new Error('Supabase is not configured.') };
  }
  return null;
}

export async function createResult(values) {
  const guard = requireConfig();
  if (guard) return guard;

  const id = values.id || crypto.randomUUID();
  const { data, error } = await supabase
    .from('results')
    .insert(toResultRow({ ...values, id }))
    .select()
    .single();

  if (error) return { data: null, error };
  return { data: data ? toResult(data) : null, error: null };
}

export async function updateResult(id, values) {
  const guard = requireConfig();
  if (guard) return guard;

  const { data, error } = await supabase
    .from('results')
    .update(toResultRow(values))
    .eq('id', id)
    .select()
    .single();

  if (error) return { data: null, error };
  return { data: data ? toResult(data) : null, error: null };
}

export async function deleteResult(id) {
  const guard = requireConfig();
  if (guard) return guard;

  const { error } = await supabase.from('results').delete().eq('id', id);
  return { data: null, error };
}