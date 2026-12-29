// Shared URL helpers.
//
// Admin-entered links are stored as free text, so before we render them as
// clickable anchors we make sure they are well-formed and use a safe scheme.
// Anything that is not an absolute http(s) URL is rejected, which keeps
// relative links and `javascript:`/`data:` URLs from reaching the DOM as hrefs.

export function isSafeHttpUrl(value) {
  if (typeof value !== 'string' || !value.trim()) return false;
  try {
    const url = new URL(value.trim());
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}
