import { useState } from 'react';
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import { PARTNER_LOGOS, VIDEO_GALLERY, type VideoItem } from '../data/abujacarData';

export function VideoAndPartnersSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);

  const total = VIDEO_GALLERY.length;
  const desktopVideos = [
    VIDEO_GALLERY[activeSlide % total],
    VIDEO_GALLERY[(activeSlide + 1) % total],
    VIDEO_GALLERY[(activeSlide + 2) % total],
    VIDEO_GALLERY[(activeSlide + 3) % total],
  ];

  const handlePrev = () => setActiveSlide((prev) => (prev - 1 + total) % total);
  const handleNext = () => setActiveSlide((prev) => (prev + 1) % total);

  return (
    <section className="bg-zinc-50 py-12 sm:py-16 lg:py-24 border-b border-zinc-200">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Video Gallery Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#96722B]">
              Media Showcase
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-950">
              Browse our Videos
            </h2>
          </div>

          <div className="hidden sm:flex items-center gap-3">
            <span className="font-mono tabular-nums text-xs text-zinc-500 mr-2">
              {String(activeSlide + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous videos"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-zinc-300 bg-white text-zinc-900 hover:border-zinc-950 hover:bg-zinc-950 hover:text-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next videos"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-zinc-300 bg-white text-zinc-900 hover:border-zinc-950 hover:bg-zinc-950 hover:text-white transition-colors cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Mobile Horizontal Snap Rail for All 7 Videos */}
        <div className="mt-8 sm:hidden flex overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-4 px-4 gap-4 pb-2">
          {VIDEO_GALLERY.map((vid, idx) => (
            <button
              key={vid.id}
              type="button"
              onClick={() => setActiveVideo(vid)}
              className="group relative w-[76vw] max-w-[300px] shrink-0 snap-start aspect-[4/3] overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-950 text-left shadow-sm cursor-pointer"
            >
              <video
                src={vid.videoUrl}
                muted
                playsInline
                preload="metadata"
                className="h-full w-full object-cover opacity-80"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#C8A253] text-zinc-950 shadow-lg">
                  <Play className="h-5 w-5 fill-current ml-0.5" />
                </span>
              </div>
              <div className="absolute bottom-3.5 left-4 right-4">
                <p className="text-[11px] font-medium text-[#C8A253]">
                  0{idx + 1} · {vid.durationLabel}
                </p>
                <p className="mt-0.5 font-display text-sm font-semibold text-white">
                  {vid.title}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Desktop & Tablet Video Grid */}
        <div className="hidden sm:grid mt-10 grid-cols-2 lg:grid-cols-4 gap-6">
          {desktopVideos.map((vid, idx) => (
            <button
              key={vid.id}
              type="button"
              onClick={() => setActiveVideo(vid)}
              className="group relative aspect-square overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-950 text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl cursor-pointer"
            >
              <video
                src={vid.videoUrl}
                muted
                playsInline
                preload="metadata"
                className="h-full w-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-95"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#C8A253] text-zinc-950 shadow-lg transition-transform duration-200 group-hover:scale-110">
                  <Play className="h-5 w-5 fill-current ml-0.5" />
                </span>
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-[11px] font-medium text-[#C8A253]">
                  0{((activeSlide + idx) % total) + 1} · {vid.durationLabel}
                </p>
                <p className="mt-0.5 font-display text-base font-semibold text-white">
                  {vid.title}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Partner Logos Strip */}
        <div className="mt-14 sm:mt-20 pt-10 sm:pt-14 border-t border-zinc-200">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
            Trusted Brands &amp; Automotive Partners
          </p>
          <div className="mt-6 sm:mt-8 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 sm:gap-4 items-center">
            {PARTNER_LOGOS.map((logo) => (
              <div
                key={logo.id}
                className="flex h-16 sm:h-20 items-center justify-center rounded-xl border border-zinc-200 bg-white px-4 py-3 transition-colors hover:border-[#C8A253]/60"
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                  referrerPolicy="no-referrer"
                  className="max-h-9 sm:max-h-10 w-auto object-contain opacity-85 transition-opacity hover:opacity-100"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Video Player Lightbox Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-3 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-zinc-950 border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 sm:px-5 py-3.5 sm:py-4 border-b border-white/10">
              <h3 className="font-display text-base sm:text-lg font-semibold text-white">
                {activeVideo.title}
              </h3>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video player"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="aspect-video w-full bg-black">
              <video
                src={activeVideo.videoUrl}
                controls
                autoPlay
                playsInline
                className="h-full w-full"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
