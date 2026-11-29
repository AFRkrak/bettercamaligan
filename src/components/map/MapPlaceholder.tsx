import { MapPin } from 'lucide-react';
import Container from '../ui/Container';
import BarangayShape from './BarangayShape';

/**
 * Shown instantly while the interactive map loads: the same size as the map,
 * with Camaligan's outline, so the page doesn't jump when the map appears.
 */
export default function MapPlaceholder() {
  return (
    <div className="bg-ed-navy-ink">
      <Container className="relative -mt-8">
        <div
          className="relative flex h-[70vh] min-h-[440px] items-center justify-center overflow-hidden rounded-3xl border-4 border-white/90 bg-gradient-to-br from-ed-navy-2 to-ed-navy-ink shadow-2xl shadow-black/40 lg:h-[680px]"
          role="status"
        >
          <BarangayShape
            psgc={null}
            className="absolute inset-0 h-full w-full animate-pulse opacity-70"
          />
          <p className="relative flex items-center gap-2 rounded-full bg-ed-paper px-5 py-2.5 text-sm font-semibold text-ed-ink shadow-lg">
            <MapPin className="h-4 w-4 text-ed-navy" aria-hidden />
            Loading the map of Camaligan…
          </p>
        </div>
      </Container>
    </div>
  );
}
