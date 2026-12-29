import SectionHeading from '../ui/SectionHeading.jsx';
import Icon from '../ui/Icon.jsx';
import { useSiteConfig } from '../../context/SiteConfigContext.jsx';
import {
  COLLEGE_INFO,
  MAP_EMBED_URL,
  MAP_DIRECTIONS_URL,
} from '../../data/contact.js';

export default function LocationMap() {
  // Address is admin-controlled and served by the backend; COLLEGE_INFO.address
  // is only a fallback for the brief moment before the config has loaded.
  const { address } = useSiteConfig();

  return (
    <section className="relative bg-white py-14 sm:py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Find Us"
          title="Find Us"
          subtitle="Kuppam Engineering College is located in Kuppam, Chittoor District, Andhra Pradesh."
        />

        <div className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-100">
          <div className="grid lg:grid-cols-5">
            <div className="p-8 md:p-10 lg:col-span-2">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-50 text-brand-700">
                <Icon name="pin" size="lg" />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-brand-950">
                {COLLEGE_INFO.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {address || COLLEGE_INFO.address}
              </p>

              <a
                href={MAP_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-7 inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-xl hover:shadow-brand-600/30"
              >
                Open in Google Maps
                <Icon
                  name="arrowUpRight"
                  size="sm"
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </div>

            <div className="animate-fade-up lg:col-span-3">
              <iframe
                title={`Map showing the location of ${COLLEGE_INFO.name}`}
                src={MAP_EMBED_URL}
                className="h-72 w-full border-0 sm:h-80 lg:h-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}