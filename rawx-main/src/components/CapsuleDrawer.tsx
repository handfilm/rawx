import { useState } from 'react';
import { Check, Eye, ShoppingBag, X } from 'lucide-react';
import { Currency, Product } from '../types/rawx';
import { formatPrice } from '../utils/currency';

interface CapsuleDrawerProps {
  isOpen: boolean;
  products: Product[];
  currency: Currency;
  onClose: () => void;
  onOpenProduct: (product: Product) => void;
  onAddMultipleToBag: (items: Product[]) => void;
}

export function CapsuleDrawer({
  isOpen,
  products,
  currency,
  onClose,
  onOpenProduct,
  onAddMultipleToBag,
}: CapsuleDrawerProps) {
  const capsulePieces = products.filter((p) => p.isCapsule004).slice(0, 11);
  const [selectedIds, setSelectedIds] = useState<string[]>(() =>
    capsulePieces.slice(0, 3).map((p) => p.id)
  );

  if (!isOpen) return null;

  const toggleId = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedProducts = capsulePieces.filter((p) => selectedIds.includes(p.id));
  const totalBDT = selectedProducts.reduce((sum, p) => sum + p.priceBDT, 0);
  const totalUSD = selectedProducts.reduce((sum, p) => sum + p.priceUSD, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="CAPSULE 004 — THE TENSION LINE"
    >
      <div className="flex h-full w-full max-w-2xl flex-col border-l border-[#242424] bg-[#0a0a0a]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#242424] px-6 py-4 bg-[#111316]">
          <div>
            <span className="font-mono-hud text-[11px] tracking-[0.18em] text-[#e11d48]">
              CAPSULE 004 - LIMITED RUN
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-[#f4f4f4]">
              THE TENSION LINE ({capsulePieces.length} PIECES)
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="border border-[#242424] bg-[#0a0a0a] p-2 text-[#f4f4f4] hover:border-[#e11d48] cursor-pointer"
            aria-label="Close capsule drawer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Piece Selection List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-3">
          <div className="flex items-center justify-between pb-2">
            <span className="font-mono-hud text-[11px] text-[#8a8f98]">
              SELECT PIECES FOR MULTI-ITEM BAG ADD
            </span>
            <button
              type="button"
              onClick={() =>
                setSelectedIds(
                  selectedIds.length === capsulePieces.length
                    ? []
                    : capsulePieces.map((p) => p.id)
                )
              }
              className="font-mono-hud text-[11px] text-[#eab308] underline underline-offset-4 cursor-pointer"
            >
              {selectedIds.length === capsulePieces.length ? 'CLEAR ALL' : 'SELECT ALL 11'}
            </button>
          </div>

          {capsulePieces.map((piece, idx) => {
            const isChecked = selectedIds.includes(piece.id);
            return (
              <div
                key={piece.id}
                className={`flex items-center justify-between gap-4 border p-3 transition-colors ${
                  isChecked
                    ? 'border-[#e11d48] bg-[#111316]'
                    : 'border-[#242424] bg-[#0a0a0a]'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <button
                    type="button"
                    onClick={() => toggleId(piece.id)}
                    aria-label={`Select ${piece.name}`}
                    className={`flex h-6 w-6 shrink-0 items-center justify-center border cursor-pointer ${
                      isChecked
                        ? 'border-[#e11d48] bg-[#e11d48] text-white'
                        : 'border-[#242424] bg-[#111316] text-transparent'
                    }`}
                  >
                    <Check className="h-3.5 w-3.5" />
                  </button>

                  <img
                    src={piece.angles[0]?.src}
                    alt={piece.name}
                    referrerPolicy="no-referrer"
                    className="h-14 w-12 object-cover border border-[#242424] shrink-0"
                  />

                  <div className="min-w-0">
                    <span className="font-mono-hud text-[10px] text-[#eab308] tabular-nums">
                      #{String(idx + 1).padStart(2, '0')} · {piece.sku}
                    </span>
                    <h3 className="truncate text-sm font-semibold text-[#f4f4f4]">
                      {piece.name}
                    </h3>
                    <span className="font-mono-hud text-[11px] text-[#8a8f98]">
                      {piece.specs.weightOrThickness}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-mono-hud text-xs font-bold text-[#f4f4f4] tabular-nums">
                    {formatPrice(piece.priceBDT, piece.priceUSD, currency)}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenProduct(piece);
                    }}
                    className="border border-[#242424] bg-[#111316] p-2 text-[#9ca3af] hover:text-[#f4f4f4] cursor-pointer"
                    title="Inspect Studio View"
                    aria-label={`Inspect ${piece.name}`}
                  >
                    <Eye className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Sticky Footer Action */}
        <div className="border-t border-[#242424] bg-[#111316] p-6">
          <div className="flex items-center justify-between font-mono-hud text-xs mb-4">
            <span className="text-[#8a8f98]">
              SELECTED ({selectedProducts.length} / {capsulePieces.length})
            </span>
            <span className="text-base font-bold text-[#f4f4f4] tabular-nums">
              {formatPrice(totalBDT, totalUSD, currency)}
            </span>
          </div>

          <button
            type="button"
            disabled={selectedProducts.length === 0}
            onClick={() => {
              onAddMultipleToBag(selectedProducts);
              onClose();
            }}
            className="flex w-full items-center justify-center gap-2 bg-[#e11d48] px-6 py-4 font-mono-hud text-xs font-bold tracking-[0.16em] text-white hover:bg-[#be123c] disabled:opacity-40 transition-colors cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>ADD {selectedProducts.length} PIECES TO BAG</span>
          </button>
        </div>
      </div>
    </div>
  );
}
