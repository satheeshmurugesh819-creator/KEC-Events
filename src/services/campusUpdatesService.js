import { supabase, isSupabaseConfigured } from '../lib/supabase.js';
import { CAMPUS_UPDATES as STATIC_UPDATES } from '../data/campusUpdates.js';
import { validateImageFile } from './galleryService.js';

function toCampusUpdate(row) {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug || null,
    category: row.category || 'General',
    shortDescription: row.short_description || '',
    description: row.description || '',
    date: row.date || '',
    imageUrl: row.image_url || '',
    guestName: row.guest_name || '',
    guestDesignation: row.guest_designation || '',
    guestOrganization: row.guest_organization || '',
    guestImageUrl: row.guest_image_url || '',
    isPublished: row.is_published !== false,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function toCampusUpdateRow(v) {
  return {
    id: v.id,
    title: v.title,
    slug: v.slug || null,
    category: v.category || 'General',
    short_description: v.shortDescription || null,
    description: v.description || null,
    date: v.date || null,
    image_url: v.imageUrl || null,
    guest_name: v.guestName || null,
    guest_designation: v.guestDesignation || null,
    guest_organization: v.guestOrganization || null,
    guest_image_url: v.guestImageUrl || null,
    is_published: v.isPublished !== false,
  };
}

function requireConfig() {
  if (!isSupabaseConfigured || !supabase) {
    return { data: null, error: new Error('Supabase is not configured.') };
  }
  return null;
}

export async function fetchAllCampusUpdates(includeUnpublished = false) {
  const getStatic = () => ({
    data: includeUnpublished
      ? STATIC_UPDATES
      : STATIC_UPDATES.filter((u) => u.isPublished),
    error: null,
  });

  if (!isSupabaseConfigured || !supabase) {
    return getStatic();
  }

  let query = supabase
    .from('campus_updates')
    .select('*')
    .order('created_at', { ascending: false });

  if (!includeUnpublished) {
    query = query.eq('is_published', true);
  }

  const { data, error } = await query;
  if (error) {
    // If table doesn't exist in Supabase yet, gracefully return static items
    if (error.code === 'PGRST205' || error.message?.includes('schema cache') || error.message?.includes('does not exist')) {
      return getStatic();
    }
    return { data: null, error };
  }

  return { data: (data ?? []).map(toCampusUpdate), error: null };
}

export async function fetchPublishedCampusUpdates() {
  return fetchAllCampusUpdates(false);
}

export async function fetchCampusUpdateById(id) {
  if (!id) return { data: null, error: null };
  const getStatic = () => ({
    data: STATIC_UPDATES.find((u) => u.id === id) ?? null,
    error: null,
  });

  if (!isSupabaseConfigured || !supabase) {
    return getStatic();
  }

  const { data, error } = await supabase
    .from('campus_updates')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) {
    if (error.code === 'PGRST205' || error.message?.includes('schema cache') || error.message?.includes('does not exist')) {
      return getStatic();
    }
    return { data: null, error };
  }
  return { data: data ? toCampusUpdate(data) : null, error: null };
}

export async function createCampusUpdate(values) {
  const guard = requireConfig();
  if (guard) return guard;

  const id = values.id || `cu-${crypto.randomUUID()}`;
  const { data, error } = await supabase
    .from('campus_updates')
    .insert(toCampusUpdateRow({ ...values, id }))
    .select()
    .single();

  if (error) return { data: null, error };
  return { data: data ? toCampusUpdate(data) : null, error: null };
}

export async function updateCampusUpdate(id, values) {
  const guard = requireConfig();
  if (guard) return guard;

  const { data, error } = await supabase
    .from('campus_updates')
    .update(toCampusUpdateRow(values))
    .eq('id', id)
    .select()
    .single();

  if (error) return { data: null, error };
  return { data: data ? toCampusUpdate(data) : null, error: null };
}

export async function deleteCampusUpdate(id) {
  const guard = requireConfig();
  if (guard) return guard;

  const { error } = await supabase.from('campus_updates').delete().eq('id', id);
  return { data: null, error };
}

export async function uploadCampusUpdateImage(file, isGuestImage = false, bucket = 'gallery-images') {
  const guard = requireConfig();
  if (guard) return guard;

  const validationError = validateImageFile(file);
  if (validationError) return { url: null, error: new Error(validationError) };

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_').slice(-80);
  const subfolder = isGuestImage ? 'campus-updates/guest-images' : 'campus-updates/main-images';
  const path = `${subfolder}/${Date.now()}-${safeName}`;

  const { error } = await supabase.storage
    .from(bucket)
    .upload(path, file, { cacheControl: '3600', upsert: false });

  if (error) return { url: null, error };

  const { data } = supabase.storage.from(bucket).getPublicUrl(path);
  return { url: data.publicUrl, error: null };
}
