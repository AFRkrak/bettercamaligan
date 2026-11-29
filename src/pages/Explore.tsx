import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import {
  ArrowRight,
  Home,
  LandPlot,
  LocateFixed,
  Map as MapIcon,
  MapPin,
  PieChart,
  Ruler,
  Satellite,
  Search,
  TrendingDown,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';
import SEO from '../components/SEO';
import Container from '../components/ui/Container';
import CountUp from '../components/ui/CountUp';
import BarangayMap from '../components/map/BarangayMap';
import BarangayShape from '../components/map/BarangayShape';
import { POP_CLASSES, type BaseLayer } from '../components/map/mapStyle';
import { BARANGAYS, MUNICIPALITY } from '../data/barangays';
import { cn } from '../lib/utils';

const fmt = (n: number) => n.toLocaleString('en-US');
const pct = (n: number) =>
  `${n.toLocaleString('en-US', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  })}%`;

const SORTED = [...BARANGAYS].sort((a, b) => a.name.localeCompare(b.name));
const PANEL_WIDTH = 380;

/** True on screens wide enough for the card to float over the map. */
function useWide() {
  const query = '(min-width: 1024px)';
  const [wide, setWide] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(query).matches
  );
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setWide(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return wide;
}

export default function Explore() {
  const [selected, setSelected] = useState<string | null>(null);
  const [baseLayer, setBaseLayer] = useState<BaseLayer>('satellite');
  const [query, setQuery] = useState('');
  const [notFound, setNotFound] = useState('');
  const wide = useWide();

  const bgy = BARANGAYS.find(b => b.psgc === selected) ?? null;

  const choose = (psgc: string | null) => {
    setSelected(psgc);
    setNotFound('');
  };

  const search = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim().toLowerCase();
    if (!q) return;
    const hit =
      SORTED.find(b => b.name.toLowerCase() === q) ??
      SORTED.find(b => b.name.toLowerCase().startsWith(q)) ??
      SORTED.find(b => b.name.toLowerCase().includes(q));
    if (hit) choose(hit.psgc);
    else setNotFound(query.trim());
  };

  const panel = <Panel bgy={bgy} onSelect={choose} />;

  return (
    <>
      <SEO
        title="Explore Camaligan"
        description="An interactive map of Camaligan's 13 barangays with 2024 census population and households."
        keywords="Camaligan map, barangays, population, Camarines Sur"
      />
      <main className="flex-grow bg-ed-navy-ink">
        {/* Title band */}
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

        {/* Map card */}
        <Container className="relative -mt-8">
          <div className="relative h-[70vh] min-h-[440px] overflow-hidden rounded-3xl border-4 border-white/90 shadow-2xl shadow-black/40 lg:h-[680px]">
            <BarangayMap
              selected={selected}
              onSelect={choose}
              baseLayer={baseLayer}
              rightInset={wide ? PANEL_WIDTH + 24 : 0}
            />

            {/* Search + map style */}
            <div className="absolute left-3 right-3 top-3 z-[1000] flex flex-col items-start gap-2 md:left-4 md:top-4 lg:right-auto lg:w-[460px]">
              <form
                onSubmit={search}
                role="search"
                className="flex w-full items-center rounded-full bg-ed-paper p-1 pl-4 shadow-lg"
              >
                <Search
                  className="h-5 w-5 shrink-0 text-ed-ink-3"
                  aria-hidden
                />
                <label className="sr-only" htmlFor="bgy-search">
                  Search for a barangay
                </label>
                <input
                  id="bgy-search"
                  list="bgy-names"
                  value={query}
                  onChange={e => {
                    setQuery(e.target.value);
                    setNotFound('');
                  }}
                  placeholder="Search barangay…"
                  className="min-w-0 flex-1 bg-transparent px-3 py-2 text-[15px] text-ed-ink focus:outline-none"
                />
                <datalist id="bgy-names">
                  {SORTED.map(b => (
                    <option key={b.psgc} value={b.name} />
                  ))}
                </datalist>
                <button
                  type="submit"
                  className="press rounded-full bg-ed-navy-ink px-5 py-2.5 text-sm font-semibold text-white hover:bg-ed-navy"
                >
                  Search
                </button>
              </form>
              {notFound && (
                <p
                  role="status"
                  className="rounded-full bg-ed-paper px-4 py-1.5 text-sm text-ed-red-ink shadow"
                >
                  No barangay named “{notFound}”. Camaligan has 13 barangays.
                </p>
              )}
              <div className="flex items-center gap-2">
                <div
                  className="flex rounded-full bg-ed-paper p-1 shadow-lg"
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
                        'press inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-semibold',
                        baseLayer === value
                          ? 'bg-ed-navy-ink text-white'
                          : 'text-ed-ink-2 hover:bg-ed-navy-tint hover:text-ed-navy'
                      )}
                    >
                      <Icon className="h-4 w-4" aria-hidden />
                      {label}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => choose(null)}
                  className="press rounded-full bg-ed-paper p-2.5 text-ed-ink-2 shadow-lg hover:text-ed-navy"
                  aria-label="Show all of Camaligan"
                  title="Show all of Camaligan"
                >
                  <LocateFixed className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Legend (street map view) */}
            {baseLayer === 'map' && (
              <div className="absolute bottom-6 left-14 z-[1000] rounded-xl bg-ed-paper/95 p-3 text-xs shadow-md max-sm:hidden">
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
            )}

            {/* Floating card (wide screens) */}
            {wide && (
              <div
                className="absolute bottom-4 right-4 top-4 z-[1000] overflow-y-auto rounded-2xl"
                style={{ width: PANEL_WIDTH }}
              >
                {panel}
              </div>
            )}
          </div>

          {/* Card below the map (phones and tablets) */}
          {!wide && <div className="mt-4">{panel}</div>}
        </Container>

        {/* Facts strip + slogan */}
        <section className="relative mt-10 overflow-hidden pb-28">
          <svg
            aria-hidden
            className="pointer-events-none absolute bottom-0 left-0 h-24 w-full"
            viewBox="0 0 1440 200"
            preserveAspectRatio="none"
          >
            <path
              d="M0 170 C 420 80, 900 220, 1440 60 L1440 200 L0 200 Z"
              fill="rgb(255 255 255 / 0.05)"
            />
            <path
              d="M0 190 C 480 110, 960 230, 1440 90"
              fill="none"
              stroke="#f5c542"
              strokeWidth="6"
              strokeLinecap="round"
            />
          </svg>
          <Container className="relative flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
            <dl className="flex w-full flex-wrap items-stretch gap-y-4 rounded-2xl bg-ed-paper p-5 text-ed-ink shadow-xl lg:w-auto lg:flex-nowrap">
              <div className="flex basis-full items-center gap-3 pr-6 lg:basis-auto lg:border-r lg:border-ed-rule">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ed-navy-ink text-hero-gold">
                  <MapPin className="h-6 w-6" aria-hidden />
                </span>
                <div>
                  <p className="font-display text-lg font-bold leading-tight">
                    Municipality of Camaligan
                  </p>
                  <p className="text-sm text-ed-ink-3">
                    Camarines Sur · Bicol Region
                  </p>
                </div>
              </div>
              {[
                {
                  icon: LandPlot,
                  value: MUNICIPALITY.barangays,
                  label: 'Barangays',
                },
                {
                  icon: Users,
                  value: MUNICIPALITY.population2024,
                  label: 'People (2024 census)',
                },
                {
                  icon: Ruler,
                  value: MUNICIPALITY.landAreaKm2,
                  decimals: 2,
                  label: 'km² land area',
                },
              ].map(({ icon: Icon, value, decimals, label }) => (
                <div
                  key={label}
                  className="flex flex-1 items-center gap-2.5 px-4 lg:border-r lg:border-ed-rule lg:px-6 lg:last:border-r-0"
                >
                  <Icon className="h-6 w-6 shrink-0 text-ed-navy" aria-hidden />
                  <div>
                    <dd className="font-display text-xl font-bold leading-none">
                      <CountUp value={value} decimals={decimals} />
                    </dd>
                    <dt className="mt-1 text-xs text-ed-ink-3">{label}</dt>
                  </div>
                </div>
              ))}
            </dl>
            <p className="font-script text-[clamp(28px,4vw,46px)] leading-tight text-white">
              Together for a<br />
              <span className="text-hero-gold">Better Camaligan</span>
            </p>
          </Container>
        </section>

        <section className="bg-ed-paper-2">
          <Container className="py-6">
            <p className="max-w-[960px] text-sm leading-relaxed text-ed-ink-3">
              Population and households: Philippine Statistics Authority (PSA),
              2024 Census of Population, as of July 1, 2024; 2020 figures from
              the PSA 2020 census. Land area: PhilAtlas. Barangay boundaries:
              NAMRIA and PSA, through OCHA (CC BY-IGO); the lines are
              approximate and are not an official survey. Base maps:
              OpenStreetMap contributors; satellite imagery and labels by Esri.
            </p>
          </Container>
        </section>
      </main>
    </>
  );
}

