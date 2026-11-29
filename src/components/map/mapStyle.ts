/** Population classes for the map colours (light = fewer people). */
export const POP_CLASSES = [
  { max: 700, color: '#dbe7ff', label: 'Under 700' },
  { max: 1500, color: '#a9c4fb', label: '700–1,499' },
  { max: 2500, color: '#6f9cf2', label: '1,500–2,499' },
  { max: 4000, color: '#3a73e0', label: '2,500–3,999' },
  { max: Infinity, color: '#0b4fd9', label: '4,000 and over' },
];

export const colorFor = (pop = 0) =>
  (POP_CLASSES.find(c => pop < c.max) ?? POP_CLASSES[0]).color;

export type BaseLayer = 'map' | 'satellite';
