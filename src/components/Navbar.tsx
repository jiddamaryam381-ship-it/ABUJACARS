import { useEffect, useState } from 'react';
import { Menu, MessageCircle, Smartphone, X } from 'lucide-react';
import { BUSINESS_INFO, type VehicleTypeSlug } from '../data/abujacarData';

interface NavbarProps {
  currentRoute: string;
  activeCategory: VehicleTypeSlug;
  onNavigate: (route: string, category?: VehicleTypeSlug) => void;
}

export function Navbar({ currentRoute, activeCategory, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = currentRoute === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const handleNav = (route: string, category?: VehicleTypeSlug) => {
    setMobileOpen(false);
    onNavigate(route, category);
  };

  const navLinkClass = (active: boolean) =>
    `whitespace-nowrap shrink-0 transition-colors py-1 cursor-pointer ${
      active
        ? 'text-[#C8A253] font-semibold'
        : 'text-zinc-200 hover:text-[#C8A253]'
    }`;

  const mobileItemClass = (active: boolean) =>
    `flex items-center justify-between rounded-xl px-3.5 py-3 text-sm font-medium transition-colors cursor-pointer min-h-[44px] ${
      active
        ? 'bg-[#C8A253]/15 text-[#C8A253] border border-[#C8A253]/30'
        : 'text-zinc-200 hover:bg-white/5 hover:text-[#C8A253] border border-transparent'
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-200 ${
        !isHome || scrolled || mobileOpen
          ? 'bg-zinc-950/95 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/20'
          : 'bg-gradient-to-b from-black/80 via-black/45 to-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px]">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('/');
          }}
          className="flex items-center gap-2.5 sm:gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A253] rounded-md"
        >
          <img
            src={BUSINESS_INFO.logoPath}
            alt="Abuja Car"
            referrerPolicy="no-referrer"
            className="h-9 w-9 rounded-full object-cover ring-1 ring-[#C8A253]/50 bg-zinc-900"
          />
          <span className="font-display text-lg font-semibold tracking-tight text-white">
            Abuja Car
          </span>
        </a>

        {/* Zone 2: Desktop Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-6 text-[13px] font-medium"
        >
          <button
            type="button"
            onClick={() => handleNav('/')}
            className={navLinkClass(currentRoute === '/')}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleNav('/fleet', 'all')}
            className={navLinkClass(currentRoute === '/fleet' && activeCategory === 'all')}
          >
            Browse Cars
          </button>
          <button
            type="button"
            onClick={() => handleNav('/fleet', 'economy-cars')}
            className={navLinkClass(currentRoute === '/fleet' && activeCategory === 'economy-cars')}
          >
            Economy Cars
          </button>
          <button
            type="button"
            onClick={() => handleNav('/fleet', 'luxury-cars')}
            className={navLinkClass(currentRoute === '/fleet' && activeCategory === 'luxury-cars')}
          >
            Luxury Cars
          </button>
          <button
            type="button"
            onClick={() => handleNav('/fleet', 'suvs')}
            className={navLinkClass(currentRoute === '/fleet' && activeCategory === 'suvs')}
          >
            SUVs
          </button>
          <button
            type="button"
            onClick={() => handleNav('/fleet', 'vans')}
            className={navLinkClass(currentRoute === '/fleet' && activeCategory === 'vans')}
          >
            Vans
          </button>
          <button
            type="button"
            onClick={() => handleNav('/about')}
            className={navLinkClass(currentRoute === '/about')}
          >
            About Us
          </button>
          <button
            type="button"
            onClick={() => handleNav('/contact')}
            className={navLinkClass(currentRoute === '/contact')}
          >
            Contact
          </button>
        </nav>

        {/* Tablet Condensed Nav */}
        <nav
          aria-label="Tablet navigation"
          className="hidden md:flex xl:hidden items-center gap-5 text-[13px] font-medium"
        >
          <button
            type="button"
            onClick={() => handleNav('/')}
            className={navLinkClass(currentRoute === '/')}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleNav('/fleet', 'all')}
            className={navLinkClass(currentRoute === '/fleet')}
          >
            Browse Cars
          </button>
          <button
            type="button"
            onClick={() => handleNav('/about')}
            className={navLinkClass(currentRoute === '/about')}
          >
            About Us
          </button>
          <button
            type="button"
            onClick={() => handleNav('/contact')}
            className={navLinkClass(currentRoute === '/contact')}
          >
            Contact
          </button>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('/app')}
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#C8A253] px-5 py-2.5 text-xs font-semibold tracking-wide text-zinc-950 transition-all duration-200 hover:bg-[#D7B56B] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A253] focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
          >
            Get the App
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="xl:hidden inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Full-Height Ergonomic Drawer */}
      {mobileOpen && (
        <div className="xl:hidden fixed inset-x-0 top-16 bottom-0 z-50 border-t border-white/10 bg-zinc-950/98 backdrop-blur-xl px-4 pb-8 pt-5 overflow-y-auto">
          <div className="mx-auto max-w-lg space-y-6">
            {/* Group 1: Fleet & Categories */}
            <div>
              <p className="px-3.5 mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C8A253]">
                Fleet &amp; Vehicles
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => handleNav('/')}
                  className={mobileItemClass(currentRoute === '/')}
                >
                  Home
                </button>
                <button
                  type="button"
                  onClick={() => handleNav('/fleet', 'all')}
                  className={mobileItemClass(currentRoute === '/fleet' && activeCategory === 'all')}
                >
                  Browse Cars
                </button>
                <button
                  type="button"
                  onClick={() => handleNav('/fleet', 'economy-cars')}
                  className={mobileItemClass(
                    currentRoute === '/fleet' && activeCategory === 'economy-cars'
                  )}
                >
                  Economy Cars
                </button>
                <button
                  type="button"
                  onClick={() => handleNav('/fleet', 'luxury-cars')}
                  className={mobileItemClass(
                    currentRoute === '/fleet' && activeCategory === 'luxury-cars'
                  )}
                >
                  Luxury Cars
                </button>
                <button
                  type="button"
                  onClick={() => handleNav('/fleet', 'suvs')}
                  className={mobileItemClass(currentRoute === '/fleet' && activeCategory === 'suvs')}
                >
                  SUVs
                </button>
                <button
                  type="button"
                  onClick={() => handleNav('/fleet', 'vans')}
                  className={mobileItemClass(currentRoute === '/fleet' && activeCategory === 'vans')}
                >
                  Vans
                </button>
              </div>
            </div>

            {/* Group 2: Showroom & Offers */}
            <div>
              <p className="px-3.5 mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C8A253]">
                Showroom &amp; Offers
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => handleNav('/featured')}
                  className={mobileItemClass(currentRoute === '/featured')}
                >
                  McLaren 765LT
                </button>
                <button
                  type="button"
                  onClick={() => handleNav('/offers')}
                  className={mobileItemClass(currentRoute === '/offers')}
                >
                  Special Offers
                </button>
                <button
                  type="button"
                  onClick={() => handleNav('/how-it-works')}
                  className={mobileItemClass(currentRoute === '/how-it-works')}
                >
                  How It Works
                </button>
                <button
                  type="button"
                  onClick={() => handleNav('/reviews')}
                  className={mobileItemClass(currentRoute === '/reviews')}
                >
                  Reviews
                </button>
                <button
                  type="button"
                  onClick={() => handleNav('/why-choose')}
                  className={mobileItemClass(currentRoute === '/why-choose')}
                >
                  Why Abuja Car
                </button>
                <button
                  type="button"
                  onClick={() => handleNav('/media')}
                  className={mobileItemClass(currentRoute === '/media')}
                >
                  Videos &amp; Partners
                </button>
              </div>
            </div>

            {/* Group 3: Company */}
            <div>
              <p className="px-3.5 mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C8A253]">
                Company &amp; Support
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => handleNav('/about')}
                  className={mobileItemClass(currentRoute === '/about')}
                >
                  About Us
                </button>
                <button
                  type="button"
                  onClick={() => handleNav('/team')}
                  className={mobileItemClass(currentRoute === '/team')}
                >
                  Team
                </button>
                <button
                  type="button"
                  onClick={() => handleNav('/faq')}
                  className={mobileItemClass(currentRoute === '/faq')}
                >
                  FAQ
                </button>
                <button
                  type="button"
                  onClick={() => handleNav('/blog')}
                  className={mobileItemClass(currentRoute === '/blog')}
                >
                  Blog &amp; News
                </button>
                <button
                  type="button"
                  onClick={() => handleNav('/contact')}
                  className={`col-span-2 ${mobileItemClass(currentRoute === '/contact')}`}
                >
                  Contact &amp; Showroom Hours
                </button>
              </div>
            </div>

            {/* Mobile Primary Actions */}
            <div className="pt-4 border-t border-white/10 grid grid-cols-1 gap-3">
              <button
                type="button"
                onClick={() => handleNav('/app')}
                className="flex w-full min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#C8A253] px-5 py-3 text-sm font-semibold text-zinc-950 hover:bg-[#D7B56B] transition-colors cursor-pointer"
              >
                <Smartphone className="h-4 w-4" />
                <span>Get the App</span>
              </button>

              <a
                href={BUSINESS_INFO.phoneHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex w-full min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm font-medium text-white hover:border-[#C8A253] transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-[#C8A253]" />
                <span>WhatsApp {BUSINESS_INFO.phone}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
