import { useEffect } from 'react';
import AboutHero from '../components/about/AboutHero.jsx';
import AboutIntro from '../components/about/AboutIntro.jsx';
import WhyEventsMatter from '../components/about/WhyEventsMatter.jsx';
import AboutExploreEvents from '../components/about/AboutExploreEvents.jsx';
import CampusExperience from '../components/about/CampusExperience.jsx';
import PlatformPurpose from '../components/about/PlatformPurpose.jsx';
import AboutStats from '../components/about/AboutStats.jsx';
import AboutConnect from '../components/about/AboutConnect.jsx';
import AboutFeaturedEvents from '../components/about/AboutFeaturedEvents.jsx';
import AboutGalleryPreview from '../components/about/AboutGalleryPreview.jsx';

export default function AboutPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="min-h-screen bg-white">
      <AboutHero />
      <AboutIntro />
      <WhyEventsMatter />
      <AboutExploreEvents />
      <CampusExperience />
      <PlatformPurpose />
      <AboutStats />
      <AboutConnect />
      <AboutFeaturedEvents />
      <AboutGalleryPreview />
    </main>
  );
}