import { useEffect, useState } from 'react';
import { fetchSiteSettings, updateSiteSettings } from '../../services/siteSettingsService.js';
import {
  getSavedAdminCredentials,
  saveAdminCredentials,
} from '../../services/adminCredentialsService.js';
import { useAsyncData } from '../../hooks/useAsyncData.js';
import { useToast } from '../ui/Toast.jsx';
import { FormField, inputClass } from '../ui/FormControls.jsx';
import {
  toAbsoluteUrl,
  toMailtoHref,
  toTelHref,
  toWhatsAppHref,
} from '../../context/SiteConfigContext.jsx';

const EMPTY = {
  address: '',
  email: '',
  contactNumber: '',
  whatsappNumber: '',
  instagramUrl: '',
  websiteUrl: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function LinkPreview({ label, href }) {
  if (!href) return null;
  return (
    <p className="text-slate-500">
      {label} <span className="font-mono text-xs break-all">{href}</span>
    </p>
  );
}

/** Small heading used to separate the two settings groups on one form. */
function GroupHeading({ title, hint }) {
  return (
    <div className="border-t border-slate-100 pt-6 first:border-0 first:pt-0">
      <h3 className="font-display text-sm font-bold uppercase tracking-wider text-brand-800">
        {title}
      </h3>
      <p className="mt-1 text-xs text-slate-500">{hint}</p>
    </div>
  );
}

export default function AdminSettingsPage() {
  const { toast } = useToast();
  const [values, setValues] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [loadError, setLoadError] = useState(null);
  const { data, loading, error, revalidate } = useAsyncData(fetchSiteSettings, []);

  const [adminEmail, setAdminEmail] = useState('');
  const [adminRollNumber, setAdminRollNumber] = useState('');
  const [adminCredError, setAdminCredError] = useState(null);

  useEffect(() => {
    const saved = getSavedAdminCredentials();
    if (saved) {
      setAdminEmail(saved.email);
      setAdminRollNumber(saved.rollNumber);
    }
  }, []);

  useEffect(() => {
    if (data) {
      setValues({
        address: data.address ?? '',
        email: data.email ?? '',
        contactNumber: data.contactNumber ?? '',
        whatsappNumber: data.whatsappNumber ?? '',
        instagramUrl: data.instagramUrl ?? '',
        websiteUrl: data.websiteUrl ?? '',
      });
    }
  }, [data]);

  const update = (key, value) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (loadError) setLoadError(null);
  };

  const contactDigits = values.contactNumber.trim().replace(/\D/g, '');
  const contactTooShort = values.contactNumber.trim().length > 0 && contactDigits.length < 7;

  const whatsappDigits = values.whatsappNumber.trim().replace(/\D/g, '');
  const whatsappTooShort = values.whatsappNumber.trim().length > 0 && whatsappDigits.length < 7;

  const emailFilled = values.email.trim().length > 0;
  const emailInvalid = emailFilled && !EMAIL_REGEX.test(values.email.trim());

  // A link is invalid only when the admin typed something that cannot become a
  // working http(s) URL. Blank is allowed and means "hide this link".
  const instagramInvalid = values.instagramUrl.trim().length > 0 && !toAbsoluteUrl(values.instagramUrl);
  const websiteInvalid = values.websiteUrl.trim().length > 0 && !toAbsoluteUrl(values.websiteUrl);

  const canSave =
    !contactTooShort && !whatsappTooShort && !emailInvalid && !instagramInvalid && !websiteInvalid;

  const handleSave = async (e) => {
    e.preventDefault();
    if (!canSave) {
      setLoadError('Please fix the highlighted fields.');
      return;
    }

    setSaving(true);
    setLoadError(null);
    const { error } = await updateSiteSettings(values);
    setSaving(false);

    if (error) {
      setLoadError(error.message || 'Could not save the settings. Please try again.');
      toast('Failed to save settings.', 'error');
      return;
    }
    toast('Settings updated.', 'success');
    revalidate();
  };

  const reset = () => {
    setValues({
      address: data?.address ?? '',
      email: data?.email ?? '',
      contactNumber: data?.contactNumber ?? '',
      whatsappNumber: data?.whatsappNumber ?? '',
      instagramUrl: data?.instagramUrl ?? '',
      websiteUrl: data?.websiteUrl ?? '',
    });
    setLoadError(null);
  };

  const trimmedContact = values.contactNumber.trim();
  const trimmedWhatsApp = values.whatsappNumber.trim();
  const trimmedAddress = values.address.trim();
  const trimmedEmail = values.email.trim();
  const instagramHref = toAbsoluteUrl(values.instagramUrl);
  const websiteHref = toAbsoluteUrl(values.websiteUrl);

  const adminEmailTrimmed = adminEmail.trim();
  const adminRollTrimmed = adminRollNumber.trim();
  const adminEmailInvalid = adminEmailTrimmed.length > 0 && !EMAIL_REGEX.test(adminEmailTrimmed);

  const handleSaveAdminCredentials = (e) => {
    e.preventDefault();
    setAdminCredError(null);

    if (!adminEmailTrimmed || !adminRollTrimmed) {
      setAdminCredError('Both Admin Email and Admin Roll Number are required.');
      return;
    }

    if (!EMAIL_REGEX.test(adminEmailTrimmed)) {
      setAdminCredError('Enter a valid Admin Email address.');
      return;
    }

    const { data: saved, error: saveError } = saveAdminCredentials({
      email: adminEmailTrimmed,
      rollNumber: adminRollTrimmed,
    });

    if (saveError) {
      setAdminCredError(saveError.message || 'Could not save admin credentials.');
      toast('Failed to save admin credentials.', 'error');
      return;
    }

    setAdminEmail(saved.email);
    setAdminRollNumber(saved.rollNumber);
    toast('Admin credentials saved.', 'success');
  };

  return (
    <div className="space-y-5">
      <form onSubmit={handleSaveAdminCredentials} className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-100 md:p-8">
        <div className="max-w-xl">
          <GroupHeading
            title="Admin Access Credentials"
            hint="Only the exact saved Admin Email and Admin Roll Number combination will be authorized to access the Admin account."
          />

          <div className="mt-5 space-y-5">
            <FormField
              label="Admin Email"
              htmlFor="admin-auth-email"
              error={adminEmailInvalid ? 'Enter a valid email address, e.g. admin@kec.ac.in.' : null}
            >
              <input
                id="admin-auth-email"
                type="email"
                inputMode="email"
                autoComplete="off"
                value={adminEmail}
                onChange={(e) => {
                  setAdminEmail(e.target.value);
                  if (adminCredError) setAdminCredError(null);
                }}
                placeholder="admin@kec.ac.in"
                className={inputClass(adminEmailInvalid)}
              />
            </FormField>

            <FormField
              label="Admin Roll Number"
              htmlFor="admin-auth-roll-number"
            >
              <input
                id="admin-auth-roll-number"
                type="text"
                autoComplete="off"
                autoCapitalize="characters"
                spellCheck={false}
                value={adminRollNumber}
                onChange={(e) => {
                  setAdminRollNumber(e.target.value.toUpperCase());
                  if (adminCredError) setAdminCredError(null);
                }}
                placeholder="e.g. 21A51A0501"
                className={`${inputClass(false)} uppercase tracking-wide`}
              />
            </FormField>
          </div>

          {adminCredError && (
            <p role="alert" className="mt-4 text-sm font-medium text-rose-600">
              {adminCredError}
            </p>
          )}

          <div className="mt-6 flex items-center gap-3">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-brand-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-700"
            >
              Save
            </button>
          </div>
        </div>
      </form>

      <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-100 md:p-8">
        <h2 className="font-display text-lg font-bold text-brand-950">Website Settings</h2>
        <p className="mt-1.5 text-sm text-slate-500">
          These values appear across the public website. Save to publish changes — no redeploy needed.
        </p>
      </div>

      <form onSubmit={handleSave} className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-100 md:p-8">
        <div className="max-w-xl">
          {error ? (
            <div role="alert" className="rounded-3xl bg-rose-50 p-7 ring-1 ring-rose-200">
              <h3 className="font-display text-base font-bold text-rose-900">
                Settings could not be loaded
              </h3>
              <p className="mt-2 text-sm text-rose-700">
                {error.message || 'Please try again.'}
              </p>
              <button
                type="button"
                onClick={() => revalidate()}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-rose-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-rose-700"
              >
                Try again
              </button>
            </div>
          ) : loading ? (
            <div className="py-10 text-center text-sm font-semibold text-slate-500">Loading settings…</div>
          ) : (
            <>
              <div className="space-y-5">
                <GroupHeading
                  title="Contact Settings"
                  hint="Shown in the website Contact section and footer. Save to publish."
                />

                <FormField
                  label="Address"
                  htmlFor="site-address"
                  hint="College address shown in the Contact section and footer. Leave blank to hide it."
                >
                  <input
                    id="site-address"
                    type="text"
                    autoComplete="off"
                    value={values.address}
                    onChange={(e) => update('address', e.target.value)}
                    placeholder="Kuppam, Chittoor District, Andhra Pradesh, India"
                    className={inputClass(false)}
                  />
                </FormField>

                <FormField
                  label="College Email"
                  htmlFor="site-email"
                  hint="Official college email shown in the Contact section and footer. Leave blank to hide it."
                  error={emailInvalid ? 'Enter a valid email address, e.g. events@kec.ac.in.' : null}
                >
                  <input
                    id="site-email"
                    type="email"
                    inputMode="email"
                    autoComplete="off"
                    value={values.email}
                    onChange={(e) => update('email', e.target.value)}
                    placeholder="events@kec.ac.in"
                    className={inputClass(emailInvalid)}
                  />
                </FormField>

                <FormField
                  label="Website Contact Number"
                  htmlFor="site-contact-number"
                  hint="Shown in the footer and on the Contact page. Spaces, dashes and a leading + are all fine, e.g. +91 98765 43210. Leave blank to hide it."
                  error={contactTooShort ? 'Enter a valid phone number.' : null}
                >
                  <input
                    id="site-contact-number"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={values.contactNumber}
                    onChange={(e) => update('contactNumber', e.target.value)}
                    placeholder="+91 98765 43210"
                    className={inputClass(contactTooShort)}
                  />
                </FormField>

                <FormField
                  label="WhatsApp Number"
                  htmlFor="site-whatsapp-number"
                  hint="Official college WhatsApp number. Enter it exactly as it should be displayed; + , spaces, hyphens and brackets are removed automatically when the wa.me link is built."
                  error={whatsappTooShort ? 'Enter a valid WhatsApp number.' : null}
                >
                  <input
                    id="site-whatsapp-number"
                    type="tel"
                    inputMode="tel"
                    autoComplete="off"
                    value={values.whatsappNumber}
                    onChange={(e) => update('whatsappNumber', e.target.value)}
                    placeholder="+91 9876543210"
                    className={inputClass(whatsappTooShort)}
                  />
                </FormField>
              </div>

              <div className="mt-6 space-y-5">
                <GroupHeading
                  title="Quick Links Settings"
                  hint="These links appear in the website Quick Links section. Leave blank to hide a link."
                />

                <FormField
                  label="Official College Instagram Page"
                  htmlFor="site-instagram-url"
                  hint="The OFFICIAL COLLEGE Instagram page URL — not a personal, student or staff account, and it is never generated automatically."
                  error={instagramInvalid ? 'Enter a valid web address, e.g. https://www.instagram.com/yourcollege.' : null}
                >
                  <input
                    id="site-instagram-url"
                    type="url"
                    inputMode="url"
                    autoComplete="off"
                    value={values.instagramUrl}
                    onChange={(e) => update('instagramUrl', e.target.value)}
                    placeholder="https://www.instagram.com/yourcollege/"
                    className={inputClass(instagramInvalid)}
                  />
                </FormField>

                <FormField
                  label="Official College Website"
                  htmlFor="site-website-url"
                  hint="The official college website URL, shown in Quick Links as “College Website”."
                  error={websiteInvalid ? 'Enter a valid web address, e.g. https://yourcollege.ac.in.' : null}
                >
                  <input
                    id="site-website-url"
                    type="url"
                    inputMode="url"
                    autoComplete="off"
                    value={values.websiteUrl}
                    onChange={(e) => update('websiteUrl', e.target.value)}
                    placeholder="https://yourcollege.ac.in/"
                    className={inputClass(websiteInvalid)}
                  />
                </FormField>
              </div>

              {(trimmedAddress ||
                trimmedEmail ||
                trimmedContact ||
                trimmedWhatsApp ||
                instagramHref ||
                websiteHref) && (
                <div className="mt-6 space-y-2 rounded-2xl bg-slate-50 p-4 text-sm ring-1 ring-slate-100">
                  <p className="font-semibold text-slate-700">Preview</p>
                  {trimmedAddress && (
                    <p className="text-slate-600">
                      Address{' '}
                      <span className="font-semibold text-brand-800">{trimmedAddress}</span>
                    </p>
                  )}
                  {trimmedEmail && !emailInvalid && (
                    <>
                      <p className="text-slate-600">
                        Email{' '}
                        <span className="font-semibold text-brand-800">{trimmedEmail}</span>
                      </p>
                      <LinkPreview label="Email link" href={toMailtoHref(trimmedEmail)} />
                    </>
                  )}
                  {trimmedContact && !contactTooShort && (
                    <>
                      <p className="text-slate-600">
                        Displayed as <span className="font-semibold text-brand-800">{trimmedContact}</span>
                      </p>
                      <LinkPreview label="Call link" href={toTelHref(trimmedContact)} />
                    </>
                  )}
                  {trimmedWhatsApp && !whatsappTooShort && (
                    <>
                      <p className="text-slate-600">
                        WhatsApp displayed as{' '}
                        <span className="font-semibold text-brand-800">{trimmedWhatsApp}</span>
                      </p>
                      <LinkPreview label="WhatsApp link" href={toWhatsAppHref(trimmedWhatsApp)} />
                    </>
                  )}
                  {instagramHref && (
                    <>
                      <p className="text-slate-600">
                        Quick Links → Instagram{' '}
                        <span className="font-semibold text-brand-800">Instagram</span>
                      </p>
                      <LinkPreview label="Opens" href={instagramHref} />
                    </>
                  )}
                  {websiteHref && (
                    <>
                      <p className="text-slate-600">
                        Quick Links → College Website{' '}
                        <span className="font-semibold text-brand-800">College Website</span>
                      </p>
                      <LinkPreview label="Opens" href={websiteHref} />
                    </>
                  )}
                </div>
              )}

              {loadError && (
                <p role="alert" className="mt-4 text-sm font-medium text-rose-600">
                  {loadError}
                </p>
              )}

              <div className="mt-6 flex items-center gap-3">
                <button
                  type="submit"
                  disabled={saving || !canSave}
                  className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-brand-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >
                  {saving ? 'Saving…' : 'Save Changes'}
                </button>
                <button
                  type="button"
                  onClick={reset}
                  className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 ring-1 ring-slate-200 transition-colors hover:bg-slate-50"
                >
                  Reset
                </button>
              </div>
            </>
          )}
        </div>
      </form>
    </div>
  );
}
