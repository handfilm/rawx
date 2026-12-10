import { useMemo, useState } from 'react';
import { Plus, Shuffle } from 'lucide-react';
import {
  CandySubFilter,
  Currency,
  DualMode,
  Product,
  SeriousSubFilter,
} from '../types/rawx';
import { formatPrice } from '../utils/currency';
import { assignNonRepeatingMedia, useSeededCycle } from '../utils/mediaShuffle';

interface DualModeEngineProps {
  products: Product[];
  mode: DualMode;
  onModeChange: (mode: DualMode) => void;
  currency: Currency;
  onOpenProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

const SERIOUS_FILTERS: SeriousSubFilter[] = [
  'ALL',
  'BODYSUIT',
  'HARNESS',
  'ATHLETIC',
  'LEATHER',
];

const CANDY_FILTERS: CandySubFilter[] = [
  'ALL',
  'CAGE',
  'BRIGHT',
  'OFF-DUTY',
  'METALLIC',
  'ATHLETIC',
];

export function DualModeEngine({
  products,
  mode,
  onModeChange,
  currency,
  onOpenProduct,
  onQuickAdd,
}: DualModeEngineProps) {
  const [seriousFilter, setSeriousFilter] = useState<SeriousSubFilter>('ALL');
  const [candyFilter, setCandyFilter] = useState<CandySubFilter>('ALL');
  const [paused, setPaused] = useState(false);
  const [revealedId, setRevealedId] = useState<string | null>(null);
  const [filterSalt, setFilterSalt] = useState(0);

  const isSerious = mode === 'SERIOUS';
  const accentHex = isSerious ? '#ccff00' : '#ff2e93';

  const { seed, step, triggerShuffle } = useSeededCycle(
    isSerious ? 8191 : 131071,
    6800,
    paused || revealedId !== null
  );

  const matchingProducts = useMemo(
    () =>
      products.filter((p) => {
        const modeMatch = p.dualMode === mode || p.dualMode === 'BOTH';
        if (!modeMatch) return false;
        if (isSerious) {
          return seriousFilter === 'ALL' || p.seriousTag === seriousFilter;
        }
        return candyFilter === 'ALL' || p.candyTag === candyFilter;
      }),
    [products, mode, isSerious, seriousFilter, candyFilter]
  );

  const scheduledProducts = useMemo(
    () =>
      assignNonRepeatingMedia(
        matchingProducts,
        (p) => p.angles.map((a) => a.src),
        seed ^ (filterSalt * 2654435761),
        step
      ),
    [matchingProducts, seed, filterSalt, step]
  );

  const handleModeSwitch = (nextMode: DualMode) => {
    setRevealedId(null);
    setFilterSalt((prev) => prev + 1);
    onModeChange(nextMode);
  };

  const handleCardImageClick = (product: Product) => {
    const isTouchViewport =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(hover: none)').matches;
    if (isTouchViewport && revealedId !== product.id) {
      setRevealedId(product.id);
      return;
    }
    onOpenProduct(product);
  };

  return (
    <section
      id="dual-mode"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="border-b border-[#242424] bg-[#0a0a0a] transition-colors duration-300"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        {/* Top Row: Title + Prominent [ SERIOUS | CANDY ] Mode Toggle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#242424] pb-6">
          <div>
            <p
              className="font-mono-hud text-xs tracking-[0.22em]"
              style={{ color: accentHex }}
            >
              RAWX // DUAL MODE
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#f4f4f4]">
              {isSerious
                ? 'MODE 01 / STRUCTURAL — STRAPPED IN STEEL'
                : 'MODE 02 / HYPER — SUGAR ON STEEL'}
            </h2>
          </div>

          {/* Prominent [ SERIOUS | CANDY ] Switch */}
          <div className="inline-flex border border-[#242424] bg-[#111316] p-1 shrink-0 self-start lg:self-auto">
            <button
              type="button"
              onClick={() => handleModeSwitch('SERIOUS')}
              className={`px-5 py-2.5 font-mono-hud text-xs font-bold tracking-[0.18em] transition-all cursor-pointer whitespace-nowrap ${
                isSerious
                  ? 'bg-[#ccff00] text-[#0a0a0a]'
                  : 'text-[#8a8f98] hover:text-[#f4f4f4]'
              }`}
            >
              SERIOUS
            </button>
            <button
              type="button"
              onClick={() => handleModeSwitch('CANDY')}
              className={`px-5 py-2.5 font-mono-hud text-xs font-bold tracking-[0.18em] transition-all cursor-pointer whitespace-nowrap ${
                !isSerious
                  ? 'bg-[#ff2e93] text-white'
                  : 'text-[#8a8f98] hover:text-[#f4f4f4]'
              }`}
            >
              CANDY
            </button>
          </div>
        </div>

        {/* Mode Sub-Filters */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {isSerious
              ? SERIOUS_FILTERS.map((sub) => {
                  const active = seriousFilter === sub;
                  return (
                    <button
                      key={sub}
                      type="button"
                      onClick={() => {
                        setRevealedId(null);
                        setFilterSalt((prev) => prev + 1);
                        setSeriousFilter(sub);
                      }}
                      style={
                        active
                          ? { borderColor: '#ccff00', color: '#0a0a0a', backgroundColor: '#ccff00' }
                          : undefined
                      }
                      className={`border px-4 py-2 font-mono-hud text-[11px] font-bold tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? ''
                          : 'border-[#242424] bg-[#111316] text-[#9ca3af] hover:text-[#f4f4f4]'
                      }`}
                    >
                      {sub}
                    </button>
                  );
                })
              : CANDY_FILTERS.map((sub) => {
                  const active = candyFilter === sub;
                  return (
                    <button
                      key={sub}
                      type="button"
                      onClick={() => {
                        setRevealedId(null);
                        setFilterSalt((prev) => prev + 1);
                        setCandyFilter(sub);
                      }}
                      style={
                        active
                          ? { borderColor: '#ff2e93', color: '#ffffff', backgroundColor: '#ff2e93' }
                          : undefined
                      }
                      className={`border px-4 py-2 font-mono-hud text-[11px] font-bold tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? ''
                          : 'border-[#242424] bg-[#111316] text-[#9ca3af] hover:text-[#f4f4f4]'
                      }`}
                    >
                      {sub}
                    </button>
                  );
                })}
          </div>

          <div className="flex items-center gap-3">
            <span
              className="font-mono-hud text-[11px] tracking-[0.16em] tabular-nums"
              style={{ color: accentHex }}
            >
              {scheduledProducts.length} UNITS · {mode}
            </span>
            <button
              type="button"
              onClick={() => {
                setRevealedId(null);
                setFilterSalt((prev) => prev + 1);
                triggerShuffle(41);
              }}
              style={{ borderColor: accentHex, color: accentHex }}
              className="inline-flex items-center gap-1.5 border bg-[#111316] px-3 py-1.5 font-mono-hud text-[10px] font-bold tracking-[0.14em] hover:opacity-85 transition-opacity cursor-pointer whitespace-nowrap"
            >
              <Shuffle className="h-3 w-3" />
              <span>SHUFFLE</span>
            </button>
          </div>
        </div>

        {/* Rolls-Royce Minimalist Dual-Mode Grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {scheduledProducts.map(({ item: product, src }) => {
            const isRevealed = revealedId === product.id;
            return (
              <article
                key={`${mode}-${product.id}`}
                className={`group relative flex flex-col border bg-[#111316] transition-colors ${
                  isRevealed
                    ? 'border-[#eab308]'
                    : 'border-[#242424] hover:border-[#f4f4f4]'
                }`}
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#0a0a0a]">
                  <button
                    type="button"
                    onClick={() => handleCardImageClick(product)}
                    className="block h-full w-full cursor-pointer text-left"
                    aria-label={`Inspect ${product.name}`}
                  >
                    <img
                      src={src || product.angles[0]?.src}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </button>

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/90 via-transparent to-transparent" />

                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between font-mono-hud text-[10px] tracking-[0.16em]">
                    <span style={{ color: accentHex }}>
                      {isSerious ? product.seriousTag || 'STRUCTURAL' : product.candyTag || 'HYPER'}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedId((prev) => (prev === product.id ? null : product.id))
                      }
                      className="sm:hidden border border-[#f4f4f4]/30 bg-[#0a0a0a]/85 px-2.5 py-0.5 text-[9px] text-[#f4f4f4] cursor-pointer"
                    >
                      {isRevealed ? 'CLOSE' : 'SPECS'}
                    </button>
                  </div>

                  {/* Smooth Hover / Tap Detail Overlay */}
                  <div
                    className={`absolute inset-x-0 bottom-0 z-10 border-t border-[#242424] bg-[#0a0a0a]/92 backdrop-blur-md p-4 transition-all duration-300 ${
                      isRevealed
                        ? 'translate-y-0 opacity-100 pointer-events-auto'
                        : 'translate-y-3 opacity-0 pointer-events-none group-hover:translate-y-0 group-hover:opacity-100 group-hover:pointer-events-auto group-focus-within:translate-y-0 group-focus-within:opacity-100 group-focus-within:pointer-events-auto'
                    }`}
                  >
                    <span className="block font-mono-hud text-[10px] tracking-[0.14em] text-[#eab308]">
                      {product.sku} · {product.specs.weightOrThickness}
                    </span>
                    <p className="mt-1 text-xs text-[#9ca3af] line-clamp-2">
                      {product.subtitle}
                    </p>
                    <div className="mt-3 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenProduct(product)}
                        className="flex-1 border border-[#f4f4f4]/40 bg-[#111316] px-3 py-1.5 font-mono-hud text-[10px] tracking-[0.14em] text-[#f4f4f4] hover:border-[#f4f4f4] cursor-pointer"
                      >
                        INSPECT
                      </button>
                      <button
                        type="button"
                        onClick={() => onQuickAdd(product)}
                        style={{ borderColor: accentHex, color: accentHex }}
                        className="inline-flex items-center gap-1 border bg-[#0a0a0a] px-3 py-1.5 font-mono-hud text-[10px] font-bold tracking-[0.14em] hover:opacity-85 transition-opacity cursor-pointer whitespace-nowrap"
                      >
                        <Plus className="h-3 w-3" />
                        <span>ADD</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Minimalist Title-First Hairline Base */}
                <div className="flex items-center justify-between gap-3 border-t border-[#242424] px-4 py-3.5 bg-[#111316]">
                  <button
                    type="button"
                    onClick={() => onOpenProduct(product)}
                    className="min-w-0 truncate text-left font-display text-base font-bold uppercase tracking-wide text-[#f4f4f4] hover:underline cursor-pointer"
                  >
                    {product.name}
                  </button>
                  <span className="font-mono-hud text-xs font-bold text-[#f4f4f4] tabular-nums shrink-0">
                    {formatPrice(product.priceBDT, product.priceUSD, currency)}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
