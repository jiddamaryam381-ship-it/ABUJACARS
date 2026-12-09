/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { InquiryModal } from './components/CompanyAndInquiryModals';
import {
  AboutPage,
  BlogPage,
  ContactPage,
  FaqPage,
  TeamPage,
} from './components/CompanyPages';
import { FeaturedVehicleSection } from './components/FeaturedVehicleSection';
import { FooterSection } from './components/FooterSection';
import { HeroSection } from './components/HeroSection';
import { HomeOverviewSection } from './components/HomeOverviewSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { MobileAppSection } from './components/MobileAppSection';
import { Navbar } from './components/Navbar';
import { PromotionsSection } from './components/PromotionsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { VehicleDiscoverySection } from './components/VehicleDiscoverySection';
import { VideoAndPartnersSection } from './components/VideoAndPartnersSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import type { VehicleTypeSlug } from './data/abujacarData';

interface RouteInfo {
  path: string;
  label: string;
  title: string;
}

const ROUTES: RouteInfo[] = [
  { path: '/', label: 'Home', title: 'Abuja Car – Luxury Car Rental & Vehicle Deals in Abuja' },
  { path: '/fleet', label: 'Browse Cars', title: 'Browse Cars – Abuja Car' },
  { path: '/featured', label: 'McLaren 765LT Spider', title: 'Featured Supercar – Abuja Car' },
  { path: '/how-it-works', label: 'How It Works', title: 'How It Works – Abuja Car' },
  { path: '/reviews', label: 'Testimonials', title: 'Customer Reviews – Abuja Car' },
  { path: '/why-choose', label: 'Why Abuja Car', title: 'Why Choose Abuja Car – Abuja Car' },
  { path: '/offers', label: 'Special Offers', title: 'Promotions & Offers – Abuja Car' },
  { path: '/app', label: 'Get the App', title: 'Download Abuja Car App – Abuja Car' },
  { path: '/media', label: 'Videos & Partners', title: 'Videos & Partners – Abuja Car' },
  { path: '/about', label: 'About Us', title: 'About Us – Abuja Car' },
  { path: '/team', label: 'Our Team', title: 'Meet Our Team – Abuja Car' },
  { path: '/faq', label: 'FAQs', title: 'FAQs – Abuja Car' },
  { path: '/blog', label: 'Blog & News', title: 'Blog & News – Abuja Car' },
  { path: '/contact', label: 'Contact Us', title: 'Contact Us – Abuja Car' },
];

const QUICK_PAGE_LINKS = [
  { path: '/fleet', label: 'Fleet' },
  { path: '/featured', label: 'Featured' },
  { path: '/how-it-works', label: 'How It Works' },
  { path: '/offers', label: 'Offers' },
  { path: '/reviews', label: 'Reviews' },
  { path: '/why-choose', label: 'Why Us' },
  { path: '/app', label: 'App' },
  { path: '/media', label: 'Media' },
  { path: '/about', label: 'About' },
  { path: '/team', label: 'Team' },
  { path: '/faq', label: 'FAQ' },
  { path: '/blog', label: 'Blog' },
  { path: '/contact', label: 'Contact' },
];

