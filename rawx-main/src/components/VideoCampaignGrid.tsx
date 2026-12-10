import { useRef, useState } from 'react';
import { Pause, Play, ShoppingBag, Volume2, VolumeX } from 'lucide-react';
import { Currency, Product, VideoCampaignItem } from '../types/rawx';
import { formatPrice } from '../utils/currency';

interface VideoCampaignGridProps {
  campaigns: VideoCampaignItem[];
  products: Product[];
  currency: Currency;
  onOpenProduct: (product: Product) => void;
}

interface ReelCardProps {
  campaign: VideoCampaignItem;
  products: Product[];
  currency: Currency;
  onOpenProduct: (product: Product) => void;
}

function VideoReelCard({
  campaign,
  products,
  currency,
  onOpenProduct,
}: ReelCardProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [streamFallback, setStreamFallback] = useState(false);

  const taggedProducts = campaign.taggedProductIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el || streamFallback) {
      setIsPlaying((prev) => !prev);
      return;
    }
    if (el.paused) {
      el.play().catch(() => setStreamFallback(true));
      setIsPlaying(true);
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    const nextMuted = !isMuted;
    if (el) {
      el.muted = nextMuted;
    }
    setIsMuted(nextMuted);
  };

  return (
    <article className="flex flex-col border border-[#242424] bg-[#111316]">
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#0a0a0a]">
        {!streamFallback ? (
          <video
            ref={videoRef}
            src={campaign.videoSrc}
            poster={campaign.poster}
            autoPlay
            loop
            muted={isMuted}
            playsInline
            preload="metadata"
            onError={() => setStreamFallback(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <img
            src={campaign.poster}
            alt={campaign.title}
            referrerPolicy="no-referrer"
            className={`h-full w-full object-cover transition-transform duration-[4000ms] ease-out ${
              isPlaying ? 'scale-110' : 'scale-100'
            }`}
          />
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/90 via-transparent to-[#0a0a0a]/45" />

        {/* Top Bar */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 font-mono-hud text-[10px] tracking-[0.14em]">
          <span className="text-[#eab308]">{campaign.code}</span>
          <span className="text-[#f4f4f4] tabular-nums">{campaign.duration}</span>
        </div>

        {/* Play / Mute Controls */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-xl font-bold uppercase text-[#f4f4f4]">
              {campaign.title}
            </h3>
            <p className="font-mono-hud text-[10px] tracking-[0.14em] text-[#9ca3af]">
              {campaign.location}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={togglePlay}
              className="border border-[#f4f4f4]/30 bg-[#0a0a0a]/85 p-2 text-[#f4f4f4] hover:border-[#e11d48] cursor-pointer"
              aria-label={isPlaying ? 'Pause video reel' : 'Play video reel'}
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            </button>
            <button
              type="button"
              onClick={toggleMute}
              className="border border-[#f4f4f4]/30 bg-[#0a0a0a]/85 p-2 text-[#f4f4f4] hover:border-[#eab308] cursor-pointer"
              aria-label={isMuted ? 'Unmute video reel' : 'Mute video reel'}
            >
              {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Clickable SHOP THIS LOOK product tags */}
      <div className="p-4 border-t border-[#242424] flex flex-col gap-2.5 bg-[#0a0a0a]">
        <span className="font-mono-hud text-[10px] tracking-[0.18em] text-[#e11d48]">
          SHOP THIS LOOK
        </span>
        {taggedProducts.map((product) => (
          <button
            key={product.id}
            type="button"
            onClick={() => onOpenProduct(product)}
            className="flex items-center justify-between gap-3 border border-[#242424] bg-[#111316] px-3 py-2 text-left hover:border-[#f4f4f4] transition-colors cursor-pointer"
          >
            <div className="min-w-0">
              <span className="block truncate text-xs font-semibold text-[#f4f4f4]">
                {product.name}
              </span>
              <span className="font-mono-hud text-[10px] text-[#8a8f98]">
                {product.sku}
              </span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="font-mono-hud text-xs font-bold text-[#eab308] tabular-nums">
                {formatPrice(product.priceBDT, product.priceUSD, currency)}
              </span>
              <ShoppingBag className="h-3.5 w-3.5 text-[#e11d48]" />
            </div>
          </button>
        ))}
      </div>
    </article>
  );
}

export function VideoCampaignGrid({
  campaigns,
  products,
  currency,
  onOpenProduct,
}: VideoCampaignGridProps) {
  return (
    <section id="gallery-video" className="border-b border-[#242424] bg-[#0a0a0a]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="border-b border-[#242424] pb-6">
          <p className="font-mono-hud text-[11px] tracking-[0.22em] text-[#e11d48]">
            HANDFILM MOTION ARCHIVE · xvideos-r2 STREAM
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#f4f4f4]">
            CAMPAIGN FW26 — CUT ON SITE, DHAKA
          </h2>

          {/* Exact 3-Column Editorial Header */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 border border-[#242424] bg-[#111316]">
            <div className="p-4 border-b md:border-b-0 md:border-r border-[#242424]">
              <span className="font-display text-2xl font-bold text-[#f4f4f4]">
                stretched.
              </span>
              <p className="mt-1 font-mono-hud text-[11px] text-[#8a8f98]">
                260 GSM & 295 GSM under dynamic studio load.
              </p>
            </div>
            <div className="p-4 border-b md:border-b-0 md:border-r border-[#242424]">
              <span className="font-display text-2xl font-bold text-[#eab308]">
                six.
              </span>
              <p className="mt-1 font-mono-hud text-[11px] text-[#8a8f98]">
                Six thread lockstitch channels per high-tension seam.
              </p>
            </div>
            <div className="p-4">
              <span className="font-display text-2xl font-bold text-[#f4f4f4]">
                photographs like it feels.
              </span>
              <p className="mt-1 font-mono-hud text-[11px] text-[#8a8f98]">
                Unretouched Dhaka floor capture by HANDFILM.
              </p>
            </div>
          </div>
        </div>

        {/* 3-Column Video Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          {campaigns.map((camp) => (
            <VideoReelCard
              key={camp.id}
              campaign={camp}
              products={products}
              currency={currency}
              onOpenProduct={onOpenProduct}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
