import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { fetchGalleryAlbumById, createAlbum, updateAlbum, fetchGalleryPhotosByAlbum, createPhoto, deletePhoto } from '../../services/galleryService.js';
import { fetchAllEvents } from '../../services/eventsService.js';
import { fetchAllClubs } from '../../services/clubsService.js';
import { useAsyncData } from '../../hooks/useAsyncData.js';
import { useToast } from '../ui/Toast.jsx';
import { GALLERY_CATEGORIES } from '../../data/gallery.js';
import { inputClass, selectClass, FormField, Toggle } from '../ui/FormControls.jsx';
import ImageUploader from '../ui/ImageUploader.jsx';
import ConfirmDialog from '../ui/ConfirmDialog.jsx';
import AdminFormGate from '../ui/AdminFormGate.jsx';

const EMPTY_ALBUM = { eventName: '', category: 'Technical', date: '', venue: '', description: '', image: '', clubId: '', featured: false, eventId: '' };
const EMPTY_PHOTO = { caption: '', image: '' };

function validateAlbum(v) {
  const e = {};
  if (!v.eventName.trim()) e.eventName = 'Please enter an album name.';
  if (!v.category) e.category = 'Please select a category.';
  return e;
}

const CATEGORY_OPTIONS = GALLERY_CATEGORIES.filter((c) => c !== 'All');

