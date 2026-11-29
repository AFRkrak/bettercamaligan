import { Link } from 'react-router';
import { ArrowRight, Map, Users, Home, Ruler, LandPlot } from 'lucide-react';
import Container from '../ui/Container';
import CountUp from '../ui/CountUp';
import { GOVERNMENT_NAME } from '../../lib/site';
import { MUNICIPALITY } from '../../data/barangays';

const facts = [
  { icon: LandPlot, value: MUNICIPALITY.barangays, label: 'Barangays' },
  {
    icon: Users,
    value: MUNICIPALITY.population2024,
    label: 'People (2024 census)',
  },
  {
    icon: Home,
    value: MUNICIPALITY.households2024,
    label: 'Households (2024)',
  },
  {
    icon: Ruler,
    value: MUNICIPALITY.landAreaKm2,
    decimals: 2,
    label: 'km² land area',
  },
];

// Band Navy masthead with a gold accent and a live facts bar.
export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ed-navy-ink text-white">
      {/* Decorative waves */}
      <svg
        aria-hidden
        className="hero-wave pointer-events-none absolute -bottom-6 left-0 h-40 w-[200%] text-white/[0.06]"
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
      >
        <path
          fill="currentColor"
          d="M0 80c120-40 240-40 360 0s240 40 360 0 240-40 360 0 240 40 360 0v80H0z"
        />
      </svg>
      <svg
        aria-hidden
        className="hero-wave hero-wave-slow pointer-events-none absolute -bottom-10 left-0 h-40 w-[200%] text-ed-gold/15"
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
      >
        <path
          fill="currentColor"
          d="M0 100c120-30 240-30 360 0s240 30 360 0 240-30 360 0 240 30 360 0v60H0z"
        />
      </svg>

      <Container className="relative py-16 md:py-24">
        <div className="max-w-[880px]">
          <div className="flex animate-slide-in flex-wrap items-center gap-3">
            <p className="eyebrow text-white/70">
              Camarines Sur · Bicol Region · Community-run portal
            </p>
            <span
              className="rounded-full border border-hero-gold/60 px-3 py-0.5 font-display text-xs font-bold uppercase tracking-[0.18em] text-hero-gold"
              title="Founded June 5, 1795; a municipality since 1902"
            >
              Since 1795
            </span>
          </div>
          <p
            lang="bcl"
            className="mt-6 animate-slide-in font-script text-[clamp(30px,4.5vw,52px)] leading-none text-hero-gold [animation-delay:40ms] [animation-fill-mode:both]"
          >
            Dagos po!
            <span className="sr-only"> (Welcome!)</span>
          </p>
          <h1 className="mt-3 animate-slide-in font-display text-[clamp(40px,7vw,80px)] font-bold leading-[1.02] tracking-[-0.02em] text-white [animation-delay:80ms] [animation-fill-mode:both]">
            Better <span className="text-hero-gold">{GOVERNMENT_NAME}</span>
          </h1>
          <p className="mt-4 animate-slide-in font-script text-[clamp(22px,3vw,32px)] text-hero-gold [animation-delay:160ms] [animation-fill-mode:both]">
            Our Town. Our Home. A Better {GOVERNMENT_NAME}.
          </p>
          <p className="mt-5 max-w-[680px] animate-slide-in text-lg leading-relaxed text-white/85 [animation-delay:240ms] [animation-fill-mode:both] max-md:text-base">
            Services, officials and facts about the Municipality of{' '}
            {GOVERNMENT_NAME}, checked against official sources.
          </p>
          <div className="mt-8 flex animate-slide-in flex-wrap gap-3 [animation-delay:320ms] [animation-fill-mode:both]">
            <Link
              to="/explore"
              className="press group inline-flex items-center gap-2 rounded-full bg-hero-gold px-6 py-3 font-display font-semibold text-ed-navy-ink no-underline shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:brightness-105"
            >
              <Map className="h-5 w-5" aria-hidden />
              Explore the map
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden
              />
            </Link>
            <Link
              to="/services"
              className="press inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 font-display font-semibold text-white no-underline transition hover:-translate-y-0.5 hover:border-white hover:bg-white/10"
            >
              Find a service
            </Link>
          </div>
        </div>

        {/* Facts bar */}
        <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/15 shadow-xl shadow-black/20 md:grid-cols-4">
          {facts.map(({ icon: Icon, value, decimals, label }, i) => (
            <div
              key={label}
              className="animate-slide-in bg-ed-paper p-5 text-ed-ink [animation-fill-mode:both] md:p-6"
              style={{ animationDelay: `${400 + i * 80}ms` }}
            >
              <Icon className="h-6 w-6 text-ed-navy" aria-hidden />
              <dd className="mt-3 font-display text-[clamp(24px,3vw,34px)] font-bold leading-none tracking-[-0.01em]">
                <CountUp value={value} decimals={decimals} />
              </dd>
              <dt className="mt-1.5 text-sm text-ed-ink-2">{label}</dt>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-xs text-white/60">
          Sources: PSA 2024 Census of Population; land area from PhilAtlas.{' '}
          <Link
            to="/government/about-camaligan/municipal-profile"
            className="text-white/80 underline hover:text-white"
          >
            See the municipal profile
          </Link>
        </p>
      </Container>
    </section>
  );
}
