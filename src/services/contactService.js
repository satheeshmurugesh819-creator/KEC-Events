import { supabase, isSupabaseConfigured } from '../lib/supabase.js';

function toContact(row) {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    subject: row.subject,
    reason: row.reason,
    message: row.message,
    status: row.status ?? 'unread',
    createdAt: row.created_at,
  };
}

function requireConfig() {
  if (!isSupabaseConfigured || !supabase) {
    return { data: null, error: new Error('Supabase is not configured.') };
  }
  return null;
}

export async function submitContactMessage({ name, email, subject, reason, message }) {
  // Demo mode: Supabase not configured — simulate a successful submission.
  if (!isSupabaseConfigured || !supabase) {
    return { ok: true, error: null };
  }

  const { error } = await supabase.from('contacts').insert({
    name: name.trim(),
    email: email.trim(),
    subject: subject.trim(),
    reason: reason || 'General Enquiry',
    message: message.trim(),
  });

  if (error) return { ok: false, error };
  return { ok: true, error: null };
}

export async function fetchAllContacts() {
  const guard = requireConfig();
  if (guard) return guard;

  const { data, error } = await supabase
    .from('contacts')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) return { data: null, error };

  return { data: (data ?? []).map(toContact), error: null };
}

export async function updateContactStatus(id, status) {
  const guard = requireConfig();
  if (guard) return guard;

  const { error } = await supabase.from('contacts').update({ status }).eq('id', id);
  return { data: null, error };
}

export async function deleteContact(id) {
  const guard = requireConfig();
  if (guard) return guard;

  const { error } = await supabase.from('contacts').delete().eq('id', id);
  return { data: null, error };
}