import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { fetchAnnouncementById, createAnnouncement, updateAnnouncement } from '../../services/announcementsService.js';
import { fetchAllEvents } from '../../services/eventsService.js';
import { fetchAllClubs } from '../../services/clubsService.js';
import { useAsyncData } from '../../hooks/useAsyncData.js';
import { useToast } from '../ui/Toast.jsx';
import {
  ANNOUNCEMENT_CATEGORIES,
  ANNOUNCEMENT_YEARS,
  ANNOUNCEMENT_PRIORITIES,
  semesterOptionsForYear,
} from '../../data/announcements.js';
import { inputClass, selectClass, FormField, Toggle } from '../ui/FormControls.jsx';
import DocumentUploader from '../ui/DocumentUploader.jsx';
import AdminFormGate from '../ui/AdminFormGate.jsx';

const EMPTY = {
  title: '',
  category: 'Circulars',
  description: '',
  fullDescription: '',
  publishedDate: '',
  updatedDate: '',
  department: '',
  organizer: '',
  important: false,
  featured: false,
  eventId: '',
  clubId: '',
  officialLink: '',
  applicableYear: 'All Years',
  applicableSemester: '',
  priority: 'Normal',
  isPublished: false,
  expiryDate: '',
  documentUrl: '',
  holidayStartDate: '',
  holidayEndDate: '',
  collegeReopeningDate: '',
  examName: '',
  examStartDate: '',
  examEndDate: '',
  hallTicketReleaseDate: '',
  resultsExpectedDate: '',
  examInstructions: '',
  circularIssueDate: '',
  effectiveFromDate: '',
  submissionDeadline: '',
};

function validate(v) {
  const e = {};
  if (!v.title.trim()) e.title = 'Please enter a title.';
  if (!v.category) e.category = 'Please select a category.';
  if (!v.description.trim()) e.description = 'Please enter a description.';
  if (!v.applicableYear) e.applicableYear = 'Please select an applicable year.';
  if (v.applicableYear === '4th Year' && v.applicableSemester === 'Semester 2') {
    e.applicableSemester = '4th Year only offers Semester 1.';
  }

  // Category-specific date rules. ISO (yyyy-mm-dd) strings compare correctly.
  if (v.category === 'Holidays') {
    if (!v.holidayStartDate) e.holidayStartDate = 'Please select the holiday start date.';
    if (!v.holidayEndDate) e.holidayEndDate = 'Please select the holiday end date.';
    if (v.holidayStartDate && v.holidayEndDate && v.holidayEndDate < v.holidayStartDate) {
      e.holidayEndDate = 'Holiday end date cannot be earlier than the start date.';
    }
    if (v.collegeReopeningDate && v.holidayEndDate && v.collegeReopeningDate < v.holidayEndDate) {
      e.collegeReopeningDate = 'Reopening date cannot be before the holidays end.';
    }
  }

  if (v.category === 'Exam Updates') {
    if (!(v.examName || '').trim()) e.examName = 'Please enter the exam name.';
    if (!v.examStartDate) e.examStartDate = 'Please select the exam start date.';
    if (v.examStartDate && v.examEndDate && v.examEndDate < v.examStartDate) {
      e.examEndDate = 'Exam end date cannot be earlier than the start date.';
    }
  }

  if (v.category === 'Circulars' && !v.circularIssueDate) {
    e.circularIssueDate = 'Please select the circular issue date.';
  }

  return e;
}

const CATEGORY_OPTIONS = ANNOUNCEMENT_CATEGORIES.filter((c) => c !== 'All');

