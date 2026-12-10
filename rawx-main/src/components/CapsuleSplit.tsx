import { ArrowRight, Layers } from 'lucide-react';
import capsuleTensionLine from '../assets/images/capsule_tension_line_1796847827854.jpg';

interface CapsuleSplitProps {
  capsuleCount: number;
  onEnterCapsule: () => void;
}

export function CapsuleSplit({ capsuleCount, onEnterCapsule }: CapsuleSplitProps) {
  return (
    <section className="border-b border-[#242424] bg-[#111316]">
      <div className="mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left Image */}
        <div className="lg:col-span-6 relative min-h-[320px] lg:min-h-[480px] overflow-hidden border-b lg:border-b-0 lg:border-r border-[#242424]">
          <img
            src={capsuleTensionLine}
            alt="THE TENSION LINE — CAPSULE 004"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/60 via-transparent to-transparent" />
          <div className="absolute bottom-5 left-5 border border-[#242424] bg-[#0a0a0a]/90 px-4 py-2 font-mono-hud text-[11px] tracking-[0.18em] text-[#eab308]">
            CAPSULE 004 - LIMITED RUN · {capsuleCount} ENGINEERED PIECES
          </div>
        </div>

        {/* Right Copy Split */}
        <div className="lg:col-span-6 flex flex-col justify-between p-6 sm:p-10 lg:p-14 bg-[#0a0a0a]">
          <div>
            <p className="font-mono-hud text-xs tracking-[0.22em] text-[#e11d48]">
              CAPSULE 004 - LIMITED RUN
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-6xl font-extrabold uppercase leading-[0.95] text-[#f4f4f4]">
              THE TENSION LINE
            </h2>
            <p className="mt-6 max-w-xl text-sm sm:text-base leading-relaxed text-[#a1a7b3]">
              Eleven pieces, one spec sheet, zero compromise. The Tension Line was
              engineered on the same cutting floor as our wholesale accounts—uniting
              260 GSM flatlock bodysuits, 8mm brass-ring harnesses, and 450 GSM
              heavy baseline jerseys into one cohesive drop.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-4 border-y border-[#242424] py-4 font-mono-hud">
              <div>
                <span className="block text-[10px] tracking-[0.16em] text-[#8a8f98]">
                  EDITION SIZE
                </span>
                <span className="mt-1 block text-lg font-bold text-[#f4f4f4] tabular-nums">
                  {capsuleCount} PIECES
                </span>
              </div>
              <div>
                <span className="block text-[10px] tracking-[0.16em] text-[#8a8f98]">
                  SPEC TOLERANCE
                </span>
                <span className="mt-1 block text-lg font-bold text-[#eab308] tabular-nums">
                  ±1.2MM
                </span>
              </div>
              <div>
                <span className="block text-[10px] tracking-[0.16em] text-[#8a8f98]">
                  CUTTING FLOOR
                </span>
                <span className="mt-1 block text-lg font-bold text-[#f4f4f4]">
                  DHAKA HQ
                </span>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onEnterCapsule}
              className="inline-flex items-center gap-3 border border-[#e11d48] bg-[#e11d48] px-7 py-4 font-mono-hud text-xs font-bold tracking-[0.18em] text-white hover:bg-[#be123c] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Layers className="h-4 w-4" />
              <span>ENTER THE CAPSULE</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <span className="font-mono-hud text-[11px] tracking-[0.14em] text-[#8a8f98]">
              MULTI-PIECE BAG CONFIGURATOR AVAILABLE
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
