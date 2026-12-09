import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/abujacarData';

export function TestimonialsSection() {
  const [startIndex, setStartIndex] = useState(0);
  const total = TESTIMONIALS.length;

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % total);
  };

  // Desktop rotates 3 visible cards; mobile can swipe through all 8 or rotate with arrows
  const desktopItems = [
    TESTIMONIALS[startIndex % total],
    TESTIMONIALS[(startIndex + 1) % total],
    TESTIMONIALS[(startIndex + 2) % total],
  ];

  return (
    <section className="bg-zinc-50 py-12 sm:py-16 lg:py-24 border-b border-zinc-200">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Header + Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#96722B]">
              Customer Testimonials
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-950 [text-wrap:balance]">
              What our customers are saying
            </h2>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <span className="font-mono tabular-nums text-xs text-zinc-500 mr-2">
              {String(startIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonials"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-zinc-300 bg-white text-zinc-900 hover:border-zinc-950 hover:bg-zinc-950 hover:text-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonials"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-zinc-300 bg-white text-zinc-900 hover:border-zinc-950 hover:bg-zinc-950 hover:text-white transition-colors cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Mobile Swipe Snap Rail (All 8 Reviews) */}
        <div className="mt-8 md:hidden flex overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-4 px-4 gap-4 pb-2">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="w-[84vw] max-w-[340px] shrink-0 snap-start flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm"
            >
              <div>
                <div
                  className="flex items-center gap-1 text-[#C8A253]"
                  aria-label={`${item.rating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className={`h-4 w-4 ${
                        idx < item.rating ? 'fill-[#C8A253] text-[#C8A253]' : 'text-zinc-300'
                      }`}
                    />
                  ))}
                  <span className="ml-2 font-mono tabular-nums text-xs text-zinc-500">
                    {item.rating}.0 / 5
                  </span>
                </div>

                <blockquote className="mt-4 text-sm text-zinc-700 leading-relaxed">
                  “{item.quote}”
                </blockquote>
              </div>

              <div className="mt-6 pt-4 border-t border-zinc-100 flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-zinc-950 font-display text-sm font-semibold text-[#C8A253]">
                  {item.initial}
                </div>
                <div>
                  <p className="font-display text-sm font-semibold text-zinc-950">{item.name}</p>
                  <p className="text-xs text-zinc-500">Verified Abuja Car Customer</p>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-2 md:hidden text-xs text-zinc-400">Swipe left to read all {total} reviews</p>

        {/* Desktop 3-Card Carousel Grid */}
        <div className="hidden md:grid mt-12 grid-cols-3 gap-6 lg:gap-8">
          {desktopItems.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm transition-all duration-200 hover:shadow-md"
            >
              <div>
                <div
                  className="flex items-center gap-1 text-[#C8A253]"
                  aria-label={`${item.rating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className={`h-4 w-4 ${
                        idx < item.rating ? 'fill-[#C8A253] text-[#C8A253]' : 'text-zinc-300'
                      }`}
                    />
                  ))}
                  <span className="ml-2 font-mono tabular-nums text-xs text-zinc-500">
                    {item.rating}.0 / 5
                  </span>
                </div>

                <blockquote className="mt-5 text-base text-zinc-700 leading-relaxed">
                  “{item.quote}”
                </blockquote>
              </div>

              <div className="mt-8 pt-5 border-t border-zinc-100 flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-zinc-950 font-display text-sm font-semibold text-[#C8A253]">
                  {item.initial}
                </div>
                <div>
                  <p className="font-display text-sm font-semibold text-zinc-950">{item.name}</p>
                  <p className="text-xs text-zinc-500">Verified Abuja Car Customer</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Desktop Carousel Dot Indicators */}
        <div className="hidden md:flex mt-8 items-center justify-center gap-2">
          {TESTIMONIALS.map((t, idx) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setStartIndex(idx)}
              aria-label={`View review by ${t.name}`}
              className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                startIndex === idx ? 'w-7 bg-zinc-950' : 'w-2 bg-zinc-300 hover:bg-zinc-400'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
