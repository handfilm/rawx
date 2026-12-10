import { useEffect, useState } from 'react';
import { Film, MessageCircle, ShoppingBag, X } from 'lucide-react';
import { Currency, Product } from '../types/rawx';
import { formatPrice } from '../utils/currency';
import { emitNexosEvent } from '../services/nexosEdgeSync';

interface ProductDrawerProps {
  product: Product | null;
  currency: Currency;
  onClose: () => void;
  onAddToBag: (product: Product, size: string, color: string) => void;
}

export function ProductDrawer({
  product,
  currency,
  onClose,
  onAddToBag,
}: ProductDrawerProps) {
  const [angleIndex, setAngleIndex] = useState(0);
  const [showMotion, setShowMotion] = useState(false);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');

  useEffect(() => {
    if (product) {
      setAngleIndex(0);
      setShowMotion(false);
      setSelectedSize(product.sizes[1] || product.sizes[0] || 'M');
      setSelectedColor(product.swatches[0]?.name || 'Onyx');
    }
  }, [product]);

  if (!product) return null;

  const activeAngle = product.angles[angleIndex] || product.angles[0];
  const priceText = formatPrice(product.priceBDT, product.priceUSD, currency);

  const handleWhatsAppOrder = async () => {
    await emitNexosEvent('WHATSAPP_ORDER_CLICK', {
      sku: product.sku,
      name: product.name,
      size: selectedSize,
      color: selectedColor,
      currency,
      price: priceText,
    });

    const message = encodeURIComponent(
      `RAWx ORDER REQUEST\nSKU: ${product.sku}\nITEM: ${product.name}\nSIZE: ${selectedSize}\nCOLOR: ${selectedColor}\nPRICE: ${priceText}\nSOURCE: rawx.handsandhead.com`
    );
    window.open(`https://wa.me/8801700000000?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div className="relative flex h-full w-full max-w-2xl flex-col border-l border-[#242424] bg-[#0a0a0a] overflow-y-auto">
        {/* Top Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#242424] bg-[#0a0a0a]/95 px-6 py-4 backdrop-blur-md">
          <div>
            <span className="font-mono-hud text-[11px] tracking-[0.18em] text-[#eab308]">
              {product.sku} · {product.verticalLabel}
            </span>
            <h2 className="font-display text-2xl font-bold uppercase text-[#f4f4f4]">
              {product.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="border border-[#242424] bg-[#111316] p-2 text-[#f4f4f4] hover:border-[#e11d48] cursor-pointer"
            aria-label="Close product studio drawer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Media Studio: Angles #1-#4 + Optional R2 Video */}
        <div className="border-b border-[#242424] bg-[#111316] p-6">
          <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#242424] bg-[#0a0a0a]">
            {showMotion && product.videoUrl ? (
              <video
                src={product.videoUrl}
                poster={activeAngle?.src}
                autoPlay
                loop
                muted
                playsInline
                controls
                className="h-full w-full object-cover"
              />
            ) : (
              <img
                src={activeAngle?.src}
                alt={`${product.name} — ${activeAngle?.label}`}
                referrerPolicy="no-referrer"
                className={`h-full w-full object-cover ${activeAngle?.position || 'object-center'}`}
              />
            )}

            <span className="absolute top-3 left-3 border border-[#242424] bg-[#0a0a0a]/90 px-2.5 py-1 font-mono-hud text-[10px] tracking-[0.16em] text-[#eab308]">
              {showMotion ? 'R2 MOTION STREAM' : activeAngle?.label}
            </span>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            {product.angles.map((angle, idx) => (
              <button
                key={angle.label}
                type="button"
                onClick={() => {
                  setShowMotion(false);
                  setAngleIndex(idx);
                }}
                className={`border px-3 py-2 font-mono-hud text-[11px] tracking-[0.14em] cursor-pointer transition-colors ${
                  !showMotion && angleIndex === idx
                    ? 'border-[#e11d48] bg-[#e11d48] text-white font-bold'
                    : 'border-[#242424] bg-[#0a0a0a] text-[#9ca3af] hover:text-[#f4f4f4]'
                }`}
              >
                {angle.label}
              </button>
            ))}

            {product.videoUrl && (
              <button
                type="button"
                onClick={() => setShowMotion((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 border px-3 py-2 font-mono-hud text-[11px] tracking-[0.14em] cursor-pointer transition-colors ${
                  showMotion
                    ? 'border-[#eab308] bg-[#eab308] text-[#0a0a0a] font-bold'
                    : 'border-[#242424] bg-[#0a0a0a] text-[#eab308] hover:border-[#eab308]'
                }`}
              >
                <Film className="h-3.5 w-3.5" />
                <span>R2 MOTION</span>
              </button>
            )}
          </div>
        </div>

        {/* Details, Specs, Swatches, Sizes & CTAs */}
        <div className="flex-1 p-6 space-y-6">
          <div className="flex items-baseline justify-between gap-4 border-b border-[#242424] pb-4">
            <p className="text-sm text-[#a1a7b3] max-w-md">{product.subtitle}</p>
            <span className="font-mono-hud text-2xl font-bold text-[#f4f4f4] tabular-nums shrink-0">
              {priceText}
            </span>
          </div>

          {/* Color Swatches */}
          <div>
            <span className="block font-mono-hud text-[10px] tracking-[0.18em] text-[#8a8f98]">
              COLORWAY — <strong className="text-[#f4f4f4]">{selectedColor}</strong>
            </span>
            <div className="mt-2.5 flex flex-wrap gap-2.5">
              {product.swatches.map((swatch) => {
                const active = selectedColor === swatch.name;
                return (
                  <button
                    key={swatch.name}
                    type="button"
                    onClick={() => setSelectedColor(swatch.name)}
                    className={`inline-flex items-center gap-2 border px-3 py-2 font-mono-hud text-xs cursor-pointer transition-colors ${
                      active
                        ? 'border-[#f4f4f4] bg-[#111316] text-[#f4f4f4]'
                        : 'border-[#242424] bg-[#0a0a0a] text-[#8a8f98] hover:text-[#f4f4f4]'
                    }`}
                  >
                    <span
                      className="h-3 w-3 border border-white/30 shrink-0"
                      style={{ backgroundColor: swatch.hex }}
                    />
                    <span>{swatch.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size Selector */}
          <div>
            <span className="block font-mono-hud text-[10px] tracking-[0.18em] text-[#8a8f98]">
              SIZE SPECIFICATION — <strong className="text-[#f4f4f4]">{selectedSize}</strong>
            </span>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {product.sizes.map((size) => {
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[52px] border px-3 py-2 font-mono-hud text-xs font-bold cursor-pointer transition-colors ${
                      active
                        ? 'border-[#e11d48] bg-[#e11d48] text-white'
                        : 'border-[#242424] bg-[#111316] text-[#9ca3af] hover:text-[#f4f4f4]'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Engineering Spec Table */}
          <div className="border border-[#242424] bg-[#111316] p-4 font-mono-hud text-xs space-y-2.5">
            <div className="flex justify-between gap-4 border-b border-[#242424] pb-2">
              <span className="text-[#8a8f98]">MATERIAL</span>
              <span className="text-right text-[#f4f4f4]">{product.specs.material}</span>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#242424] pb-2">
              <span className="text-[#8a8f98]">WEIGHT / GAUGE</span>
              <span className="text-right text-[#eab308]">{product.specs.weightOrThickness}</span>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#242424] pb-2">
              <span className="text-[#8a8f98]">HARDWARE</span>
              <span className="text-right text-[#f4f4f4]">{product.specs.hardware}</span>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#242424] pb-2">
              <span className="text-[#8a8f98]">STITCHING</span>
              <span className="text-right text-[#f4f4f4]">{product.specs.stitching}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#8a8f98]">CUTTING FLOOR</span>
              <span className="text-right text-[#f4f4f4]">{product.specs.origin}</span>
            </div>
          </div>

          {/* Primary Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                onAddToBag(product, selectedSize, selectedColor);
                onClose();
              }}
              className="inline-flex items-center justify-center gap-2 bg-[#e11d48] px-5 py-4 font-mono-hud text-xs font-bold tracking-[0.16em] text-white hover:bg-[#be123c] transition-colors cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>ADD TO BAG — {priceText}</span>
            </button>

            <button
              type="button"
              onClick={handleWhatsAppOrder}
              className="inline-flex items-center justify-center gap-2 border border-[#ccff00] bg-[#111316] px-5 py-4 font-mono-hud text-xs font-bold tracking-[0.14em] text-[#ccff00] hover:bg-[#ccff00] hover:text-[#0a0a0a] transition-colors cursor-pointer"
            >
              <MessageCircle className="h-4 w-4" />
              <span>1-CLICK WHATSAPP ORDER</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
