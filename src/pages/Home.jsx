import Hero from '../components/Hero.jsx';
import UpcomingActivities from '../components/UpcomingActivities.jsx';
import AboutSection from '../components/AboutSection.jsx';
import UpcomingEvents from '../components/UpcomingEvents.jsx';
import EventCategories from '../components/EventCategories.jsx';
import LatestAnnouncements from '../components/LatestAnnouncements.jsx';
import LatestResults from '../components/LatestResults.jsx';
import HomeGallery from '../components/HomeGallery.jsx';
import ContactLocation from '../components/ContactLocation.jsx';
import CallToAction from '../components/CallToAction.jsx';

export default function Home() {
  return (
    <main>
      <Hero />
      <LatestAnnouncements />
      <UpcomingActivities />
      <AboutSection />
      <UpcomingEvents />
      <EventCategories />
      <LatestResults />
      <HomeGallery />
      <ContactLocation />
      <CallToAction />
    </main>
  );
}