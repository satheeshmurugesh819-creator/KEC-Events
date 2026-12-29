import { supabase, isSupabaseConfigured } from '../lib/supabase.js';

function toActivity(row) {
  return {
    id: row.id,
    title: row.title || '',
    description: row.description || '',
    startAt: row.start_at,
    endAt: row.end_at,
    websiteUrl: row.website_url || '',
    isPublished: row.is_published !== false,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function toRow(values) {
  return {
    id: values.id,
    title: values.title,
    description: values.description || null,
    start_at: values.startAt,
    end_at: values.endAt,
    website_url: values.websiteUrl,
    is_published: values.isPublished !== false,
  };
}

function isMissingTable(error) {
  return Boolean(
    error &&
      (error.code === 'PGRST205' ||
        /schema cache|does not exist/i.test(error.message || '')),
  );
}

const notConfigured = () => ({ data: null, error: new Error('Supabase is not configured.') });

/**
 * Public homepage countdown: returns the single most relevant active/upcoming
 * activity (published, with a valid date range, and not yet ended). Prefers an
 * activity that is currently live, picking the one that ends soonest; otherwise
 * returns the next to begin. Returns { data: null } when nothing qualifies or
 * the table is missing. The full record (title, description, website_url) is
 * returned so the homepage banner can show the name and validate the link.
 */
export async function fetchActiveUpcomingActivity() {
  if (!isSupabaseConfigured || !supabase) return { data: null, error: null };

  const nowMs = Date.now();
  const { data, error } = await supabase
    .from('upcoming_activities')
    .select('*')
    .eq('is_published', true)
    .gt('end_at', new Date(nowMs).toISOString())
    .order('start_at', { ascending: true });

  if (error) {
    if (isMissingTable(error)) return { data: null, error: null };
    return { data: null, error };
  }

  const rows = (data ?? [])
    .map(toActivity)
    .filter((row) => {
      const startMs = new Date(row.startAt).getTime();
      const endMs = new Date(row.endAt).getTime();
      return Number.isFinite(startMs) && Number.isFinite(endMs) && endMs > nowMs;
    });

  if (rows.length === 0) return { data: null, error: null };

  const live = rows.filter((row) => new Date(row.startAt).getTime() <= nowMs);

  if (live.length > 0) {
    const chosen = live.reduce((a, b) =>
      new Date(a.endAt).getTime() <= new Date(b.endAt).getTime() ? a : b,
    );
    return { data: chosen, error: null };
  }

  const chosen = rows.reduce((a, b) =>
    new Date(a.startAt).getTime() <= new Date(b.startAt).getTime() ? a : b,
  );
  return { data: chosen, error: null };
}

export async function fetchAllUpcomingActivities(includeUnpublished = false) {
  if (!isSupabaseConfigured || !supabase) return { data: [], error: null };

  let query = supabase
    .from('upcoming_activities')
    .select('*')
    .order('start_at', { ascending: true });

  if (!includeUnpublished) {
    query = query.eq('is_published', true);
  }

  const { data, error } = await query;
  if (error) {
    if (isMissingTable(error)) return { data: [], error: null };
    return { data: null, error };
  }
  return { data: (data ?? []).map(toActivity), error: null };
}

/**
 * Public upcoming-activities list: returns every published activity that has
 * not yet ended, ordered so the nearest upcoming activity appears first.
 * Full title and description are included for public display. Returns an empty
 * array when nothing qualifies or the table is missing.
 */
export async function fetchPublishedUpcomingActivities() {
  if (!isSupabaseConfigured || !supabase) return { data: [], error: null };

  const { data, error } = await supabase
    .from('upcoming_activities')
    .select('*')
    .eq('is_published', true)
    .gte('end_at', new Date().toISOString())
    .order('start_at', { ascending: true });

  if (error) {
    if (isMissingTable(error)) return { data: [], error: null };
    return { data: null, error };
  }
  return { data: (data ?? []).map(toActivity), error: null };
}

export async function fetchUpcomingActivityById(id) {
  if (!id) return { data: null, error: null };
  if (!isSupabaseConfigured || !supabase) return { data: null, error: null };

  const { data, error } = await supabase
    .from('upcoming_activities')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) {
    if (isMissingTable(error)) return { data: null, error: null };
    return { data: null, error };
  }
  return { data: data ? toActivity(data) : null, error: null };
}

export async function createUpcomingActivity(values) {
  if (!isSupabaseConfigured || !supabase) return notConfigured();

  const id = values.id || `ua-${crypto.randomUUID()}`;
  const { data, error } = await supabase
    .from('upcoming_activities')
    .insert(toRow({ ...values, id }))
    .select()
    .single();

  if (error) return { data: null, error };
  return { data: data ? toActivity(data) : null, error: null };
}

export async function updateUpcomingActivity(id, values) {
  if (!isSupabaseConfigured || !supabase) return notConfigured();

  const { data, error } = await supabase
    .from('upcoming_activities')
    .update(toRow({ ...values, id }))
    .eq('id', id)
    .select()
    .single();

  if (error) return { data: null, error };
  return { data: data ? toActivity(data) : null, error: null };
}

export async function deleteUpcomingActivity(id) {
  if (!isSupabaseConfigured || !supabase) return notConfigured();

  const { error } = await supabase.from('upcoming_activities').delete().eq('id', id);
  return { data: null, error };
}

/**
 * Subscribe to realtime changes so the homepage banner refreshes automatically
 * when an admin publishes, edits, or deletes an activity. Returns an unsubscribe
 * function. Safe no-op when Supabase Realtime is unavailable.
 */
export function subscribeToUpcomingActivities(onChange) {
  if (!isSupabaseConfigured || !supabase || typeof onChange !== 'function') {
    return () => {};
  }

  try {
    const channel = supabase
      .channel('upcoming-activities-changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'upcoming_activities' },
        () => onChange(),
      )
      .subscribe();

    return () => {
      try {
        supabase.removeChannel(channel);
      } catch {
        // ignore teardown errors
      }
    };
  } catch {
    return () => {};
  }
}
