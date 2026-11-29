import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import {
  ArrowRight,
  Home,
  Map as MapIcon,
  MapPin,
  Satellite,
  Search,
  TrendingDown,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';
import SEO from '../components/SEO';
import Container from '../components/ui/Container';
import BarangayMap from '../components/map/BarangayMap';
import { POP_CLASSES, type BaseLayer } from '../components/map/mapStyle';
import { BARANGAYS, MUNICIPALITY } from '../data/barangays';
import { cn } from '../lib/utils';

const fmt = (n: number) => n.toLocaleString('en-US');
const pct = (n: number, digits = 1) =>
  `${n.toLocaleString('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })}%`;

export default function Explore() {
  const [selected, setSelected] = useState<string | null>(null);
  const [baseLayer, setBaseLayer] = useState<BaseLayer>('map');
  const [query, setQuery] = useState('');

  const sorted = useMemo(
    () => [...BARANGAYS].sort((a, b) => a.name.localeCompare(b.name)),
    []
  );
  const matches = sorted.filter(b =>
    b.name.toLowerCase().includes(query.trim().toLowerCase())
  );
  const bgy = BARANGAYS.find(b => b.psgc === selected) ?? null;

  return (
    <>
      <SEO
        title="Explore Camaligan"
        description="An interactive map of Camaligan's 13 barangays with 2024 census population and households."
        keywords="Camaligan map, barangays, population, Camarines Sur"
      />
      <main className="flex-grow bg-ed-paper-2">
        <section className="bg-ed-navy-ink py-10 text-white md:py-12">
          <Container>
            <p className="eyebrow text-white/70">Interactive map</p>
            <h1 className="mt-3 flex items-center gap-3 font-display text-[clamp(30px,5vw,52px)] font-bold leading-tight text-white">
              <MapPin
                className="h-[1em] w-[1em] shrink-0 text-hero-gold"
                aria-hidden
              />
              Explore Camaligan
            </h1>
            <p className="mt-3 max-w-[720px] text-lg text-white/85 max-md:text-base">
              Tap a barangay on the map, or pick one from the list, to see how
              many people live there.
            </p>
          </Container>
        </section>

        <Container className="py-6 md:py-8">
          <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_380px]">
            {/* Map */}
            <div className="relative h-[55vh] min-h-[360px] overflow-hidden rounded-2xl border border-ed-rule shadow-lg shadow-ed-navy/10 lg:h-[640px]">
              <BarangayMap
                selected={selected}
                onSelect={setSelected}
                baseLayer={baseLayer}
              />

              {/* Map / Satellite switch */}
              <div
                className="absolute right-3 top-3 z-[1000] flex rounded-full bg-ed-paper p-1 shadow-md"
                role="group"
                aria-label="Map style"
              >
                {(
                  [
                    ['map', 'Map', MapIcon],
                    ['satellite', 'Satellite', Satellite],
                  ] as const
                ).map(([value, label, Icon]) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={baseLayer === value}
                    onClick={() => setBaseLayer(value)}
                    className={cn(
                      'press inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-semibold',
                      baseLayer === value
                        ? 'bg-ed-navy text-white'
                        : 'text-ed-ink-2 hover:bg-ed-navy-tint hover:text-ed-navy'
                    )}
                  >
                    <Icon className="h-4 w-4" aria-hidden />
                    {label}
                  </button>
                ))}
              </div>

              {/* Legend */}
              <div className="absolute bottom-8 left-3 z-[1000] rounded-xl bg-ed-paper/95 p-3 text-xs shadow-md max-sm:hidden">
                <p className="mb-1.5 font-semibold text-ed-ink">
                  People (2024)
                </p>
                <ul className="space-y-1">
                  {POP_CLASSES.map(c => (
                    <li key={c.label} className="flex items-center gap-2">
                      <span
                        className="h-3 w-5 rounded-sm border border-ed-rule"
                        style={{ background: c.color }}
                      />
                      {c.label}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Side panel */}
            <aside className="flex flex-col gap-5">
              <div
                key={selected ?? 'all'}
                className="animate-page-in overflow-hidden rounded-2xl border border-ed-rule bg-ed-paper shadow-lg shadow-ed-navy/10"
                aria-live="polite"
              >
                <div className="flex items-start justify-between gap-3 bg-ed-navy p-5 text-white">
                  <div>
                    <p className="eyebrow text-white/70">
                      {bgy ? 'Barangay' : 'Municipality'}
                    </p>
                    <h2 className="mt-1 font-display text-2xl font-bold text-white">
                      {bgy ? bgy.name : 'All of Camaligan'}
                    </h2>
                  </div>
                  {bgy && (
                    <button
                      type="button"
                      onClick={() => setSelected(null)}
                      className="press rounded-full p-1.5 text-white/80 hover:bg-white/15 hover:text-white"
                      aria-label="Show all of Camaligan"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  )}
                </div>
                <dl className="divide-y divide-ed-rule px-5">
                  <Stat
                    icon={<Users className="h-5 w-5" />}
                    label="People (2024 census)"
                    value={fmt(bgy ? bgy.pop2024 : MUNICIPALITY.population2024)}
                  />
                  <Stat
                    icon={<Home className="h-5 w-5" />}
                    label="Households (2024)"
                    value={fmt(
                      bgy ? bgy.households2024 : MUNICIPALITY.households2024
                    )}
                  />
                  {bgy && (
                    <Stat
                      icon={<MapPin className="h-5 w-5" />}
                      label="Share of Camaligan"
                      value={pct(
                        (bgy.pop2024 / MUNICIPALITY.population2024) * 100
                      )}
                    />
                  )}
                  <Change
                    now={bgy ? bgy.pop2024 : MUNICIPALITY.population2024}
                    before={bgy ? bgy.pop2020 : MUNICIPALITY.population2020}
                  />
                </dl>
                <div className="p-5 pt-2">
                  <Link
                    to="/government/about-camaligan/barangays"
                    className="press group flex items-center justify-center gap-2 rounded-full bg-ed-navy-ink px-5 py-3 font-semibold text-white no-underline hover:bg-ed-navy"
                  >
                    All barangay figures
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden
                    />
                  </Link>
                </div>
              </div>

              {/* Barangay list */}
              <div className="rounded-2xl border border-ed-rule bg-ed-paper p-4 shadow-sm">
                <label className="relative block">
                  <span className="sr-only">Find a barangay</span>
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ed-ink-4"
                    aria-hidden
                  />
                  <input
                    type="search"
                    value={query}
                    onChange={e => setQuery(e.target.value)}
                    placeholder="Find a barangay…"
                    className="w-full rounded-full border border-ed-rule-strong bg-ed-paper py-2.5 pl-9 pr-4 text-sm focus:border-ed-navy focus:outline-none"
                  />
                </label>
                <ul className="mt-3 grid grid-cols-2 gap-1.5">
                  {matches.map(b => (
                    <li key={b.psgc}>
                      <button
                        type="button"
                        onClick={() =>
                          setSelected(selected === b.psgc ? null : b.psgc)
                        }
                        aria-pressed={selected === b.psgc}
                        className={cn(
                          'press w-full rounded-lg px-3 py-2 text-left text-sm',
                          selected === b.psgc
                            ? 'bg-ed-navy font-semibold text-white'
                            : 'text-ed-ink-2 hover:bg-ed-navy-tint hover:text-ed-navy'
                        )}
                      >
                        {b.name}
                      </button>
                    </li>
                  ))}
                  {matches.length === 0 && (
                    <li className="col-span-2 px-3 py-2 text-sm text-ed-ink-3">
                      No barangay matches “{query}”.
                    </li>
                  )}
                </ul>
              </div>
            </aside>
          </div>

          <p className="mt-6 max-w-[900px] text-sm leading-relaxed text-ed-ink-3">
            Population and households: Philippine Statistics Authority (PSA),
            2024 Census of Population, as of July 1, 2024; 2020 figures from the
            PSA 2020 census. Barangay boundaries: NAMRIA and PSA, through OCHA
            (CC BY-IGO). Boundary lines are approximate and are not an official
            survey. Base maps: OpenStreetMap contributors; satellite imagery by
            Esri.
          </p>
        </Container>
      </main>
    </>
  );
}

function Stat({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 py-3.5">
      <span className="text-ed-navy" aria-hidden>
        {icon}
      </span>
      <dt className="flex-1 text-sm text-ed-ink-2">{label}</dt>
      <dd className="font-display text-lg font-bold text-ed-ink">{value}</dd>
    </div>
  );
}

function Change({ now, before }: { now: number; before: number }) {
  const diff = now - before;
  const up = diff >= 0;
  const Icon = up ? TrendingUp : TrendingDown;
  return (
    <div className="flex items-center gap-3 py-3.5">
      <span className={up ? 'text-ed-sage' : 'text-ed-red'} aria-hidden>
        <Icon className="h-5 w-5" />
      </span>
      <dt className="flex-1 text-sm text-ed-ink-2">
        Change since 2020
        <span className="block text-xs text-ed-ink-4">2020: {fmt(before)}</span>
      </dt>
      <dd className="font-display text-lg font-bold text-ed-ink">
        {up ? '+' : '−'}
        {fmt(Math.abs(diff))}{' '}
        <span className="text-sm font-semibold text-ed-ink-3">
          ({up ? '+' : '−'}
          {pct((Math.abs(diff) / before) * 100)})
        </span>
      </dd>
    </div>
  );
}
