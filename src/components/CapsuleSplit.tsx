import { useMemo, useState } from 'react';
import { ArrowRight, Layers, Shuffle } from 'lucide-react';
import capsuleTensionLine from '../assets/images/capsule_tension_line_1796847827854.jpg';
import heroHarnessSteel from '../assets/images/hero_harness_steel_1796847827671.jpg';
import heroOriginEditorial from '../assets/images/hero_origin_editorial_1796847827181.jpg';
import productBodysuitOnyx from '../assets/images/product_bodysuit_onyx_1796847827184.jpg';
import productCandyCage from '../assets/images/product_candy_cage_1796847826845.jpg';
import productLeatherHide from '../assets/images/product_leather_hide_1796847828870.jpg';
import { shuffleNonRepeating, useSeededCycle } from '../utils/mediaShuffle';

interface CapsuleSplitProps {
  capsuleCount: number;
  onEnterCapsule: () => void;
}

const CAPSULE_FRAMES = [
  { src: capsuleTensionLine, label: '01 // TENSION CHASSIS' },
  { src: productBodysuitOnyx, label: '02 // VOID 260 GSM' },
  { src: heroHarnessSteel, label: '03 // BRIDLE & BRASS' },
  { src: productCandyCage, label: '04 // CAGE TENSION' },
  { src: productLeatherHide, label: '05 // FULL-GRAIN HIDE' },
  { src: heroOriginEditorial, label: '06 // DHAKA FLOOR 02' },
];

export function CapsuleSplit({ capsuleCount, onEnterCapsule }: CapsuleSplitProps) {
  const [paused, setPaused] = useState(false);
  const { seed, step, triggerShuffle } = useSeededCycle(44197, 5200, paused);

  const orderedFrames = useMemo(
    () => shuffleNonRepeating(CAPSULE_FRAMES, (f) => f.src, seed),
    [seed]
  );
  const activeFrame = orderedFrames[step % orderedFrames.length] ?? CAPSULE_FRAMES[0];

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="border-b border-[#242424] bg-[#111316]"
    >
      <div className="mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left Image */}
        <div className="lg:col-span-6 relative min-h-[340px] lg:min-h-[500px] overflow-hidden border-b lg:border-b-0 lg:border-r border-[#242424] bg-[#0a0a0a]">
          <img
            src={activeFrame.src}
            alt={`THE TENSION LINE — ${activeFrame.label}`}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/80 via-transparent to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-3">
            <div className="border border-[#242424] bg-[#0a0a0a]/90 px-4 py-2 font-mono-hud text-[11px] tracking-[0.18em] text-[#eab308]">
              {activeFrame.label} · {capsuleCount} PIECES
            </div>
            <button
              type="button"
              onClick={() => triggerShuffle(97)}
              className="inline-flex items-center gap-1.5 border border-[#242424] bg-[#0a0a0a]/90 px-3 py-2 font-mono-hud text-[10px] tracking-[0.14em] text-[#f4f4f4] hover:border-[#eab308] hover:text-[#eab308] transition-colors cursor-pointer"
            >
              <Shuffle className="h-3 w-3" />
              <span>NEXT FRAME</span>
            </button>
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
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#a1a7b3]">
              260 GSM compression bodysuits, 8mm brass-ring harnesses, and 450 GSM heavy baseline jerseys built on one spec sheet.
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
              MULTI-PIECE BAG CONFIGURATOR
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
