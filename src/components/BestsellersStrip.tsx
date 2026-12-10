import { useMemo, useState } from 'react';
import { Plus, Shuffle } from 'lucide-react';
import { Currency, Product } from '../types/rawx';
import { formatPrice } from '../utils/currency';
import { assignNonRepeatingMedia, useSeededCycle } from '../utils/mediaShuffle';

interface BestsellersStripProps {
  products: Product[];
  currency: Currency;
  onOpenProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export function BestsellersStrip({
  products,
  currency,
  onOpenProduct,
  onQuickAdd,
}: BestsellersStripProps) {
  const [paused, setPaused] = useState(false);
  const [revealedId, setRevealedId] = useState<string | null>(null);
  const { seed, step, triggerShuffle } = useSeededCycle(
    99173,
    7200,
    paused || revealedId !== null
  );

  const bestsellers = useMemo(
    () => products.filter((p) => p.isBestseller),
    [products]
  );

  const scheduledBestsellers = useMemo(
    () =>
      assignNonRepeatingMedia(
        bestsellers,
        (p) => p.angles.map((a) => a.src),
        seed,
        step
      ),
    [bestsellers, seed, step]
  );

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
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="border-b border-[#242424] bg-[#111316]"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#242424] pb-6">
          <div>
            <p className="font-mono-hud text-[11px] tracking-[0.22em] text-[#eab308]">
              HIGHEST WASH-SURVIVAL SKUS
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#f4f4f4]">
              BESTSELLERS
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              setRevealedId(null);
              triggerShuffle(29);
            }}
            className="inline-flex items-center gap-2 self-start md:self-auto border border-[#242424] bg-[#0a0a0a] px-4 py-2 font-mono-hud text-[11px] tracking-[0.16em] text-[#eab308] hover:border-[#eab308] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Shuffle className="h-3.5 w-3.5" />
            <span>SHUFFLE SKUS</span>
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {scheduledBestsellers.map(({ item: product, src }, idx) => {
            const isRevealed = revealedId === product.id;
            return (
              <article
                key={product.id}
                className={`group relative flex flex-col border bg-[#0a0a0a] transition-colors ${
                  isRevealed
                    ? 'border-[#eab308]'
                    : 'border-[#242424] hover:border-[#eab308]'
                }`}
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#111316]">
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

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/85 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between font-mono-hud text-[10px] tracking-[0.14em]">
                    <span className="text-[#f4f4f4] tabular-nums">
                      #0{idx + 1}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-[#eab308] tabular-nums">
                        {product.reorderRate || '90% REORDER'}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setRevealedId((prev) => (prev === product.id ? null : product.id))
                        }
                        className="sm:hidden border border-[#f4f4f4]/30 bg-[#0a0a0a]/85 px-2 py-0.5 text-[9px] text-[#f4f4f4] cursor-pointer"
                      >
                        {isRevealed ? 'CLOSE' : 'SPECS'}
                      </button>
                    </div>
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
                      {product.verticalLabel}
                    </span>
                    <p className="mt-1 font-mono-hud text-[11px] text-[#d1d5db]">
                      {product.specs.weightOrThickness}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#8a8f98]">
                      MOQ {product.moqWholesale}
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
                        className="inline-flex items-center gap-1 border border-[#e11d48] bg-[#e11d48] px-3 py-1.5 font-mono-hud text-[10px] font-bold tracking-[0.14em] text-white hover:bg-[#be123c] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Plus className="h-3 w-3" />
                        <span>ADD TO BAG</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Minimalist Title-First Hairline Base */}
                <div className="flex items-center justify-between gap-3 px-4 py-3.5 border-t border-[#242424]">
                  <button
                    type="button"
                    onClick={() => onOpenProduct(product)}
                    className="min-w-0 truncate text-left font-display text-base font-bold uppercase tracking-wide text-[#f4f4f4] hover:text-[#eab308] transition-colors cursor-pointer"
                  >
                    {product.name}
                  </button>
                  <span className="font-mono-hud text-xs font-bold text-[#eab308] tabular-nums shrink-0">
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
