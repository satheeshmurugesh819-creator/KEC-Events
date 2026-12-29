# Admin & Authentication System Setup

The College Events website has two separate sign-in systems:

1. **Student login** (Feature 22) — gates the public college events portal. There is
   no public registration: an admin maintains the roster, and a student signs in
   with their **Email + Hall Ticket Number**, then confirms an **email OTP**.
2. **Admin Panel** (Feature 12) — a password login for content management.

All data is served from Supabase.

## Status

| Item | State |
| --- | --- |
| Supabase project | `szirngbampnjwndpcvec` (configured in `.env`) |
| Schema + RLS + Storage | Applied |
| Public college events portal | **Gated** — student login required |
| Student roster (`students`) | Admin-managed, no public registration |
| `student-login` edge function | Deployed (`--no-verify-jwt`) |
| Seed data | Loaded (clubs, events, announcements, results, albums, photos) |
| Admin user | Configured, email confirmed, `role = 'admin'` |
| Auto profile creation | `on_auth_user_created` trigger installed |
| Public contact form | Working (anon `INSERT` allowed) |
| Gallery image upload | Working (`gallery-images` bucket, admin-only writes) |

---

## 1. Environment

Configured in `.env`:

```env
VITE_SUPABASE_URL=https://szirngbampnjwndpcvec.supabase.co
VITE_SUPABASE_ANON_KEY=sb_publishable_...
```

Only the publishable/anon key belongs in the browser. **Never** put the `service_role` key in `.env`.

---

## 2. Admin Login & Credentials

| | |
| --- | --- |
| URL | http://localhost:5173/admin/login |
| Email | Configured in Supabase Auth / `.env` (`ADMIN_EMAIL`) |
| Password | Configured in Supabase Auth / `.env` (`ADMIN_PASSWORD`) |

---

## 3. Student Login (Gated Portal)

- Sign-in URL: `/student/login`.
- A student enters their **College Email** and **Hall Ticket Number**. The
  `student-login` edge function checks this pair against the active `students`
  roster (service role only — the roster is never exposed to the browser).
- If it matches, Supabase Auth emails a **6-digit OTP**. The student enters the
  code to finish signing in.
- After a session exists, the app calls the `is_active_student()` /
  `current_student_profile()` RPCs. A valid session alone is **not** enough — the
  email must still be on the active roster, so deactivating a student in the
  Admin Panel revokes access.
- Every public route (`/`, `/events`, `/clubs`, `/announcements`,
  `/campus-updates`, `/results`, `/gallery`, `/about`, `/contact`) is behind this
  gate. Signed-in admins are also allowed through.
- Admins manage the roster at **Admin Panel → Students** (`/admin/students`):
  add, edit, activate/deactivate, and delete students.

### One-time setup for the OTP email

In the Supabase dashboard, make sure the email template includes the token so
students receive a code (not only a magic link):

1. **Authentication → Email Templates → Magic Link** (the template used by
   `signInWithOtp`).
2. Include `{{ .Token }}` in the email body, e.g.:
   `Your KEC College Events verification code is {{ .Token }}`.

---

## 4. SQL Migration

- Existing database that previously had student auth: run
  `supabase/migrations/f21_remove_student_auth.sql`, then add the student-login
  backend with `supabase/migrations/f22_students.sql`.
- Existing database that already ran `f21`: just run
  `supabase/migrations/f22_students.sql`.
- Fresh setup: `supabase/schema.sql` already reflects the current state.

## 5. Edge Function

Deploy the student-login function (no JWT, since it is called before sign-in):

```bash
supabase functions deploy student-login --no-verify-jwt
```

`SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are provided automatically to edge
functions — do not add them to `.env`.

