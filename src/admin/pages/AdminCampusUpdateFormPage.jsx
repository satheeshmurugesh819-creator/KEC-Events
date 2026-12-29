import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import {
  fetchCampusUpdateById,
  createCampusUpdate,
  updateCampusUpdate,
} from '../../services/campusUpdatesService.js';
import { useAsyncData } from '../../hooks/useAsyncData.js';
import { useToast } from '../ui/Toast.jsx';
import { CAMPUS_UPDATE_CATEGORIES } from '../../data/campusUpdates.js';
import {
  inputClass,
  selectClass,
  FormField,
  Toggle,
} from '../ui/FormControls.jsx';
import ImageUploader from '../ui/ImageUploader.jsx';
import AdminFormGate from '../ui/AdminFormGate.jsx';

const EMPTY = {
  title: '',
  category: 'Celebrations',
  date: '',
  shortDescription: '',
  description: '',
  imageUrl: '',
  guestName: '',
  guestDesignation: '',
  guestOrganization: '',
  guestImageUrl: '',
  isPublished: true,
};

function validate(v) {
  const e = {};
  if (!v.title.trim()) e.title = 'Please enter a title.';
  if (!v.category) e.category = 'Please select a category.';
  return e;
}

const CATEGORY_OPTIONS = CAMPUS_UPDATE_CATEGORIES.filter((c) => c !== 'All');

export default function AdminCampusUpdateFormPage() {
  const { updateId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const isEditing = Boolean(updateId);

  const {
    data: existing,
    loading: loadingItem,
    error: loadError,
  } = useAsyncData(
    () =>
      updateId
        ? fetchCampusUpdateById(updateId)
        : Promise.resolve({ data: null, error: null }),
    [updateId],
  );

  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (existing) {
      setValues((prev) => ({
        ...prev,
        ...existing,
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
    const payload = { ...values };
    const { error } = isEditing
      ? await updateCampusUpdate(updateId, payload)
      : await createCampusUpdate(payload);
    setSaving(false);

    if (error) {
      return toast(error.message || 'Please try again.', 'error');
    }

    toast(
      isEditing
        ? 'Campus update modified successfully.'
        : 'Campus update created successfully.',
      'success',
    );
    navigate('/admin/campus-updates');
  };

  const gate = (
    <AdminFormGate
      loading={loadingItem}
      error={loadError}
      notFound={isEditing && !existing}
      noun="campus update"
      backTo="/admin/campus-updates"
      backLabel="Campus Updates"
    />
  );
  if (loadingItem || loadError || (isEditing && !existing)) return gate;

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-display text-xl font-bold text-brand-950">
          {isEditing ? 'Edit Campus Update' : 'Add New Campus Update'}
        </h2>
        <Link
          to="/admin/campus-updates"
          className="text-sm font-semibold text-brand-600 hover:text-brand-800"
        >
          Back to Campus Updates
        </Link>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-100"
      >
        <div className="space-y-6">
          {/* Basic Details */}
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField
              label="Title"
              required
              htmlFor="cu-title"
              error={errors.title}
            >
              <input
                id="cu-title"
                type="text"
                value={values.title}
                onChange={(e) => update('title', e.target.value)}
                placeholder="e.g. Freshers Day 2026"
                className={inputClass(Boolean(errors.title))}
              />
            </FormField>
            <FormField
              label="Category"
              required
              htmlFor="cu-cat"
              error={errors.category}
            >
              <select
                id="cu-cat"
                value={values.category}
                onChange={(e) => update('category', e.target.value)}
                className={selectClass(Boolean(errors.category))}
              >
                {CATEGORY_OPTIONS.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </FormField>
          </div>

          <FormField
            label="Date"
            htmlFor="cu-date"
            hint="e.g. 18 March 2026"
          >
            <input
              id="cu-date"
              type="text"
              value={values.date}
              onChange={(e) => update('date', e.target.value)}
              className={inputClass()}
            />
          </FormField>

          <FormField
            label="Short Description"
            htmlFor="cu-short-desc"
            hint="Brief summary shown on update cards"
          >
            <textarea
              id="cu-short-desc"
              rows="2"
              value={values.shortDescription}
              onChange={(e) => update('shortDescription', e.target.value)}
              className={`${inputClass()} resize-y`}
            />
          </FormField>

          <FormField
            label="Full Description"
            htmlFor="cu-desc"
            hint="Comprehensive details shown on the update details page"
          >
            <textarea
              id="cu-desc"
              rows="5"
              value={values.description}
              onChange={(e) => update('description', e.target.value)}
              className={`${inputClass()} resize-y`}
            />
          </FormField>

          {/* Main / Featured Image */}
          <ImageUploader
            value={values.imageUrl}
            onChange={(url) => update('imageUrl', url)}
            label="Main / Featured Image"
            bucket="gallery-images"
          />

          {/* Guest / Person Information Section */}
          <div className="rounded-2xl bg-slate-50/80 p-5 ring-1 ring-slate-200/80 space-y-5">
            <div>
              <h3 className="font-display text-sm font-bold text-brand-950">
                Guest / Person Information (Optional)
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Add chief guest, speaker, dignitary or key participant details for this event/update.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <FormField
                label="Guest / Person Name"
                htmlFor="cu-guest-name"
                hint="e.g. Dr. XYZ"
              >
                <input
                  id="cu-guest-name"
                  type="text"
                  value={values.guestName}
                  onChange={(e) => update('guestName', e.target.value)}
                  placeholder="e.g. Dr. K. R. Ramanathan"
                  className={inputClass()}
                />
              </FormField>

              <FormField
                label="Designation"
                htmlFor="cu-guest-desig"
                hint="e.g. Chief Guest / Director"
              >
                <input
                  id="cu-guest-desig"
                  type="text"
                  value={values.guestDesignation}
                  onChange={(e) => update('guestDesignation', e.target.value)}
                  placeholder="e.g. Senior Director"
                  className={inputClass()}
                />
              </FormField>
            </div>

            <FormField
              label="Organization / Institute"
              htmlFor="cu-guest-org"
              hint="e.g. ABC Organization / JNTUA"
            >
              <input
                id="cu-guest-org"
                type="text"
                value={values.guestOrganization}
                onChange={(e) => update('guestOrganization', e.target.value)}
                placeholder="e.g. Infosys / JNTUA"
                className={inputClass()}
              />
            </FormField>

            {/* Guest Image Uploader */}
            <ImageUploader
              value={values.guestImageUrl}
              onChange={(url) => update('guestImageUrl', url)}
              label="Guest / Person Image"
              bucket="gallery-images"
            />
          </div>

          {/* Publication Status Toggle */}
          <Toggle
            label="Published"
            checked={values.isPublished}
            onChange={(v) => update('isPublished', v)}
            description="When enabled, this update is visible to all website visitors. If disabled, it remains draft/unpublished."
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
                ? 'Update Campus Update'
                : 'Create Campus Update'}
          </button>
          <Link
            to="/admin/campus-updates"
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-slate-600 ring-1 ring-slate-200 transition-colors hover:bg-slate-50"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
