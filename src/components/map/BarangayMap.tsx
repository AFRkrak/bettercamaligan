import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Feature, FeatureCollection, Geometry } from 'geojson';
import boundaries from '../../data/camaligan-barangays.json';
import { BARANGAYS } from '../../data/barangays';
import { colorFor, type BaseLayer } from './mapStyle';

interface Props {
  selected: string | null;
  onSelect: (psgc: string | null) => void;
  baseLayer: BaseLayer;
  /** Space (px) the floating panel covers on the right, so zooming avoids it */
  rightInset?: number;
}

type BgyFeature = Feature<Geometry, { name: string; psgc: string }>;

const statsByPsgc = new Map(BARANGAYS.map(b => [b.psgc, b]));

const ESRI = 'https://server.arcgisonline.com/ArcGIS/rest/services';
const TILES: Record<BaseLayer, { url: string; attribution: string }[]> = {
  map: [
    {
      url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    },
  ],
  satellite: [
    {
      url: `${ESRI}/World_Imagery/MapServer/tile/{z}/{y}/{x}`,
      attribution:
        'Imagery &copy; Esri, Maxar, Earthstar Geographics, and the GIS User Community',
    },
    // Road and place names drawn on top of the photos
    {
      url: `${ESRI}/Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}`,
      attribution: '',
    },
    {
      url: `${ESRI}/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}`,
      attribution: '',
    },
  ],
};

const BOUNDARY_CREDIT =
  'Barangay boundaries: NAMRIA and PSA via OCHA (CC BY-IGO), approximate';

/** Barangays narrower than this (corner to corner) count as small. */
const SMALL_METRES = 900;

const reducedMotion = () =>
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export default function BarangayMap({
  selected,
  onSelect,
  baseLayer,
  rightInset = 0,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const tilesRef = useRef<L.TileLayer[]>([]);
  const layersRef = useRef(new Map<string, L.Path>());
  const selectedRef = useRef<string | null>(selected);
  const baseRef = useRef<BaseLayer>(baseLayer);
  const insetRef = useRef(rightInset);
  const onSelectRef = useRef(onSelect);
  useEffect(() => {
    onSelectRef.current = onSelect;
    insetRef.current = rightInset;
  }, [onSelect, rightInset]);

  const styleFor = (psgc: string, hover = false): L.PathOptions => {
    const isSelected = selectedRef.current === psgc;
    if (baseRef.current === 'satellite') {
      // On photos, keep the ground visible: outlines only, fill the chosen one.
      return isSelected
        ? {
            color: '#3b82f6',
            weight: 3,
            dashArray: undefined,
            fillColor: '#3b82f6',
            fillOpacity: 0.45,
          }
        : {
            color: hover ? '#f5c542' : '#ff6b6b',
            weight: hover ? 3 : 1.5,
            dashArray: hover ? undefined : '4 4',
            fillColor: '#ffffff',
            fillOpacity: hover ? 0.15 : 0.02,
          };
    }
    return {
      color: isSelected ? '#f5c542' : '#ffffff',
      weight: isSelected ? 4 : hover ? 3 : 1.5,
      dashArray: undefined,
      fillColor: colorFor(statsByPsgc.get(psgc)?.pop2024),
      fillOpacity: isSelected ? 0.85 : hover ? 0.8 : 0.6,
    };
  };

  const fitOptions = (padding: number): L.FitBoundsOptions => ({
    paddingTopLeft: [padding, padding + 60],
    paddingBottomRight: [padding + insetRef.current, padding],
  });

  // Create the map once.
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    const container = containerRef.current;
    const layers = layersRef.current;
    const map = L.map(container, {
      zoomControl: false,
      zoomSnap: 0.25,
      scrollWheelZoom: false, // don't hijack page scrolling
    });
    L.control.zoom({ position: 'bottomleft' }).addTo(map);
    map.attributionControl.setPrefix(false);
    mapRef.current = map;

    const geo = L.geoJSON(boundaries as FeatureCollection, {
      style: f => styleFor((f as BgyFeature).properties.psgc),
      onEachFeature: (feature, layer) => {
        const { psgc, name } = (feature as BgyFeature).properties;
        const path = layer as L.Path;
        layers.set(psgc, path);
        // Small barangays get their names only when zoomed in.
        const b = (layer as L.Polygon).getBounds();
        const small =
          b.getSouthWest().distanceTo(b.getNorthEast()) < SMALL_METRES;
        path.bindTooltip(name.toUpperCase(), {
          permanent: true,
          direction: 'center',
          className: small ? 'bgy-name bgy-name-small' : 'bgy-name',
        });
        path.on({
          mouseover: () => {
            if (selectedRef.current !== psgc)
              path.setStyle(styleFor(psgc, true));
          },
          mouseout: () => path.setStyle(styleFor(psgc)),
          click: () => onSelectRef.current(psgc),
        });
      },
    }).addTo(map);
    map.attributionControl.addAttribution(BOUNDARY_CREDIT);
    map.fitBounds(geo.getBounds(), fitOptions(24));

    // Hide crowded names when zoomed far out.
    const toggleLabels = () => {
      container.classList.toggle('hide-bgy-names', map.getZoom() < 13.5);
      container.classList.toggle('hide-small-names', map.getZoom() < 15.5);
    };
    map.on('zoomend', toggleLabels);
    toggleLabels();

    map.on('click', e => {
      // Clicking outside every barangay clears the selection.
      if ((e.originalEvent.target as Element).closest('.leaflet-interactive'))
        return;
      onSelectRef.current(null);
    });

    const resize = new ResizeObserver(() => map.invalidateSize());
    resize.observe(container);

    return () => {
      resize.disconnect();
      map.remove();
      mapRef.current = null;
      tilesRef.current = [];
      layers.clear();
    };
  }, []);

  // Swap the base map (street map or satellite) and restyle the shapes.
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    baseRef.current = baseLayer;
    tilesRef.current.forEach(t => t.remove());
    tilesRef.current = TILES[baseLayer].map(({ url, attribution }, i) => {
      const layer = L.tileLayer(url, { maxZoom: 19, attribution }).addTo(map);
      if (i === 0) layer.bringToBack();
      return layer;
    });
    layersRef.current.forEach((layer, psgc) => layer.setStyle(styleFor(psgc)));
    containerRef.current?.classList.toggle(
      'map-satellite',
      baseLayer === 'satellite'
    );
  }, [baseLayer]);

  // Highlight and fly to the selected barangay.
  useEffect(() => {
    selectedRef.current = selected;
    layersRef.current.forEach((layer, psgc) => layer.setStyle(styleFor(psgc)));
    const map = mapRef.current;
    if (!map) return;
    const layer = selected ? layersRef.current.get(selected) : null;
    const duration = reducedMotion() ? 0 : 0.8;
    if (layer) {
      layer.bringToFront();
      map.flyToBounds((layer as L.Polygon).getBounds(), {
        ...fitOptions(60),
        maxZoom: 16,
        duration,
      });
    } else if (layersRef.current.size) {
      const all = L.featureGroup([...layersRef.current.values()]);
      map.flyToBounds(all.getBounds(), { ...fitOptions(24), duration });
    }
  }, [selected]);

  return (
    <div
      ref={containerRef}
      className="h-full w-full bg-ed-navy-ink"
      role="region"
      aria-label="Map of Camaligan's barangays. Use the list of barangays to choose one with the keyboard."
    />
  );
}
