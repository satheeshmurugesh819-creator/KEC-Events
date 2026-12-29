import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { fetchClubById, createClub, updateClub } from '../../services/clubsService.js';
import { useAsyncData } from '../../hooks/useAsyncData.js';
import { useToast } from '../ui/Toast.jsx';
import { CLUB_CATEGORIES } from '../../data/clubs.js';
import { inputClass, selectClass, FormField } from '../ui/FormControls.jsx';
import ImageUploader from '../ui/ImageUploader.jsx';
import ListEditor from '../ui/ListEditor.jsx';
import AdminFormGate from '../ui/AdminFormGate.jsx';

const EMPTY = { name: '', category: 'Technical', image: '', shortDescription: '', description: '', mission: '', activities: [], coordinator: '', department: '', contact: '', email: '' };

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = 'Please enter a club name.';
  if (!v.category) e.category = 'Please select a category.';
  return e;
}

const CATEGORY_OPTIONS = CLUB_CATEGORIES.filter((c) => c !== 'All');

export default function AdminClubFormPage() {
  const { clubId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const isEditing = Boolean(clubId);

  const { data: existing, loading: loadingItem, error: loadError } = useAsyncData(() => (clubId ? fetchClubById(clubId) : Promise.resolve({ data: null, error: null })), [clubId]);
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => { if (existing) setValues((prev) => ({ ...prev, ...existing })); }, [existing]);

  const update = (key, value) => { setValues((p) => ({ ...p, [key]: value })); if (errors[key]) { setErrors((p) => { const n = { ...p }; delete n[key]; return n; }); } };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(values);
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSaving(true);
    const { error } = isEditing ? await updateClub(clubId, values) : await createClub(values);
    setSaving(false);
    if (error) return toast(error.message || 'Please try again.', 'error');
    toast(isEditing ? 'Club updated successfully.' : 'Club created successfully.', 'success');
    navigate('/admin/clubs');
  };

  if (loadingItem || loadError || (isEditing && !existing)) {
    return <AdminFormGate loading={loadingItem} error={loadError} notFound={isEditing && !existing} noun="club" backTo="/admin/clubs" backLabel="Clubs" />;
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-display text-xl font-bold text-brand-950">{isEditing ? 'Edit Club' : 'Add New Club'}</h2>
        <Link to="/admin/clubs" className="text-sm font-semibold text-brand-600 hover:text-brand-800">Back to Clubs</Link>
      </div>
      <form onSubmit={handleSubmit} noValidate className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-100">
        <div className="space-y-6">
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField label="Club Name" required htmlFor="club-name" error={errors.name}>
              <input id="club-name" type="text" value={values.name} onChange={(e) => update('name', e.target.value)} className={inputClass(Boolean(errors.name))} />
            </FormField>
            <FormField label="Category" required htmlFor="club-cat" error={errors.category}>
              <select id="club-cat" value={values.category} onChange={(e) => update('category', e.target.value)} className={selectClass(Boolean(errors.category))}>
                {CATEGORY_OPTIONS.map((c) => <option key={c}>{c}</option>)}
              </select>
            </FormField>
          </div>

          <FormField label="Short Description" htmlFor="club-short" hint="One-liner shown on card">
            <textarea id="club-short" rows="2" value={values.shortDescription} onChange={(e) => update('shortDescription', e.target.value)} className={`${inputClass()} resize-y`} />
          </FormField>

          <ImageUploader value={values.image} onChange={(url) => update('image', url)} label="Club Image" />

          <FormField label="Full Description" htmlFor="club-desc">
            <textarea id="club-desc" rows="4" value={values.description} onChange={(e) => update('description', e.target.value)} className={`${inputClass()} resize-y`} />
          </FormField>

          <FormField label="Mission" htmlFor="club-mission">
            <textarea id="club-mission" rows="3" value={values.mission} onChange={(e) => update('mission', e.target.value)} className={`${inputClass()} resize-y`} />
          </FormField>

          <ListEditor label="Activities (one per line)" values={values.activities} onChange={(v) => update('activities', v)} />

          <div className="grid gap-5 sm:grid-cols-2">
            <FormField label="Coordinator" htmlFor="club-coord">
              <input id="club-coord" type="text" value={values.coordinator} onChange={(e) => update('coordinator', e.target.value)} className={inputClass()} />
            </FormField>
            <FormField label="Department" htmlFor="club-dept">
              <input id="club-dept" type="text" value={values.department} onChange={(e) => update('department', e.target.value)} className={inputClass()} />
            </FormField>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField label="Contact Phone" htmlFor="club-contact">
              <input id="club-contact" type="text" value={values.contact} onChange={(e) => update('contact', e.target.value)} className={inputClass()} />
            </FormField>
            <FormField label="Contact Email" htmlFor="club-email">
              <input id="club-email" type="email" value={values.email} onChange={(e) => update('email', e.target.value)} className={inputClass()} />
            </FormField>
          </div>
        </div>
        <div className="mt-7 flex flex-wrap gap-3 border-t border-slate-100 pt-7">
          <button type="submit" disabled={saving} className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-brand-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60">
            {saving && <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />}
            {saving ? 'Saving…' : isEditing ? 'Update Club' : 'Create Club'}
          </button>
          <Link to="/admin/clubs" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-slate-600 ring-1 ring-slate-200 transition-colors hover:bg-slate-50">Cancel</Link>
        </div>
      </form>
    </div>
  );
}