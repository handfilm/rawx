import { ArrowUpRight, Plus } from 'lucide-react';
import { CategoryCard, CategoryVerticalId, Currency, Product } from '../types/rawx';
import { formatPrice } from '../utils/currency';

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
  const featuredFour = categories.filter((c) => c.featured);

  const filteredProducts =
    selectedVertical === 'all'
      ? products
      : products.filter((p) => p.vertical === selectedVertical);

  return (
    <section id="d2c-storefront" className="border-b border-[#242424] bg-[#0a0a0a]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#242424] pb-6">
          <div>
            <p className="font-mono-hud text-[11px] tracking-[0.22em] text-[#e11d48]">
              D2C STOREFRONT · 8 ENGINEERED VERTICALS
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-[#f4f4f4]">
              CORE CATEGORIES & LIVE CATALOG
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm text-[#8a8f98]">
            Select any architectural line below to filter live inventory across bodysuits, sets, harness hardware, 450 GSM streetwear, and leather craft.
          </p>
        </div>

        {/* Exact 4-Column Editorial Category Strip */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {featuredFour.map((cat) => {
            const isActive = selectedVertical === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() =>
                  onSelectVertical(isActive ? 'all' : cat.id)
                }
                className={`group relative flex flex-col text-left border transition-all cursor-pointer bg-[#111316] overflow-hidden ${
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
                    className="h-full w-full object-cover grayscale-[25%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-black/25 to-transparent" />
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between font-mono-hud text-[11px] tracking-[0.14em] text-[#f4f4f4]">
                    <span>{cat.countLabel}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#eab308] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
                <div className="p-4 border-t border-[#242424] flex flex-col gap-1">
                  <span className="font-display text-xl font-bold tracking-wide text-[#f4f4f4]">
                    {cat.title}
                  </span>
                  <span className="font-mono-hud text-[11px] text-[#8a8f98]">
                    {cat.specLine}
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
            onClick={() => onSelectVertical('all')}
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
                onClick={() => onSelectVertical(cat.id)}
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

        {/* Filtered Live Storefront Grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="group flex flex-col border border-[#242424] bg-[#111316] hover:border-[#f4f4f4] transition-colors"
            >
              <button
                type="button"
                onClick={() => onOpenProduct(product)}
                className="relative aspect-[3/4] w-full overflow-hidden bg-[#0a0a0a] cursor-pointer text-left"
              >
                <img
                  src={product.angles[0]?.src}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/85 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 font-mono-hud text-[10px] tracking-[0.16em] text-[#eab308]">
                  {product.sku} · {product.verticalLabel}
                </span>
              </button>

              <div className="flex flex-1 flex-col justify-between p-4 border-t border-[#242424]">
                <div>
                  <button
                    type="button"
                    onClick={() => onOpenProduct(product)}
                    className="text-left font-semibold text-base text-[#f4f4f4] hover:text-[#e11d48] transition-colors cursor-pointer"
                  >
                    {product.name}
                  </button>
                  <p className="mt-1 text-xs text-[#8a8f98] line-clamp-2">
                    {product.specs.weightOrThickness}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 pt-3 border-t border-[#242424]">
                  <span className="font-mono-hud text-sm font-bold text-[#f4f4f4] tabular-nums">
                    {formatPrice(product.priceBDT, product.priceUSD, currency)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onQuickAdd(product)}
                    className="inline-flex items-center gap-1.5 border border-[#242424] bg-[#0a0a0a] px-3 py-1.5 font-mono-hud text-[10px] tracking-[0.14em] text-[#f4f4f4] hover:border-[#e11d48] hover:bg-[#e11d48] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Plus className="h-3 w-3" />
                    <span>ADD TO BAG</span>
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
