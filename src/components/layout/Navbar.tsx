import React, { useEffect, useRef, useState } from 'react';
import {
  X,
  Menu,
  ChevronDown,
  Globe,
  Search,
  CheckCircle2,
} from 'lucide-react';
import { mainNavigation } from '../../data/navigation';
import type { LanguageType } from '../../types/index';
import { Link, useLocation } from 'react-router';
import { useTranslation } from 'react-i18next';
import { LANGUAGES } from '../../i18n/languages';
import { isMeilisearchEnabled } from '../../lib/meilisearch';
import Container from '../ui/Container';
import { SITE_NAME } from '../../lib/site';

const utilityLinks = [
  { label: 'Join Us', href: 'https://bettergov.ph/join-us' },
  { label: 'About BetterGov', href: 'https://bettergov.ph/about' },
  { label: 'Official Gov.ph', href: 'https://www.gov.ph' },
  {
    label: 'Hotlines',
    href: '/services/disaster-preparedness/emergency-hotlines',
  },
];

const navLinkClass =
  'press my-2 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-5 py-2 font-display text-base font-semibold no-underline transition-colors';
const navIdle = 'text-white/85 hover:bg-white/10 hover:text-white';
const navActive = 'bg-hero-gold text-ed-navy-ink shadow-md shadow-black/20';

