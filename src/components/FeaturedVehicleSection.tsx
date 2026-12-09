import { useState } from 'react';
import { ArrowRight, Car, Gauge, ShieldCheck } from 'lucide-react';
import { FEATURED_VEHICLE } from '../data/abujacarData';

interface FeaturedVehicleSectionProps {
  onInquireFeatured: (vehicleName: string) => void;
  onBrowseLuxury: () => void;
}

export function FeaturedVehicleSection({
  onInquireFeatured,
  onBrowseLuxury,
}: FeaturedVehicleSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="bg-zinc-950 text-white py-12 sm:py-16 lg:py-24 overflow-hidden">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Top Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 sm:pb-10 border-b border-white/10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A253]">
              What’s Hot · Featured Supercar
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white [text-wrap:balance]">
              {FEATURED_VEHICLE.name}
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
            <button
              type="button"
              onClick={() => onInquireFeatured(FEATURED_VEHICLE.name)}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#C8A253] px-6 py-3 text-sm font-semibold text-zinc-950 hover:bg-[#D7B56B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Inquire About This Model</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onBrowseLuxury}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-white hover:border-[#C8A253] hover:text-[#C8A253] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Browse Luxury Cars</span>
            </button>
          </div>
        </div>

        {/* Two-Column Showcase Split */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Large Vehicle Studio Photography */}
          <div className="lg:col-span-7 relative rounded-2xl overflow-hidden bg-zinc-900 border border-white/10 min-h-[300px]">
            {!imgError ? (
              <img
                src={FEATURED_VEHICLE.image}
                alt={FEATURED_VEHICLE.name}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover object-center lg:min-h-[440px]"
              />
            ) : (
              <div className="flex h-full min-h-[360px] flex-col items-center justify-center bg-zinc-900 text-zinc-400">
                <Car className="h-12 w-12 mb-3 text-[#C8A253]" />
                <span className="font-display text-xl text-white">{FEATURED_VEHICLE.name}</span>
              </div>
            )}
          </div>

          {/* Highlights & Verified Specifications */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/5 border border-white/10 text-[#C8A253]">
                  <Gauge className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-white">
                    {FEATURED_VEHICLE.highlights[0].title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-zinc-300 leading-relaxed">
                    {FEATURED_VEHICLE.highlights[0].description}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/5 border border-white/10 text-[#C8A253]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-white">
                    {FEATURED_VEHICLE.highlights[1].title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-zinc-300 leading-relaxed">
                    {FEATURED_VEHICLE.highlights[1].description}
                  </p>
                </div>
              </div>
            </div>

            {/* Technical Specs Strip */}
            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/10">
              {FEATURED_VEHICLE.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-xl bg-white/[0.03] border border-white/10 p-4"
                >
                  <p className="font-mono tabular-nums text-xl sm:text-2xl font-semibold text-[#C8A253]">
                    {spec.value}
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">{spec.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
