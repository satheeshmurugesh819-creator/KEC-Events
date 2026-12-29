import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { fetchStudentById, createStudent, updateStudent } from '../../services/studentsService.js';
import { useAsyncData } from '../../hooks/useAsyncData.js';
import { useToast } from '../ui/Toast.jsx';
import { inputClass, FormField } from '../ui/FormControls.jsx';
import AdminFormGate from '../ui/AdminFormGate.jsx';

// A student is authorized by a Student Name + Hall Ticket Number. isActive is
// kept in state (defaulted true, preserved on edit) but has no field here — the
// Students list has dedicated Activate/Deactivate controls. Students sign in
// with their hall ticket number only.
const EMPTY = { fullName: '', email: '', hallTicketNo: '', isActive: true };
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(v) {
  const e = {};
  if (!v.email.trim()) e.email = 'Please enter the student email.';
  else if (!EMAIL_REGEX.test(v.email.trim())) e.email = 'Please enter a valid email address.';

  if (!v.hallTicketNo.trim()) e.hallTicketNo = 'Please enter the hall ticket number.';
  else if (!/^[A-Z0-9]{3,32}$/.test(v.hallTicketNo.trim().toUpperCase().replace(/\s+/g, ''))) {
    e.hallTicketNo = 'Hall ticket number must contain only letters and digits.';
  }
  return e;
}

function friendlyError(error) {
  const message = error?.message || '';
  if (/idx_students_hall_ticket_unique|hall_ticket/i.test(message) && /duplicate|unique/i.test(message)) {
    return 'A student with this hall ticket number already exists.';
  }
  if (/idx_students_email_unique|email/i.test(message) && /duplicate|unique/i.test(message)) {
    return 'A student with this email already exists.';
  }
  return 'Failed to save. Please try again.';
}

export default function AdminStudentFormPage() {
  const { studentId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const isEditing = Boolean(studentId);

  const { data: existing, loading: loadingItem, error: loadError } = useAsyncData(
    () => (studentId ? fetchStudentById(studentId) : Promise.resolve({ data: null, error: null })),
    [studentId],
  );

  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (existing) setValues((prev) => ({ ...prev, ...existing }));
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
    const { error } = isEditing ? await updateStudent(studentId, values) : await createStudent(values);
    setSaving(false);
    if (error) return toast(friendlyError(error), 'error');
    toast(isEditing ? 'Student updated successfully.' : 'Student added successfully.', 'success');
    navigate('/admin/students');
  };

  if (loadingItem || loadError || (isEditing && !existing)) {
    return (
      <AdminFormGate
        loading={loadingItem}
        error={loadError}
        notFound={isEditing && !existing}
        noun="student"
        backTo="/admin/students"
        backLabel="Students"
      />
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-display text-xl font-bold text-brand-950">
          {isEditing ? 'Edit Student' : 'Add New Student'}
        </h2>
        <Link to="/admin/students" className="text-sm font-semibold text-brand-600 hover:text-brand-800">
          Back to Students
        </Link>
      </div>
      <form onSubmit={handleSubmit} noValidate className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-100">
        <p className="mb-6 text-sm leading-relaxed text-slate-500">
          Authorize a student by adding their email and hall ticket number. The student
          signs in with both their email and hall ticket number.
        </p>

        <div className="space-y-6">
          <FormField label="Student Name" htmlFor="student-name" hint="Optional" error={errors.fullName}>
            <input id="student-name" type="text" autoComplete="off" value={values.fullName} onChange={(e) => update('fullName', e.target.value)} className={inputClass(Boolean(errors.fullName))} />
          </FormField>

          <FormField label="Student Email" required htmlFor="student-email" error={errors.email} hint="Used to sign in alongside the hall ticket number">
            <input id="student-email" type="email" inputMode="email" autoComplete="off" value={values.email} onChange={(e) => update('email', e.target.value)} className={inputClass(Boolean(errors.email))} />
          </FormField>

          <FormField label="Hall Ticket Number" required htmlFor="student-hall" error={errors.hallTicketNo} hint="Used to sign in — letters and digits only">
            <input id="student-hall" type="text" autoComplete="off" value={values.hallTicketNo} onChange={(e) => update('hallTicketNo', e.target.value.toUpperCase())} className={`${inputClass(Boolean(errors.hallTicketNo))} uppercase tracking-wide`} />
          </FormField>
        </div>

        <div className="mt-7 flex flex-wrap gap-3 border-t border-slate-100 pt-7">
          <button type="submit" disabled={saving} className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-brand-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60">
            {saving && <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />}
            {saving ? 'Saving…' : isEditing ? 'Update Student' : 'Add Student'}
          </button>
          <Link to="/admin/students" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-slate-600 ring-1 ring-slate-200 transition-colors hover:bg-slate-50">Cancel</Link>
        </div>
      </form>
    </div>
  );
}