export default function AdminAlbumFormPage() {
  const { albumId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const isEditing = Boolean(albumId);

  const { data: existing, loading: loadingItem, error: loadError } = useAsyncData(() => (albumId ? fetchGalleryAlbumById(albumId) : Promise.resolve({ data: null, error: null })), [albumId]);
  const { data: photos, loading: loadingPhotos, revalidate: revalidatePhotos } = useAsyncData(() => (albumId ? fetchGalleryPhotosByAlbum(albumId) : Promise.resolve({ data: [], error: null })), [albumId]);
  const { data: events } = useAsyncData(fetchAllEvents, []);
  const { data: clubs } = useAsyncData(fetchAllClubs, []);

  const [values, setValues] = useState(EMPTY_ALBUM);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const [newPhoto, setNewPhoto] = useState(EMPTY_PHOTO);
  const [savingPhoto, setSavingPhoto] = useState(false);
  const [deletePhotoTarget, setDeletePhotoTarget] = useState(null);
  const [deletingPhoto, setDeletingPhoto] = useState(false);

  useEffect(() => { if (existing) setValues((prev) => ({ ...prev, ...existing, eventId: existing.eventId || '', clubId: existing.clubId || '' })); }, [existing]);

  const update = (key, value) => { setValues((p) => ({ ...p, [key]: value })); if (errors[key]) { setErrors((p) => { const n = { ...p }; delete n[key]; return n; }); } };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validateAlbum(values);
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSaving(true);
    const payload = { ...values, eventId: values.eventId || null, clubId: values.clubId || null };
    const { error } = isEditing ? await updateAlbum(albumId, payload) : await createAlbum(payload);
    setSaving(false);
    if (error) return toast(error.message || 'Please try again.', 'error');
    toast(isEditing ? 'Album updated successfully.' : 'Album created successfully.', 'success');
    navigate('/admin/gallery');
  };

  const handleAddPhoto = async (e) => {
    e.preventDefault();
    if (!newPhoto.image.trim()) return toast('Please provide an image URL.', 'error');
    setSavingPhoto(true);
    const { error } = await createPhoto({
      albumId,
      image: newPhoto.image.trim(),
      caption: newPhoto.caption.trim(),
      category: values.category,
      date: values.date,
      venue: values.venue,
      eventName: values.eventName,
      eventId: values.eventId || null,
      clubId: values.clubId || null,
    });
    setSavingPhoto(false);
    if (error) return toast('Failed to add photo.', 'error');
    setNewPhoto(EMPTY_PHOTO);
    toast('Photo added.', 'success');
    revalidatePhotos();
  };

  const handleDeletePhoto = async () => {
    if (!deletePhotoTarget) return;
    setDeletingPhoto(true);
    const { error } = await deletePhoto(deletePhotoTarget.id);
    setDeletingPhoto(false);
    setDeletePhotoTarget(null);
    if (error) return toast('Failed to delete photo.', 'error');
    toast('Photo deleted.', 'success');
    revalidatePhotos();
  };

  if (loadingItem || loadError || (isEditing && !existing)) {
    return <AdminFormGate loading={loadingItem} error={loadError} notFound={isEditing && !existing} noun="album" backTo="/admin/gallery" backLabel="Gallery" />;
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-display text-xl font-bold text-brand-950">{isEditing ? 'Edit Album' : 'Add New Album'}</h2>
        <Link to="/admin/gallery" className="text-sm font-semibold text-brand-600 hover:text-brand-800">Back to Gallery</Link>
      </div>

      <form onSubmit={handleSubmit} noValidate className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-100">
        <div className="space-y-6">
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField label="Album Name" required htmlFor="album-name" error={errors.eventName}>
              <input id="album-name" type="text" value={values.eventName} onChange={(e) => update('eventName', e.target.value)} className={inputClass(Boolean(errors.eventName))} />
            </FormField>
            <FormField label="Category" required htmlFor="album-cat" error={errors.category}>
              <select id="album-cat" value={values.category} onChange={(e) => update('category', e.target.value)} className={selectClass(Boolean(errors.category))}>
                {CATEGORY_OPTIONS.map((c) => <option key={c}>{c}</option>)}
              </select>
            </FormField>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField label="Date" htmlFor="album-date" hint="e.g. 15 October 2026">
              <input id="album-date" type="text" value={values.date} onChange={(e) => update('date', e.target.value)} className={inputClass()} />
            </FormField>
            <FormField label="Venue" htmlFor="album-venue">
              <input id="album-venue" type="text" value={values.venue} onChange={(e) => update('venue', e.target.value)} className={inputClass()} />
            </FormField>
          </div>
          <FormField label="Description" htmlFor="album-desc">
            <textarea id="album-desc" rows="3" value={values.description} onChange={(e) => update('description', e.target.value)} className={`${inputClass()} resize-y`} />
          </FormField>
          <ImageUploader value={values.image} onChange={(url) => update('image', url)} label="Album Cover Image" />
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField label="Related Event" htmlFor="album-event">
              <select id="album-event" value={values.eventId} onChange={(e) => update('eventId', e.target.value)} className={selectClass()}>
                <option value="">None</option>
                {(events ?? []).map((ev) => <option key={ev.id} value={ev.id}>{ev.title}</option>)}
              </select>
            </FormField>
            <FormField label="Related Club" htmlFor="album-club">
              <select id="album-club" value={values.clubId} onChange={(e) => update('clubId', e.target.value)} className={selectClass()}>
                <option value="">None</option>
                {(clubs ?? []).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </FormField>
          </div>
          <Toggle label="Featured" checked={values.featured} onChange={(v) => update('featured', v)} description="Highlight this album in public gallery" />
        </div>
        <div className="mt-7 flex flex-wrap gap-3 border-t border-slate-100 pt-7">
          <button type="submit" disabled={saving} className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-brand-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60">
            {saving && <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />}
            {saving ? 'Saving…' : isEditing ? 'Update Album' : 'Create Album'}
          </button>
          <Link to="/admin/gallery" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-slate-600 ring-1 ring-slate-200 transition-colors hover:bg-slate-50">Cancel</Link>
        </div>
      </form>

      {isEditing && (
        <div className="mt-10 rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-100">
          <h3 className="mb-5 font-display text-base font-bold text-brand-950">Album Photos</h3>
          {loadingPhotos ? (
            <p className="text-sm text-slate-500">Loading photos…</p>
          ) : (photos ?? []).length === 0 ? (
            <p className="text-sm text-slate-500">No photos in this album yet.</p>
          ) : (
            <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {photos.map((p) => (
                <div key={p.id} className="group relative overflow-hidden rounded-2xl ring-1 ring-slate-200">
                  <img src={p.image} alt={p.caption || 'Gallery photo'} className="aspect-video w-full object-cover" />
                  <div className="flex items-center justify-between bg-white px-3 py-2">
                    <span className="truncate text-xs text-slate-600">{p.caption || '—'}</span>
                    <button type="button" onClick={() => setDeletePhotoTarget(p)} className="ml-2 shrink-0 text-xs font-semibold text-rose-500 hover:text-rose-700">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <h4 className="mb-3 font-display text-sm font-bold text-brand-950">Add Photo</h4>
          <form onSubmit={handleAddPhoto} className="space-y-4 rounded-2xl bg-slate-50 p-4">
            <FormField label="Image URL" required htmlFor="new-photo-img" error={null}>
              <input id="new-photo-img" type="url" value={newPhoto.image} onChange={(e) => setNewPhoto((p) => ({ ...p, image: e.target.value }))} className={inputClass()} placeholder="https://..." />
            </FormField>
            <FormField label="Caption" htmlFor="new-photo-caption">
              <input id="new-photo-caption" type="text" value={newPhoto.caption} onChange={(e) => setNewPhoto((p) => ({ ...p, caption: e.target.value }))} className={inputClass()} />
            </FormField>
            <button type="submit" disabled={savingPhoto} className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2 text-sm font-bold text-white shadow-sm transition-colors hover:bg-brand-700 disabled:opacity-60">
              {savingPhoto && <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />}
              {savingPhoto ? 'Adding…' : 'Add Photo'}
            </button>
          </form>
        </div>
      )}

      <ConfirmDialog open={Boolean(deletePhotoTarget)} title="Delete this photo?" message="This cannot be undone." confirmLabel="Delete" loading={deletingPhoto} onConfirm={handleDeletePhoto} onCancel={() => setDeletePhotoTarget(null)} />
    </div>
  );
}