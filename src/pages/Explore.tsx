import { lazy, Suspense } from 'react';
import { MapPin } from 'lucide-react';
import SEO from '../components/SEO';
import Container from '../components/ui/Container';
import MapPlaceholder from '../components/map/MapPlaceholder';

const ExploreSection = lazy(() => import('../components/map/ExploreSection'));

export default function Explore() {
  return (
    <>
      <SEO
        title="Explore Camaligan"
        description="An interactive map of Camaligan's 13 barangays with 2024 census population and households."
        keywords="Camaligan map, barangays, population, Camarines Sur"
      />
      <main className="flex-grow bg-ed-navy-ink">
        <section className="relative overflow-hidden pb-14 pt-10 text-white md:pb-16 md:pt-12">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_0%,rgb(59_130_246/0.35),transparent_60%)]"
          />
          <Container className="relative flex items-start gap-4">
            <MapPin
              className="mt-1 h-12 w-12 shrink-0 animate-bounce-slow fill-hero-gold/20 text-hero-gold md:h-16 md:w-16"
              aria-hidden
            />
            <div>
              <h1 className="font-display text-[clamp(32px,5vw,56px)] font-bold leading-tight text-white">
                Explore Camaligan
              </h1>
              <p className="mt-2 max-w-[720px] text-lg text-white/85 max-md:text-base">
                Discover our 13 barangays and see how many people live in each.
                Tap a barangay on the map, or search for one by name.
              </p>
            </div>
          </Container>
        </section>
        <Suspense fallback={<MapPlaceholder />}>
          <ExploreSection />
        </Suspense>
      </main>
    </>
  );
}
