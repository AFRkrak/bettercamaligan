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

      <Container className="relative pb-16 pt-12 md:pb-20 md:pt-16">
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
            <a
              href="#services"
              className="press group inline-flex items-center gap-2 rounded-full bg-hero-gold px-6 py-3 font-display font-semibold text-ed-navy-ink no-underline shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:brightness-105"
            >
              Find a service
              <ArrowDown
                className="h-4 w-4 transition-transform group-hover:translate-y-0.5"
                aria-hidden
              />
            </a>
            <Link
              to="/services/disaster-preparedness/emergency-hotlines"
              className="press inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 font-display font-semibold text-white no-underline transition hover:-translate-y-0.5 hover:border-white hover:bg-white/10"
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
