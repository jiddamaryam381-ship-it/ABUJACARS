import { useMemo, useState } from 'react';
import { ArrowUpRight, Car, ExternalLink, Phone, Search, X } from 'lucide-react';
import {
  BUSINESS_INFO,
  VEHICLE_CATEGORIES,
  VERIFIED_LISTINGS,
  type VehicleListing,
  type VehicleTypeSlug,
} from '../data/abujacarData';

interface VehicleDiscoverySectionProps {
  activeCategory: VehicleTypeSlug;
  onCategoryChange: (category: VehicleTypeSlug) => void;
  onOpenInquiry: (vehicleName: string) => void;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc';

export function VehicleDiscoverySection({
  activeCategory,
  onCategoryChange,
  onOpenInquiry,
}: VehicleDiscoverySectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleListing | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const primaryCategories = VEHICLE_CATEGORIES.filter((c) => c.group === 'primary');
  const bodyTypeCategories = VEHICLE_CATEGORIES.filter((c) => c.group === 'body-type');

  const activeCategoryObj = VEHICLE_CATEGORIES.find((c) => c.id === activeCategory);

  const filteredVehicles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = VERIFIED_LISTINGS.filter((vehicle) => {
      const matchesCat = activeCategory === 'all' || vehicle.categories.includes(activeCategory);
      const matchesQuery =
        !query ||
        vehicle.name.toLowerCase().includes(query) ||
        vehicle.description.toLowerCase().includes(query) ||
        vehicle.primaryLabel.toLowerCase().includes(query) ||
        vehicle.bodyTypeLabel.toLowerCase().includes(query);
      return matchesCat && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => (a.priceNumeric ?? Infinity) - (b.priceNumeric ?? Infinity));
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => (b.priceNumeric ?? -1) - (a.priceNumeric ?? -1));
    }
    return list;
  }, [activeCategory, searchQuery, sortBy]);

  return (
    <section id="fleet" className="bg-zinc-50 py-12 sm:py-16 lg:py-24 border-b border-zinc-200">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#96722B]">
              Find Your Perfect Ride
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-950 [text-wrap:balance]">
              Explore Verified Vehicles &amp; Body Types
            </h2>
            <p className="mt-3 text-sm sm:text-base text-zinc-600 leading-relaxed">
              Browse available models across Economy Cars, Luxury Cars, SUVs, Vans, and every
              body type listed on Abuja Car.
            </p>
          </div>

          {/* Search and Sort Controls (16px font on mobile prevents iOS focus zoom) */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search model or category..."
                aria-label="Search vehicles"
                className="w-full min-h-[46px] rounded-xl border border-zinc-200 bg-white pl-10 pr-4 py-2.5 text-base sm:text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#C8A253] focus:outline-none focus:ring-2 focus:ring-[#C8A253]/20"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort vehicles"
              className="min-h-[46px] rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-base sm:text-sm font-medium text-zinc-800 focus:border-[#C8A253] focus:outline-none focus:ring-2 focus:ring-[#C8A253]/20 cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Primary Discovery Filter Bar (Edge-to-edge swipe rail on mobile) */}
        <div className="mt-8 sm:mt-10 flex flex-col gap-3.5 sm:gap-4">
          <div className="flex flex-nowrap overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap items-center gap-2 pb-1 sm:pb-0">
            {primaryCategories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onCategoryChange(cat.id)}
                  className={`min-h-[42px] rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-zinc-950 text-white shadow-sm'
                      : 'bg-white text-zinc-700 border border-zinc-200 hover:border-zinc-400 hover:text-zinc-950'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* All Vehicle Types Row (Edge-to-edge swipe rail on mobile) */}
          <div className="flex flex-nowrap overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap items-center gap-x-5 gap-y-2 pt-2.5 border-t border-zinc-200/80">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500 whitespace-nowrap shrink-0">
              Vehicle Types:
            </span>
            {bodyTypeCategories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onCategoryChange(cat.id)}
                  className={`min-h-[38px] text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 ${
                    isActive
                      ? 'text-[#96722B] underline underline-offset-4 decoration-2'
                      : 'text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Listings Grid or Honest Empty Category State */}
        {filteredVehicles.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredVehicles.map((vehicle) => {
              const hasFailed = failedImages[vehicle.id];
              return (
                <article
                  key={vehicle.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-zinc-900/5"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-100">
                    {!hasFailed ? (
                      <img
                        src={vehicle.image}
                        alt={vehicle.name}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [vehicle.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-zinc-100 text-zinc-400 p-6 text-center">
                        <Car className="h-10 w-10 mb-2" />
                        <span className="text-sm font-medium text-zinc-700">{vehicle.name}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    {/* Unboxed Metadata with Typographic Separator */}
                    <div className="flex items-center gap-2 text-xs font-medium text-zinc-500">
                      <span className="text-[#96722B]">{vehicle.primaryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{vehicle.bodyTypeLabel}</span>
                      {vehicle.subtitle && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="truncate">{vehicle.subtitle}</span>
                        </>
                      )}
                    </div>

                    <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-zinc-950">
                      {vehicle.name}
                    </h3>

                    <p className="mt-2.5 text-sm text-zinc-600 leading-relaxed line-clamp-3 flex-1">
                      {vehicle.description}
                    </p>

                    <div className="mt-6 pt-4 border-t border-zinc-100 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-zinc-400 font-medium">
                          Listed Price / Rate
                        </p>
                        <p className="font-mono tabular-nums text-base font-semibold text-zinc-950">
                          {vehicle.priceDisplay ?? 'Contact for pricing'}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedVehicle(vehicle)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#96722B] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>View Details</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-zinc-200 bg-white p-10 sm:p-12 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-zinc-100 text-zinc-700">
              <Car className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-display text-xl font-semibold text-zinc-950">
              No active online listings in {activeCategoryObj?.label ?? 'this category'}
            </h3>
            <p className="mx-auto mt-2 max-w-lg text-sm text-zinc-600 leading-relaxed">
              This vehicle category has no currently published online shop listings on abujacar.com.
              Our fleet includes 300+ models across Nigeria—contact our Kado showroom or browse
              via the Abuja Car app for live availability.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onCategoryChange('all');
                  setSearchQuery('');
                }}
                className="rounded-full bg-zinc-950 px-5 py-2.5 text-xs font-semibold text-white hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                Show All Listed Vehicles
              </button>
              <button
                type="button"
                onClick={() => onOpenInquiry(activeCategoryObj?.label ?? 'Vehicle Inquiry')}
                className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-5 py-2.5 text-xs font-semibold text-zinc-900 hover:border-zinc-900 transition-colors cursor-pointer"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Inquire for {activeCategoryObj?.label}</span>
              </button>
            </div>
          </div>
        )}

        {/* Direct Shop Link */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-zinc-200 bg-white px-6 py-5">
          <p className="text-sm text-zinc-600">
            Looking for more options from our 300+ vehicle network or want to browse the official
            storefront?
          </p>
          <a
            href={BUSINESS_INFO.shopUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-950 hover:text-[#96722B] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Browse All on AbujaCar.com</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Vehicle Detail Bottom-Sheet (Mobile) / Modal (Desktop) */}
      {selectedVehicle && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="vehicle-modal-title"
          onClick={() => setSelectedVehicle(null)}
        >
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-t-3xl sm:rounded-2xl bg-white shadow-2xl border border-zinc-200 max-h-[92dvh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedVehicle(null)}
              aria-label="Close vehicle details"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-zinc-950/80 text-white hover:bg-zinc-950 transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="aspect-[16/9] w-full bg-zinc-100 shrink-0 overflow-hidden">
              <img
                src={selectedVehicle.image}
                alt={selectedVehicle.name}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-5 sm:p-8 overflow-y-auto">
              <div className="flex items-center gap-2 text-xs font-medium text-zinc-500">
                <span className="text-[#96722B]">{selectedVehicle.primaryLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedVehicle.bodyTypeLabel}</span>
              </div>

              <h3
                id="vehicle-modal-title"
                className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-zinc-950"
              >
                {selectedVehicle.name}
              </h3>

              <p className="mt-2 font-mono tabular-nums text-lg font-semibold text-[#96722B]">
                {selectedVehicle.priceDisplay ?? 'Contact for pricing'}
              </p>

              <p className="mt-3 sm:mt-4 text-sm sm:text-base text-zinc-600 leading-relaxed">
                {selectedVehicle.description}
              </p>

              {selectedVehicle.fullHighlights && selectedVehicle.fullHighlights.length > 0 && (
                <ul className="mt-4 space-y-2 text-sm text-zinc-700">
                  {selectedVehicle.fullHighlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#C8A253] shrink-0" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              )}

              {selectedVehicle.specs && selectedVehicle.specs.length > 0 && (
                <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-b border-zinc-200 py-4">
                  {selectedVehicle.specs.map((spec) => (
                    <div key={spec.label}>
                      <p className="text-xs text-zinc-500">{spec.label}</p>
                      <p className="mt-0.5 font-mono tabular-nums text-sm font-medium text-zinc-950">
                        {spec.value}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const name = selectedVehicle.name;
                    setSelectedVehicle(null);
                    onOpenInquiry(name);
                  }}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-zinc-950 px-5 py-3 text-sm font-semibold text-white hover:bg-[#96722B] transition-colors cursor-pointer"
                >
                  <span>Inquire About This Vehicle</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <a
                  href={selectedVehicle.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-zinc-300 px-5 py-3 text-sm font-medium text-zinc-800 hover:border-zinc-900 transition-colors"
                >
                  <span>View Official Listing</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
