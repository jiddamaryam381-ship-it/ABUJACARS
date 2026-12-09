import { useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import { PROMOTIONS } from '../data/abujacarData';

interface PromotionsSectionProps {
  onBrowseSuvs: () => void;
  onOpenInquiry: (subject: string) => void;
}

export function PromotionsSection({ onBrowseSuvs, onOpenInquiry }: PromotionsSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [promoImgFailed, setPromoImgFailed] = useState(false);

  const suvOffer = PROMOTIONS[0];
  const weekendOffer = PROMOTIONS[1];

  return (
    <section id="offers" className="bg-white py-12 sm:py-16 lg:py-24 border-b border-zinc-200">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#96722B]">
            Promotions &amp; Special Offers
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-4xl font-semibold tracking-tight text-zinc-950 [text-wrap:balance]">
            Enjoy extra miles with our best deals
          </h2>
        </div>

        <div className="mt-8 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-stretch">
          {/* Card 1: 20% Off SUV Rentals */}
          <div className="lg:col-span-7 relative overflow-hidden rounded-2xl bg-zinc-950 text-white border border-zinc-800 flex flex-col justify-between min-h-[340px] sm:min-h-[380px]">
            <div className="absolute inset-0">
              {suvOffer.image && !promoImgFailed ? (
                <img
                  src={suvOffer.image}
                  alt="Luxury SUV driving along boulevard at golden hour"
                  referrerPolicy="no-referrer"
                  onError={() => setPromoImgFailed(true)}
                  className="h-full w-full object-cover opacity-55"
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-zinc-900 via-zinc-950 to-black" />
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/75 to-zinc-950/40"
              />
            </div>

            <div className="relative z-10 p-6 sm:p-10 flex flex-col justify-between h-full gap-6 sm:gap-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A253]">
                  {suvOffer.kicker}
                </p>
                <h3 className="mt-3 font-display text-2xl sm:text-4xl font-semibold tracking-tight text-white [text-wrap:balance]">
                  {suvOffer.headline}
                </h3>
                {expandedId === suvOffer.id && (
                  <p className="mt-4 text-sm text-zinc-200 leading-relaxed max-w-lg">
                    {suvOffer.details}
                  </p>
                )}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 pt-5 sm:pt-6 border-t border-white/15">
                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                  <button
                    type="button"
                    onClick={onBrowseSuvs}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#C8A253] px-6 py-3 text-sm font-semibold text-zinc-950 hover:bg-[#D7B56B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Explore SUV Rentals</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedId((prev) => (prev === suvOffer.id ? null : suvOffer.id))
                    }
                    className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full border border-white/25 px-4 py-3 text-xs font-medium text-white hover:border-[#C8A253] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{expandedId === suvOffer.id ? 'Show Less' : suvOffer.ctaLabel}</span>
                    {expandedId === suvOffer.id ? (
                      <ChevronUp className="h-3.5 w-3.5" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenInquiry(suvOffer.secondaryNote)}
                  className="text-left sm:text-right text-xs text-zinc-300 hover:text-[#C8A253] transition-colors py-1 cursor-pointer"
                >
                  <span className="block font-medium text-white">{suvOffer.secondaryNote}</span>
                  <span className="underline underline-offset-4">{suvOffer.secondaryCtaLabel}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Card 2: Weekend Warrior Deal — Save 30% on transfers */}
          <div className="lg:col-span-5 rounded-2xl border border-zinc-200 bg-zinc-50 p-6 sm:p-10 flex flex-col justify-between gap-6 sm:gap-8">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#96722B]">
                <Sparkles className="h-4 w-4" />
                <span>{weekendOffer.kicker}</span>
              </div>
              <h3 className="mt-3 font-display text-2xl sm:text-4xl font-semibold tracking-tight text-zinc-950 [text-wrap:balance]">
                {weekendOffer.headline}
              </h3>
              <p className="mt-3 sm:mt-4 text-sm sm:text-base text-zinc-600 leading-relaxed">
                {weekendOffer.details}
              </p>

              {expandedId === weekendOffer.id && (
                <div className="mt-4 rounded-xl border border-zinc-200 bg-white p-4 text-sm text-zinc-700">
                  Contact our Abuja Car team to book weekend transfers or enroll in our business car
                  rental program.
                </div>
              )}
            </div>

            <div className="space-y-4 sm:space-y-5 pt-5 sm:pt-6 border-t border-zinc-200">
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenInquiry('Weekend Warrior Deal — Save 30% on transfers')}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-zinc-950 px-6 py-3 text-sm font-semibold text-white hover:bg-[#96722B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{weekendOffer.secondaryCtaLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setExpandedId((prev) => (prev === weekendOffer.id ? null : weekendOffer.id))
                  }
                  className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full border border-zinc-300 bg-white px-4 py-3 text-xs font-medium text-zinc-800 hover:border-zinc-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{expandedId === weekendOffer.id ? 'Show Less' : weekendOffer.ctaLabel}</span>
                  {expandedId === weekendOffer.id ? (
                    <ChevronUp className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              <button
                type="button"
                onClick={() => onOpenInquiry(weekendOffer.secondaryNote)}
                className="block py-1 text-left text-xs font-medium text-zinc-600 hover:text-[#96722B] transition-colors cursor-pointer"
              >
                {weekendOffer.secondaryNote} →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