export default function AdminAnnouncementFormPage() {
  const { announcementId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const isEditing = Boolean(announcementId);

  const { data: existing, loading: loadingItem, error: loadError } = useAsyncData(() => (announcementId ? fetchAnnouncementById(announcementId) : Promise.resolve({ data: null, error: null })), [announcementId]);
  const { data: events } = useAsyncData(fetchAllEvents, []);
  const { data: clubs } = useAsyncData(fetchAllClubs, []);

  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (existing) {
      setValues((prev) => ({
        ...prev,
        ...existing,
        eventId: existing.eventId || '',
        clubId: existing.clubId || '',
        applicableYear: existing.applicableYear || 'All Years',
        applicableSemester: existing.applicableSemester || '',
        priority: existing.priority || 'Normal',
        isPublished: existing.isPublished !== false,
        expiryDate: existing.expiryDate || '',
        documentUrl: existing.documentUrl || '',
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

  // Changing the year clamps the semester so 4th Year can never keep Semester 2.
  const updateYear = (year) => {
    setValues((p) => {
      const allowed = semesterOptionsForYear(year);
      const nextSemester = allowed.includes(p.applicableSemester) ? p.applicableSemester : '';
      return { ...p, applicableYear: year, applicableSemester: nextSemester };
    });
    if (errors.applicableYear || errors.applicableSemester) {
      setErrors((p) => {
        const n = { ...p };
        delete n.applicableYear;
        delete n.applicableSemester;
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
      ...values,
      eventId: values.eventId || null,
      clubId: values.clubId || null,
      applicableSemester: values.applicableSemester || null,
      expiryDate: values.expiryDate || null,
      documentUrl: values.documentUrl || null,
      officialLink: values.officialLink || null,
    };
    const { error } = isEditing ? await updateAnnouncement(announcementId, payload) : await createAnnouncement(payload);
    setSaving(false);
    if (error) return toast(error.message || 'Please try again.', 'error');
    toast(isEditing ? 'Announcement updated successfully.' : 'Announcement created successfully.', 'success');
    navigate('/admin/announcements');
  };

  const gate = <AdminFormGate loading={loadingItem} error={loadError} notFound={isEditing && !existing} noun="announcement" backTo="/admin/announcements" backLabel="Announcements" />;
  if (loadingItem || loadError || (isEditing && !existing)) return gate;

  const semesterOptions = semesterOptionsForYear(values.applicableYear);

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-display text-xl font-bold text-brand-950">{isEditing ? 'Edit Announcement' : 'Add New Announcement'}</h2>
        <Link to="/admin/announcements" className="text-sm font-semibold text-brand-600 hover:text-brand-800">Back to Announcements</Link>
      </div>
      <form onSubmit={handleSubmit} noValidate className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-100">
        <div className="space-y-6">
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField label="Title" required htmlFor="ann-title" error={errors.title}>
              <input id="ann-title" type="text" value={values.title} onChange={(e) => update('title', e.target.value)} className={inputClass(Boolean(errors.title))} />
            </FormField>
            <FormField label="Category" required htmlFor="ann-cat" error={errors.category} hint="Date fields below change with the category; values you entered are kept if you switch back.">
              <select id="ann-cat" value={values.category} onChange={(e) => update('category', e.target.value)} className={selectClass(Boolean(errors.category))}>
                {CATEGORY_OPTIONS.map((c) => <option key={c}>{c}</option>)}
              </select>
            </FormField>
          </div>

          <FormField label="Description" required htmlFor="ann-desc" error={errors.description} hint="Short summary shown on announcement cards">
            <textarea id="ann-desc" rows="2" value={values.description} onChange={(e) => update('description', e.target.value)} className={`${inputClass(Boolean(errors.description))} resize-y`} />
          </FormField>
          <FormField label="Full Description" htmlFor="ann-full" hint="Shown on the announcement detail page (optional)">
            <textarea id="ann-full" rows="5" value={values.fullDescription} onChange={(e) => update('fullDescription', e.target.value)} className={`${inputClass()} resize-y`} />
          </FormField>

          <div className="grid gap-5 sm:grid-cols-2">
            <FormField label="Applicable Year" required htmlFor="ann-year" error={errors.applicableYear}>
              <select id="ann-year" value={values.applicableYear} onChange={(e) => updateYear(e.target.value)} className={selectClass(Boolean(errors.applicableYear))}>
                {ANNOUNCEMENT_YEARS.map((y) => <option key={y}>{y}</option>)}
              </select>
            </FormField>
            <FormField label="Applicable Semester" htmlFor="ann-sem" error={errors.applicableSemester} hint="Optional. 4th Year offers Semester 1 only.">
              <select id="ann-sem" value={values.applicableSemester} onChange={(e) => update('applicableSemester', e.target.value)} className={selectClass(Boolean(errors.applicableSemester))}>
                <option value="">Not specified</option>
                {semesterOptions.map((s) => <option key={s}>{s}</option>)}
              </select>
            </FormField>
          </div>

          {values.category === 'Holidays' && (
            <div className="rounded-2xl bg-emerald-50/50 p-5 ring-1 ring-emerald-100">
              <h3 className="mb-4 font-display text-sm font-bold uppercase tracking-wider text-emerald-700">Holiday Dates</h3>
              <div className="grid gap-5 sm:grid-cols-2">
                <FormField label="Holiday Start Date" required htmlFor="ann-hstart" error={errors.holidayStartDate}>
                  <input id="ann-hstart" type="date" value={values.holidayStartDate} onChange={(e) => update('holidayStartDate', e.target.value)} className={inputClass(Boolean(errors.holidayStartDate))} />
                </FormField>
                <FormField label="Holiday End Date" required htmlFor="ann-hend" error={errors.holidayEndDate}>
                  <input id="ann-hend" type="date" value={values.holidayEndDate} onChange={(e) => update('holidayEndDate', e.target.value)} className={inputClass(Boolean(errors.holidayEndDate))} />
                </FormField>
                <FormField label="College Reopening Date" htmlFor="ann-reopen" error={errors.collegeReopeningDate} hint="Optional">
                  <input id="ann-reopen" type="date" value={values.collegeReopeningDate} onChange={(e) => update('collegeReopeningDate', e.target.value)} className={inputClass(Boolean(errors.collegeReopeningDate))} />
                </FormField>
              </div>
              <p className="mt-3 text-xs text-slate-500">The holiday description is taken from the Description / Full Description fields above.</p>
            </div>
          )}

          {values.category === 'Exam Updates' && (
            <div className="rounded-2xl bg-blue-50/50 p-5 ring-1 ring-blue-100">
              <h3 className="mb-4 font-display text-sm font-bold uppercase tracking-wider text-blue-700">Exam Details</h3>
              <FormField label="Exam Name" required htmlFor="ann-examname" error={errors.examName}>
                <input id="ann-examname" type="text" value={values.examName} onChange={(e) => update('examName', e.target.value)} className={inputClass(Boolean(errors.examName))} />
              </FormField>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <FormField label="Exam Start Date" required htmlFor="ann-examstart" error={errors.examStartDate}>
                  <input id="ann-examstart" type="date" value={values.examStartDate} onChange={(e) => update('examStartDate', e.target.value)} className={inputClass(Boolean(errors.examStartDate))} />
                </FormField>
                <FormField label="Exam End Date" htmlFor="ann-examend" error={errors.examEndDate} hint="Optional">
                  <input id="ann-examend" type="date" value={values.examEndDate} onChange={(e) => update('examEndDate', e.target.value)} className={inputClass(Boolean(errors.examEndDate))} />
                </FormField>
                <FormField label="Hall Ticket Release Date" htmlFor="ann-hallticket" hint="Optional">
                  <input id="ann-hallticket" type="date" value={values.hallTicketReleaseDate} onChange={(e) => update('hallTicketReleaseDate', e.target.value)} className={inputClass()} />
                </FormField>
                <FormField label="Results Expected Date" htmlFor="ann-results" hint="Optional">
                  <input id="ann-results" type="date" value={values.resultsExpectedDate} onChange={(e) => update('resultsExpectedDate', e.target.value)} className={inputClass()} />
                </FormField>
              </div>
              <FormField label="Exam Instructions" htmlFor="ann-examinstr" hint="Optional">
                <textarea id="ann-examinstr" rows="3" value={values.examInstructions} onChange={(e) => update('examInstructions', e.target.value)} className={`${inputClass()} resize-y`} />
              </FormField>
              <p className="mt-3 text-xs text-slate-500">Publish a timetable or official exam link using the attachment fields below.</p>
            </div>
          )}

          {values.category === 'Circulars' && (
            <div className="rounded-2xl bg-brand-50/50 p-5 ring-1 ring-brand-100">
              <h3 className="mb-4 font-display text-sm font-bold uppercase tracking-wider text-brand-700">Circular Details</h3>
              <div className="grid gap-5 sm:grid-cols-2">
                <FormField label="Circular Issue Date" required htmlFor="ann-issue" error={errors.circularIssueDate}>
                  <input id="ann-issue" type="date" value={values.circularIssueDate} onChange={(e) => update('circularIssueDate', e.target.value)} className={inputClass(Boolean(errors.circularIssueDate))} />
                </FormField>
                <FormField label="Effective From Date" htmlFor="ann-effective" hint="Optional">
                  <input id="ann-effective" type="date" value={values.effectiveFromDate} onChange={(e) => update('effectiveFromDate', e.target.value)} className={inputClass()} />
                </FormField>
                <FormField label="Submission Deadline" htmlFor="ann-deadline" hint="Optional">
                  <input id="ann-deadline" type="date" value={values.submissionDeadline} onChange={(e) => update('submissionDeadline', e.target.value)} className={inputClass()} />
                </FormField>
              </div>
              <p className="mt-3 text-xs text-slate-500">The circular title uses the Title field above. Attach the circular PDF or add an official link below.</p>
            </div>
          )}

          <div className="grid gap-5 sm:grid-cols-3">
            <FormField label="Publish Date" htmlFor="ann-pub" hint="e.g. 10 March 2026">
              <input id="ann-pub" type="text" value={values.publishedDate} onChange={(e) => update('publishedDate', e.target.value)} className={inputClass()} />
            </FormField>
            <FormField label="Expiry Date" htmlFor="ann-exp" hint="Optional">
              <input id="ann-exp" type="date" value={values.expiryDate} onChange={(e) => update('expiryDate', e.target.value)} className={inputClass()} />
            </FormField>
            <FormField label="Priority" htmlFor="ann-priority">
              <select id="ann-priority" value={values.priority} onChange={(e) => update('priority', e.target.value)} className={selectClass()}>
                {ANNOUNCEMENT_PRIORITIES.map((p) => <option key={p}>{p}</option>)}
              </select>
            </FormField>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <FormField label="Department" htmlFor="ann-dept">
              <input id="ann-dept" type="text" value={values.department} onChange={(e) => update('department', e.target.value)} className={inputClass()} />
            </FormField>
            <FormField label="Organizer" htmlFor="ann-org">
              <input id="ann-org" type="text" value={values.organizer} onChange={(e) => update('organizer', e.target.value)} className={inputClass()} />
            </FormField>
          </div>

          <FormField label="Official Website Link" htmlFor="ann-link" hint="Optional">
            <input id="ann-link" type="url" value={values.officialLink} onChange={(e) => update('officialLink', e.target.value)} className={inputClass()} />
          </FormField>

          <DocumentUploader value={values.documentUrl} onChange={(url) => update('documentUrl', url)} label="PDF / Document Attachment (optional)" />

          <div className="grid gap-5 sm:grid-cols-2">
            <FormField label="Related Event" htmlFor="ann-event">
              <select id="ann-event" value={values.eventId} onChange={(e) => update('eventId', e.target.value)} className={selectClass()}>
                <option value="">None</option>
                {(events ?? []).map((ev) => <option key={ev.id} value={ev.id}>{ev.title}</option>)}
              </select>
            </FormField>
            <FormField label="Related Club" htmlFor="ann-club">
              <select id="ann-club" value={values.clubId} onChange={(e) => update('clubId', e.target.value)} className={selectClass()}>
                <option value="">None</option>
                {(clubs ?? []).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </FormField>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            <Toggle label="Published" checked={values.isPublished} onChange={(v) => update('isPublished', v)} description="Visible to students when enabled" />
            <Toggle label="Important" checked={values.important} onChange={(v) => update('important', v)} description="Highlights this announcement prominently" />
            <Toggle label="Featured" checked={values.featured} onChange={(v) => update('featured', v)} description="Shown in featured sections" />
          </div>
        </div>

        <div className="mt-7 flex flex-wrap gap-3 border-t border-slate-100 pt-7">
          <button type="submit" disabled={saving} className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-brand-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60">
            {saving && <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />}
            {saving ? 'Saving…' : isEditing ? 'Update Announcement' : 'Create Announcement'}
          </button>
          <Link to="/admin/announcements" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-slate-600 ring-1 ring-slate-200 transition-colors hover:bg-slate-50">Cancel</Link>
        </div>
      </form>
    </div>
  );
}
