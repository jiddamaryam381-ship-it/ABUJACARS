import { useEffect, useRef, useState } from 'react';
import { WHY_CHOOSE_STATS, type WhyChooseStat } from '../data/abujacarData';

function AnimatedStatValue({ stat }: { stat: WhyChooseStat }) {
  const [displayValue, setDisplayValue] = useState(stat.value);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || hasAnimated) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setHasAnimated(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasAnimated(true);
          const duration = 900;
          const start = performance.now();

          const tick = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplayValue(Math.round(stat.value * eased));
            if (progress < 1) {
              requestAnimationFrame(tick);
            } else {
              setDisplayValue(stat.value);
            }
          };

          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasAnimated, stat.value]);

  return (
    <span ref={ref} className="font-mono tabular-nums">
      {stat.prefix ?? ''}
      {displayValue}
      {stat.suffix}
    </span>
  );
}

interface WhyChooseSectionProps {
  onExploreMore: () => void;
}

export function WhyChooseSection({ onExploreMore }: WhyChooseSectionProps) {
  return (
    <section className="bg-zinc-50 py-12 sm:py-16 lg:py-24 border-b border-zinc-200">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#96722B]">
              Why Choose Abuja Car
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-semibold tracking-tight text-zinc-950 [text-wrap:balance]">
              Explore some of the most prestigious brands in the world
            </h2>
            <p className="mt-3 text-sm sm:text-base text-zinc-600 leading-relaxed">
              Whether it’s a weekend getaway or a business trip, we have the right vehicle with an
              easy booking and payment process for a seamless experience.
            </p>
          </div>

          <button
            type="button"
            onClick={onExploreMore}
            className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center rounded-full bg-zinc-950 px-6 py-3 text-sm font-semibold text-white hover:bg-[#96722B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Explore More
          </button>
        </div>

        {/* 5 Verified Statistics & Benefits */}
        <div className="mt-8 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6">
          {WHY_CHOOSE_STATS.map((stat) => (
            <div
              key={stat.id}
              className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6 transition-all duration-200 hover:border-[#C8A253]/60 hover:shadow-md"
            >
              <div>
                <p className="text-3xl sm:text-4xl font-semibold text-zinc-950">
                  <AnimatedStatValue stat={stat} />
                </p>
                <p className="mt-2 font-display text-base font-semibold text-[#96722B]">
                  {stat.label}
                </p>
              </div>
              <p className="mt-3 sm:mt-4 text-sm text-zinc-600 leading-relaxed">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