const mobileLinkClass =
  'flex w-full items-center justify-between px-4 py-3 font-display text-base font-semibold text-ed-ink-2 hover:bg-ed-navy-tint hover:text-ed-navy';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const { t, i18n } = useTranslation('common');
  const headerRef = useRef<HTMLElement>(null);
  const { pathname } = useLocation();
  const isActive = (href: string) =>
    href === '/'
      ? pathname === '/'
      : pathname.startsWith(href.split('/').slice(0, 2).join('/'));
  const brandRest = SITE_NAME.startsWith('Better')
    ? SITE_NAME.slice('Better'.length)
    : '';

  // Publish the sticky header's height so in-page anchors and sticky
  // sidebars can clear it (see --header-height in index.css).
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const root = document.documentElement;
    const observer = new ResizeObserver(() => {
      root.style.setProperty('--header-height', `${header.offsetHeight}px`);
    });
    observer.observe(header);
    return () => {
      observer.disconnect();
      root.style.removeProperty('--header-height');
    };
  }, []);

  const navLabel = (label: string) =>
    t(`navbar.${label.replace(' ', '').toLowerCase()}`);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
    if (isOpen) {
      setActiveMenu(null);
    }
  };

  const closeMenu = () => {
    setIsOpen(false);
    setActiveMenu(null);
  };

  const toggleSubmenu = (label: string) => {
    setActiveMenu(activeMenu === label ? null : label);
  };

  const changeLanguage = (newLanguage: LanguageType) => {
    i18n.changeLanguage(newLanguage);
  };

  const languageSelect = (className: string) => (
    <select
      value={i18n.language}
      onChange={e => changeLanguage(e.target.value as LanguageType)}
      aria-label="Language"
      className={className}
    >
      {Object.entries(LANGUAGES).map(([code, lang]) => (
        <option key={code} value={code} className="text-ed-ink">
          {lang.nativeName}
        </option>
      ))}
    </select>
  );

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 bg-ed-navy-ink text-white shadow-lg shadow-black/10"
    >
      {/* Utility strip */}
      <div className="bg-black/25 text-white">
        <Container className="flex h-9 items-center justify-between gap-4">
          <span className="eyebrow hidden text-[10px] text-white/80 md:block">
            Republic of the Philippines
          </span>
          <div className="flex min-w-0 items-center gap-5 overflow-x-auto whitespace-nowrap text-xs">
            {utilityLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="text-white/85 no-underline hover:text-white hover:underline"
              >
                {link.label}
              </a>
            ))}
            <div className="hidden md:block">
              {languageSelect(
                'border border-white/30 bg-transparent px-2 py-0.5 text-xs text-white hover:border-white focus:border-white'
              )}
            </div>
          </div>
        </Container>
      </div>

      {/* Masthead */}
      <Container className="flex items-center justify-between gap-6 py-4">
        <div className="flex items-center gap-6">
          <Link
            to="/"
            className="flex items-center gap-3 no-underline"
            onClick={closeMenu}
          >
            <CheckCircle2
              className="h-10 w-10 shrink-0 text-hero-gold max-md:h-8 max-md:w-8"
              aria-hidden
            />
            {brandRest ? (
              <span className="flex flex-col font-display font-bold leading-[0.95] tracking-[-0.01em]">
                <span className="text-lg text-white max-md:text-base">
                  Better
                </span>
                <span className="text-2xl text-hero-gold max-md:text-xl">
                  {brandRest}
                </span>
              </span>
            ) : (
              <span className="font-display text-xl font-bold leading-tight tracking-[-0.01em] text-white max-md:text-lg">
                {SITE_NAME}
              </span>
            )}
          </Link>
          <p className="hidden border-l border-white/25 pl-6 font-script text-xl text-white/90 lg:block">
            Our Town. Our Home. A Better Camaligan.
          </p>
        </div>

        {isMeilisearchEnabled && (
          <Link
            to="/search"
            className="press hidden h-11 items-center gap-2.5 rounded-full border border-white/40 px-5 text-sm font-medium text-white no-underline transition-colors hover:bg-white/10 lg:inline-flex"
          >
            <Search className="h-4 w-4" aria-hidden />
            Search
          </Link>
        )}

        {/* Mobile menu button */}
        <button
          onClick={toggleMenu}
          aria-expanded={isOpen}
          className="press inline-flex items-center justify-center rounded-full p-2 text-white hover:bg-white/10 lg:hidden"
        >
          <span className="sr-only">
            {isOpen ? 'Close main menu' : 'Open main menu'}
          </span>
          {isOpen ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </Container>

      {/* Desktop navigation */}
      <nav className="hidden border-t border-white/10 lg:block">
        <Container className="flex items-center gap-1">
          <Link
            to="/"
            className={`${navLinkClass} ${isActive('/') ? navActive : navIdle}`}
          >
            Home
          </Link>
          {mainNavigation.map(item => (
            <div key={item.label} className="group relative">
              <Link
                to={item.href}
                className={`${navLinkClass} ${isActive(item.href) ? navActive : navIdle}`}
              >
                {navLabel(item.label)}
                {item.children && (
                  <ChevronDown className="h-4 w-4" aria-hidden />
                )}
              </Link>
              {item.children && (
                <div className="invisible absolute left-0 z-50 min-w-64 overflow-hidden rounded-xl border border-ed-rule bg-ed-paper py-2 shadow-xl opacity-0 transition-opacity duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <div role="menu" aria-orientation="vertical">
                    {item.children.map(child => (
                      <Link
                        key={child.label}
                        to={child.href}
                        className="block px-4 py-2.5 text-sm text-ed-ink-2 no-underline hover:bg-ed-navy-tint hover:text-ed-navy"
                        role="menuitem"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
          <Link
            to="/about"
            className={`${navLinkClass} ${isActive('/about') ? navActive : navIdle}`}
          >
            About
          </Link>
        </Container>
      </nav>

      {/* Mobile menu */}
      <div
        className={`border-t border-ed-rule bg-ed-paper text-ed-ink lg:hidden ${isOpen ? 'block' : 'hidden'}`}
      >
        <Container className="space-y-1 px-0 py-3">
          {mainNavigation.map(item =>
            item.children ? (
              <div key={item.label}>
                <button
                  onClick={() => toggleSubmenu(item.label)}
                  aria-expanded={activeMenu === item.label}
                  className={mobileLinkClass}
                >
                  {navLabel(item.label)}
                  <ChevronDown
                    className={`h-5 w-5 transition-transform ${
                      activeMenu === item.label ? 'rotate-180' : ''
                    }`}
                    aria-hidden
                  />
                </button>
                {activeMenu === item.label && (
                  <div className="space-y-1 border-l-2 border-ed-navy bg-ed-paper-2 py-2 ml-4">
                    {item.children.map(child => (
                      <Link
                        key={child.label}
                        to={child.href}
                        onClick={closeMenu}
                        className="block px-4 py-2 text-sm text-ed-ink-2 hover:text-ed-navy"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.label}
                to={item.href}
                onClick={closeMenu}
                className={mobileLinkClass}
              >
                {navLabel(item.label)}
              </Link>
            )
          )}
          <Link to="/about" onClick={closeMenu} className={mobileLinkClass}>
            About
          </Link>
          {isMeilisearchEnabled && (
            <Link to="/search" onClick={closeMenu} className={mobileLinkClass}>
              Search
            </Link>
          )}
          <div className="mt-2 flex items-center gap-2 border-t border-ed-rule px-4 pt-4">
            <Globe className="h-5 w-5 text-ed-ink-2" aria-hidden />
            {languageSelect(
              'border border-ed-rule-strong bg-ed-paper px-2 py-1 text-sm text-ed-ink hover:border-ed-navy focus:border-ed-navy'
            )}
          </div>
        </Container>
      </div>
    </header>
  );
};

export default Navbar;
