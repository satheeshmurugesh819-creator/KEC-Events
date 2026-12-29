import { supabase, isSupabaseConfigured } from '../lib/supabase.js';
import {
  GALLERY_ALBUMS as STATIC_ALBUMS,
  GALLERY_PHOTOS as STATIC_PHOTOS,
} from '../data/gallery.js';

function toAlbum(row) {
  return {
    id: row.id,
    eventId: row.event_id,
    eventName: row.event_name,
    category: row.category,
    date: row.date,
    venue: row.venue,
    description: row.description,
    image: row.image,
    clubId: row.club_id,
    featured: row.featured,
  };
}

function toPhoto(row) {
  return {
    id: row.id,
    albumId: row.album_id,
    eventId: row.event_id,
    eventName: row.event_name,
    category: row.category,
    date: row.date,
    venue: row.venue,
    image: row.image,
    thumbnail: row.thumbnail,
    caption: row.caption,
    clubId: row.club_id,
    featured: row.featured,
  };
}

export async function fetchGalleryAlbums() {
  if (!isSupabaseConfigured || !supabase) {
    return { data: STATIC_ALBUMS, error: null };
  }

  const { data, error } = await supabase
    .from('gallery_albums')
    .select('*')
    .order('date', { ascending: false });

  if (error) return { data: null, error };

  return { data: (data ?? []).map(toAlbum), error: null };
}

export async function fetchGalleryPhotos() {
  if (!isSupabaseConfigured || !supabase) {
    return { data: STATIC_PHOTOS, error: null };
  }

  const { data, error } = await supabase
    .from('gallery_photos')
    .select('*')
    .order('date', { ascending: false });

  if (error) return { data: null, error };

  return { data: (data ?? []).map(toPhoto), error: null };
}

export async function fetchGalleryAlbumById(id) {
  if (!id) return { data: null, error: null };
  if (!isSupabaseConfigured || !supabase) {
    return { data: STATIC_ALBUMS.find((a) => a.id === id) ?? null, error: null };
  }

  const { data, error } = await supabase
    .from('gallery_albums')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) return { data: null, error };
  return { data: data ? toAlbum(data) : null, error: null };
}

export async function fetchGalleryPhotosByAlbum(albumId) {
  if (!albumId) return { data: [], error: null };
  if (!isSupabaseConfigured || !supabase) {
    return { data: STATIC_PHOTOS.filter((p) => p.albumId === albumId), error: null };
  }

  const { data, error } = await supabase
    .from('gallery_photos')
    .select('*')
    .eq('album_id', albumId)
    .order('date', { ascending: false });

  if (error) return { data: null, error };

  return { data: (data ?? []).map(toPhoto), error: null };
}

function requireConfig() {
  if (!isSupabaseConfigured || !supabase) {
    return { data: null, error: new Error('Supabase is not configured.') };
  }
  return null;
}

function toAlbumRow(v) {
  return {
    id: v.id,
    event_id: v.eventId || null,
    event_name: v.eventName,
    category: v.category,
    date: v.date || null,
    venue: v.venue || null,
    description: v.description || null,
    image: v.image || null,
    club_id: v.clubId || null,
    featured: Boolean(v.featured),
  };
}

// Maps DB column -> the camelCase field(s) that supply it, so a partial update
// can write only the columns the caller actually provided.
const ALBUM_KEY_MAP = {
  event_id: ['eventId'],
  event_name: ['eventName'],
  category: ['category'],
  date: ['date'],
  venue: ['venue'],
  description: ['description'],
  image: ['image'],
  club_id: ['clubId'],
  featured: ['featured'],
};

const PHOTO_KEY_MAP = {
  album_id: ['albumId'],
  event_id: ['eventId'],
  event_name: ['eventName'],
  category: ['category'],
  date: ['date'],
  venue: ['venue'],
  image: ['image'],
  thumbnail: ['thumbnail'],
  caption: ['caption'],
  club_id: ['clubId'],
  featured: ['featured'],
};

// Keeps only the columns whose source field was present in `values`. Without
// this, a targeted update such as `{ featured: true }` would null every other
// column, because toAlbumRow/toPhotoRow build a complete row.
function pickSupplied(row, keyMap, values) {
  const patch = {};
  for (const [column, sources] of Object.entries(keyMap)) {
    if (sources.some((source) => source in values)) {
      patch[column] = row[column];
    }
  }
  return patch;
}

function toPhotoRow(v) {
  return {
    id: v.id,
    album_id: v.albumId || null,
    event_id: v.eventId || null,
    event_name: v.eventName,
    category: v.category,
    date: v.date || null,
    venue: v.venue || null,
    image: v.image || null,
    thumbnail: v.thumbnail || null,
    caption: v.caption || null,
    club_id: v.clubId || null,
    featured: Boolean(v.featured),
  };
}

export async function createAlbum(values) {
  const guard = requireConfig();
  if (guard) return guard;

  const id = values.id || crypto.randomUUID();
  const { data, error } = await supabase
    .from('gallery_albums')
    .insert(toAlbumRow({ ...values, id }))
    .select()
    .single();

  if (error) return { data: null, error };
  return { data: data ? toAlbum(data) : null, error: null };
}

export async function updateAlbum(id, values) {
  const guard = requireConfig();
  if (guard) return guard;

  const { data, error } = await supabase
    .from('gallery_albums')
    .update(pickSupplied(toAlbumRow(values), ALBUM_KEY_MAP, values))
    .eq('id', id)
    .select()
    .single();

  if (error) return { data: null, error };
  return { data: data ? toAlbum(data) : null, error: null };
}

export async function deleteAlbum(id) {
  const guard = requireConfig();
  if (guard) return guard;

  const { error } = await supabase.from('gallery_albums').delete().eq('id', id);
  return { data: null, error };
}

export async function createPhoto(values) {
  const guard = requireConfig();
  if (guard) return guard;

  const id = values.id || crypto.randomUUID();
  const { data, error } = await supabase
    .from('gallery_photos')
    .insert(toPhotoRow({ ...values, id }))
    .select()
    .single();

  if (error) return { data: null, error };
  return { data: data ? toPhoto(data) : null, error: null };
}

export async function updatePhoto(id, values) {
  const guard = requireConfig();
  if (guard) return guard;

  const { data, error } = await supabase
    .from('gallery_photos')
    .update(pickSupplied(toPhotoRow(values), PHOTO_KEY_MAP, values))
    .eq('id', id)
    .select()
    .single();

  if (error) return { data: null, error };
  return { data: data ? toPhoto(data) : null, error: null };
}

export async function deletePhoto(id) {
  const guard = requireConfig();
  if (guard) return guard;

  const { error } = await supabase.from('gallery_photos').delete().eq('id', id);
  return { data: null, error };
}

const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

export function validateImageFile(file) {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return 'Only JPG, PNG or WEBP images are allowed.';
  }
  if (file.size > MAX_IMAGE_SIZE) {
    return 'Image size is too large. Please choose a smaller image.';
  }
  return null;
}

export async function uploadImageToStorage(file, folder = 'gallery-images') {
  const guard = requireConfig();
  if (guard) return guard;

  const validationError = validateImageFile(file);
  if (validationError) return { url: null, error: new Error(validationError) };

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_').slice(-80);
  const path = `${Date.now()}-${safeName}`;

  const { error } = await supabase.storage
    .from(folder)
    .upload(path, file, { cacheControl: '3600', upsert: false });

  if (error) return { url: null, error };

  const { data } = supabase.storage.from(folder).getPublicUrl(path);
  return { url: data.publicUrl, error: null };
}