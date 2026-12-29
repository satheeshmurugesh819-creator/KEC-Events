// Generates supabase/seed.sql from the existing Feature 1–10 sample data files.
// Run: node scripts/generate-seed.js
import { writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { CLUBS } from '../src/data/clubs.js';
import { EVENTS } from '../src/data/events.js';
import { ANNOUNCEMENTS } from '../src/data/announcements.js';
import { RESULTS } from '../src/data/results.js';
import { GALLERY_ALBUMS, GALLERY_PHOTOS } from '../src/data/gallery.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outFile = join(__dirname, '..', 'supabase', 'seed.sql');

function esc(value) {
  if (value === null || value === undefined) return 'NULL';
  if (typeof value === 'boolean') return value ? 'true' : 'false';
  if (Array.isArray(value)) return `'${JSON.stringify(value).replace(/'/g, "''")}'::jsonb`;
  return `'${String(value).replace(/'/g, "''")}'`;
}

function insertInto(table, cols, rows) {
  const header = `insert into public.${table} (${cols.join(', ')}) values\n`;
  const lines = rows.map((row, i) => {
    const values = cols.map((col) => esc(row[col])).join(', ');
    return `  (${values})${i === rows.length - 1 ? ';' : ','}`;
  });
  return `${header}${lines.join('\n')}\n`;
}

mkdirSync(join(__dirname, '..', 'supabase'), { recursive: true });

const sql = [];

sql.push(`-- Generated from the KEC sample data files at src/data/*.js.
-- Run AFTER supabase/schema.sql in the Supabase SQL Editor.`);

sql.push('');
sql.push('-- Clubs');
sql.push(
  insertInto('clubs', ['id','name','slug','category','image','short_description','description','mission','activities','coordinator','department','contact','email'], CLUBS),
);

sql.push('-- Events');
sql.push(
  insertInto(
    'events',
    ['id','title','slug','category','image','date','date_iso','time','venue','description','status','organizer','coordinator','contact','email','schedule','eligibility','rules','notice','official_link','club_id'],
    EVENTS.map((event) => ({
      ...event,
      date_iso: event.dateISO,
      official_link: event.officialLink ?? null,
      club_id: event.clubId ?? null,
    })),
  ),
);

sql.push('-- Announcements');
sql.push(
  insertInto(
    'announcements',
    ['id','title','slug','category','description','full_description','published_date','updated_date','department','organizer','important','featured','event_id','club_id','official_link'],
    ANNOUNCEMENTS.map((a) => ({
      ...a,
      full_description: a.fullDescription ?? null,
      published_date: a.publishedDate,
      updated_date: a.updatedDate ?? null,
      event_id: a.eventId ?? null,
      club_id: a.clubId ?? null,
      official_link: a.officialLink ?? null,
    })),
  ),
);

sql.push('-- Results');
sql.push(
  insertInto(
    'results',
    ['id','event_id','event_name','category','date','venue','winner','winner_image','winner_department','winner_year','runner_up','runner_up_image','third_place','third_place_image','special_awards','prize','description','organizer','club_id','featured'],
    RESULTS.map((r) => ({
      ...r,
      event_id: r.eventId ?? null,
      winner_image: r.winnerImage ?? null,
      runner_up_image: r.runnerUpImage ?? null,
      third_place_image: r.thirdPlaceImage ?? null,
      special_awards: r.specialAwards ?? [],
      club_id: r.clubId ?? null,
    })),
  ),
);

sql.push('-- Gallery albums');
sql.push(
  insertInto(
    'gallery_albums',
    ['id','event_id','event_name','category','date','venue','description','image','club_id','featured'],
    GALLERY_ALBUMS.map((a) => ({
      ...a,
      event_id: a.eventId ?? null,
      club_id: a.clubId ?? null,
    })),
  ),
);

sql.push('-- Gallery photos');
sql.push(
  insertInto(
    'gallery_photos',
    ['id','album_id','event_id','event_name','category','date','venue','image','thumbnail','caption','club_id','featured'],
    GALLERY_PHOTOS.map((p) => ({
      ...p,
      album_id: p.albumId,
      event_id: p.eventId ?? null,
      club_id: p.clubId ?? null,
    })),
  ),
);

writeFileSync(outFile, sql.join('\n'), 'utf8');

console.log(`Wrote ${outFile}`);
console.log(`Clubs: ${CLUBS.length}, Events: ${EVENTS.length}, Announcements: ${ANNOUNCEMENTS.length}, Results: ${RESULTS.length}, Albums: ${GALLERY_ALBUMS.length}, Photos: ${GALLERY_PHOTOS.length}`);