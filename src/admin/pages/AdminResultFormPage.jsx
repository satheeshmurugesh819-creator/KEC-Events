import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { fetchResultById, createResult, updateResult } from '../../services/resultsService.js';
import { fetchAllEvents } from '../../services/eventsService.js';
import { fetchAllClubs } from '../../services/clubsService.js';
import { useAsyncData } from '../../hooks/useAsyncData.js';
import { useToast } from '../ui/Toast.jsx';
import { RESULT_CATEGORIES } from '../../data/results.js';
import { inputClass, selectClass, FormField, Toggle } from '../ui/FormControls.jsx';
import ImageUploader from '../ui/ImageUploader.jsx';
import AdminFormGate from '../ui/AdminFormGate.jsx';

const EMPTY = { eventName: '', category: 'Technical', date: '', venue: '', winner: '', winnerImage: '', winnerDepartment: '', winnerYear: '', runnerUp: '', runnerUpImage: '', thirdPlace: '', thirdPlaceImage: '', specialAwardsText: '', prize: '', description: '', organizer: '', eventId: '', clubId: '', featured: false };

function validate(v) {
  const e = {};
  if (!v.eventName.trim()) e.eventName = 'Please enter an event name.';
  if (!v.category) e.category = 'Please select a category.';
  return e;
}

function parseSpecialAwards(text) {
  return String(text || '')
    .split('\n')
    .filter((line) => line.trim())
    .map((line) => {
      const [title, ...rest] = line.split(':').map((s) => s.trim());
      return { title: title || 'Award', name: rest.join(':').trim() || 'Recipient' };
    });
}

function specialAwardsToText(list) {
  if (!Array.isArray(list) || list.length === 0) return '';
  return list.map((a) => `${a.title}: ${a.name}`).join('\n');
}

const CATEGORY_OPTIONS = RESULT_CATEGORIES.filter((c) => c !== 'All');

