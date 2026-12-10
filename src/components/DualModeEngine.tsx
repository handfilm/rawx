import { useState } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import {
  CandySubFilter,
  Currency,
  DualMode,
  Product,
  SeriousSubFilter,
} from '../types/rawx';
import { formatPrice } from '../utils/currency';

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

  const isSerious = mode === 'SERIOUS';
  const accentHex = isSerious ? '#ccff00' : '#ff2e93';

  const matchingProducts = products.filter((p) => {
    const modeMatch = p.dualMode === mode || p.dualMode === 'BOTH';
    if (!modeMatch) return false;

    if (isSerious) {
      return seriousFilter === 'ALL' || p.seriousTag === seriousFilter;
    }
    return candyFilter === 'ALL' || p.candyTag === candyFilter;
  });

  return (
    <section
      id="dual-mode"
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
            <p className="mt-2 text-xs sm:text-sm text-[#8a8f98] max-w-2xl">
              {isSerious
                ? 'Architectural compression, bridle leather harnesses, 450 GSM heavy knit baselines, and solid 316L hardware.'
                : 'High-saturation structural cage sets, metallic trim unitards, bright second-skin bonds, and off-duty modal.'}
            </p>
          </div>

          {/* Prominent [ SERIOUS | CANDY ] Switch */}
          <div className="inline-flex border border-[#242424] bg-[#111316] p-1 shrink-0 self-start lg:self-auto">
            <button
              type="button"
              onClick={() => onModeChange('SERIOUS')}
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
              onClick={() => onModeChange('CANDY')}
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
                      onClick={() => setSeriousFilter(sub)}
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
                      onClick={() => setCandyFilter(sub)}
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

          <span
            className="font-mono-hud text-[11px] tracking-[0.16em] tabular-nums"
            style={{ color: accentHex }}
          >
            {matchingProducts.length} MATCHING UNITS · {mode}
          </span>
        </div>

        {/* Matching Dual-Mode Grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {matchingProducts.map((product) => (
            <article
              key={`${mode}-${product.id}`}
              className="group flex flex-col border border-[#242424] bg-[#111316] transition-colors"
              style={{
                borderColor: undefined,
              }}
            >
              <button
                type="button"
                onClick={() => onOpenProduct(product)}
                className="relative aspect-[3/4] w-full overflow-hidden bg-[#0a0a0a] text-left cursor-pointer"
              >
                <img
                  src={product.angles[0]?.src}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/90 via-transparent to-transparent" />
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between font-mono-hud text-[10px] tracking-[0.16em]">
                  <span style={{ color: accentHex }}>
                    {isSerious ? product.seriousTag || 'STRUCTURAL' : product.candyTag || 'HYPER'}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#f4f4f4]" />
                </div>
                <div className="absolute bottom-3 left-3 right-3">
                  <span className="font-mono-hud text-[10px] tracking-[0.14em] text-[#d1d5db]">
                    {product.sku}
                  </span>
                </div>
              </button>

              <div className="flex flex-1 flex-col justify-between p-4 border-t border-[#242424]">
                <div>
                  <button
                    type="button"
                    onClick={() => onOpenProduct(product)}
                    className="text-left font-semibold text-base text-[#f4f4f4] hover:underline cursor-pointer"
                  >
                    {product.name}
                  </button>
                  <p className="mt-1 text-xs text-[#8a8f98] line-clamp-2">
                    {product.subtitle}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#242424] pt-3">
                  <span className="font-mono-hud text-sm font-bold text-[#f4f4f4] tabular-nums">
                    {formatPrice(product.priceBDT, product.priceUSD, currency)}
                  </span>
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
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
