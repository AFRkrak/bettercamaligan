import { lazy, Suspense } from 'react';
import Hero from '../components/sections/Hero';
import ServicesSection from '../components/home/ServicesSection';
import GovernmentActivitySection from '../components/home/GovernmentActivitySection';
import SEO from '../components/SEO';

// The map pulls in Leaflet, so it loads separately from the rest of the page.
const ExploreSection = lazy(() => import('../components/map/ExploreSection'));

const Home: React.FC = () => {
  return (
    <>
      <SEO
        title="Home"
        description="A community-run guide to Camaligan, Camarines Sur: an interactive map of its 13 barangays, local services and officials, checked against official sources."
        keywords="Camaligan, Camarines Sur, barangays, map, local government, services"
      />
      <main className="flex-grow">
        <Hero />
        <Suspense
          fallback={
            <div className="bg-ed-navy-ink py-24 text-center text-white/70">
              Loading map…
            </div>
          }
        >
          <ExploreSection />
        </Suspense>
        <div id="services" className="scroll-mt-24">
          <ServicesSection />
        </div>
        <GovernmentActivitySection />
      </main>
    </>
  );
};

export default Home;
