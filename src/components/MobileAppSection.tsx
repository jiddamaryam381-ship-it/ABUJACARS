import { Clock, Compass, MapPin, Smartphone, Tag, Zap } from 'lucide-react';
import { APP_BENEFITS, BUSINESS_INFO } from '../data/abujacarData';

const BENEFIT_ICONS = [Zap, Tag, Clock, Compass];

export function MobileAppSection() {
  return (
    <section id="app" className="bg-zinc-950 text-white py-12 sm:py-16 lg:py-24 overflow-hidden">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left: App Copy, Benefits, Store Badges */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A253]">
              Discover the Perfect Ride for Every Journey
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white [text-wrap:balance]">
              Looking for your new car – download our app!
            </h2>
            <p className="mt-4 text-base sm:text-lg text-zinc-300 leading-relaxed max-w-xl">
              Rent or buy a car on the go with AbujaCars – download the app now for fast access
              to available vehicles, app-only deals, and turn-by-turn pickup navigation.
            </p>

            {/* 4 Existing Benefits */}
            <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {APP_BENEFITS.map((benefit, index) => {
                const Icon = BENEFIT_ICONS[index] ?? Smartphone;
                return (
                  <div
                    key={benefit.id}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-[#C8A253]/50"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C8A253]/15 text-[#C8A253]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-white">
                      {benefit.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-zinc-400 leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Official Store Badges */}
            <div className="mt-8 sm:mt-10 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-3 sm:gap-4">
              <a
                href={BUSINESS_INFO.appDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[54px] items-center justify-center sm:justify-start gap-2.5 sm:gap-3 rounded-xl border border-white/20 bg-black px-3.5 sm:px-5 py-3 text-white transition-all hover:border-[#C8A253] hover:bg-zinc-900"
              >
                <svg className="h-6 w-6 sm:h-7 sm:w-7 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.33c.67-.81 1.12-1.94 1-3.08-.96.04-2.13.64-2.82 1.45-.61.71-1.15 1.86-1.01 2.97 1.07.08 2.16-.53 2.83-1.34z" />
                </svg>
                <div className="text-left">
                  <span className="block text-[10px] uppercase tracking-wider text-zinc-400">
                    Available on
                  </span>
                  <span className="block font-display text-sm font-semibold">App Store</span>
                </div>
              </a>

              <a
                href={BUSINESS_INFO.appDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[54px] items-center justify-center sm:justify-start gap-2.5 sm:gap-3 rounded-xl border border-white/20 bg-black px-3.5 sm:px-5 py-3 text-white transition-all hover:border-[#C8A253] hover:bg-zinc-900"
              >
                <svg className="h-5 w-5 sm:h-6 sm:w-6 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M3.61 1.814L13.793 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.335V3.149c0-.517.226-.993.61-1.335z"
                  />
                  <path
                    fill="#34A853"
                    d="M17.213 8.58l-3.42 3.42L3.61 1.814c.44-.38 1.08-.47 1.66-.14l11.943 6.906z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M20.66 10.573c1.12.648 1.12 2.206 0 2.854l-3.447 1.993L13.793 12l3.42-3.42 3.447 1.993z"
                  />
                  <path
                    fill="#EA4335"
                    d="M17.213 15.42L5.27 22.326c-.58.33-1.22.24-1.66-.14L13.793 12l3.42 3.42z"
                  />
                </svg>
                <div className="text-left">
                  <span className="block text-[10px] uppercase tracking-wider text-zinc-400">
                    Get it on
                  </span>
                  <span className="block font-display text-sm font-semibold">Google Play</span>
                </div>
              </a>
            </div>
          </div>

          {/* Right: Sleek Smartphone Showcase Mockup */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[290px] sm:max-w-[320px] rounded-[44px] border-[6px] border-zinc-800 bg-zinc-900 p-3 shadow-2xl shadow-black/70">
              {/* Speaker Notch */}
              <div className="mx-auto mb-3 h-5 w-24 rounded-full bg-black" />

              {/* Screen Surface */}
              <div className="overflow-hidden rounded-[32px] bg-zinc-950 border border-white/10">
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <img
                        src={BUSINESS_INFO.logoPath}
                        alt="Abuja Car App"
                        referrerPolicy="no-referrer"
                        className="h-7 w-7 rounded-full object-cover"
                      />
                      <span className="font-display text-sm font-semibold text-white">
                        Abuja Car
                      </span>
                    </div>
                    <span className="text-[11px] text-[#C8A253] font-medium">Kado, Abuja</span>
                  </div>

                  <div className="mt-5">
                    <p className="text-xs text-zinc-400">Drive more, worry less</p>
                    <p className="font-display text-lg font-semibold text-white mt-0.5">
                      Car deals made easy
                    </p>
                  </div>

                  {/* Mini Featured Card Inside Phone */}
                  <div className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-zinc-900">
                    <img
                      src="/src/assets/images/featured_mclaren_765lt_spider_1796808070165.jpg"
                      alt="McLaren 765LT Spider in Abuja Car App"
                      referrerPolicy="no-referrer"
                      className="h-36 w-full object-cover"
                    />
                    <div className="p-3.5">
                      <p className="text-[11px] font-medium text-[#C8A253]">Luxury Cars</p>
                      <p className="font-display text-sm font-semibold text-white mt-0.5">
                        McLaren 765LT Spider
                      </p>
                      <div className="mt-2 flex items-center justify-between text-[11px] text-zinc-400 font-mono tabular-nums">
                        <span>755 hp</span>
                        <span>2.7 sec</span>
                        <span>205 mph</span>
                      </div>
                    </div>
                  </div>

                  {/* Promo & Pickup Strip */}
                  <div className="mt-4 rounded-xl border border-[#C8A253]/30 bg-[#C8A253]/10 p-3">
                    <p className="text-xs font-semibold text-[#C8A253]">
                      20% Off on all SUV rentals
                    </p>
                    <p className="mt-0.5 text-[11px] text-zinc-300">
                      Enjoy extra miles with our best deal
                    </p>
                  </div>

                  <div className="mt-4 flex items-center gap-2 text-[11px] text-zinc-400 pt-3 border-t border-white/10">
                    <MapPin className="h-3.5 w-3.5 text-[#C8A253] shrink-0" />
                    <span className="truncate">102 Ahmadu Bello Wy, Kado, Abuja</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
