import { supabase, isSupabaseConfigured } from '../lib/supabase.js';
import { CLUBS as STATIC_CLUBS } from '../data/clubs.js';

function toClub(row) {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    category: row.category,
    image: row.image,
    shortDescription: row.short_description,
    description: row.description,
    mission: row.mission,
    activities: row.activities ?? [],
    coordinator: row.coordinator,
    department: row.department,
    contact: row.contact,
    email: row.email,
  };
}

export async function fetchAllClubs() {
  if (!isSupabaseConfigured || !supabase) {
    return { data: STATIC_CLUBS, error: null };
  }

  const { data, error } = await supabase
    .from('clubs')
    .select('*')
    .order('name', { ascending: true });

  if (error) return { data: null, error };

  return { data: (data ?? []).map(toClub), error: null };
}

export async function fetchClubById(id) {
  if (!id) return { data: null, error: null };
  if (!isSupabaseConfigured || !supabase) {
    return { data: STATIC_CLUBS.find((c) => c.id === id) ?? null, error: null };
  }

  const { data, error } = await supabase.from('clubs').select('*').eq('id', id).maybeSingle();

  if (error) return { data: null, error };
  return { data: data ? toClub(data) : null, error: null };
}

function toClubRow(v) {
  return {
    id: v.id,
    name: v.name,
    slug: v.slug || null,
    category: v.category,
    image: v.image || null,
    short_description: v.shortDescription || null,
    description: v.description || null,
    mission: v.mission || null,
    activities: v.activities ?? [],
    coordinator: v.coordinator || null,
    department: v.department || null,
    contact: v.contact || null,
    email: v.email || null,
  };
}

function requireConfig() {
  if (!isSupabaseConfigured || !supabase) {
    return { data: null, error: new Error('Supabase is not configured.') };
  }
  return null;
}

export async function createClub(values) {
  const guard = requireConfig();
  if (guard) return guard;

  const id = values.id || crypto.randomUUID();
  const { data, error } = await supabase
    .from('clubs')
    .insert(toClubRow({ ...values, id }))
    .select()
    .single();

  if (error) return { data: null, error };
  return { data: data ? toClub(data) : null, error: null };
}

export async function updateClub(id, values) {
  const guard = requireConfig();
  if (guard) return guard;

  const { data, error } = await supabase
    .from('clubs')
    .update(toClubRow(values))
    .eq('id', id)
    .select()
    .single();

  if (error) return { data: null, error };
  return { data: data ? toClub(data) : null, error: null };
}

export async function deleteClub(id) {
  const guard = requireConfig();
  if (guard) return guard;

  const { error } = await supabase.from('clubs').delete().eq('id', id);
  return { data: null, error };
}