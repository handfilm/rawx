import { useState } from 'react';
import {
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { CartItem, Currency } from '../types/rawx';
import { formatPrice } from '../utils/currency';
import { CartCheckoutForm } from './CartCheckoutForm';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  currency: Currency;
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  currency,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderId: string;
    totalText: string;
    zoneLabel: string;
  } | null>(null);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="RAWx Unified Shopping Bag"
    >
      <div className="flex h-full w-full max-w-xl flex-col border-l border-[#242424] bg-[#0a0a0a]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#242424] bg-[#111316] px-6 py-4">
          <div className="flex items-center gap-3">
            <ShoppingBag className="h-5 w-5 text-[#e11d48]" />
            <div>
              <span className="font-mono-hud text-[10px] tracking-[0.18em] text-[#8a8f98]">
                UNIFIED MULTI-CATEGORY BAG
              </span>
              <h2 className="font-display text-2xl font-bold uppercase text-[#f4f4f4]">
                RAWx DISPATCH CART
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="border border-[#242424] bg-[#0a0a0a] p-2 text-[#f4f4f4] hover:border-[#e11d48] cursor-pointer"
            aria-label="Close bag drawer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {confirmedOrder && (
            <div className="border border-[#ccff00] bg-[#111316] p-5">
              <div className="flex items-center gap-2 font-mono-hud text-xs font-bold text-[#ccff00]">
                <CheckCircle2 className="h-4 w-4" />
                <span>ORDER {confirmedOrder.orderId} CONFIRMED — PREPARING SHIPMENT</span>
              </div>
              <p className="mt-2 font-mono-hud text-xs text-[#d1d5db]">
                Total Settled: {confirmedOrder.totalText} · {confirmedOrder.zoneLabel}
              </p>
              <p className="mt-1 font-mono-hud text-[11px] text-[#8a8f98]">
                Order telemetry transmitted to HANDS & HEAD NexOS dispatch desk.
              </p>
            </div>
          )}

          {items.length === 0 ? (
            <div className="border border-[#242424] bg-[#111316] p-10 text-center">
              <p className="font-mono-hud text-xs tracking-[0.16em] text-[#8a8f98]">
                YOUR BAG IS CURRENTLY EMPTY.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-5 border border-[#e11d48] bg-[#e11d48] px-5 py-3 font-mono-hud text-xs font-bold tracking-[0.16em] text-white hover:bg-[#be123c] cursor-pointer"
              >
                RETURN TO CATALOG
              </button>
            </div>
          ) : (
            <>
              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={item.key}
                    className="flex gap-3 border border-[#242424] bg-[#111316] p-3"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="h-20 w-16 object-cover border border-[#242424] shrink-0"
                    />

                    <div className="flex flex-1 flex-col justify-between min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <span className="font-mono-hud text-[10px] text-[#eab308]">
                            {item.sku} · {item.verticalLabel}
                          </span>
                          <h3 className="truncate text-sm font-semibold text-[#f4f4f4]">
                            {item.name}
                          </h3>
                          <span className="font-mono-hud text-[11px] text-[#8a8f98]">
                            {item.size} · {item.color}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          className="p-1 text-[#8a8f98] hover:text-[#e11d48] cursor-pointer"
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-2 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#242424] bg-[#0a0a0a]">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, -1)}
                            className="p-1.5 text-[#f4f4f4] hover:text-[#e11d48] cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="px-3 font-mono-hud text-xs text-[#f4f4f4] tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, 1)}
                            className="p-1.5 text-[#f4f4f4] hover:text-[#e11d48] cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <span className="font-mono-hud text-xs font-bold text-[#f4f4f4] tabular-nums">
                          {formatPrice(
                            item.priceBDT * item.quantity,
                            item.priceUSD * item.quantity,
                            currency
                          )}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <CartCheckoutForm
                items={items}
                currency={currency}
                onOrderSuccess={(orderId, totalText, zoneLabel) => {
                  setConfirmedOrder({ orderId, totalText, zoneLabel });
                  onClearCart();
                }}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
