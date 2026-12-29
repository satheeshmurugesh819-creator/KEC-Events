import { useEffect, useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import Icon from './ui/Icon.jsx';
import Logo from './ui/Logo.jsx';
import { NAV_LINKS } from '../data/site.js';
import { useStudentAuth } from '../context/StudentAuthContext.jsx';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { student, logout } = useStudentAuth();

  const handleSignOut = async () => {
    await logout();
    navigate('/student/login', { replace: true });
  };

  const isHome = pathname === '/';
  const solid = !isHome || scrolled || menuOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const linkClass = ({ isActive }, link) => {
    if (link?.emphasis) {
      const base =
        'relative inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-1.5 text-[13px] font-bold transition-colors duration-200 xl:px-3 xl:py-2 xl:text-sm';
      return solid
        ? `${base} ${
            isActive
              ? 'bg-rose-600 text-white shadow-sm shadow-rose-600/25'
              : 'text-rose-600 ring-1 ring-rose-200 hover:bg-rose-50'
          }`
        : `${base} ${
            isActive ? 'bg-white/15 text-white' : 'text-rose-200 hover:bg-white/10 hover:text-white'
          }`;
    }
    return `relative inline-flex shrink-0 items-center whitespace-nowrap rounded-md px-1.5 py-1.5 text-[13px] font-medium transition-colors duration-200 xl:px-3 xl:text-sm ${
      isActive ? 'text-accent-400' : 'text-slate-700 hover:text-brand-600'
    }`;
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid
          ? 'border-b border-slate-200/70 bg-white/90 shadow-sm shadow-slate-900/5 backdrop-blur-lg'
          : 'bg-gradient-to-b from-brand-950/70 to-transparent'
      }`}
    >
      <nav className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:gap-3 xl:px-8">
        <Logo variant={solid ? 'dark' : 'light'} inline className="shrink-0" />

        <ul className="hidden min-w-0 flex-1 items-center justify-center gap-0 lg:flex xl:gap-0.5">
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={(state) => linkClass(state, link)}
                end={link.to === '/'}
              >
                {link.emphasis && <Icon name="megaphone" size="xs" />}
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-2 xl:gap-3">
          {student && (
            <button
              type="button"
              onClick={handleSignOut}
              aria-label="Sign out"
              title="Sign out"
              className={`grid h-11 w-11 place-items-center rounded-xl border transition-colors ${
                solid
                  ? 'border-slate-200 text-brand-950 hover:bg-slate-100'
                  : 'border-white/30 text-white hover:bg-white/10'
              }`}
            >
              <Icon name="logOut" size="lg" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className={`grid h-11 w-11 place-items-center rounded-xl border transition-colors lg:hidden ${
              solid
                ? 'border-slate-200 text-brand-950 hover:bg-slate-100'
                : 'border-white/30 text-white hover:bg-white/10'
            }`}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} size="lg" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`transition-[max-height,opacity] duration-300 ease-in-out lg:hidden ${
          menuOpen
            ? 'max-h-[calc(100vh-4.5rem)] overflow-y-auto overscroll-contain opacity-100'
            : 'max-h-0 overflow-hidden opacity-0'
        }`}
      >
        <div className="border-t border-slate-200 bg-white/95 px-4 pb-6 pt-3 backdrop-blur-lg sm:px-6">
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                      isActive
                        ? link.emphasis
                          ? 'bg-rose-50 text-rose-700'
                          : 'bg-brand-50 text-brand-700'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`
                  }
                >
                  <span className="inline-flex items-center gap-2">
                    {link.emphasis && <Icon name="megaphone" size="sm" />}
                    {link.label}
                  </span>
                  <Icon
                    name="arrowUpRight"
                    size="sm"
                    className="text-slate-400"
                  />
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
}