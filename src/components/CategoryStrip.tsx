import { useMemo, useState } from 'react';
import { ArrowUpRight, Plus, Shuffle } from 'lucide-react';
import { CategoryCard, CategoryVerticalId, Currency, Product } from '../types/rawx';
import { formatPrice } from '../utils/currency';
import { assignNonRepeatingMedia, shuffleNonRepeating, useSeededCycle } from '../utils/mediaShuffle';

interface CategoryStripProps {
  categories: CategoryCard[];
  products: Product[];
  selectedVertical: CategoryVerticalId;
  onSelectVertical: (vertical: CategoryVerticalId) => void;
  currency: Currency;
  onOpenProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export function CategoryStrip({
  categories,
  products,
  selectedVertical,
  onSelectVertical,
  currency,
  onOpenProduct,
  onQuickAdd,
}: CategoryStripProps) {
  const [paused, setPaused] = useState(false);
  const [revealedId, setRevealedId] = useState<string | null>(null);
  const [filterSalt, setFilterSalt] = useState(0);

  const { seed, step, triggerShuffle } = useSeededCycle(
    31337,
    6500,
    paused || revealedId !== null
  );

  const featuredFour = useMemo(() => {
    const base = categories.filter((c) => c.featured);
    return shuffleNonRepeating(base, (c) => c.image, seed ^ filterSalt);
  }, [categories, seed, filterSalt]);

  const filteredProducts = useMemo(
    () =>
      selectedVertical === 'all'
        ? products
        : products.filter((p) => p.vertical === selectedVertical),
    [products, selectedVertical]
  );

  const scheduledProducts = useMemo(
    () =>
      assignNonRepeatingMedia(
        filteredProducts,
        (p) => p.angles.map((a) => a.src),
        seed ^ (filterSalt * 2654435761),
        step
      ),
    [filteredProducts, seed, filterSalt, step]
  );

  const handleSelectVertical = (vertical: CategoryVerticalId) => {
    setRevealedId(null);
    setFilterSalt((prev) => prev + 1);
    onSelectVertical(vertical);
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
      id="d2c-storefront"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="border-b border-[#242424] bg-[#0a0a0a]"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#242424] pb-6">
          <div>
            <p className="font-mono-hud text-[11px] tracking-[0.22em] text-[#e11d48]">
              D2C STOREFRONT · 8 ENGINEERED VERTICALS
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-[#f4f4f4]">
              CORE CATEGORIES & LIVE CATALOG
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              setRevealedId(null);
              setFilterSalt((prev) => prev + 1);
              triggerShuffle(17);
            }}
            className="inline-flex items-center gap-2 self-start md:self-auto border border-[#242424] bg-[#111316] px-4 py-2 font-mono-hud text-[11px] tracking-[0.16em] text-[#eab308] hover:border-[#eab308] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Shuffle className="h-3.5 w-3.5" />
            <span>SHUFFLE GRID</span>
          </button>
        </div>

        {/* Minimalist 4-Column Editorial Category Strip */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {featuredFour.map((cat) => {
            const isActive = selectedVertical === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleSelectVertical(isActive ? 'all' : cat.id)}
                className={`group relative flex flex-col text-left border transition-colors cursor-pointer bg-[#111316] overflow-hidden ${
                  isActive
                    ? 'border-[#e11d48]'
                    : 'border-[#242424] hover:border-[#f4f4f4]'
                }`}
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#0a0a0a]">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-black/15 to-transparent" />
                  <div className="absolute top-3 right-3">
                    <ArrowUpRight className="h-4 w-4 text-[#eab308] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>

                  {/* Hover / Focus Spec Reveal */}
                  <div className="absolute inset-x-0 bottom-0 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 transition-all duration-300 bg-[#0a0a0a]/90 backdrop-blur-md border-t border-[#242424] p-3.5">
                    <span className="block font-mono-hud text-[10px] tracking-[0.16em] text-[#eab308]">
                      {cat.countLabel}
                    </span>
                    <span className="mt-1 block font-mono-hud text-[11px] text-[#d1d5db]">
                      {cat.specLine}
                    </span>
                  </div>
                </div>
                <div className="px-4 py-3.5 border-t border-[#242424] flex items-center justify-between gap-2">
                  <span className="font-display text-lg font-bold tracking-wide text-[#f4f4f4] uppercase">
                    {cat.title}
                  </span>
                  <span className="font-mono-hud text-[10px] tracking-[0.14em] text-[#8a8f98]">
                    {cat.index}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Full 8-Vertical Quick Filter Bar */}
        <div className="mt-8 flex flex-wrap items-center gap-2 border-y border-[#242424] py-4">
          <button
            type="button"
            onClick={() => handleSelectVertical('all')}
            className={`px-3.5 py-2 font-mono-hud text-[11px] tracking-[0.14em] border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedVertical === 'all'
                ? 'border-[#e11d48] bg-[#e11d48] text-white font-bold'
                : 'border-[#242424] bg-[#111316] text-[#9ca3af] hover:text-[#f4f4f4] hover:border-[#f4f4f4]'
            }`}
          >
            ALL 8 VERTICALS ({products.length})
          </button>
          {categories.map((cat) => {
            const isActive = selectedVertical === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleSelectVertical(cat.id)}
                className={`px-3.5 py-2 font-mono-hud text-[11px] tracking-[0.14em] border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'border-[#e11d48] bg-[#e11d48] text-white font-bold'
                    : 'border-[#242424] bg-[#111316] text-[#9ca3af] hover:text-[#f4f4f4] hover:border-[#f4f4f4]'
                }`}
              >
                {cat.title}
              </button>
            );
          })}
        </div>

        {/* Rolls-Royce Minimalist Product Grid with Hover / Tap Detail Reveal */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {scheduledProducts.map(({ item: product, src }) => {
            const isRevealed = revealedId === product.id;
            return (
              <article
                key={product.id}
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

                  <button
                    type="button"
                    onClick={() =>
                      setRevealedId((prev) => (prev === product.id ? null : product.id))
                    }
                    className="sm:hidden absolute top-3 right-3 z-20 border border-[#f4f4f4]/30 bg-[#0a0a0a]/85 px-2.5 py-1 font-mono-hud text-[9px] tracking-[0.14em] text-[#eab308] cursor-pointer"
                  >
                    {isRevealed ? 'CLOSE' : 'SPECS'}
                  </button>

                  {/* Smooth Hover / Tap Detail Overlay */}
                  <div
                    className={`absolute inset-x-0 bottom-0 z-10 border-t border-[#242424] bg-[#0a0a0a]/92 backdrop-blur-md p-4 transition-all duration-300 ${
                      isRevealed
                        ? 'translate-y-0 opacity-100 pointer-events-auto'
                        : 'translate-y-3 opacity-0 pointer-events-none group-hover:translate-y-0 group-hover:opacity-100 group-hover:pointer-events-auto group-focus-within:translate-y-0 group-focus-within:opacity-100 group-focus-within:pointer-events-auto'
                    }`}
                  >
                    <span className="block font-mono-hud text-[10px] tracking-[0.16em] text-[#eab308]">
                      {product.sku} · {product.verticalLabel}
                    </span>
                    <p className="mt-1.5 font-mono-hud text-[11px] text-[#d1d5db]">
                      {product.specs.weightOrThickness}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#8a8f98] line-clamp-1">
                      {product.specs.material}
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
                        className="inline-flex items-center gap-1 border border-[#e11d48] bg-[#e11d48] px-3 py-1.5 font-mono-hud text-[10px] font-bold tracking-[0.14em] text-white hover:bg-[#be123c] cursor-pointer whitespace-nowrap"
                      >
                        <Plus className="h-3 w-3" />
                        <span>ADD</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Minimalist Title-First Hairline Base */}
                <div className="flex items-center justify-between gap-3 px-4 py-3.5 border-t border-[#242424] bg-[#111316]">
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
