import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import {
  fetchUpcomingActivityById,
  createUpcomingActivity,
  updateUpcomingActivity,
} from '../../services/upcomingActivitiesService.js';
import { useAsyncData } from '../../hooks/useAsyncData.js';
import { useToast } from '../ui/Toast.jsx';
import { inputClass, FormField, Toggle } from '../ui/FormControls.jsx';
import AdminFormGate from '../ui/AdminFormGate.jsx';

const EMPTY = {
  title: '',
  description: '',
  startLocal: '',
  endLocal: '',
  websiteUrl: '',
  isPublished: true,
};

function toLocalInput(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function toIso(local) {
  if (!local) return '';
  const d = new Date(local);
  return Number.isNaN(d.getTime()) ? '' : d.toISOString();
}

function isValidHttpUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

function validate(v) {
  const e = {};
  if (!v.title.trim()) e.title = 'Please enter a title.';

  if (!v.startLocal) e.startLocal = 'Please choose a start date and time.';
  if (!v.endLocal) e.endLocal = 'Please choose an end date and time.';

  const startMs = v.startLocal ? new Date(v.startLocal).getTime() : NaN;
  const endMs = v.endLocal ? new Date(v.endLocal).getTime() : NaN;
  if (!Number.isNaN(startMs) && !Number.isNaN(endMs) && endMs <= startMs) {
    e.endLocal = 'End time must be after the start time.';
  }

  const url = v.websiteUrl.trim();
  if (url && !isValidHttpUrl(url)) {
    e.websiteUrl = 'Enter a valid URL starting with http:// or https://';
  }

  return e;
}

export default function AdminUpcomingActivityFormPage() {
  const { activityId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const isEditing = Boolean(activityId);

  const {
    data: existing,
    loading: loadingItem,
    error: loadError,
  } = useAsyncData(
    () =>
      activityId
        ? fetchUpcomingActivityById(activityId)
        : Promise.resolve({ data: null, error: null }),
    [activityId],
  );

  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (existing) {
      setValues((prev) => ({
        ...prev,
        title: existing.title || '',
        description: existing.description || '',
        startLocal: toLocalInput(existing.startAt),
        endLocal: toLocalInput(existing.endAt),
        websiteUrl: existing.websiteUrl || '',
        isPublished: existing.isPublished !== false,
      }));
    }
  }, [existing]);

  const update = (key, value) => {
    setValues((p) => ({ ...p, [key]: value }));
    if (errors[key]) {
      setErrors((p) => {
        const n = { ...p };
        delete n[key];
        return n;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(values);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setSaving(true);
    const payload = {
      title: values.title.trim(),
      description: values.description.trim(),
      startAt: toIso(values.startLocal),
      endAt: toIso(values.endLocal),
      websiteUrl: values.websiteUrl.trim(),
      isPublished: values.isPublished,
    };
    const { error } = isEditing
      ? await updateUpcomingActivity(activityId, payload)
      : await createUpcomingActivity(payload);
    setSaving(false);

    if (error) {
      return toast(error.message || 'Please try again.', 'error');
    }

    toast(
      isEditing
        ? 'Upcoming activity updated successfully.'
        : 'Upcoming activity created successfully.',
      'success',
    );
    navigate('/admin/upcoming-activities');
  };

  const gate = (
    <AdminFormGate
      loading={loadingItem}
      error={loadError}
      notFound={isEditing && !existing}
      noun="upcoming activity"
      backTo="/admin/upcoming-activities"
      backLabel="Upcoming Activities"
    />
  );
  if (loadingItem || loadError || (isEditing && !existing)) return gate;

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-display text-xl font-bold text-brand-950">
          {isEditing ? 'Edit Upcoming Activity' : 'Add New Upcoming Activity'}
        </h2>
        <Link
          to="/admin/upcoming-activities"
          className="text-sm font-semibold text-brand-600 hover:text-brand-800"
        >
          Back to Upcoming Activities
        </Link>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-100"
      >
        <div className="space-y-6">
          <FormField
            label="Title"
            required
            htmlFor="ua-title"
            error={errors.title}
            hint="Shown as the heading of this activity on the public website."
          >
            <input
              id="ua-title"
              type="text"
              value={values.title}
              onChange={(e) => update('title', e.target.value)}
              placeholder="e.g. Tech Fest Registration Window"
              className={inputClass(Boolean(errors.title))}
            />
          </FormField>

          <FormField
            label="Details"
            htmlFor="ua-description"
            error={errors.description}
            hint="Full description shown publicly under the title. Shown in full — write as much as you need."
          >
            <textarea
              id="ua-description"
              rows={5}
              value={values.description}
              onChange={(e) => update('description', e.target.value)}
              placeholder="Add the full details visitors should know about this activity…"
              className={`${inputClass(Boolean(errors.description))} resize-y`}
            />
          </FormField>

          <div className="grid gap-5 sm:grid-cols-2">
            <FormField
              label="Start date & time"
              required
              htmlFor="ua-start"
              error={errors.startLocal}
            >
              <input
                id="ua-start"
                type="datetime-local"
                value={values.startLocal}
                onChange={(e) => update('startLocal', e.target.value)}
                className={inputClass(Boolean(errors.startLocal))}
              />
            </FormField>
            <FormField
              label="End date & time"
              required
              htmlFor="ua-end"
              error={errors.endLocal}
              hint="The activity stays visible to visitors until this time, then disappears from the list and countdown."
            >
              <input
                id="ua-end"
                type="datetime-local"
                value={values.endLocal}
                onChange={(e) => update('endLocal', e.target.value)}
                className={inputClass(Boolean(errors.endLocal))}
              />
            </FormField>
          </div>

          <FormField
            label="Official website URL"
            htmlFor="ua-url"
            error={errors.websiteUrl}
            hint="Optional. Where the public 'Explore Now' button should take visitors. Leave blank to hide the button."
          >
            <input
              id="ua-url"
              type="url"
              value={values.websiteUrl}
              onChange={(e) => update('websiteUrl', e.target.value)}
              placeholder="https://… (optional)"
              className={inputClass(Boolean(errors.websiteUrl))}
            />
          </FormField>

          <Toggle
            label="Published"
            checked={values.isPublished}
            onChange={(v) => update('isPublished', v)}
            description="When enabled, this activity appears in the public Upcoming Activities list and homepage countdown (until its end time)."
          />
        </div>

        <div className="mt-7 flex flex-wrap gap-3 border-t border-slate-100 pt-7">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-brand-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving && (
              <span
                className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
                aria-hidden="true"
              />
            )}
            {saving
              ? 'Saving…'
              : isEditing
                ? 'Update Upcoming Activity'
                : 'Create Upcoming Activity'}
          </button>
          <Link
            to="/admin/upcoming-activities"
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-slate-600 ring-1 ring-slate-200 transition-colors hover:bg-slate-50"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
