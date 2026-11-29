import type { FeatureCollection, Polygon, MultiPolygon } from 'geojson';
import boundaries from '../../data/camaligan-barangays.json';

type Ring = number[][];

const features = (boundaries as FeatureCollection).features;

function ringsOf(psgc: string | null): { rings: Ring[]; selected: Ring[] } {
  const rings: Ring[] = [];
  const selected: Ring[] = [];
  for (const f of features) {
    const g = f.geometry as Polygon | MultiPolygon;
    const polys = g.type === 'Polygon' ? [g.coordinates] : g.coordinates;
    for (const poly of polys) {
      rings.push(poly[0]);
      if (f.properties?.psgc === psgc) selected.push(poly[0]);
    }
  }
  return { rings, selected };
}

/**
 * Draws Camaligan's barangay outlines as a small picture, with one barangay
 * highlighted. Used where a photo would go until we have photos we may use.
 */
export default function BarangayShape({
  psgc,
  className,
}: {
  psgc: string | null;
  className?: string;
}) {
  const { rings, selected } = ringsOf(psgc);
  const focus = selected.length ? selected : rings;
  const pts = focus.flat();
  const lons = pts.map(p => p[0]);
  const lats = pts.map(p => p[1]);
  const minX = Math.min(...lons);
  const maxX = Math.max(...lons);
  const minY = Math.min(...lats);
  const maxY = Math.max(...lats);
  const k = Math.cos((((minY + maxY) / 2) * Math.PI) / 180);
  const w = (maxX - minX) * k || 1e-6;
  const h = maxY - minY || 1e-6;
  const size = 100;
  const scale = (size * 0.7) / Math.max(w, h);
  const offX = (size - w * scale) / 2;
  const offY = (size - h * scale) / 2;
  const toPath = (ring: Ring) =>
    ring
      .map(
        ([x, y], i) =>
          `${i ? 'L' : 'M'}${(offX + (x - minX) * k * scale).toFixed(2)},${(
            offY +
            (maxY - y) * scale
          ).toFixed(2)}`
      )
      .join('') + 'Z';

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      className={className}
      aria-hidden
      preserveAspectRatio="xMidYMid meet"
    >
      {rings.map((r, i) => (
        <path
          key={i}
          d={toPath(r)}
          fill="rgb(255 255 255 / 0.08)"
          stroke="rgb(255 255 255 / 0.35)"
          strokeWidth={0.6}
          vectorEffect="non-scaling-stroke"
        />
      ))}
      {selected.map((r, i) => (
        <path
          key={`s${i}`}
          d={toPath(r)}
          className="shape-draw"
          fill="rgb(245 197 66 / 0.22)"
          stroke="#f5c542"
          strokeWidth={2.5}
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}
