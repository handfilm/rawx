import { Plus } from 'lucide-react';
import { Currency, Product } from '../types/rawx';
import { formatPrice } from '../utils/currency';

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
  const bestsellers = products.filter((p) => p.isBestseller);

  return (
    <section className="border-b border-[#242424] bg-[#111316]">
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
          <p className="max-w-lg text-xs sm:text-sm text-[#a1a7b3]">
            Ranked by reorder rate, not by algorithm. What sells is what survives the wash.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {bestsellers.map((product, idx) => (
            <article
              key={product.id}
              className="group flex flex-col border border-[#242424] bg-[#0a0a0a] hover:border-[#eab308] transition-colors"
            >
              <button
                type="button"
                onClick={() => onOpenProduct(product)}
                className="relative aspect-[3/4] w-full overflow-hidden bg-[#111316] text-left cursor-pointer"
              >
                <img
                  src={product.angles[0]?.src}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/85 via-transparent to-transparent" />
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between font-mono-hud text-[10px] tracking-[0.14em]">
                  <span className="text-[#f4f4f4] tabular-nums">
                    #0{idx + 1}
                  </span>
                  <span className="text-[#eab308] tabular-nums">
                    {product.reorderRate || '90% REORDER'}
                  </span>
                </div>
                <span className="absolute bottom-3 left-3 font-mono-hud text-[10px] tracking-[0.14em] text-[#d1d5db]">
                  {product.verticalLabel}
                </span>
              </button>

              <div className="flex flex-1 flex-col justify-between p-4 border-t border-[#242424]">
                <div>
                  <button
                    type="button"
                    onClick={() => onOpenProduct(product)}
                    className="text-left font-semibold text-sm sm:text-base text-[#f4f4f4] hover:text-[#eab308] transition-colors cursor-pointer"
                  >
                    {product.name}
                  </button>
                  <p className="mt-1 font-mono-hud text-[11px] text-[#8a8f98]">
                    {product.specs.weightOrThickness}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 pt-3 border-t border-[#242424]">
                  <span className="font-mono-hud text-sm font-bold text-[#f4f4f4] tabular-nums">
                    {formatPrice(product.priceBDT, product.priceUSD, currency)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onQuickAdd(product)}
                    className="inline-flex items-center gap-1 border border-[#242424] bg-[#111316] px-3 py-1.5 font-mono-hud text-[10px] tracking-[0.14em] text-[#f4f4f4] hover:border-[#e11d48] hover:bg-[#e11d48] transition-colors cursor-pointer whitespace-nowrap"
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
