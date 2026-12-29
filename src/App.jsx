import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import StudentProtectedRoute from './components/StudentProtectedRoute.jsx';

// Public pages split out of the initial bundle
const Home = lazy(() => import('./pages/Home.jsx'));
const CampusHubPage = lazy(() => import('./pages/CampusHubPage.jsx'));
const EventsPage = lazy(() => import('./pages/EventsPage.jsx'));
const EventDetailsPage = lazy(() => import('./pages/EventDetailsPage.jsx'));
const ClubsPage = lazy(() => import('./pages/ClubsPage.jsx'));
const ClubDetailsPage = lazy(() => import('./pages/ClubDetailsPage.jsx'));
const AnnouncementsPage = lazy(() => import('./pages/AnnouncementsPage.jsx'));
const AnnouncementDetailsPage = lazy(() => import('./pages/AnnouncementDetailsPage.jsx'));
const CampusUpdatesPage = lazy(() => import('./pages/CampusUpdatesPage.jsx'));
const CampusUpdateDetailsPage = lazy(() => import('./pages/CampusUpdateDetailsPage.jsx'));
const ResultsPage = lazy(() => import('./pages/ResultsPage.jsx'));
const ResultDetailsPage = lazy(() => import('./pages/ResultDetailsPage.jsx'));
const GalleryPage = lazy(() => import('./pages/GalleryPage.jsx'));
const GalleryAlbumPage = lazy(() => import('./pages/GalleryAlbumPage.jsx'));
const AboutPage = lazy(() => import('./pages/AboutPage.jsx'));
const ContactPage = lazy(() => import('./pages/ContactPage.jsx'));
const ComingSoon = lazy(() => import('./pages/ComingSoon.jsx'));

// Admin layout and guard split out of initial bundle
const AdminLayout = lazy(() => import('./admin/components/AdminLayout.jsx'));
const AdminProtectedRoute = lazy(() => import('./admin/components/AdminProtectedRoute.jsx'));

// The admin panel is split out of the initial bundle
const AdminLoginPage = lazy(() => import('./admin/pages/AdminLoginPage.jsx'));
const AdminDashboardPage = lazy(() => import('./admin/pages/AdminDashboardPage.jsx'));
const AdminEventsPage = lazy(() => import('./admin/pages/AdminEventsPage.jsx'));
const AdminEventFormPage = lazy(() => import('./admin/pages/AdminEventFormPage.jsx'));
const AdminClubsPage = lazy(() => import('./admin/pages/AdminClubsPage.jsx'));
const AdminClubFormPage = lazy(() => import('./admin/pages/AdminClubFormPage.jsx'));
const AdminAnnouncementsPage = lazy(() => import('./admin/pages/AdminAnnouncementsPage.jsx'));
const AdminAnnouncementFormPage = lazy(() => import('./admin/pages/AdminAnnouncementFormPage.jsx'));
const AdminCampusUpdatesPage = lazy(() => import('./admin/pages/AdminCampusUpdatesPage.jsx'));
const AdminCampusUpdateFormPage = lazy(() => import('./admin/pages/AdminCampusUpdateFormPage.jsx'));
const AdminUpcomingActivitiesPage = lazy(() => import('./admin/pages/AdminUpcomingActivitiesPage.jsx'));
const AdminUpcomingActivityFormPage = lazy(() => import('./admin/pages/AdminUpcomingActivityFormPage.jsx'));
const AdminResultsPage = lazy(() => import('./admin/pages/AdminResultsPage.jsx'));
const AdminResultFormPage = lazy(() => import('./admin/pages/AdminResultFormPage.jsx'));
const AdminGalleryPage = lazy(() => import('./admin/pages/AdminGalleryPage.jsx'));
const AdminAlbumFormPage = lazy(() => import('./admin/pages/AdminAlbumFormPage.jsx'));
const AdminContactsPage = lazy(() => import('./admin/pages/AdminContactsPage.jsx'));
const AdminStudentsPage = lazy(() => import('./admin/pages/AdminStudentsPage.jsx'));
const AdminStudentFormPage = lazy(() => import('./admin/pages/AdminStudentFormPage.jsx'));
const AdminStudentImportPage = lazy(() => import('./admin/pages/AdminStudentImportPage.jsx'));
const AdminSettingsPage = lazy(() => import('./admin/pages/AdminSettingsPage.jsx'));

