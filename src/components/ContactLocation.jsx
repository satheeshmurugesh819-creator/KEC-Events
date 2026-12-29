import { Link } from 'react-router-dom';
import SectionHeading from './ui/SectionHeading.jsx';
import Icon from './ui/Icon.jsx';
import { useSiteConfig } from '../context/SiteConfigContext.jsx';
import { COLLEGE_INFO, MAP_DIRECTIONS_URL, MAP_EMBED_URL } from '../data/contact.js';

export default function ContactLocation() {
  // Address is admin-controlled and served by the backend; COLLEGE_INFO.address
  // is only a fallback for the brief moment before the config has loaded.
  const { address } = useSiteConfig();

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white py-14 sm:py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Locate us"
          title="Visit Kuppam Engineering College"
          subtitle="Drop by the campus to experience the events and community in person."
        />

        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="animate-fade-up">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-700">
              <Icon name="pin" size="lg" />
            </div>
            <h3 className="mt-5 font-display text-lg font-bold text-brand-950">
              {COLLEGE_INFO.name}
            </h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">
              {address || COLLEGE_INFO.address}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={MAP_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-xl hover:shadow-brand-600/30"
              >
                <Icon name="pin" size="sm" />
                Get Directions
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-700 ring-1 ring-brand-200/70 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-50"
              >
                Contact Us
                <Icon name="arrowRight" size="sm" />
              </Link>
            </div>
          </div>

          <div className="animate-fade-up overflow-hidden rounded-3xl shadow-sm ring-1 ring-slate-100">
            <iframe
              title={`Map showing the location of ${COLLEGE_INFO.name}`}
              src={MAP_EMBED_URL}
              className="aspect-[16/10] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}