import { ArrowRight, Car, Compass, MessageSquareQuote, Play, ShieldCheck, Smartphone, Sparkles } from 'lucide-react';
import { FEATURED_VEHICLE, VERIFIED_LISTINGS } from '../data/abujacarData';

interface HomeOverviewSectionProps {
  onNavigate: (route: string) => void;
}

export function HomeOverviewSection({ onNavigate }: HomeOverviewSectionProps) {
  const experiencePages = [
    {
      title: 'Browse Our Fleet',
      subtitle: 'Economy Cars · Luxury Cars · SUVs · Vans · All 8 Body Types',
      description:
        'Search and filter verified vehicles including the Mercedes-Benz Maybach S680 (V12), 2026 Lamborghini Urus SE, and 2023 Ford Escape.',
      route: '/fleet',
      icon: Car,
      cta: 'Open Fleet Page',
    },
    {
      title: 'Featured: McLaren 765LT Spider',
      subtitle: '755 hp · 4.0L Twin-Turbo V8 · 2.7 sec (0–60 mph)',
      description:
        'Explore the flagship exotic showcase, full performance telemetry, and prestige highlights.',
      route: '/featured',
      icon: Compass,
      cta: 'View Featured Supercar',
    },
    {
      title: 'How It Works (4 Steps)',
      subtitle: 'Browse · Choose · Book · Pickup or Delivery',
      description:
        'See how our four-step reservation and doorstep handover workflow takes you from discovery to driving.',
      route: '/how-it-works',
      icon: ShieldCheck,
      cta: 'View Booking Steps',
    },
    {
      title: 'Promotions & Special Offers',
      subtitle: '20% Off SUV Rentals · Weekend Warrior 30% Off Transfers',
      description:
        'Discover active rental savings and our business car rental program.',
      route: '/offers',
      icon: Sparkles,
      cta: 'View Special Offers',
    },
    {
      title: 'Customer Testimonials',
      subtitle: '8 Verified Customer Reviews · 4.6 Average Rating',
      description:
        'Read what verified renters say about driving our McLaren 765LT, Mercedes-Benz S-Class, BMW M5, and Range Rover.',
      route: '/reviews',
      icon: MessageSquareQuote,
      cta: 'Read Customer Reviews',
    },
    {
      title: 'Why Choose Abuja Car',
      subtitle: '10+ Years · 300+ Models · 10K+ Customers · 94% Satisfaction',
      description:
        'Review our track record, round-the-clock support, and nationwide fleet scale.',
      route: '/why-choose',
      icon: ShieldCheck,
      cta: 'Explore Company Metrics',
    },
    {
      title: 'Mobile App (iOS & Android)',
      subtitle: 'Quick Booking · Exclusive Discounts · 24/7 Access',
      description:
        'Rent or buy on the go with in-app directions and exclusive mobile deals.',
      route: '/app',
      icon: Smartphone,
      cta: 'Explore the App',
    },
    {
      title: 'Videos & Automotive Partners',
      subtitle: '7 Showcase Clips · 7 Brand Partners',
      description:
        'Watch the Abuja Car video gallery and view our trusted automotive partner network.',
      route: '/media',
      icon: Play,
      cta: 'Open Media Gallery',
    },
  ];

  return (
    <section className="bg-zinc-50 py-12 sm:py-16 lg:py-24 border-b border-zinc-200">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        {/* Highlighted Featured Preview Strip */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center rounded-2xl bg-zinc-950 text-white p-6 sm:p-10 border border-zinc-800">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A253]">
              Featured Flagship Showcase
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-white">
              {FEATURED_VEHICLE.name}
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              {FEATURED_VEHICLE.highlights[0].description}
            </p>
            <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/featured')}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#C8A253] px-6 py-3 text-sm font-semibold text-zinc-950 hover:bg-[#D7B56B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Open Featured Page</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/fleet')}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-white hover:border-[#C8A253] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explore {VERIFIED_LISTINGS.length} Featured Listings</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 overflow-hidden rounded-xl border border-white/10">
            <img
              src={FEATURED_VEHICLE.image}
              alt={FEATURED_VEHICLE.name}
              referrerPolicy="no-referrer"
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
        </div>

        {/* Dedicated Pages Directory */}
        <div>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#96722B]">
              Explore Abuja Car
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-semibold tracking-tight text-zinc-950 [text-wrap:balance]">
              Every Experience on Its Own Dedicated Page
            </h2>
            <p className="mt-3 text-sm sm:text-base text-zinc-600 leading-relaxed">
              Navigate directly to any section below—from browsing Economy, Luxury, SUVs, and Vans
              to viewing active deals, testimonials, company info, and showroom contact.
            </p>
          </div>

          <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {experiencePages.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => onNavigate(item.route)}
                  className="group flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C8A253]/70 hover:shadow-lg hover:shadow-zinc-900/5 active:scale-[0.99] cursor-pointer"
                >
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-950 text-[#C8A253]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="mt-4 text-xs font-medium text-[#96722B]">{item.subtitle}</p>
                    <h3 className="mt-1.5 font-display text-lg font-semibold text-zinc-950">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-zinc-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-950 group-hover:text-[#96722B] transition-colors">
                    <span>{item.cta}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
