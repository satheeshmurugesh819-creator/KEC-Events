/**
 * Student bulk-upload helpers: parse .xlsx/.xls/.csv, validate the required
 * hall ticket column, normalise hall ticket numbers (preserving them as text),
 * and build the downloadable Excel template.
 *
 * A file only needs a Hall Ticket Number column. A Student Name column is
 * optional and, when absent, the name is simply left blank. A headerless
 * single-column list of hall ticket numbers is also accepted.
 *
 * The spreadsheet library is imported dynamically so it never enters the public
 * website bundle — it is only loaded when an admin opens the add/upload section.
 */

import { normalizeEmail, normalizeHallTicket } from '../services/studentsService.js';

const MAX_FILE_BYTES = 10 * 1024 * 1024;
const HT_PATTERN = /^[A-Z0-9]{3,32}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const NAME_HEADERS = ['studentname', 'name', 'fullname'];
const EMAIL_HEADERS = ['email', 'studentemail', 'emailaddress', 'mail'];
const HT_HEADERS = [
  'htnumber',
  'htno',
  'ht',
  'hallticket',
  'hallticketnumber',
  'hallticketno',
];

function normHeader(value) {
  return String(value ?? '').toLowerCase().replace(/[^a-z0-9]/g, '');
}

async function loadXlsx() {
  const mod = await import('xlsx');
  return mod.default && mod.default.read ? mod.default : mod;
}

/**
 * Find the header row in the first few rows (tolerating a title row above it).
 * The hall ticket column is required; the name column is optional.
 */
function findHeaderRow(grid) {
  const scanLimit = Math.min(grid.length, 5);
  for (let r = 0; r < scanLimit; r += 1) {
    const row = grid[r] ?? [];
    const htCol = row.findIndex((c) => HT_HEADERS.includes(normHeader(c)));
    const emailCol = row.findIndex((c) => EMAIL_HEADERS.includes(normHeader(c)));
    if (htCol !== -1 && emailCol !== -1) {
      const nameCol = row.findIndex((c) => NAME_HEADERS.includes(normHeader(c)));
      return { headerIndex: r, htCol, emailCol, nameCol };
    }
  }
  return null;
}

/**
 * Parse and validate a roster file.
 *
 * @returns {Promise<{ error?: string, headerError?: string, total: number,
 *   rows: Array, invalid: Array, duplicates: Array }>}
 */
export async function parseStudentFile(file) {
  const result = { total: 0, rows: [], invalid: [], duplicates: [] };

  if (!file) return { ...result, error: 'Please choose a file to upload.' };
  if (file.size > MAX_FILE_BYTES) {
    return { ...result, error: 'That file is larger than 10 MB. Please split it and try again.' };
  }

  let grid;
  try {
    const XLSX = await loadXlsx();
    const buffer = await file.arrayBuffer();
    const workbook = XLSX.read(buffer, { type: 'array' });
    const sheetName = workbook.SheetNames[0];
    if (!sheetName) return { ...result, error: 'The file has no worksheets.' };
    const sheet = workbook.Sheets[sheetName];
    grid = XLSX.utils.sheet_to_json(sheet, { header: 1, raw: false, defval: '' });
  } catch {
    return { ...result, error: 'Could not read that file. Upload a valid .xlsx, .xls or .csv file.' };
  }

  if (!Array.isArray(grid) || grid.length === 0) {
    return { ...result, error: 'The file is empty.' };
  }

  const header = findHeaderRow(grid);

  if (!header) {
    return {
      ...result,
      headerError:
        'File must include both "HT Number" and "Email" columns. Download the template for an example.',
    };
  }

  const htCol = header.htCol;
  const emailCol = header.emailCol;
  const nameCol = header.nameCol;
  const dataRows = grid.slice(header.headerIndex + 1);

  const seenHt = new Set();
  const seenEmail = new Set();

  dataRows.forEach((row, i) => {
    const cells = row ?? [];
    const htRaw = cells[htCol];
    const emailRaw = cells[emailCol];
    const rawHtText = String(htRaw ?? '').trim();
    const rawEmailText = String(emailRaw ?? '').trim();
    const ht = normalizeHallTicket(htRaw);
    const email = normalizeEmail(emailRaw);
    const name = nameCol === -1 ? '' : String(cells[nameCol] ?? '').trim();
    const rowNumber = header.headerIndex + 1 + i + 1;

    // Skip completely blank rows silently.
    if (!rawHtText && !rawEmailText && !name) return;

    if (!rawHtText || !rawEmailText) {
      result.invalid.push({
        rowNumber,
        message: 'Both hall ticket number and email are required.',
        hallTicketNo: ht,
      });
      result.total += 1;
      return;
    }
    if (!HT_PATTERN.test(ht)) {
      result.invalid.push({
        rowNumber,
        message: 'Hall ticket number must contain only letters and digits (3–32 characters).',
        hallTicketNo: ht,
      });
      result.total += 1;
      return;
    }
    if (!EMAIL_REGEX.test(email)) {
      result.invalid.push({
        rowNumber,
        message: 'Student email address is invalid.',
        hallTicketNo: ht,
      });
      result.total += 1;
      return;
    }
    if (seenHt.has(ht) || seenEmail.has(email)) {
      result.duplicates.push({ rowNumber, hallTicketNo: ht, email });
      result.total += 1;
      return;
    }

    seenHt.add(ht);
    seenEmail.add(email);
    result.total += 1;
    result.rows.push({ rowNumber, fullName: name, email, hallTicketNo: ht });
  });

  if (result.total === 0) {
    return {
      ...result,
      headerError:
        'No student rows were found. Add rows under "HT Number" and "Email".',
    };
  }

  return result;
}

/** Trigger a download of the sample roster template (.xlsx). */
export async function downloadStudentTemplate() {
  const XLSX = await loadXlsx();
  const rows = [
    ['HT Number', 'Email'],
    ['21A51A0501', '21a51a0501@kec.ac.in'],
    ['22A51A0512', '22a51a0512@kec.ac.in'],
    ['23A51A0520', '23a51a0520@kec.ac.in'],
  ];
  const sheet = XLSX.utils.aoa_to_sheet(rows);
  sheet['!cols'] = [{ wch: 20 }, { wch: 30 }];

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, sheet, 'Students');
  XLSX.writeFile(workbook, 'student-upload-template.xlsx');
}
