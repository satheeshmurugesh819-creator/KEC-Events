import { supabase, isSupabaseConfigured } from '../lib/supabase.js';

const INTERNAL_EMAIL_DOMAIN = 'students.kec.local';

export function normalizeEmail(value) {
  return String(value ?? '').trim().toLowerCase();
}

export function normalizeHallTicket(value) {
  return String(value ?? '').trim().toUpperCase().replace(/\s+/g, '');
}

/**
 * Students sign in with a hall ticket number only. Each roster row still needs
 * an Auth identity internally, so rows without a real email get a deterministic
 * address derived from the hall ticket. This value is never shown to students.
 */
export function internalEmailFor(hallTicketNo) {
  const hall = normalizeHallTicket(hallTicketNo);
  if (!hall) return `student-${crypto.randomUUID()}@${INTERNAL_EMAIL_DOMAIN}`;
  return `ht-${hall.toLowerCase()}@${INTERNAL_EMAIL_DOMAIN}`;
}

function toStudent(row) {
  return {
    id: row.id,
    fullName: row.full_name ?? '',
    email: row.email ?? '',
    hallTicketNo: row.hall_ticket_no ?? '',
    isActive: row.is_active !== false,
  };
}

function requireConfig() {
  if (!isSupabaseConfigured || !supabase) {
    return { data: null, error: new Error('Supabase is not configured.') };
  }
  return null;
}

export async function fetchAllStudents() {
  if (!isSupabaseConfigured || !supabase) {
    return { data: [], error: null };
  }

  const { data, error } = await supabase
    .from('students')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) return { data: null, error };
  return { data: (data ?? []).map(toStudent), error: null };
}

export async function fetchStudentById(id) {
  if (!id) return { data: null, error: null };
  if (!isSupabaseConfigured || !supabase) {
    return { data: null, error: null };
  }

  const { data, error } = await supabase
    .from('students')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) return { data: null, error };
  return { data: data ? toStudent(data) : null, error: null };
}

function toStudentRow(values) {
  const hall = normalizeHallTicket(values.hallTicketNo);
  const providedEmail = normalizeEmail(values.email);
  return {
    full_name: String(values.fullName ?? '').trim(),
    email: providedEmail || internalEmailFor(hall),
    hall_ticket_no: hall,
    is_active: values.isActive !== false,
  };
}

export async function createStudent(values) {
  const guard = requireConfig();
  if (guard) return guard;

  const { data, error } = await supabase
    .from('students')
    .insert(toStudentRow(values))
    .select()
    .single();

  if (error) return { data: null, error };
  return { data: data ? toStudent(data) : null, error: null };
}

export async function updateStudent(id, values) {
  const guard = requireConfig();
  if (guard) return guard;

  const { data, error } = await supabase
    .from('students')
    .update(toStudentRow(values))
    .eq('id', id)
    .select()
    .single();

  if (error) return { data: null, error };
  return { data: data ? toStudent(data) : null, error: null };
}

export async function deleteStudent(id) {
  const guard = requireConfig();
  if (guard) return guard;

  const { error } = await supabase.from('students').delete().eq('id', id);
  return { data: null, error };
}

export async function setStudentActive(id, isActive) {
  const guard = requireConfig();
  if (guard) return guard;

  const { error } = await supabase
    .from('students')
    .update({ is_active: Boolean(isActive) })
    .eq('id', id);

  return { data: null, error };
}

function friendlyImportError(error) {
  const message = error?.message || '';
  if (/idx_students_hall_ticket_unique|hall_ticket/i.test(message) && /duplicate|unique/i.test(message)) {
    return 'Duplicate hall ticket number.';
  }
  if (/idx_students_email_unique|email/i.test(message) && /duplicate|unique/i.test(message)) {
    return 'A student with this hall ticket/email already exists.';
  }
  return message || 'Could not import this row.';
}

const IMPORT_CHUNK_SIZE = 500;

/**
 * Bulk-import roster rows that have already passed format validation and
 * within-file de-duplication (see src/utils/studentImport.js).
 *
 * Skips hall ticket numbers that already exist in the database and reports
 * exactly which rows were imported, which were duplicates, and which failed.
 *
 * @param {Array<{ fullName: string, hallTicketNo: string, rowNumber: number }>} rows
 */
export async function importStudents(rows) {
  const empty = { imported: 0, dbDuplicates: [], rowErrors: [] };
  const guard = requireConfig();
  if (guard) return { data: null, error: guard.error };
  if (!Array.isArray(rows) || rows.length === 0) return { data: empty, error: null };

  // Load the set of hall ticket numbers and emails already on the roster so
  // duplicates are skipped without depending on a conflict target.
  const { data: existing, error: existingError } = await supabase
    .from('students')
    .select('hall_ticket_no, email');

  if (existingError) return { data: null, error: existingError };

  const existingHtSet = new Set((existing ?? []).map((r) => normalizeHallTicket(r.hall_ticket_no)));
  const existingEmailSet = new Set((existing ?? []).map((r) => normalizeEmail(r.email)));
  const seenHt = new Set();
  const seenEmail = new Set();
  const toInsert = [];
  const dbDuplicates = [];

  for (const row of rows) {
    const ht = normalizeHallTicket(row.hallTicketNo);
    const mail = normalizeEmail(row.email);
    if (
      existingHtSet.has(ht) ||
      seenHt.has(ht) ||
      (mail && (existingEmailSet.has(mail) || seenEmail.has(mail)))
    ) {
      dbDuplicates.push(row);
      continue;
    }
    seenHt.add(ht);
    if (mail) seenEmail.add(mail);
    toInsert.push(row);
  }

  const rowErrors = [];
  let imported = 0;

  for (let i = 0; i < toInsert.length; i += IMPORT_CHUNK_SIZE) {
    const chunk = toInsert.slice(i, i + IMPORT_CHUNK_SIZE);
    const payload = chunk.map((r) =>
      toStudentRow({ fullName: r.fullName, email: r.email, hallTicketNo: r.hallTicketNo }),
    );

    const { data, error } = await supabase.from('students').insert(payload).select('id');

    if (!error) {
      imported += (data ?? []).length;
      continue;
    }

    // A chunk failed (e.g. a race-inserted duplicate). Retry row-by-row so the
    // summary can name exactly which records failed and why.
    for (const row of chunk) {
      const { error: oneError } = await supabase
        .from('students')
        .insert(toStudentRow({ fullName: row.fullName, email: row.email, hallTicketNo: row.hallTicketNo }))
        .select('id')
        .single();

      if (oneError) {
        rowErrors.push({
          rowNumber: row.rowNumber,
          hallTicketNo: row.hallTicketNo,
          message: friendlyImportError(oneError),
        });
      } else {
        imported += 1;
      }
    }
  }

  return { data: { imported, dbDuplicates, rowErrors }, error: null };
}
