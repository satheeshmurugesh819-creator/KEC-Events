import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { fetchEventById, createEvent, updateEvent } from '../../services/eventsService.js';
import { fetchAllClubs } from '../../services/clubsService.js';
import { useAsyncData } from '../../hooks/useAsyncData.js';
import { useToast } from '../ui/Toast.jsx';
import { CATEGORY_FILTERS, EVENT_STATUSES } from '../../data/events.js';
import { inputClass, selectClass, FormField } from '../ui/FormControls.jsx';
import ImageUploader from '../ui/ImageUploader.jsx';
import ListEditor from '../ui/ListEditor.jsx';
import ScheduleEditor from '../ui/ScheduleEditor.jsx';
import AdminFormGate from '../ui/AdminFormGate.jsx';

const EMPTY = {
  title: '',
  category: 'Technical',
  image: '',
  date: '',
  dateISO: '',
  time: '',
  venue: '',
  description: '',
  status: 'Upcoming',
  organizer: '',
  coordinator: '',
  contact: '',
  email: '',
  schedule: [],
  eligibility: [],
  rules: [],
  notice: '',
  officialLink: '',
  clubId: '',
};

function validate(values) {
  const e = {};
  if (!values.title.trim()) e.title = 'Please enter an event title.';
  if (!values.category) e.category = 'Please select a category.';
  if (!values.date.trim()) e.date = 'Please enter a date.';
  if (!values.venue.trim()) e.venue = 'Please enter a venue.';
  if (!values.description.trim()) e.description = 'Please enter a description.';
  return e;
}

const CATEGORY_OPTIONS = CATEGORY_FILTERS.filter((c) => c !== 'All');

