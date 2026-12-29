const STORAGE_KEY = 'kec_admin_credentials';

export function normalizeAdminEmail(value) {
  return typeof value === 'string' ? value.trim().toLowerCase() : '';
}

export function normalizeAdminRollNumber(value) {
  return typeof value === 'string' ? value.trim().toUpperCase().replace(/\s+/g, '') : '';
}

export function getSavedAdminCredentials() {
  if (typeof window === 'undefined' || !window.localStorage) return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    const email = normalizeAdminEmail(parsed?.email);
    const rollNumber = normalizeAdminRollNumber(parsed?.rollNumber);
    if (!email || !rollNumber) return null;
    return { email, rollNumber };
  } catch {
    return null;
  }
}

export function saveAdminCredentials({ email, rollNumber }) {
  if (typeof window === 'undefined' || !window.localStorage) {
    return { data: null, error: new Error('Local storage is not available.') };
  }

  const normalizedEmail = normalizeAdminEmail(email);
  const normalizedRoll = normalizeAdminRollNumber(rollNumber);

  if (!normalizedEmail || !normalizedRoll) {
    return { data: null, error: new Error('Admin Email and Admin Roll Number are required.') };
  }

  const payload = {
    email: normalizedEmail,
    rollNumber: normalizedRoll,
  };

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    return { data: payload, error: null };
  } catch {
    return { data: null, error: new Error('Could not save admin credentials.') };
  }
}

export function verifyAdminCredentials({ email, rollNumber }) {
  const saved = getSavedAdminCredentials();
  if (!saved) {
    return { configured: false, authorized: true };
  }

  const enteredEmail = normalizeAdminEmail(email);
  const enteredRoll = normalizeAdminRollNumber(rollNumber);

  const authorized =
    Boolean(enteredEmail) &&
    Boolean(enteredRoll) &&
    enteredEmail === saved.email &&
    enteredRoll === saved.rollNumber;

  return { configured: true, authorized };
}
