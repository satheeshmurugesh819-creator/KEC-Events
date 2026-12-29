import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { SITE } from '../data/site.js';
import Icon from './ui/Icon.jsx';
import UpcomingActivityBanner from './UpcomingActivityBanner.jsx';

const WAVE_PATH =
  'M0,224 C240,280 480,80 720,180 C960,280 1200,100 1440,200 L1440,0 L0,0 Z';

export default function Hero() {
  const parallaxRef = useRef(null);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          if (parallaxRef.current) {
            parallaxRef.current.style.transform = `translateY(${window.scrollY * 0.18}px)`;
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-gradient-to-br from-brand-950 via-brand-900 to-[#1b1145] pt-[4.5rem] text-white"
    >
      {/* Decorative background elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-48 top-24 h-[520px] w-[520px] rounded-full bg-brand-600/10 blur-3xl" />
        <div className="absolute -right-36 top-10 h-[420px] w-[420px] rounded-full bg-accent-500/8 blur-3xl" />
        <svg
          className="absolute bottom-0 left-0 w-full"
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          style={{ height: 'clamp(60px, 8vw, 100px)' }}
        >
          <path d={WAVE_PATH} fill="#f8fafc" />
        </svg>
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:gap-12 sm:px-6 sm:py-16 md:py-24 lg:min-h-[calc(100vh-4.5rem)] lg:grid-cols-2 lg:gap-0 lg:py-20 xl:py-0">
        {/* Text content */}
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-brand-200 backdrop-blur-sm delay-100">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent-400" />
              {SITE.shortName} Events Portal
            </span>
          </div>

          <h1 className="animate-fade-up mt-6 font-display text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl md:text-5xl lg:text-[3.6rem] delay-200">
            Kuppam Engineering
            <br />
            College
          </h1>

          <p className="animate-fade-up mt-2 font-display text-lg font-medium text-accent-400 delay-300 sm:text-xl">
            {SITE.tagline}
          </p>

          <p className="animate-fade-up mt-6 max-w-lg text-base text-brand-200/80 sm:text-lg delay-400">
            {SITE.description}
          </p>

          <div className="animate-fade-up mt-9 flex flex-wrap gap-4 delay-500">
            <Link
              to="/campus-hub"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-brand-800 shadow-xl shadow-brand-950/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl"
            >
              <span className="absolute inset-0 -z-0 overflow-hidden rounded-full">
                <span className="absolute inset-y-0 w-1/4 bg-brand-600/10 blur-md animate-shine" />
              </span>
              <Icon name="sparkle" size="sm" className="text-brand-600" />
              <span className="relative">Explore Campus Hub</span>
            </Link>

            <a
              href="#upcoming-events"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/10 backdrop-blur-sm"
            >
              View Upcoming Events
            </a>
          </div>

          <UpcomingActivityBanner />
        </div>

        {/* College image */}
        <div ref={parallaxRef} className="relative mx-auto w-full max-w-lg lg:mx-0 lg:max-w-none xl:ml-auto">
          <div className="animate-hero-reveal">
            <div className="animate-float group relative overflow-hidden rounded-3xl shadow-2xl shadow-brand-950/50 ring-1 ring-white/20">
              <div
                className="aspect-[4/3] origin-center overflow-hidden rounded-3xl"
                style={{ animation: 'ken-burns 24s ease-in-out infinite alternate' }}
              >
                <img
                  src={SITE.collegeImageHero}
                  alt="Kuppam Engineering College campus"
                  className="h-full w-full object-cover"
                  loading="eager"
                  decoding="async"
                />
              </div>
              <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-t from-brand-950/60 via-transparent to-transparent" />
            </div>
          </div>

          {/* Floating accent badge */}
          <div className="absolute -bottom-4 -left-4 hidden animate-float rounded-2xl bg-white px-5 py-3 shadow-xl shadow-brand-950/15 ring-1 ring-slate-900/5 sm:block delay-300">
            <p className="text-xs font-semibold text-slate-500">Explore the latest</p>
            <p className="mt-0.5 font-display text-sm font-bold text-brand-800">College Events</p>
          </div>
        </div>
      </div>
    </section>
  );
}