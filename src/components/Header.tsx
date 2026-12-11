import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  Film,
  Layers,
  Menu,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react';
import {
  CategoryCard,
  CategoryVerticalId,
  Currency,
  DualMode,
} from '../types/rawx';

interface HeaderProps {
  currency: Currency;
  onToggleCurrency: () => void;
  bagCount: number;
  onOpenBag: () => void;
  onNavigate: (sectionId: string) => void;
  categories?: CategoryCard[];
  onSelectVertical?: (vertical: CategoryVerticalId) => void;
  onOpenCapsule?: () => void;
  onSelectDualMode?: (mode: DualMode) => void;
  onOpenPrototype?: () => void;
}

type MegaMenuKey = 'atelier' | 'b2b' | 'handfilm' | null;

export function Header({
  currency,
  onToggleCurrency,
  bagCount,
  onOpenBag,
  onNavigate,
  categories = [],
  onSelectVertical,
  onOpenCapsule,
  onSelectDualMode,
}: HeaderProps) {
  const [activeMega, setActiveMega] = useState<MegaMenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveMega(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = (target: string) => {
    setActiveMega(null);
    setMobileOpen(false);
    onNavigate(target);
  };

  const handleCategorySelect = (vertical: CategoryVerticalId) => {
    setActiveMega(null);
    setMobileOpen(false);
    if (onSelectVertical) {
      onSelectVertical(vertical);
    }
    onNavigate('d2c-storefront');
  };

  const handleModeJump = (mode: DualMode) => {
    setActiveMega(null);
    setMobileOpen(false);
    if (onSelectDualMode) {
      onSelectDualMode(mode);
    }
    onNavigate('dual-mode');
  };

  const toggleMega = (key: Exclude<MegaMenuKey, null>) => {
    setActiveMega((prev) => (prev === key ? null : key));
  };

  return (
    <header
      className="sticky top-0 z-50 border-b border-[#242424] bg-[#0a0a0a]/95 backdrop-blur-md"
      onMouseLeave={() => setActiveMega(null)}
    >
      {/* Top Status Micro-Bar */}
      <div className="hidden lg:block border-b border-[#1a1a1a] bg-[#070707]">
        <div className="mx-auto flex h-7 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8 font-mono-hud text-[10px] tracking-[0.16em] text-[#71717a]">
          <span>
            HANDS &amp; HEAD EST. 2006 // DHAKA ZERO-DEVIATION MANUFACTURING FLOOR
          </span>
          <div className="flex items-center gap-5">
            <span className="text-[#eab308]">MOQ 120 PCS \u00B7 72H PROTOTYPE</span>
            <span>TOLERANCE \u00B11.2MM CALIBRATED</span>
          </div>
        </div>
      </div>

      {/* Main Header Bar */}
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Brand + 3 Massive Mega-Dropdown Triggers */}
        <div className="flex items-center gap-6 lg:gap-8">
          <button
            type="button"
            onClick={() => handleNavClick('hero-editorial')}
            className="font-anton text-2xl sm:text-3xl tracking-[0.14em] text-[#f4f4f4] transition-colors hover:text-[#e11d48] whitespace-nowrap shrink-0 cursor-pointer"
          >
            RAWx
          </button>

          <nav
            className="hidden xl:flex items-center gap-2"
            aria-label="Primary Mega Navigation"
          >
            {/* Trigger 01 */}
            <button
              type="button"
              onMouseEnter={() => setActiveMega('atelier')}
              onClick={() => toggleMega('atelier')}
              className={`inline-flex items-center gap-2 border px-3.5 py-2 font-mono-hud text-[11px] tracking-[0.15em] transition-colors cursor-pointer ${
                activeMega === 'atelier'
                  ? 'border-[#e11d48] bg-[#141416] text-[#f4f4f4]'
                  : 'border-transparent text-[#b4b8c0] hover:border-[#242424] hover:text-[#f4f4f4]'
              }`}
            >
              <span className="text-[#e11d48]">01</span>
              <span>ATELIER &amp; APPAREL</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  activeMega === 'atelier' ? 'rotate-180 text-[#e11d48]' : ''
                }`}
              />
            </button>

            {/* Trigger 02 */}
            <button
              type="button"
              onMouseEnter={() => setActiveMega('b2b')}
              onClick={() => toggleMega('b2b')}
              className={`inline-flex items-center gap-2 border px-3.5 py-2 font-mono-hud text-[11px] tracking-[0.15em] transition-colors cursor-pointer ${
                activeMega === 'b2b'
                  ? 'border-[#eab308] bg-[#141416] text-[#f4f4f4]'
                  : 'border-transparent text-[#b4b8c0] hover:border-[#242424] hover:text-[#f4f4f4]'
              }`}
            >
              <span className="text-[#eab308]">02</span>
              <span>HIDE, STEEL &amp; B2B</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  activeMega === 'b2b' ? 'rotate-180 text-[#eab308]' : ''
                }`}
              />
            </button>

            {/* Trigger 03 */}
            <button
              type="button"
              onMouseEnter={() => setActiveMega('handfilm')}
              onClick={() => toggleMega('handfilm')}
              className={`inline-flex items-center gap-2 border px-3.5 py-2 font-mono-hud text-[11px] tracking-[0.15em] transition-colors cursor-pointer ${
                activeMega === 'handfilm'
                  ? 'border-[#e11d48] bg-[#141416] text-[#f4f4f4]'
                  : 'border-transparent text-[#b4b8c0] hover:border-[#242424] hover:text-[#f4f4f4]'
              }`}
            >
              <span className="text-[#e11d48]">03</span>
              <span>HANDFILM &amp; SYSTEMS</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  activeMega === 'handfilm' ? 'rotate-180 text-[#e11d48]' : ''
                }`}
              />
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('wholesale-terminal')}
              className="px-3 py-2 font-mono-hud text-[11px] tracking-[0.15em] text-[#8a8f98] hover:text-[#eab308] transition-colors cursor-pointer"
            >
              72H PROTOTYPE
            </button>
          </nav>
        </div>

        {/* Right: Currency, Capsule Quick-Launch, Bag */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          {onOpenCapsule && (
            <button
              type="button"
              onClick={() => {
                setActiveMega(null);
                onOpenCapsule();
              }}
              className="hidden md:inline-flex items-center gap-1.5 border border-[#eab308]/60 bg-[#14120a] px-3 py-1.5 font-mono-hud text-[11px] tracking-[0.14em] text-[#eab308] hover:bg-[#eab308] hover:text-[#0a0a0a] transition-colors cursor-pointer"
            >
              <Sparkles className="h-3 w-3" />
              <span>CAPSULE 004</span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleCurrency}
            className="border border-[#242424] bg-[#111316] px-3 py-1.5 font-mono-hud text-[11px] tracking-[0.12em] text-[#f4f4f4] hover:border-[#eab308] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            title="Switch currency between BDT and USD"
          >
            {currency === 'BDT' ? 'BDT \u09F3' : 'USD $'}
          </button>

          <button
            type="button"
            onClick={onOpenBag}
            className="inline-flex items-center gap-2 bg-[#e11d48] px-3.5 py-1.5 font-mono-hud text-[11px] font-bold tracking-[0.14em] text-white hover:bg-[#be123c] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>BAG [{bagCount}]</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden inline-flex items-center justify-center border border-[#242424] bg-[#111316] p-2 text-[#f4f4f4] hover:border-[#f4f4f4] cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* MEGA DROPDOWN 01: ATELIER & APPAREL                                   */}
      {/* ===================================================================== */}
      {activeMega === 'atelier' && (
        <div className="hidden xl:block border-t border-[#242424] bg-[#0b0b0d] shadow-2xl">
          <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-6 px-8 py-7">
            <div className="col-span-8">
              <div className="mb-4 flex items-center justify-between border-b border-[#1f1f23] pb-2">
                <span className="font-mono-hud text-[11px] tracking-[0.18em] text-[#e11d48]">
                  01 // LIVE PRODUCTION VERTICALS (8 CORE LINES)
                </span>
                <button
                  type="button"
                  onClick={() => handleCategorySelect('all')}
                  className="font-mono-hud text-[11px] tracking-[0.14em] text-[#eab308] hover:underline cursor-pointer"
                >
                  VIEW ALL 27 SKUs &rarr;
                </button>
              </div>

              <div className="grid grid-cols-4 gap-3">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleCategorySelect(cat.id)}
                    className="group flex flex-col border border-[#242424] bg-[#111316] p-2.5 text-left transition-all hover:border-[#e11d48] hover:bg-[#16181d] cursor-pointer"
                  >
                    <div className="mb-2.5 flex items-center gap-2.5">
                      <img
                        src={cat.image}
                        alt={cat.title}
                        className="h-11 w-11 shrink-0 border border-[#2a2a2e] object-cover"
                      />
                      <div className="min-w-0">
                        <div className="truncate font-mono-hud text-[11px] font-bold tracking-[0.1em] text-[#f4f4f4] group-hover:text-[#e11d48]">
                          {cat.title}
                        </div>
                        <div className="font-mono-hud text-[10px] tracking-[0.12em] text-[#eab308]">
                          {cat.countLabel}
                        </div>
                      </div>
                    </div>
                    <p className="line-clamp-1 font-mono-hud text-[10px] tracking-[0.06em] text-[#8a8f98]">
                      {cat.specLine}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Right Feature Panel */}
            <div className="col-span-4 flex flex-col justify-between border border-[#242424] bg-[#111316] p-5">
              <div>
                <div className="mb-2 inline-block border border-[#e11d48] bg-[#e11d48]/10 px-2 py-0.5 font-mono-hud text-[10px] tracking-[0.16em] text-[#e11d48]">
                  DUAL-MODE ENGINE &amp; CAPSULES
                </div>
                <h3 className="font-anton text-2xl tracking-[0.08em] text-[#f4f4f4]">
                  CAPSULE 004 // TENSION LINE
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#9ca3af]">
                  Switch between architectural minimalism and high-tension statement silhouettes engineered in Dhaka.
                </p>
              </div>

              <div className="mt-5 flex flex-col gap-2">
                {onOpenCapsule && (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveMega(null);
                      onOpenCapsule();
                    }}
                    className="flex w-full items-center justify-between bg-[#e11d48] px-4 py-2.5 font-mono-hud text-[11px] font-bold tracking-[0.14em] text-white hover:bg-[#be123c] cursor-pointer"
                  >
                    <span>LAUNCH CAPSULE 004 DRAWER</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                )}
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleModeJump('SERIOUS')}
                    className="border border-[#2c2c30] bg-[#0a0a0a] px-3 py-2 font-mono-hud text-[10px] tracking-[0.14em] text-[#f4f4f4] hover:border-[#eab308] cursor-pointer"
                  >
                    MODE: SERIOUS
                  </button>
                  <button
                    type="button"
                    onClick={() => handleModeJump('CANDY')}
                    className="border border-[#2c2c30] bg-[#0a0a0a] px-3 py-2 font-mono-hud text-[10px] tracking-[0.14em] text-[#f4f4f4] hover:border-[#e11d48] cursor-pointer"
                  >
                    MODE: CANDY
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* MEGA DROPDOWN 02: HIDE, STEEL & B2B                                   */}
      {/* ===================================================================== */}
      {activeMega === 'b2b' && (
        <div className="hidden xl:block border-t border-[#242424] bg-[#0b0b0d] shadow-2xl">
          <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-6 px-8 py-7">
            <div className="col-span-4 border border-[#242424] bg-[#111316] p-5">
              <div className="mb-3 flex items-center gap-2 font-mono-hud text-[11px] tracking-[0.16em] text-[#eab308]">
                <Layers className="h-4 w-4" />
                <span>HARDWARE &amp; FULL-GRAIN HIDE</span>
              </div>
              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => handleCategorySelect('harness')}
                  className="flex w-full items-center justify-between border border-[#242424] bg-[#0a0a0a] px-3.5 py-2.5 text-left hover:border-[#eab308] cursor-pointer"
                >
                  <div>
                    <div className="font-mono-hud text-xs text-[#f4f4f4]">
                      05 // HARNESS SYSTEMS
                    </div>
                    <div className="font-mono-hud text-[10px] text-[#8a8f98]">
                      8mm Strap \u00B7 Solid Brass &amp; 316L Steel
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#eab308]" />
                </button>

                <button
                  type="button"
                  onClick={() => handleCategorySelect('leather')}
                  className="flex w-full items-center justify-between border border-[#242424] bg-[#0a0a0a] px-3.5 py-2.5 text-left hover:border-[#eab308] cursor-pointer"
                >
                  <div>
                    <div className="font-mono-hud text-xs text-[#f4f4f4]">
                      07 // LEATHER &amp; SANDALS
                    </div>
                    <div className="font-mono-hud text-[10px] text-[#8a8f98]">
                      Full-Grain Drum-Dyed Calf &amp; Hide
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#eab308]" />
                </button>

                <button
                  type="button"
                  onClick={() => handleCategorySelect('hide_steel')}
                  className="flex w-full items-center justify-between border border-[#242424] bg-[#0a0a0a] px-3.5 py-2.5 text-left hover:border-[#eab308] cursor-pointer"
                >
                  <div>
                    <div className="font-mono-hud text-xs text-[#f4f4f4]">
                      08 // HIDE &amp; STEEL BRACELETS
                    </div>
                    <div className="font-mono-hud text-[10px] text-[#8a8f98]">
                      316L Surgical Magnetic Clasps \u00B7 Hand-Riveted
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#eab308]" />
                </button>
              </div>
            </div>

            <div className="col-span-4 border border-[#242424] bg-[#111316] p-5">
              <div className="mb-3 flex items-center gap-2 font-mono-hud text-[11px] tracking-[0.16em] text-[#e11d48]">
                <Terminal className="h-4 w-4" />
                <span>B2B MANUFACTURING &amp; QA</span>
              </div>
              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => handleNavClick('wholesale-terminal')}
                  className="flex w-full items-center justify-between border border-[#242424] bg-[#0a0a0a] px-3.5 py-2.5 text-left hover:border-[#e11d48] cursor-pointer"
                >
                  <div>
                    <div className="font-mono-hud text-xs text-[#f4f4f4]">
                      WHOLESALE TERMINAL (MOQ 120)
                    </div>
                    <div className="font-mono-hud text-[10px] text-[#8a8f98]">
                      72H Prototype Turnaround \u00B7 1,000m Fabric Sprint
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#e11d48]" />
                </button>

                <button
                  type="button"
                  onClick={() => handleNavClick('qa-protocol')}
                  className="flex w-full items-center justify-between border border-[#242424] bg-[#0a0a0a] px-3.5 py-2.5 text-left hover:border-[#e11d48] cursor-pointer"
                >
                  <div>
                    <div className="font-mono-hud text-xs text-[#f4f4f4]">
                      QA INTERCEPT PROTOCOL
                    </div>
                    <div className="font-mono-hud text-[10px] text-[#8a8f98]">
                      Zero-Deviation \u00B11.2mm Telemetry &amp; Lab Nodes
                    </div>
                  </div>
                  <ShieldCheck className="h-4 w-4 text-[#e11d48]" />
                </button>

                <button
                  type="button"
                  onClick={() => handleNavClick('bestsellers')}
                  className="flex w-full items-center justify-between border border-[#242424] bg-[#0a0a0a] px-3.5 py-2.5 text-left hover:border-[#e11d48] cursor-pointer"
                >
                  <div>
                    <div className="font-mono-hud text-xs text-[#f4f4f4]">
                      ALLOCATION BESTSELLERS
                    </div>
                    <div className="font-mono-hud text-[10px] text-[#8a8f98]">
                      High-Velocity Export &amp; D2C Core SKUs
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#e11d48]" />
                </button>
              </div>
            </div>

            <div className="col-span-4 border border-[#242424] bg-[#111316] p-5">
              <div className="mb-3 font-mono-hud text-[11px] tracking-[0.16em] text-[#9ca3af]">
                DEDICATED SUB-WINGS &amp; PORTALS
              </div>
              <div className="grid grid-cols-1 gap-2">
                <a
                  href="/hub-main/"
                  className="flex items-center justify-between border border-[#242424] bg-[#0a0a0a] px-3.5 py-2.5 font-mono-hud text-xs text-[#f4f4f4] hover:border-[#eab308]"
                >
                  <span>ATELIER CENTRAL HUB (/hub-main)</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#eab308]" />
                </a>
                <a
                  href="/b2b-main/"
                  className="flex items-center justify-between border border-[#242424] bg-[#0a0a0a] px-3.5 py-2.5 font-mono-hud text-xs text-[#f4f4f4] hover:border-[#eab308]"
                >
                  <span>B2B EXPORT ENGINE (/b2b-main)</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#eab308]" />
                </a>
                <a
                  href="/NexOS-main/"
                  className="flex items-center justify-between border border-[#242424] bg-[#0a0a0a] px-3.5 py-2.5 font-mono-hud text-xs text-[#f4f4f4] hover:border-[#eab308]"
                >
                  <span>NEXOS TELEMETRY (/NexOS-main)</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#eab308]" />
                </a>
                <a
                  href="https://arutemika.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between border border-[#242424] bg-[#0a0a0a] px-3.5 py-2.5 font-mono-hud text-xs text-[#f4f4f4] hover:border-[#e11d48]"
                >
                  <span>ARUTEMIKA REAL LEATHER</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#e11d48]" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* MEGA DROPDOWN 03: HANDFILM & SYSTEMS                                  */}
      {/* ===================================================================== */}
      {activeMega === 'handfilm' && (
        <div className="hidden xl:block border-t border-[#242424] bg-[#0b0b0d] shadow-2xl">
          <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-6 px-8 py-7">
            <div className="col-span-5 border border-[#242424] bg-[#111316] p-5">
              <div className="mb-3 flex items-center gap-2 font-mono-hud text-[11px] tracking-[0.16em] text-[#e11d48]">
                <Film className="h-4 w-4" />
                <span>HANDFILM // MOTION LAB &amp; LOOKBOOK</span>
              </div>
              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => handleNavClick('gallery-video')}
                  className="flex w-full items-center justify-between border border-[#242424] bg-[#0a0a0a] px-4 py-3 text-left hover:border-[#e11d48] cursor-pointer"
                >
                  <div>
                    <div className="font-mono-hud text-xs text-[#f4f4f4]">
                      VIDEO CAMPAIGN GRID
                    </div>
                    <div className="font-mono-hud text-[10px] text-[#8a8f98]">
                      AI Cinema &amp; Studio Lookbook Reels
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#e11d48]" />
                </button>

                <button
                  type="button"
                  onClick={() => handleNavClick('lookbook-registry')}
                  className="flex w-full items-center justify-between border border-[#242424] bg-[#0a0a0a] px-4 py-3 text-left hover:border-[#e11d48] cursor-pointer"
                >
                  <div>
                    <div className="font-mono-hud text-xs text-[#f4f4f4]">
                      LOOKBOOK REGISTRY &amp; PINBOARD
                    </div>
                    <div className="font-mono-hud text-[10px] text-[#8a8f98]">
                      Pin Reference Frames Directly to Wholesale Inquiry
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#e11d48]" />
                </button>
              </div>
            </div>

            <div className="col-span-7 border border-[#242424] bg-[#111316] p-5">
              <div className="mb-3 font-mono-hud text-[11px] tracking-[0.16em] text-[#eab308]">
                HANDS &amp; HEAD // FEDERATED ARCHITECTURE
              </div>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href="https://storyboard.handsandhead.com"
                  target="_blank"
                  rel="noreferrer"
                  className="border border-[#242424] bg-[#0a0a0a] p-4 hover:border-[#eab308]"
                >
                  <div className="font-mono-hud text-xs font-bold text-[#f4f4f4]">
                    STORYBOARD ENGINE &rarr;
                  </div>
                  <p className="mt-1 font-mono-hud text-[10px] text-[#8a8f98]">
                    storyboard.handsandhead.com \u00B7 Modular AI Cinema Suite
                  </p>
                </a>

                <a
                  href="https://handsandhead.com"
                  target="_blank"
                  rel="noreferrer"
                  className="border border-[#242424] bg-[#0a0a0a] p-4 hover:border-[#eab308]"
                >
                  <div className="font-mono-hud text-xs font-bold text-[#f4f4f4]">
                    HANDS &amp; HEAD HQ &rarr;
                  </div>
                  <p className="mt-1 font-mono-hud text-[10px] text-[#8a8f98]">
                    Architected by Rakib Himon \u00B7 Est. 2006
                  </p>
                </a>

                <a
                  href="https://b2b.handsandhead.com"
                  target="_blank"
                  rel="noreferrer"
                  className="border border-[#242424] bg-[#0a0a0a] p-4 hover:border-[#e11d48]"
                >
                  <div className="font-mono-hud text-xs font-bold text-[#f4f4f4]">
                    B2B SOURCING PORTAL &rarr;
                  </div>
                  <p className="mt-1 font-mono-hud text-[10px] text-[#8a8f98]">
                    b2b.handsandhead.com \u00B7 Verified RMG &amp; Leather
                  </p>
                </a>

                <a
                  href="https://shop.handsandhead.com"
                  target="_blank"
                  rel="noreferrer"
                  className="border border-[#242424] bg-[#0a0a0a] p-4 hover:border-[#e11d48]"
                >
                  <div className="font-mono-hud text-xs font-bold text-[#f4f4f4]">
                    GLOBAL D2C FLAGSHIP &rarr;
                  </div>
                  <p className="mt-1 font-mono-hud text-[10px] text-[#8a8f98]">
                    shop.handsandhead.com \u00B7 Direct Allocation
                  </p>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* MOBILE / TABLET DRAWER                                                */}
      {/* ===================================================================== */}
      {mobileOpen && (
        <div className="xl:hidden max-h-[82vh] overflow-y-auto border-t border-[#242424] bg-[#0a0a0a] px-4 py-4">
          <div className="space-y-4">
            <div>
              <div className="mb-2 font-mono-hud text-[10px] tracking-[0.16em] text-[#e11d48]">
                01 // ATELIER &amp; APPAREL
              </div>
              <div className="grid grid-cols-2 gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleCategorySelect(cat.id)}
                    className="border border-[#242424] bg-[#111316] px-3 py-2 text-left font-mono-hud text-[11px] text-[#f4f4f4] hover:border-[#e11d48] cursor-pointer"
                  >
                    {cat.title}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-2 font-mono-hud text-[10px] tracking-[0.16em] text-[#eab308]">
                02 // SYSTEMS &amp; TERMINALS
              </div>
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => handleNavClick('dual-mode')}
                  className="w-full border border-[#242424] bg-[#111316] px-3.5 py-2.5 text-left font-mono-hud text-xs text-[#f4f4f4] cursor-pointer"
                >
                  DUAL MODE ENGINE
                </button>
                <button
                  type="button"
                  onClick={() => handleNavClick('gallery-video')}
                  className="w-full border border-[#242424] bg-[#111316] px-3.5 py-2.5 text-left font-mono-hud text-xs text-[#f4f4f4] cursor-pointer"
                >
                  HANDFILM &amp; VIDEO GALLERY
                </button>
                <button
                  type="button"
                  onClick={() => handleNavClick('wholesale-terminal')}
                  className="w-full border border-[#242424] bg-[#111316] px-3.5 py-2.5 text-left font-mono-hud text-xs text-[#f4f4f4] cursor-pointer"
                >
                  WHOLESALE TERMINAL (72H PROTOTYPE)
                </button>
                <button
                  type="button"
                  onClick={() => handleNavClick('qa-protocol')}
                  className="w-full border border-[#242424] bg-[#111316] px-3.5 py-2.5 text-left font-mono-hud text-xs text-[#f4f4f4] cursor-pointer"
                >
                  QA INTERCEPT PROTOCOL
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

