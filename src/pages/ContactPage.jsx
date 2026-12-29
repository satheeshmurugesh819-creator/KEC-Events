import { useEffect } from 'react';
import ContactHero from '../components/contact/ContactHero.jsx';
import ContactInfoCards from '../components/contact/ContactInfoCards.jsx';
import ContactForm from '../components/contact/ContactForm.jsx';
import ContactDetails from '../components/contact/ContactDetails.jsx';
import LocationMap from '../components/contact/LocationMap.jsx';
import ContactCTA from '../components/contact/ContactCTA.jsx';

export default function ContactPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="min-h-screen bg-slate-50">
      <ContactHero />
      <ContactInfoCards />

      <section className="relative bg-white py-14 sm:py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <ContactForm />
            </div>
            <div className="lg:col-span-2">
              <ContactDetails />
            </div>
          </div>
        </div>
      </section>

      <LocationMap />
      <ContactCTA />
    </main>
  );
}