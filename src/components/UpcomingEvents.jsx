import SectionHeading from './ui/SectionHeading.jsx';
import PlaceholderCard from './ui/PlaceholderCard.jsx';
import Icon from './ui/Icon.jsx';
import { PLACEHOLDER_EVENTS } from '../data/site.js';

export default function UpcomingEvents() {
  return (
    <section id="upcoming-events" className="relative bg-white py-14 sm:py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What's next"
          title="Upcoming Events"
          subtitle="Stay tuned — the next events at Kuppam Engineering College will be announced here soon."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {PLACEHOLDER_EVENTS.map((event, i) => (
            <PlaceholderCard key={i} {...event} />
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <a
            href="#upcoming-events"
            className="group inline-flex items-center gap-2 rounded-full bg-brand-50 px-6 py-3 text-sm font-semibold text-brand-700 ring-1 ring-brand-200/70 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-600 hover:text-white hover:shadow-lg hover:shadow-brand-600/25"
          >
            Get notified when events go live
            <Icon
              name="arrowRight"
              size="sm"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
}