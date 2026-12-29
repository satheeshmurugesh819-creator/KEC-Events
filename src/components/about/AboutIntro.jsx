import SectionHeading from '../ui/SectionHeading.jsx';
import { SITE } from '../../data/site.js';

const HIGHLIGHTS = [
  'Technical events and workshops',
  'Hackathons and competitions',
  'Cultural programs and fests',
  'Sports and fitness activities',
  'Student clubs and societies',
  'Seminars and guest lectures',
];

export default function AboutIntro() {
  return (
    <section className="relative bg-white py-14 sm:py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-100 to-brand-50 p-1 shadow-sm ring-1 ring-brand-100">
            <div className="overflow-hidden rounded-[1.4rem]">
              <img
                src={SITE.collegeImage}
                alt="Kuppam Engineering College campus"
                loading="lazy"
                decoding="async"
                className="animate-ken-burns w-full object-cover"
              />
            </div>
            <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-brand-900/5" aria-hidden="true" />
          </div>

          <div className="animate-fade-up">
            <SectionHeading
              eyebrow="Our College"
              title="About Kuppam Engineering College"
              align="left"
            />

            <p className="mt-6 text-base leading-relaxed text-slate-600">
              Kuppam Engineering College provides an enriching environment where students are
              encouraged to participate in a wide variety of activities beyond academics. From
              technical festivals and hands-on workshops to cultural programs, sports meets and
              student-led clubs — KEC fosters a campus culture that values creativity, teamwork
              and practical learning.
            </p>

            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Events and activities at KEC are designed to help students develop essential skills,
              explore their interests, and build a well-rounded college experience that extends far
              beyond the classroom.
            </p>

            <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
