import { useState } from 'react';
import { ArrowRight, Smartphone } from 'lucide-react';
import { motion } from 'motion/react';
import { BUSINESS_INFO, HERO_IMAGE } from '../data/abujacarData';

interface HeroSectionProps {
  onExploreCars: () => void;
  onScrollToApp: () => void;
}

export function HeroSection({ onExploreCars, onScrollToApp }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="home"
      className="relative min-h-[620px] sm:min-h-[680px] lg:min-h-[88vh] flex items-end bg-zinc-950 text-white overflow-hidden"
    >
      {/* Background Automotive Photography with Measured Dark Contrast Scrim */}
      <div className="absolute inset-0">
        {!imageError ? (
          <img
            src={HERO_IMAGE}
            alt="Luxury exotic supercar inside Abuja Car showroom"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-[55%_center] sm:object-center scale-[1.01]"
          />
        ) : (
          <div className="h-full w-full bg-[radial-gradient(ellipse_at_top_right,_rgba(200,162,83,0.18),_transparent_55%),linear-gradient(to_bottom,_#09090b,_#18181b)]" />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/75 sm:via-zinc-950/60 to-zinc-950/40 sm:to-zinc-950/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-zinc-950/90 via-zinc-950/45 to-transparent"
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-10 sm:pb-20 lg:pb-24">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs sm:text-sm font-medium tracking-[0.18em] uppercase text-[#C8A253] mb-3 sm:mb-4"
          >
            Abuja Car · Kado, Abuja
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[36px] sm:text-5xl lg:text-[64px] font-semibold leading-[1.06] tracking-tight text-white [text-wrap:balance]"
          >
            {BUSINESS_INFO.tagline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3 sm:mt-4 text-base sm:text-xl text-zinc-200 font-normal leading-relaxed max-w-xl"
          >
            {BUSINESS_INFO.subtagline} Rent or buy economy cars, luxury flagships, SUVs, and vans
            across Abuja with confidence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4"
          >
            <button
              type="button"
              onClick={onExploreCars}
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-[#C8A253] px-7 py-3.5 text-sm font-semibold text-zinc-950 transition-all duration-200 hover:bg-[#D7B56B] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A253] focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
            >
              <span>Explore Our Cars</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onScrollToApp}
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-medium text-white backdrop-blur-sm transition-all duration-200 hover:border-[#C8A253]/70 hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              <Smartphone className="h-4 w-4 text-[#C8A253]" />
              <span>Download the App</span>
            </button>
          </motion.div>
        </div>

        {/* Bottom Quiet Showroom Trust Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.28 }}
          className="mt-10 sm:mt-14 pt-6 sm:pt-8 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-6 text-sm"
        >
          <div>
            <p className="font-mono tabular-nums text-lg sm:text-2xl font-medium text-white">10+ Years</p>
            <p className="mt-0.5 sm:mt-1 text-xs text-zinc-400">Expertise in the car business</p>
          </div>
          <div>
            <p className="font-mono tabular-nums text-lg sm:text-2xl font-medium text-white">300+ Models</p>
            <p className="mt-0.5 sm:mt-1 text-xs text-zinc-400">Compact sedans, SUVs &amp; luxury</p>
          </div>
          <div>
            <p className="font-mono tabular-nums text-lg sm:text-2xl font-medium text-white">94%</p>
            <p className="mt-0.5 sm:mt-1 text-xs text-zinc-400">Customer satisfaction rate</p>
          </div>
          <div>
            <p className="font-mono tabular-nums text-lg sm:text-2xl font-medium text-white">24/7 Support</p>
            <p className="mt-0.5 sm:mt-1 text-xs text-zinc-400">Around-the-clock assistance</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
