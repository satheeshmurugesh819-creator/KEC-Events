import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import AdminSidebar from './AdminSidebar.jsx';
import AdminHeader from './AdminHeader.jsx';
import { ToastProvider } from '../ui/Toast.jsx';

const TITLES = {
  '/admin/dashboard': 'Admin Dashboard',
  '/admin/events': 'Manage Events',
  '/admin/clubs': 'Manage Clubs',
  '/admin/announcements': 'Manage Announcements',
  '/admin/campus-updates': 'Manage Campus Updates',
  '/admin/upcoming-activities': 'Manage Upcoming Activities',
  '/admin/results': 'Manage Results',
  '/admin/gallery': 'Manage Gallery',
  '/admin/contacts': 'Contact Messages',
  '/admin/students': 'Manage Students',
  '/admin/settings': 'Website Settings',
};

function titleFor(pathname) {
  if (TITLES[pathname]) return TITLES[pathname];
  if (pathname.startsWith('/admin/events/')) return 'Manage Events';
  if (pathname.startsWith('/admin/clubs/')) return 'Manage Clubs';
  if (pathname.startsWith('/admin/announcements/')) return 'Manage Announcements';
  if (pathname.startsWith('/admin/campus-updates/')) return 'Manage Campus Updates';
  if (pathname.startsWith('/admin/upcoming-activities/')) return 'Manage Upcoming Activities';
  if (pathname.startsWith('/admin/results/')) return 'Manage Results';
  if (pathname.startsWith('/admin/gallery/')) return 'Manage Gallery';
  if (pathname.startsWith('/admin/students/')) return 'Manage Students';
  return 'Admin';
}

export default function AdminLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const { pathname } = location;

  return (
    <ToastProvider>
      <div className="min-h-screen bg-slate-100">
        <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 bg-brand-950 lg:block">
          <AdminSidebar />
        </aside>

        {menuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div
              className="absolute inset-0 bg-brand-950/50 backdrop-blur-sm"
              onClick={() => setMenuOpen(false)}
              aria-hidden="true"
            />
            <aside className="absolute inset-y-0 left-0 w-72 max-w-[80vw] bg-brand-950 shadow-2xl">
              <AdminSidebar onNavigate={() => setMenuOpen(false)} />
            </aside>
          </div>
        )}

        <div className="lg:pl-64">
          <AdminHeader
            title={titleFor(pathname)}
            onMenuClick={() => setMenuOpen(true)}
          />
          <main className="mx-auto max-w-7xl px-4 py-6 md:px-6 md:py-8">
            <Outlet />
          </main>
        </div>
      </div>
    </ToastProvider>
  );
}