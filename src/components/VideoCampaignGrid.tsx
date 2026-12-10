import { useMemo, useRef, useState } from 'react';
import { Pause, Play, ShoppingBag, Shuffle, Volume2, VolumeX } from 'lucide-react';
import { Currency, Product, VideoCampaignItem } from '../types/rawx';
import { formatPrice } from '../utils/currency';
import { shuffleNonRepeating, useSeededCycle } from '../utils/mediaShuffle';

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
  revealed: boolean;
  onToggleReveal: () => void;
  onOpenProduct: (product: Product) => void;
}

function VideoReelCard({
  campaign,
  products,
  currency,
  revealed,
  onToggleReveal,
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
    <article
      className={`group flex flex-col border bg-[#111316] transition-colors ${
        revealed ? 'border-[#e11d48]' : 'border-[#242424] hover:border-[#f4f4f4]'
      }`}
    >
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
          <div className="flex items-center gap-2">
            <span className="text-[#f4f4f4] tabular-nums">{campaign.duration}</span>
            <button
              type="button"
              onClick={onToggleReveal}
              className="border border-[#f4f4f4]/30 bg-[#0a0a0a]/85 px-2 py-0.5 text-[9px] text-[#f4f4f4] hover:border-[#e11d48] cursor-pointer"
            >
              {revealed ? 'CLOSE' : 'LOOKS'}
            </button>
          </div>
        </div>

        {/* Play / Mute Controls */}
        <div className="absolute bottom-3 right-3 z-20 flex items-center gap-2">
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

        {/* Hover / Tap Reveal SHOP THIS LOOK Overlay */}
        <div
          className={`absolute inset-x-0 bottom-0 z-10 border-t border-[#242424] bg-[#0a0a0a]/92 backdrop-blur-md p-4 transition-all duration-300 ${
            revealed
              ? 'translate-y-0 opacity-100 pointer-events-auto'
              : 'translate-y-3 opacity-0 pointer-events-none group-hover:translate-y-0 group-hover:opacity-100 group-hover:pointer-events-auto group-focus-within:translate-y-0 group-focus-within:opacity-100 group-focus-within:pointer-events-auto'
          }`}
        >
          <span className="block font-mono-hud text-[10px] tracking-[0.18em] text-[#e11d48] mb-2">
            SHOP THIS LOOK · {campaign.location}
          </span>
          <div className="flex flex-col gap-2 pr-16">
            {taggedProducts.map((product) => (
              <button
                key={product.id}
                type="button"
                onClick={() => onOpenProduct(product)}
                className="flex items-center justify-between gap-2 border border-[#242424] bg-[#111316] px-2.5 py-1.5 text-left hover:border-[#f4f4f4] transition-colors cursor-pointer"
              >
                <span className="truncate text-xs font-semibold text-[#f4f4f4]">
                  {product.name}
                </span>
                <span className="inline-flex items-center gap-1.5 shrink-0 font-mono-hud text-[11px] font-bold text-[#eab308] tabular-nums">
                  {formatPrice(product.priceBDT, product.priceUSD, currency)}
                  <ShoppingBag className="h-3 w-3 text-[#e11d48]" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Minimalist Title-First Hairline Base */}
      <div className="flex items-center justify-between gap-3 px-4 py-3.5 border-t border-[#242424] bg-[#0a0a0a]">
        <h3 className="truncate font-display text-lg font-bold uppercase tracking-wide text-[#f4f4f4]">
          {campaign.title}
        </h3>
        <span className="font-mono-hud text-[10px] tracking-[0.14em] text-[#8a8f98] shrink-0">
          {taggedProducts.length} SKUS
        </span>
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
  const [paused, setPaused] = useState(false);
  const [revealedId, setRevealedId] = useState<string | null>(null);
  const { seed, triggerShuffle } = useSeededCycle(
    55609,
    0,
    paused || revealedId !== null
  );

  const orderedCampaigns = useMemo(
    () => shuffleNonRepeating(campaigns, (c) => c.poster, seed),
    [campaigns, seed]
  );

  return (
    <section
      id="gallery-video"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="border-b border-[#242424] bg-[#0a0a0a]"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#242424] pb-6">
          <div>
            <p className="font-mono-hud text-[11px] tracking-[0.22em] text-[#e11d48]">
              HANDFILM MOTION ARCHIVE
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#f4f4f4]">
              CAMPAIGN FW26 — CUT ON SITE, DHAKA
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              setRevealedId(null);
              triggerShuffle(53);
            }}
            className="inline-flex items-center gap-2 self-start md:self-auto border border-[#242424] bg-[#111316] px-4 py-2 font-mono-hud text-[11px] tracking-[0.16em] text-[#eab308] hover:border-[#eab308] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Shuffle className="h-3.5 w-3.5" />
            <span>NEXT CUT</span>
          </button>
        </div>

        {/* Minimal 3-Column Spec Bar */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 border border-[#242424] bg-[#111316]">
          <div className="p-4 border-b md:border-b-0 md:border-r border-[#242424]">
            <span className="font-display text-xl font-bold text-[#f4f4f4]">
              stretched.
            </span>
          </div>
          <div className="p-4 border-b md:border-b-0 md:border-r border-[#242424]">
            <span className="font-display text-xl font-bold text-[#eab308]">
              six-thread lockstitch.
            </span>
          </div>
          <div className="p-4">
            <span className="font-display text-xl font-bold text-[#f4f4f4]">
              photographs like it feels.
            </span>
          </div>
        </div>

        {/* 3-Column Video Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          {orderedCampaigns.map((camp) => (
            <VideoReelCard
              key={camp.id}
              campaign={camp}
              products={products}
              currency={currency}
              revealed={revealedId === camp.id}
              onToggleReveal={() =>
                setRevealedId((prev) => (prev === camp.id ? null : camp.id))
              }
              onOpenProduct={onOpenProduct}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
