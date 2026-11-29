import { Link } from 'react-router';
import { ArrowDown, Phone } from 'lucide-react';
import Container from '../ui/Container';
import { GOVERNMENT_NAME } from '../../lib/site';

// Band Navy greeting above the home page map.
export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ed-navy-ink text-white">
      {/* Decorative waves */}
      <svg
        aria-hidden
        className="hero-wave pointer-events-none absolute -bottom-6 left-0 h-24 w-[200%] text-white/[0.06]"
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
        className="hero-wave hero-wave-slow pointer-events-none absolute -bottom-10 left-0 h-24 w-[200%] text-ed-gold/15"
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
      >
        <path
          fill="currentColor"
          d="M0 100c120-30 240-30 360 0s240 30 360 0 240-30 360 0 240 30 360 0v60H0z"
        />
      </svg>

      <Container className="relative pb-14 pt-6 md:pb-16 md:pt-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex animate-slide-in flex-wrap items-center gap-3">
              <p
                lang="bcl"
                className="font-script text-[clamp(24px,3vw,34px)] leading-none text-hero-gold"
              >
                Dagos po!
                <span className="sr-only"> (Welcome!)</span>
              </p>
              <span
                className="rounded-full border border-hero-gold/60 px-3 py-0.5 font-display text-xs font-bold uppercase tracking-[0.18em] text-hero-gold"
                title="Founded June 5, 1795; a municipality since 1902"
              >
                Since 1795
              </span>
            </div>
            <h1 className="mt-2 animate-slide-in font-display text-[clamp(34px,5vw,56px)] font-bold leading-[1.05] tracking-[-0.02em] text-white [animation-delay:80ms] [animation-fill-mode:both]">
              Better <span className="text-hero-gold">{GOVERNMENT_NAME}</span>
            </h1>
            <p className="mt-1 animate-slide-in text-sm text-white/75 [animation-delay:120ms] [animation-fill-mode:both] md:text-base">
              Camarines Sur · A community-run guide, checked against official
              sources
            </p>
          </div>
          <div className="flex animate-slide-in flex-wrap gap-2.5 [animation-delay:160ms] [animation-fill-mode:both] md:justify-end">
            <a
              href="#services"
              className="press group inline-flex items-center gap-2 rounded-full bg-hero-gold px-5 py-2.5 font-display text-sm font-semibold text-ed-navy-ink no-underline shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:brightness-105 md:text-base"
            >
              Find a service
              <ArrowDown
                className="h-4 w-4 transition-transform group-hover:translate-y-0.5"
                aria-hidden
              />
            </a>
            <Link
              to="/services/disaster-preparedness/emergency-hotlines"
              className="press inline-flex items-center gap-2 rounded-full border border-white/40 px-5 py-2.5 font-display text-sm font-semibold text-white no-underline transition hover:-translate-y-0.5 hover:border-white hover:bg-white/10 md:text-base"
            >
              <Phone className="h-4 w-4" aria-hidden />
              Emergency hotlines
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