export default function AdminEventFormPage() {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const isEditing = Boolean(eventId);

  const { data: existingEvent, loading: loadingEvent, error: loadError } = useAsyncData(
    () => (eventId ? fetchEventById(eventId) : Promise.resolve({ data: null, error: null })),
    [eventId],
  );
  const { data: clubs } = useAsyncData(fetchAllClubs, []);

  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (existingEvent) setValues((prev) => ({ ...prev, ...existingEvent, clubId: existingEvent.clubId || '' }));
  }, [existingEvent]);

  const update = (key, value) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => { const n = { ...prev }; delete n[key]; return n; });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const errs = validate(values);
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSaving(true);
    const { error } = isEditing
      ? await updateEvent(eventId, { ...values, clubId: values.clubId || null })
      : await createEvent({ ...values, clubId: values.clubId || null });
    setSaving(false);
    if (error) return toast(error.message || 'Please try again.', 'error');
    toast(isEditing ? 'Event updated successfully.' : 'Event created successfully.', 'success');
    navigate('/admin/events');
  };

  if (loadingEvent || loadError || (isEditing && !existingEvent)) {
    return <AdminFormGate loading={loadingEvent} error={loadError} notFound={isEditing && !existingEvent} noun="event" backTo="/admin/events" backLabel="Events" />;
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-display text-xl font-bold text-brand-950">{isEditing ? 'Edit Event' : 'Add New Event'}</h2>
        <Link to="/admin/events" className="text-sm font-semibold text-brand-600 hover:text-brand-800">Back to Events</Link>
      </div>

      <form onSubmit={handleSubmit} noValidate className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-100">
        <div className="space-y-6">
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField label="Event Title" required htmlFor="evt-title" error={errors.title}>
              <input id="evt-title" type="text" value={values.title} onChange={(e) => update('title', e.target.value)} className={inputClass(Boolean(errors.title))} />
            </FormField>
            <FormField label="Category" required htmlFor="evt-cat" error={errors.category}>
              <select id="evt-cat" value={values.category} onChange={(e) => update('category', e.target.value)} className={selectClass(Boolean(errors.category))}>
                {CATEGORY_OPTIONS.map((c) => <option key={c}>{c}</option>)}
              </select>
            </FormField>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <FormField label="Date" required htmlFor="evt-date" error={errors.date} hint="e.g. 15 March 2026">
              <input id="evt-date" type="text" value={values.date} onChange={(e) => update('date', e.target.value)} className={inputClass(Boolean(errors.date))} />
            </FormField>
            <FormField label="Date (ISO)" htmlFor="evt-date-iso" error={errors.dateISO} hint="YYYY-MM-DD for sorting (optional)">
              <input id="evt-date-iso" type="text" value={values.dateISO} onChange={(e) => update('dateISO', e.target.value)} className={inputClass()} />
            </FormField>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <FormField label="Time" htmlFor="evt-time" hint="e.g. 10:00 AM – 05:00 PM">
              <input id="evt-time" type="text" value={values.time} onChange={(e) => update('time', e.target.value)} className={inputClass()} />
            </FormField>
            <FormField label="Venue" required htmlFor="evt-venue" error={errors.venue}>
              <input id="evt-venue" type="text" value={values.venue} onChange={(e) => update('venue', e.target.value)} className={inputClass(Boolean(errors.venue))} />
            </FormField>
          </div>

          <FormField label="Description" required htmlFor="evt-desc" error={errors.description}>
            <textarea id="evt-desc" rows="3" value={values.description} onChange={(e) => update('description', e.target.value)} className={`${inputClass(Boolean(errors.description))} resize-y`} />
          </FormField>

          <div className="grid gap-5 sm:grid-cols-2">
            <FormField label="Status" htmlFor="evt-status">
              <select id="evt-status" value={values.status} onChange={(e) => update('status', e.target.value)} className={selectClass()}>
                {EVENT_STATUSES.map((s) => <option key={s}>{s}</option>)}
              </select>
            </FormField>
            <FormField label="Organizing Club" htmlFor="evt-club">
              <select id="evt-club" value={values.clubId} onChange={(e) => update('clubId', e.target.value)} className={selectClass()}>
                <option value="">None</option>
                {(clubs ?? []).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </FormField>
          </div>

          <ImageUploader value={values.image} onChange={(url) => update('image', url)} label="Event Image" />

          <div className="grid gap-5 sm:grid-cols-2">
            <FormField label="Organizer" htmlFor="evt-organizer">
              <input id="evt-organizer" type="text" value={values.organizer} onChange={(e) => update('organizer', e.target.value)} className={inputClass()} />
            </FormField>
            <FormField label="Coordinator" htmlFor="evt-coordinator">
              <input id="evt-coordinator" type="text" value={values.coordinator} onChange={(e) => update('coordinator', e.target.value)} className={inputClass()} />
            </FormField>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField label="Contact Phone" htmlFor="evt-contact">
              <input id="evt-contact" type="text" value={values.contact} onChange={(e) => update('contact', e.target.value)} className={inputClass()} />
            </FormField>
            <FormField label="Contact Email" htmlFor="evt-email">
              <input id="evt-email" type="email" value={values.email} onChange={(e) => update('email', e.target.value)} className={inputClass()} />
            </FormField>
          </div>

          <FormField label="Official Event Link (Optional)" htmlFor="evt-link" hint="External registration or info page">
            <input id="evt-link" type="url" value={values.officialLink} onChange={(e) => update('officialLink', e.target.value)} className={inputClass()} />
          </FormField>

          <FormField label="Notice" htmlFor="evt-notice" hint="Shown prominently to participants (optional)">
            <textarea id="evt-notice" rows="2" value={values.notice} onChange={(e) => update('notice', e.target.value)} className={`${inputClass()} resize-y`} />
          </FormField>

          <ScheduleEditor label="Schedule" values={values.schedule} onChange={(v) => update('schedule', v)} />
          <ListEditor label="Eligibility (one item per line)" values={values.eligibility} onChange={(v) => update('eligibility', v)} />
          <ListEditor label="Rules (one item per line)" values={values.rules} onChange={(v) => update('rules', v)} />
        </div>

        <div className="mt-7 flex flex-wrap gap-3 border-t border-slate-100 pt-7">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-brand-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving && <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />}
            {saving ? 'Saving…' : isEditing ? 'Update Event' : 'Create Event'}
          </button>
          <Link to="/admin/events" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-slate-600 ring-1 ring-slate-200 transition-colors hover:bg-slate-50">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}