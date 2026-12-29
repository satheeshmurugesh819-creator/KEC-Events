/**
 * ============================================================================
 * OFFLINE FALLBACK SITE SETTINGS — used only if the database is unreachable.
 * ============================================================================
 *
 * The values admins actually edit live in the database:
 *   Admin panel  ->  /admin/settings
 *   (single row in public.site_settings)
 *
 * That database row is the SINGLE SOURCE OF TRUTH. These constants exist purely
 * so the module shape stays stable, and they are intentionally EMPTY.
 *
 * Why they must stay empty: a guessed phone number or handle in this file would
 * silently replace the value the admin actually saved whenever the database is
 * briefly unreachable. A fabricated contact number on a public website is worse
 * than a blank one, so nothing is ever hardcoded here. The college confirms its
 * own contact details in the admin panel, never in source code.
 */

/** Admin-controlled contact number. Empty: never guess a phone number. */
export const CONTACT_NUMBER = '';

/** Admin-controlled official college WhatsApp number. Empty: never guess one. */
export const WHATSAPP_NUMBER = '';

/**
 * Official college Instagram PAGE url, entered by an admin.
 * Empty: this must be the college's own page, never a personal or guessed
 * account. Until an admin saves it the Instagram link is not rendered.
 */
export const INSTAGRAM_URL = '';

/** Admin-controlled official college website url. Empty: never guess one. */
export const WEBSITE_URL = '';

/**
 * Address and email are seeded by migration f18 and are admin-editable, so they
 * intentionally have no fallback constant here either.
 */