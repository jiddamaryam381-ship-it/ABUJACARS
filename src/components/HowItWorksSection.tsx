import { CarFront, FileCheck2, MapPin, Search } from 'lucide-react';
import { BOOKING_STEPS } from '../data/abujacarData';

const STEP_ICONS = [Search, CarFront, FileCheck2, MapPin];

export function HowItWorksSection() {
  return (
    <section className="bg-white py-12 sm:py-16 lg:py-24 border-b border-zinc-200">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#96722B]">
            How It Works
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-4xl font-semibold tracking-tight text-zinc-950 [text-wrap:balance]">
            Rent your dream car in 4 steps
          </h2>
          <p className="mt-3 text-sm sm:text-base text-zinc-600 leading-relaxed">
            From selecting your vehicle to pickup or doorstep delivery, every stage is structured
            for clarity and convenience.
          </p>
        </div>

        <div className="relative mt-8 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
          {/* Desktop Connecting Line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-8 left-[12%] right-[12%] h-px bg-zinc-200"
          />

          {BOOKING_STEPS.map((step, index) => {
            const Icon = STEP_ICONS[index] ?? Search;
            return (
              <div
                key={step.number}
                className="relative flex flex-col rounded-2xl border border-zinc-200 bg-zinc-50/70 p-5 sm:p-7 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-lg hover:shadow-zinc-900/5"
              >
                <div className="flex items-center justify-between mb-4 sm:mb-6">
                  <div className="relative z-10 flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-zinc-950 text-[#C8A253]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono tabular-nums text-xs font-semibold tracking-wider text-zinc-400">
                    Step {step.number}
                  </span>
                </div>

                <h3 className="font-display text-lg sm:text-xl font-semibold text-zinc-950">
                  {step.title}
                </h3>
                <p className="mt-2 sm:mt-3 text-sm text-zinc-600 leading-relaxed">{step.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