const StudentLoginPage = lazy(() => import('./pages/StudentLoginPage.jsx'));

function RouteFallback() {
  return (
    <div className="flex items-center justify-center py-20">
      <span
        role="status"
        aria-live="polite"
        className="h-8 w-8 animate-spin rounded-full border-2 border-slate-300 border-t-brand-600"
      />
      <span className="sr-only">Loading…</span>
    </div>
  );
}

export default function App() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        {/* Admin Panel Routes */}
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin" element={<AdminProtectedRoute />}>
          <Route element={<AdminLayout />}>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboardPage />} />
            <Route path="events" element={<AdminEventsPage />} />
            <Route path="events/new" element={<AdminEventFormPage />} />
            <Route path="events/:eventId/edit" element={<AdminEventFormPage />} />
            <Route path="clubs" element={<AdminClubsPage />} />
            <Route path="clubs/new" element={<AdminClubFormPage />} />
            <Route path="clubs/:clubId/edit" element={<AdminClubFormPage />} />
            <Route path="announcements" element={<AdminAnnouncementsPage />} />
            <Route path="announcements/new" element={<AdminAnnouncementFormPage />} />
            <Route path="announcements/:announcementId/edit" element={<AdminAnnouncementFormPage />} />
            <Route path="campus-updates" element={<AdminCampusUpdatesPage />} />
            <Route path="campus-updates/new" element={<AdminCampusUpdateFormPage />} />
            <Route path="campus-updates/:updateId/edit" element={<AdminCampusUpdateFormPage />} />
            <Route path="upcoming-activities" element={<AdminUpcomingActivitiesPage />} />
            <Route path="upcoming-activities/new" element={<AdminUpcomingActivityFormPage />} />
            <Route path="upcoming-activities/:activityId/edit" element={<AdminUpcomingActivityFormPage />} />
            <Route path="results" element={<AdminResultsPage />} />
            <Route path="results/new" element={<AdminResultFormPage />} />
            <Route path="results/:resultId/edit" element={<AdminResultFormPage />} />
            <Route path="gallery" element={<AdminGalleryPage />} />
            <Route path="gallery/new" element={<AdminAlbumFormPage />} />
            <Route path="gallery/:albumId/edit" element={<AdminAlbumFormPage />} />
            <Route path="contacts" element={<AdminContactsPage />} />
            <Route path="students" element={<AdminStudentsPage />} />
            <Route path="students/new" element={<AdminStudentFormPage />} />
            <Route path="students/import" element={<AdminStudentImportPage />} />
            <Route path="students/:studentId/edit" element={<AdminStudentFormPage />} />
            <Route path="settings" element={<AdminSettingsPage />} />
          </Route>
        </Route>

        {/* Student Login (public, ungated) */}
        <Route path="/student/login" element={<StudentLoginPage />} />

        {/* Public College Events Portal (gated behind student login) */}
        <Route element={<StudentProtectedRoute />}>
          <Route element={<><Navbar /><Outlet /><Footer /></>}>
            <Route path="/" element={<Home />} />
            <Route path="/campus-hub" element={<CampusHubPage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/events/:eventId" element={<EventDetailsPage />} />
            <Route path="/clubs" element={<ClubsPage />} />
            <Route path="/clubs/:clubId" element={<ClubDetailsPage />} />
            <Route path="/announcements" element={<AnnouncementsPage />} />
            <Route path="/announcements/:announcementId" element={<AnnouncementDetailsPage />} />
            <Route path="/campus-updates" element={<CampusUpdatesPage />} />
            <Route path="/campus-updates/:updateId" element={<CampusUpdateDetailsPage />} />
            <Route path="/results" element={<ResultsPage />} />
            <Route path="/results/:resultId" element={<ResultDetailsPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/gallery/:galleryId" element={<GalleryAlbumPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<ComingSoon />} />
          </Route>
        </Route>
      </Routes>
    </Suspense>
  );
}