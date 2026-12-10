import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Crosshair } from 'lucide-react';
import { HeroSlide } from '../types/rawx';
import { TELEMETRY_TICKER_ITEMS } from '../data/rawxEditorial';

interface HeroSectionProps {
  slides: HeroSlide[];
  onAction: (action: HeroSlide['ctaAction']) => void;
  onInspectHardwareProduct: () => void;
}

export function HeroSection({
  slides,
  onAction,
  onInspectHardwareProduct,
}: HeroSectionProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [selectedBadgeId, setSelectedBadgeId] = useState<string>('brass-ring');

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 9000);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  const current = slides[activeSlide] ?? slides[0];
  if (!current) return null;
  const activeBadge = current.hardwareBadges?.find((b) => b.id === selectedBadgeId) ||
    current.hardwareBadges?.[0];

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <section id="hero-editorial" className="relative border-b border-[#242424] bg-[#0a0a0a]">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[580px] lg:min-h-[650px]">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#242424] p-6 sm:p-10 lg:p-12 bg-[#0a0a0a]">
            <div className="flex items-center justify-between gap-4 border-b border-[#242424] pb-4">
              <span className="font-mono-hud text-xs tracking-[0.22em] text-[#e11d48]">
                {current.tag}
              </span>
              <span className="font-mono-hud text-xs tracking-[0.2em] text-[#eab308] tabular-nums">
                {current.index} / 0{slides.length}
              </span>
            </div>

            <div className="my-8 lg:my-10">
              <h1 className="font-display text-[clamp(2.5rem,5vw,4.6rem)] font-extrabold uppercase leading-[0.94] tracking-[-0.01em] text-[#f4f4f4] [text-wrap:balance]">
                {current.headline}
              </h1>
              <p className="mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-[#a1a7b3]">
                {current.subcopy}
              </p>

              {/* Hardware callout spec box on Slide 02 */}
              {current.hardwareBadges && activeBadge && (
                <div className="mt-6 border border-[#242424] bg-[#111316] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-hud text-[11px] tracking-[0.18em] text-[#eab308]">
                      HARDWARE CALLOUT · {activeBadge.label}
                    </span>
                    <button
                      type="button"
                      onClick={onInspectHardwareProduct}
                      className="font-mono-hud text-[11px] tracking-[0.14em] text-[#f4f4f4] underline decoration-[#e11d48] underline-offset-4 hover:text-[#e11d48] cursor-pointer"
                    >
                      INSPECT HARNESS SPEC →
                    </button>
                  </div>
                  <p className="mt-2 font-mono-hud text-xs text-[#d1d5db]">
                    {activeBadge.spec}
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#242424]">
              <button
                type="button"
                onClick={() => onAction(current.ctaAction)}
                className="inline-flex items-center gap-3 bg-[#e11d48] px-6 py-3.5 font-mono-hud text-xs font-bold tracking-[0.18em] text-white hover:bg-[#be123c] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{current.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="border border-[#242424] bg-[#111316] p-2.5 text-[#f4f4f4] hover:border-[#f4f4f4] transition-colors cursor-pointer"
                  aria-label="Previous hero slide"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                {slides.map((slide, idx) => (
                  <button
                    key={slide.index}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    className={`border px-3 py-2 font-mono-hud text-[11px] tracking-[0.14em] transition-colors cursor-pointer ${
                      idx === activeSlide
                        ? 'border-[#e11d48] bg-[#e11d48]/15 text-[#f4f4f4]'
                        : 'border-[#242424] bg-[#111316] text-[#8a8f98] hover:text-[#f4f4f4]'
                    }`}
                  >
                    {slide.index}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={handleNext}
                  className="border border-[#242424] bg-[#111316] p-2.5 text-[#f4f4f4] hover:border-[#f4f4f4] transition-colors cursor-pointer"
                  aria-label="Next hero slide"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Media Canvas with Interactive Hardware Callouts */}
          <div className="lg:col-span-6 relative min-h-[340px] lg:min-h-full overflow-hidden bg-[#111316]">
            <img
              src={current.image}
              alt={current.headline}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover transition-transform duration-700"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/85 via-black/20 to-transparent" />

            {/* Interactive Hardware Callout Badges for Slide 02 */}
            {current.hardwareBadges &&
              current.hardwareBadges.map((badge) => {
                const isSelected = badge.id === activeBadge?.id;
                return (
                  <button
                    key={badge.id}
                    type="button"
                    onClick={() => setSelectedBadgeId(badge.id)}
                    style={{ left: `${badge.xPercent}%`, top: `${badge.yPercent}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 border px-3 py-1.5 font-mono-hud text-[10px] tracking-[0.14em] backdrop-blur-md transition-all cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? 'border-[#eab308] bg-[#0a0a0a]/95 text-[#eab308] scale-105'
                        : 'border-[#f4f4f4]/40 bg-[#0a0a0a]/80 text-[#f4f4f4] hover:border-[#eab308]'
                    }`}
                  >
                    <Crosshair className="h-3 w-3 shrink-0" />
                    <span>{badge.label}</span>
                  </button>
                );
              })}

            <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-4 border-t border-white/15 pt-4">
              <div>
                <p className="font-mono-hud text-[11px] tracking-[0.18em] text-[#eab308]">
                  HANDS & HEAD · DHAKA CUTTING FLOOR
                </p>
                <p className="mt-1 font-mono-hud text-xs text-[#f4f4f4]">
                  {current.index === '01' && 'DIRECT-TO-FLOOR PRICING · ZERO BROKER LAYER'}
                  {current.index === '02' && 'TAP ANY HARDWARE CALLOUT TO INSPECT LOAD SPECS'}
                  {current.index === '03' && 'LOT TRACEABLE · AQL 1.5 ZERO-DEVIATION STANDARD'}
                </p>
              </div>
              <span className="font-mono-hud text-[11px] tracking-[0.16em] text-[#d1d5db] tabular-nums">
                23.8103° N, 90.4125° E
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Scrolling Crimson Telemetry Ticker */}
      <div className="border-t border-[#242424] bg-[#e11d48] text-white overflow-hidden">
        <div className="animate-rawx-marquee py-2.5">
          {[...TELEMETRY_TICKER_ITEMS, ...TELEMETRY_TICKER_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="mx-6 font-mono-hud text-[11px] font-bold tracking-[0.2em] uppercase whitespace-nowrap"
            >
              {item} <span className="mx-3 opacity-60">•</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