function parseHashRoute(): { route: string; category?: VehicleTypeSlug } {
  const rawHash = window.location.hash.replace(/^#/, '');
  if (!rawHash || rawHash === '/') return { route: '/' };

  const [pathPart, queryPart] = rawHash.split('?');
  const normalized = pathPart.startsWith('/') ? pathPart : `/${pathPart}`;
  const valid = ROUTES.some((r) => r.path === normalized);
  const params = new URLSearchParams(queryPart || '');
  const cat = params.get('category') as VehicleTypeSlug | null;

  return {
    route: valid ? normalized : '/',
    category: cat ?? undefined,
  };
}

export default function App() {
  const initial = parseHashRoute();
  const [currentRoute, setCurrentRoute] = useState<string>(initial.route);
  const [activeCategory, setActiveCategory] = useState<VehicleTypeSlug>(initial.category ?? 'all');
  const [inquirySubject, setInquirySubject] = useState<string | null>(null);

  const navigate = useCallback((route: string, category?: VehicleTypeSlug) => {
    const targetRoute = ROUTES.some((r) => r.path === route) ? route : '/';
    if (category) {
      setActiveCategory(category);
    } else if (targetRoute === '/fleet' && route === '/fleet') {
      // Keep current category unless explicitly passed
    }

    const hashTarget =
      targetRoute === '/fleet' && category && category !== 'all'
        ? `#/fleet?category=${category}`
        : `#${targetRoute}`;

    if (window.location.hash !== hashTarget) {
      window.location.hash = hashTarget;
    }

    setCurrentRoute(targetRoute);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashRoute();
      setCurrentRoute(parsed.route);
      if (parsed.category) {
        setActiveCategory(parsed.category);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const info = ROUTES.find((r) => r.path === currentRoute);
    if (info) {
      document.title = info.title;
    }
  }, [currentRoute]);

  const currentRouteInfo = ROUTES.find((r) => r.path === currentRoute) ?? ROUTES[0];

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-950 flex flex-col">
      <Navbar
        currentRoute={currentRoute}
        activeCategory={activeCategory}
        onNavigate={navigate}
      />

      <main className={`flex-1 ${currentRoute === '/' ? '' : 'pt-16 lg:pt-[72px]'}`}>
        {/* Sub-page Breadcrumb & Section Switcher Strip */}
        {currentRoute !== '/' && (
          <div className="border-b border-zinc-200 bg-white">
            <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3 flex flex-col md:flex-row md:items-center justify-between gap-2.5">
              <div className="flex items-center gap-2 text-xs text-zinc-500">
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className="font-medium text-zinc-700 hover:text-[#96722B] transition-colors cursor-pointer py-1"
                >
                  Home
                </button>
                <ChevronRight className="h-3.5 w-3.5 text-zinc-400" />
                <span className="font-semibold text-zinc-950">{currentRouteInfo.label}</span>
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 pb-0.5 md:pb-0">
                {QUICK_PAGE_LINKS.map((item) => {
                  const isActive = currentRoute === item.path;
                  return (
                    <button
                      key={item.path}
                      type="button"
                      onClick={() => navigate(item.path, item.path === '/fleet' ? 'all' : undefined)}
                      className={`min-h-[34px] rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-zinc-950 text-white'
                          : 'bg-zinc-100/80 md:bg-transparent text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Dedicated Page Views */}
        {currentRoute === '/' && (
          <>
            <HeroSection
              onExploreCars={() => navigate('/fleet', 'all')}
              onScrollToApp={() => navigate('/app')}
            />
            <HomeOverviewSection onNavigate={navigate} />
          </>
        )}

        {currentRoute === '/fleet' && (
          <VehicleDiscoverySection
            activeCategory={activeCategory}
            onCategoryChange={(cat) => {
              setActiveCategory(cat);
              navigate('/fleet', cat);
            }}
            onOpenInquiry={(subject) => setInquirySubject(subject)}
          />
        )}

        {currentRoute === '/featured' && (
          <FeaturedVehicleSection
            onInquireFeatured={(vehicleName) => setInquirySubject(vehicleName)}
            onBrowseLuxury={() => navigate('/fleet', 'luxury-cars')}
          />
        )}

        {currentRoute === '/how-it-works' && <HowItWorksSection />}

        {currentRoute === '/reviews' && <TestimonialsSection />}

        {currentRoute === '/why-choose' && (
          <WhyChooseSection onExploreMore={() => navigate('/fleet', 'all')} />
        )}

        {currentRoute === '/offers' && (
          <PromotionsSection
            onBrowseSuvs={() => navigate('/fleet', 'suvs')}
            onOpenInquiry={(subject) => setInquirySubject(subject)}
          />
        )}

        {currentRoute === '/app' && <MobileAppSection />}

        {currentRoute === '/media' && <VideoAndPartnersSection />}

        {currentRoute === '/about' && <AboutPage onNavigate={navigate} />}

        {currentRoute === '/team' && <TeamPage />}

        {currentRoute === '/faq' && <FaqPage onNavigate={navigate} />}

        {currentRoute === '/blog' && <BlogPage />}

        {currentRoute === '/contact' && <ContactPage />}
      </main>

      <FooterSection
        onNavigate={navigate}
        onOpenInquiry={(subject) => setInquirySubject(subject)}
      />

      <InquiryModal
        subject={inquirySubject}
        onClose={() => setInquirySubject(null)}
      />
    </div>
  );
}
