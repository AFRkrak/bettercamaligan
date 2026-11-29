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
}

type BgyFeature = Feature<Geometry, { name: string; psgc: string }>;

const statsByPsgc = new Map(BARANGAYS.map(b => [b.psgc, b]));

const TILES: Record<BaseLayer, { url: string; attribution: string }> = {
  map: {
    url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  },
  satellite: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution:
      'Imagery &copy; Esri, Maxar, Earthstar Geographics, and the GIS User Community',
  },
};

const BOUNDARY_CREDIT =
  'Barangay boundaries: NAMRIA and PSA via OCHA (CC BY-IGO)';

export default function BarangayMap({ selected, onSelect, baseLayer }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const tilesRef = useRef<L.TileLayer | null>(null);
  const layersRef = useRef(new Map<string, L.Path>());
  const selectedRef = useRef<string | null>(selected);
  const onSelectRef = useRef(onSelect);
  useEffect(() => {
    onSelectRef.current = onSelect;
  }, [onSelect]);

  const styleFor = (psgc: string, hover = false): L.PathOptions => {
    const isSelected = selectedRef.current === psgc;
    return {
      color: isSelected ? '#f5c542' : '#ffffff',
      weight: isSelected ? 4 : hover ? 3 : 1.5,
      fillColor: colorFor(statsByPsgc.get(psgc)?.pop2024),
      fillOpacity: isSelected ? 0.85 : hover ? 0.8 : 0.6,
    };
  };

  // Create the map once.
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    const layers = layersRef.current;
    const map = L.map(containerRef.current, {
      zoomControl: true,
      zoomSnap: 0.25,
      scrollWheelZoom: false, // don't hijack page scrolling
      attributionControl: true,
    });
    map.attributionControl.setPrefix(false);
    mapRef.current = map;

    const geo = L.geoJSON(boundaries as FeatureCollection, {
      style: f => styleFor((f as BgyFeature).properties.psgc),
      onEachFeature: (feature, layer) => {
        const { psgc, name } = (feature as BgyFeature).properties;
        const path = layer as L.Path;
        layers.set(psgc, path);
        path.bindTooltip(name, {
          direction: 'center',
          className: 'bgy-label',
        });
        path.on({
          mouseover: () => {
            path.setStyle(styleFor(psgc, true));
            path.bringToFront();
          },
          mouseout: () => path.setStyle(styleFor(psgc)),
          click: () => onSelectRef.current(psgc),
        });
      },
    }).addTo(map);
    map.attributionControl.addAttribution(BOUNDARY_CREDIT);

    map.fitBounds(geo.getBounds(), { padding: [16, 16] });
    map.on('click', e => {
      // Clicking outside every barangay clears the selection.
      if ((e.originalEvent.target as Element).closest('.leaflet-interactive'))
        return;
      onSelectRef.current(null);
    });

    // Keep the map sized right when its box changes (e.g. phone rotation).
    const resize = new ResizeObserver(() => map.invalidateSize());
    resize.observe(containerRef.current);

    return () => {
      resize.disconnect();
      map.remove();
      mapRef.current = null;
      tilesRef.current = null;
      layers.clear();
    };
  }, []);

  // Swap the base map (street map or satellite).
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    tilesRef.current?.remove();
    const { url, attribution } = TILES[baseLayer];
    tilesRef.current = L.tileLayer(url, { maxZoom: 19, attribution })
      .addTo(map)
      .bringToBack();
  }, [baseLayer]);

  // Highlight and fly to the selected barangay.
  useEffect(() => {
    selectedRef.current = selected;
    layersRef.current.forEach((layer, psgc) => layer.setStyle(styleFor(psgc)));
    const map = mapRef.current;
    if (!map) return;
    const layer = selected ? layersRef.current.get(selected) : null;
    const reduce = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (layer) {
      layer.bringToFront();
      const bounds = (layer as L.Polygon).getBounds();
      map.flyToBounds(bounds, {
        padding: [60, 60],
        maxZoom: 15,
        duration: reduce ? 0 : 0.8,
      });
    } else if (layersRef.current.size) {
      const all = L.featureGroup([...layersRef.current.values()]);
      map.flyToBounds(all.getBounds(), {
        padding: [16, 16],
        duration: reduce ? 0 : 0.8,
      });
    }
  }, [selected]);

  return (
    <div
      ref={containerRef}
      className="h-full w-full bg-ed-paper-3"
      role="region"
      aria-label="Map of Camaligan's barangays. Use the list of barangays to choose one with the keyboard."
    />
  );
}
