import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface PendulumPhrase {
  index: string;
  label: string;
  prefix: string;
  emphasis: string;
}

const PENDULUM_PHRASES: PendulumPhrase[] = [
  {
    index: '01',
    label: '01 PRODUCT-LED GROWTH',
    prefix: 'NEED PRODUCT-LED ',
    emphasis: 'GROWTH?',
  },
  {
    index: '02',
    label: '02 ASK DANIEL',
    prefix: 'ASK ',
    emphasis: 'DANIEL.',
  },
  {
    index: '03',
    label: '03 SEO & CONTENT',
    prefix: 'NEED SEO & ',
    emphasis: 'CONTENT?',
  },
  {
    index: '04',
    label: '04 72H HARNESS',
    prefix: 'COMMISSION ',
    emphasis: '72H HARNESS.',
  },
];

export interface HarnessPendulumHeroProps {
  onExploreHarness: () => void;
  onOpenPrototype: () => void;
}

export function HarnessPendulumHero({
  onExploreHarness,
  onOpenPrototype,
}: HarnessPendulumHeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || paused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PENDULUM_PHRASES.length);
    }, 3200);

    return () => window.clearInterval(timer);
  }, [paused]);

  const current = PENDULUM_PHRASES[activeIndex] ?? PENDULUM_PHRASES[0];

  return (
    <section
      id="rawx-harness"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-label="RAWx Harness Kinetic Growth & Prototype Hero"
      className="relative overflow-hidden border-y border-[#0a0a0a] bg-[#ff4d00] text-[#0a0a0a] [background-image:linear-gradient(to_right,rgba(10,10,10,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(10,10,10,0.06)_1px,transparent_1px)] [background-size:72px_72px]"
    >
      <div className="mx-auto flex min-h-[560px] max-w-[1440px] flex-col justify-between px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
        {/* Top Architectural Rail */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0a0a0a]/25 pb-4 font-mono-hud text-[11px] font-bold tracking-[0.16em] uppercase">
          <span>RAWx HARNESS DIVISION · DHAKA FLOOR 02</span>
          <span className="tabular-nums">
            {current.index} / 0{PENDULUM_PHRASES.length}
          </span>
        </div>

        {/* Kinetic Split Stage */}
        <div className="grid grid-cols-1 items-center gap-10 py-10 lg:grid-cols-12 lg:py-14">
          <div className="lg:col-span-8">
            <span className="mb-4 inline-block font-mono-hud text-xs font-bold tracking-[0.2em] uppercase text-[#0a0a0a]">
              BRIDLE LEATHER · 316L HARDWARE · DIRECT EXECUTION
            </span>

            <div className="min-h-[120px] sm:min-h-[168px] flex items-center" aria-live="polite">
              <h2 className="font-display text-[clamp(2.5rem,6.4vw,5.75rem)] font-extrabold uppercase leading-[0.94] tracking-[-0.03em] text-[#0a0a0a] [text-wrap:balance]">
                {current.prefix}
                <em className="italic font-semibold text-[#fff6ef]">
                  {current.emphasis}
                </em>
              </h2>
            </div>

            <p className="mt-5 max-w-2xl text-sm sm:text-base font-medium leading-relaxed text-[#141414]">
              Direct from our Dhaka harness &amp; hardware atelier: 8mm hand-cut bridle leather tension geometry, solid brass &amp; 316L stainless steel assemblies, and full-funnel growth without agency layers.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onExploreHarness}
                className="inline-flex items-center gap-2.5 border border-[#0a0a0a] bg-[#0a0a0a] px-6 py-3.5 font-mono-hud text-xs font-bold tracking-[0.16em] uppercase text-[#ff4d00] transition-colors hover:bg-[#171717] hover:text-[#f4f4f5] cursor-pointer"
              >
                <span>FILTER HARNESS SPECIMENS</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onOpenPrototype}
                className="inline-flex items-center gap-2 border border-[#0a0a0a] bg-transparent px-5 py-3.5 font-mono-hud text-xs font-bold tracking-[0.14em] uppercase text-[#0a0a0a] transition-colors hover:bg-[#0a0a0a] hover:text-[#f4f4f5] cursor-pointer"
              >
                <span>72H PROTOTYPE</span>
              </button>
            </div>
          </div>

          {/* Suspended Pendulum Pivot + Floating Dark RAWx / DM Badge Card */}
          <div className="lg:col-span-4 flex flex-col items-center justify-start">
            <div className="relative flex w-full max-w-[300px] items-center justify-center" aria-hidden="true">
              <span className="absolute left-0 right-0 top-1/2 h-px bg-[#0a0a0a]/35" />
              <span className="relative z-10 h-3.5 w-3.5 rounded-full border-[3px] border-[#ff4d00] bg-[#0a0a0a] ring-2 ring-[#0a0a0a]" />
            </div>

            <div className={`flex flex-col items-center ${paused ? '' : 'animate-pendulum-swing'}`}>
              <div className="h-10 sm:h-14 w-[2px] bg-[#0a0a0a]" aria-hidden="true" />
              <div className="w-[290px] sm:w-[300px] rounded-full border border-[#242424] bg-[#0a0a0a] px-6 py-4 text-[#f4f4f5] shadow-[0_24px_48px_rgba(10,10,10,0.38)] transition-colors hover:border-[#ff4d00]">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-display text-xl font-extrabold tracking-[0.08em] text-[#f4f4f5] whitespace-nowrap">
                    RAWx <span className="text-[#ff4d00]">/ DM</span>
                  </span>
                  <button
                    type="button"
                    onClick={onOpenPrototype}
                    className="rounded-full bg-[#ff4d00] px-3.5 py-1.5 font-mono-hud text-[10px] font-bold tracking-[0.14em] uppercase text-[#0a0a0a] transition-colors hover:bg-[#f4f4f5] whitespace-nowrap cursor-pointer"
                  >
                    ASK DANIEL →
                  </button>
                </div>
                <p className="mt-1.5 font-mono-hud text-[10px] tracking-[0.14em] uppercase text-[#a1a7b3]">
                  MOQ 120 PCS · 72H SLA · DHAKA &amp; GLOBAL
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Prompt Switcher & Spec Line */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#0a0a0a]/25 pt-5">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Cycle Kinetic Growth Prompts">
            {PENDULUM_PHRASES.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.index}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={active}
                  className={`border px-3 py-1.5 font-mono-hud text-[10px] font-bold tracking-[0.12em] uppercase transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'border-[#0a0a0a] bg-[#0a0a0a] text-[#ff4d00]'
                      : 'border-[#0a0a0a]/35 bg-[#0a0a0a]/10 text-[#0a0a0a] hover:bg-[#0a0a0a] hover:text-[#ff4d00]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <span className="font-mono-hud text-[10.5px] font-bold tracking-[0.14em] uppercase text-[#0a0a0a]">
            8MM BRIDLE HIDE · SOLID BRASS · /HARNESS-MAIN/
          </span>
        </div>
      </div>
    </section>
  );
}

export default HarnessPendulumHero;
