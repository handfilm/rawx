import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { CartItem, Currency, ShippingZone } from '../types/rawx';
import {
  calculateShipping,
  formatPrice,
  getShippingLabel,
} from '../utils/currency';
import { emitNexosEvent } from '../services/nexosEdgeSync';

interface CartCheckoutFormProps {
  items: CartItem[];
  currency: Currency;
  onOrderSuccess: (orderId: string, totalText: string, zoneLabel: string) => void;
}

const ZONES: ShippingZone[] = ['DHAKA', 'NATIONWIDE', 'INTERNATIONAL'];

export function CartCheckoutForm({
  items,
  currency,
  onOrderSuccess,
}: CartCheckoutFormProps) {
  const [zone, setZone] = useState<ShippingZone>('DHAKA');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'DIGITAL'>('COD');
  const [submitting, setSubmitting] = useState(false);

  const subtotalBDT = items.reduce((sum, i) => sum + i.priceBDT * i.quantity, 0);
  const subtotalUSD = items.reduce((sum, i) => sum + i.priceUSD * i.quantity, 0);
  const shippingCost = calculateShipping(zone, currency, subtotalBDT);
  const grandTotalBDT =
    subtotalBDT + (currency === 'BDT' ? shippingCost : Math.round(shippingCost * 118));
  const grandTotalUSD =
    subtotalUSD +
    (currency === 'USD' ? shippingCost : Number((shippingCost / 118).toFixed(2)));

  const grandTotalDisplay =
    currency === 'BDT'
      ? `৳${grandTotalBDT.toLocaleString('en-US')}`
      : `$${grandTotalUSD.toFixed(2)}`;

  const handleDirectCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0 || !customerName.trim() || !phone.trim() || !address.trim()) {
      return;
    }

    setSubmitting(true);
    const res = await emitNexosEvent('ORDER_COMPLETED', {
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      shippingZone: zone,
      paymentMethod,
      currency,
      total: grandTotalDisplay,
      items: items.map((i) => ({
        sku: i.sku,
        name: i.name,
        size: i.size,
        color: i.color,
        qty: i.quantity,
      })),
    });

    setSubmitting(false);
    onOrderSuccess(res.eventId, grandTotalDisplay, getShippingLabel(zone));
  };

  const handleWhatsAppDispatch = async () => {
    if (items.length === 0) return;

    await emitNexosEvent('WHATSAPP_ORDER_CLICK', {
      shippingZone: zone,
      currency,
      total: grandTotalDisplay,
      itemCount: items.reduce((acc, i) => acc + i.quantity, 0),
    });

    const lines = items.map(
      (i) =>
        `• ${i.quantity}x ${i.name} (${i.sku}) [${i.size} / ${i.color}] — ${formatPrice(
          i.priceBDT * i.quantity,
          i.priceUSD * i.quantity,
          currency
        )}`
    );

    const text = encodeURIComponent(
      `RAWx UNIFIED BAG ORDER\nZONE: ${getShippingLabel(zone)}\n${lines.join(
        '\n'
      )}\nTOTAL: ${grandTotalDisplay}\nSOURCE: rawx.handsandhead.com`
    );

    window.open(`https://wa.me/8801700000000?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <div className="border border-[#242424] bg-[#111316] p-4 space-y-3">
        <span className="block font-mono-hud text-[10px] tracking-[0.18em] text-[#eab308]">
          SHIPPING ZONE CALCULATION
        </span>
        <div className="grid grid-cols-3 gap-2">
          {ZONES.map((z) => (
            <button
              key={z}
              type="button"
              onClick={() => setZone(z)}
              className={`border py-2 font-mono-hud text-[10px] font-bold tracking-[0.12em] cursor-pointer ${
                zone === z
                  ? 'border-[#e11d48] bg-[#e11d48] text-white'
                  : 'border-[#242424] bg-[#0a0a0a] text-[#9ca3af] hover:text-[#f4f4f4]'
              }`}
            >
              {z}
            </button>
          ))}
        </div>
        <div className="space-y-1.5 pt-2 font-mono-hud text-xs border-t border-[#242424]">
          <div className="flex justify-between text-[#8a8f98]">
            <span>SUBTOTAL</span>
            <span className="text-[#f4f4f4] tabular-nums">
              {formatPrice(subtotalBDT, subtotalUSD, currency)}
            </span>
          </div>
          <div className="flex justify-between text-[#8a8f98]">
            <span>{getShippingLabel(zone)}</span>
            <span className="text-[#f4f4f4] tabular-nums">
              {currency === 'BDT' ? `৳${shippingCost}` : `$${shippingCost}`}
            </span>
          </div>
          <div className="flex justify-between pt-2 border-t border-[#242424] text-sm font-bold text-[#f4f4f4]">
            <span>TOTAL</span>
            <span className="text-[#eab308] tabular-nums">{grandTotalDisplay}</span>
          </div>
        </div>
      </div>

      <form
        onSubmit={handleDirectCheckout}
        className="space-y-3 border border-[#242424] bg-[#111316] p-4"
      >
        <div className="flex items-center justify-between">
          <span className="font-mono-hud text-[10px] tracking-[0.18em] text-[#e11d48]">
            DIRECT CHECKOUT DISPATCH
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setPaymentMethod('COD')}
              className={`border px-2.5 py-1 font-mono-hud text-[10px] cursor-pointer ${
                paymentMethod === 'COD'
                  ? 'border-[#eab308] text-[#eab308]'
                  : 'border-[#242424] text-[#8a8f98]'
              }`}
            >
              CASH ON DELIVERY
            </button>
            <button
              type="button"
              onClick={() => setPaymentMethod('DIGITAL')}
              className={`border px-2.5 py-1 font-mono-hud text-[10px] cursor-pointer ${
                paymentMethod === 'DIGITAL'
                  ? 'border-[#eab308] text-[#eab308]'
                  : 'border-[#242424] text-[#8a8f98]'
              }`}
            >
              CARD / SSL / WIRE
            </button>
          </div>
        </div>

        <input
          type="text"
          required
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          placeholder="Full Name *"
          className="w-full border border-[#242424] bg-[#0a0a0a] px-3 py-2 text-xs text-[#f4f4f4] focus:border-[#e11d48] focus:outline-none"
        />
        <input
          type="tel"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Phone / WhatsApp Number *"
          className="w-full border border-[#242424] bg-[#0a0a0a] px-3 py-2 text-xs text-[#f4f4f4] focus:border-[#e11d48] focus:outline-none"
        />
        <input
          type="text"
          required
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Delivery Address & Postal Code *"
          className="w-full border border-[#242424] bg-[#0a0a0a] px-3 py-2 text-xs text-[#f4f4f4] focus:border-[#e11d48] focus:outline-none"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <button
            type="submit"
            disabled={submitting}
            className="bg-[#e11d48] px-4 py-3.5 font-mono-hud text-xs font-bold tracking-[0.14em] text-white hover:bg-[#be123c] disabled:opacity-50 transition-colors cursor-pointer"
          >
            {submitting ? 'PROCESSING...' : `CONFIRM ORDER (${grandTotalDisplay})`}
          </button>

          <button
            type="button"
            onClick={handleWhatsAppDispatch}
            className="inline-flex items-center justify-center gap-2 border border-[#ccff00] bg-[#0a0a0a] px-4 py-3.5 font-mono-hud text-xs font-bold tracking-[0.12em] text-[#ccff00] hover:bg-[#ccff00] hover:text-[#0a0a0a] transition-colors cursor-pointer"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WHATSAPP CHECKOUT</span>
          </button>
        </div>
      </form>
    </>
  );
}