export default function AdminResultFormPage() {
  const { resultId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const isEditing = Boolean(resultId);

  const { data: existing, loading: loadingItem, error: loadError } = useAsyncData(() => (resultId ? fetchResultById(resultId) : Promise.resolve({ data: null, error: null })), [resultId]);
  const { data: events } = useAsyncData(fetchAllEvents, []);
  const { data: clubs } = useAsyncData(fetchAllClubs, []);

  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (existing) setValues((prev) => ({
      ...prev,
      ...existing,
      specialAwardsText: specialAwardsToText(existing.specialAwards),
      eventId: existing.eventId || '',
      clubId: existing.clubId || '',
    }));
  }, [existing]);

  const update = (key, value) => { setValues((p) => ({ ...p, [key]: value })); if (errors[key]) { setErrors((p) => { const n = { ...p }; delete n[key]; return n; }); } };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(values);
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSaving(true);
    const payload = { ...values, specialAwards: parseSpecialAwards(values.specialAwardsText), eventId: values.eventId || null, clubId: values.clubId || null };
    delete payload.specialAwardsText;
    const { error } = isEditing ? await updateResult(resultId, payload) : await createResult(payload);
    setSaving(false);
    if (error) return toast(error.message || 'Please try again.', 'error');
    toast(isEditing ? 'Result updated successfully.' : 'Result created successfully.', 'success');
    navigate('/admin/results');
  };

  if (loadingItem || loadError || (isEditing && !existing)) {
    return <AdminFormGate loading={loadingItem} error={loadError} notFound={isEditing && !existing} noun="result" backTo="/admin/results" backLabel="Results" />;
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-display text-xl font-bold text-brand-950">{isEditing ? 'Edit Result' : 'Add New Result'}</h2>
        <Link to="/admin/results" className="text-sm font-semibold text-brand-600 hover:text-brand-800">Back to Results</Link>
      </div>
      <form onSubmit={handleSubmit} noValidate className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-100">
        <div className="space-y-6">
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField label="Event Name" required htmlFor="res-event" error={errors.eventName}>
              <input id="res-event" type="text" value={values.eventName} onChange={(e) => update('eventName', e.target.value)} className={inputClass(Boolean(errors.eventName))} />
            </FormField>
            <FormField label="Category" required htmlFor="res-cat" error={errors.category}>
              <select id="res-cat" value={values.category} onChange={(e) => update('category', e.target.value)} className={selectClass(Boolean(errors.category))}>
                {CATEGORY_OPTIONS.map((c) => <option key={c}>{c}</option>)}
              </select>
            </FormField>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField label="Date" htmlFor="res-date" hint="e.g. 12 March 2026">
              <input id="res-date" type="text" value={values.date} onChange={(e) => update('date', e.target.value)} className={inputClass()} />
            </FormField>
            <FormField label="Venue" htmlFor="res-venue">
              <input id="res-venue" type="text" value={values.venue} onChange={(e) => update('venue', e.target.value)} className={inputClass()} />
            </FormField>
          </div>
          <FormField label="Description" htmlFor="res-desc">
            <textarea id="res-desc" rows="3" value={values.description} onChange={(e) => update('description', e.target.value)} className={`${inputClass()} resize-y`} />
          </FormField>
          <FormField label="Prize" htmlFor="res-prize" hint="e.g. ₹25,000 + Certificates">
            <input id="res-prize" type="text" value={values.prize} onChange={(e) => update('prize', e.target.value)} className={inputClass()} />
          </FormField>
          <FormField label="Organizer" htmlFor="res-org">
            <input id="res-org" type="text" value={values.organizer} onChange={(e) => update('organizer', e.target.value)} className={inputClass()} />
          </FormField>
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField label="Related Event" htmlFor="res-event-id">
              <select id="res-event-id" value={values.eventId} onChange={(e) => update('eventId', e.target.value)} className={selectClass()}>
                <option value="">None</option>
                {(events ?? []).map((ev) => <option key={ev.id} value={ev.id}>{ev.title}</option>)}
              </select>
            </FormField>
            <FormField label="Related Club" htmlFor="res-club-id">
              <select id="res-club-id" value={values.clubId} onChange={(e) => update('clubId', e.target.value)} className={selectClass()}>
                <option value="">None</option>
                {(clubs ?? []).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </FormField>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <Toggle label="Featured" checked={values.featured} onChange={(v) => update('featured', v)} description="Show in featured winners" />
          </div>

          <h3 className="pt-2 font-display text-sm font-bold text-brand-950">Winner Details</h3>
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField label="Winner Name" htmlFor="res-win">
              <input id="res-win" type="text" value={values.winner} onChange={(e) => update('winner', e.target.value)} className={inputClass()} />
            </FormField>
            <FormField label="Winner Department" htmlFor="res-win-dept">
              <input id="res-win-dept" type="text" value={values.winnerDepartment} onChange={(e) => update('winnerDepartment', e.target.value)} className={inputClass()} />
            </FormField>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField label="Winner Year" htmlFor="res-win-year">
              <input id="res-win-year" type="text" value={values.winnerYear} onChange={(e) => update('winnerYear', e.target.value)} className={inputClass()} />
            </FormField>
            <FormField label="Winner Image" htmlFor="res-win-img">
              <ImageUploader value={values.winnerImage} onChange={(url) => update('winnerImage', url)} label="Winner Image" />
            </FormField>
          </div>

          <h3 className="pt-2 font-display text-sm font-bold text-brand-950">Runner-up</h3>
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField label="Runner-up Name" htmlFor="res-ru">
              <input id="res-ru" type="text" value={values.runnerUp} onChange={(e) => update('runnerUp', e.target.value)} className={inputClass()} />
            </FormField>
            <FormField label="Runner-up Image" htmlFor="res-ru-img">
              <input id="res-ru-img" type="url" value={values.runnerUpImage} onChange={(e) => update('runnerUpImage', e.target.value)} className={inputClass()} placeholder="Image URL" />
            </FormField>
          </div>

          <h3 className="pt-2 font-display text-sm font-bold text-brand-950">Third Place</h3>
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField label="Third Place Name" htmlFor="res-tp">
              <input id="res-tp" type="text" value={values.thirdPlace} onChange={(e) => update('thirdPlace', e.target.value)} className={inputClass()} />
            </FormField>
            <FormField label="Third Place Image" htmlFor="res-tp-img">
              <input id="res-tp-img" type="url" value={values.thirdPlaceImage} onChange={(e) => update('thirdPlaceImage', e.target.value)} className={inputClass()} placeholder="Image URL" />
            </FormField>
          </div>

          <FormField label="Special Awards" htmlFor="res-special" hint="One per line, format: Title: Name (e.g. Best Innovation: Team Alpha)">
            <textarea id="res-special" rows="3" value={values.specialAwardsText} onChange={(e) => update('specialAwardsText', e.target.value)} className={`${inputClass()} resize-y`} />
          </FormField>
        </div>

        <div className="mt-7 flex flex-wrap gap-3 border-t border-slate-100 pt-7">
          <button type="submit" disabled={saving} className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-brand-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60">
            {saving && <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />}
            {saving ? 'Saving…' : isEditing ? 'Update Result' : 'Create Result'}
          </button>
          <Link to="/admin/results" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-slate-600 ring-1 ring-slate-200 transition-colors hover:bg-slate-50">Cancel</Link>
        </div>
      </form>
    </div>
  );
}