function Panel({
  bgy,
  onSelect,
}: {
  bgy: (typeof BARANGAYS)[number] | null;
  onSelect: (psgc: string | null) => void;
}) {
  const people = bgy ? bgy.pop2024 : MUNICIPALITY.population2024;
  const before = bgy ? bgy.pop2020 : MUNICIPALITY.population2020;
  return (
    <div
      key={bgy?.psgc ?? 'all'}
      className="animate-page-in overflow-hidden rounded-2xl bg-ed-paper shadow-2xl shadow-black/30"
      aria-live="polite"
    >
      <div className="flex items-start gap-3 bg-ed-navy-ink p-4 text-white">
        <MapPin
          className="mt-0.5 h-7 w-7 shrink-0 text-hero-gold"
          aria-hidden
        />
        <div className="min-w-0 flex-1">
          <h2 className="font-display text-xl font-bold leading-tight text-white">
            {bgy ? bgy.name : 'Camaligan'}
          </h2>
          <p className="text-sm text-white/75">
            {bgy
              ? 'Barangay of Camaligan, Camarines Sur'
              : 'Municipality in Camarines Sur'}
          </p>
        </div>
        {bgy && (
          <button
            type="button"
            onClick={() => onSelect(null)}
            className="press rounded-full p-1.5 text-white/80 hover:bg-white/15 hover:text-white"
            aria-label="Close and show all of Camaligan"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Picture: the barangay's outline, where a photo would go */}
      <div className="relative bg-gradient-to-br from-ed-navy-2 to-ed-navy-ink">
        <BarangayShape
          psgc={bgy?.psgc ?? null}
          className="mx-auto h-36 w-full"
        />
        <span className="absolute left-3 top-2 text-[10px] uppercase tracking-wider text-white/55">
          {bgy ? 'Boundary (approximate)' : '13 barangays'}
        </span>
      </div>

      <div className="p-4">
        <h3 className="font-display text-base font-bold text-ed-ink">
          {bgy ? 'About this barangay' : 'About Camaligan'}
        </h3>
        <dl className="mt-1 divide-y divide-ed-rule">
          <Stat icon={<Users className="h-5 w-5" />} label="People (2024)">
            {fmt(people)}
          </Stat>
          <Stat icon={<Home className="h-5 w-5" />} label="Households (2024)">
            {fmt(bgy ? bgy.households2024 : MUNICIPALITY.households2024)}
          </Stat>
          {bgy && (
            <Stat
              icon={<PieChart className="h-5 w-5" />}
              label="Share of Camaligan"
            >
              {pct((bgy.pop2024 / MUNICIPALITY.population2024) * 100)}
            </Stat>
          )}
          <Change now={people} before={before} />
        </dl>

        {bgy ? (
          <>
            <h3 className="mt-4 font-display text-base font-bold text-ed-ink">
              Places nearby
            </h3>
            <p className="mt-1 rounded-lg bg-ed-paper-2 p-3 text-sm text-ed-ink-2">
              Schools, health stations, chapels and markets will appear here
              once they are confirmed from official sources.
            </p>
            <Link
              to="/government/about-camaligan/barangays"
              className="press group mt-4 flex items-center justify-center gap-2 rounded-full bg-ed-navy-ink px-5 py-3 font-semibold text-white no-underline hover:bg-ed-navy"
            >
              View barangay details
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden
              />
            </Link>
          </>
        ) : (
          <>
            <h3 className="mt-4 font-display text-base font-bold text-ed-ink">
              Choose a barangay
            </h3>
            <ul className="mt-2 grid grid-cols-2 gap-1.5">
              {SORTED.map(b => (
                <li key={b.psgc}>
                  <button
                    type="button"
                    onClick={() => onSelect(b.psgc)}
                    className="press w-full rounded-lg border border-ed-rule px-3 py-2 text-left text-sm text-ed-ink-2 hover:border-ed-navy hover:bg-ed-navy-tint hover:text-ed-navy"
                  >
                    {b.name}
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}

function Stat({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 py-2.5">
      <span className="text-ed-navy" aria-hidden>
        {icon}
      </span>
      <dt className="flex-1 text-sm text-ed-ink-2">{label}</dt>
      <dd className="font-display font-bold text-ed-ink">{children}</dd>
    </div>
  );
}

function Change({ now, before }: { now: number; before: number }) {
  const diff = now - before;
  const up = diff >= 0;
  const Icon = up ? TrendingUp : TrendingDown;
  return (
    <div className="flex items-center gap-3 py-2.5">
      <span className={up ? 'text-ed-sage' : 'text-ed-red'} aria-hidden>
        <Icon className="h-5 w-5" />
      </span>
      <dt className="flex-1 text-sm text-ed-ink-2">
        Since 2020
        <span className="block text-xs text-ed-ink-4">2020: {fmt(before)}</span>
      </dt>
      <dd className="font-display font-bold text-ed-ink">
        {up ? '+' : '−'}
        {fmt(Math.abs(diff))}{' '}
        <span className="text-xs font-semibold text-ed-ink-3">
          ({up ? '+' : '−'}
          {pct((Math.abs(diff) / before) * 100)})
        </span>
      </dd>
    </div>
  );
}
