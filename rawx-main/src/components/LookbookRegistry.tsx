import { useState } from 'react';
import { Grid2X2, Grid3X3, Heart, Play, Search } from 'lucide-react';
import { LookbookFrame, LookbookTab, Product } from '../types/rawx';

interface LookbookRegistryProps {
  frames: LookbookFrame[];
  products: Product[];
  pinnedFrameIds: string[];
  onTogglePin: (frameId: string) => void;
  onOpenProduct: (product: Product) => void;
}

const LOOKBOOK_TABS: LookbookTab[] = [
  'ALL',
  'RAWX CORE',
  'RAWX CORE II',
  'GK EDIT',
  'STREETWEAR 450 GSM',
  'LEATHER & HIDE',
  'VIDEO',
];

export function LookbookRegistry({
  frames,
  products,
  pinnedFrameIds,
  onTogglePin,
  onOpenProduct,
}: LookbookRegistryProps) {
  const [activeTab, setActiveTab] = useState<LookbookTab>('ALL');
  const [density, setDensity] = useState<'2-Col' | '4-Col'>('4-Col');
  const [query, setQuery] = useState('');

  const filtered = frames.filter((frame) => {
    const tabMatch = activeTab === 'ALL' || frame.collection === activeTab;
    if (!tabMatch) return false;

    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      frame.title.toLowerCase().includes(q) ||
      frame.code.toLowerCase().includes(q) ||
      frame.collection.toLowerCase().includes(q) ||
      frame.specsSummary.toLowerCase().includes(q)
    );
  });

  const handleOpenFrame = (linkedProductId: string) => {
    const product = products.find((p) => p.id === linkedProductId) || products[0];
    if (product) onOpenProduct(product);
  };

  return (
    <section className="border-b border-[#242424] bg-[#111316]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#242424] pb-6">
          <div>
            <p className="font-mono-hud text-[11px] tracking-[0.22em] text-[#e11d48]">
              HARNESS + RAWx MASTER ARCHIVE
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#f4f4f4]">
              MASTER LOOKBOOK & ARCHIVE REGISTRY
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono-hud text-xs tracking-[0.14em] text-[#eab308] tabular-nums">
              BOARD PINNED: {pinnedFrameIds.length}
            </span>
          </div>
        </div>

        {/* Filter Bar: Exact Tabs + Search + Grid Density Toggle */}
        <div className="mt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {LOOKBOOK_TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`border px-3.5 py-2 font-mono-hud text-[11px] tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'border-[#e11d48] bg-[#e11d48] text-white font-bold'
                      : 'border-[#242424] bg-[#0a0a0a] text-[#9ca3af] hover:text-[#f4f4f4]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#8a8f98]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search SKU or cut..."
                aria-label="Search lookbook registry"
                className="w-52 border border-[#242424] bg-[#0a0a0a] py-2 pl-9 pr-3 font-mono-hud text-xs text-[#f4f4f4] placeholder:text-[#6b7280] focus:border-[#e11d48] focus:outline-none"
              />
            </div>

            <div className="inline-flex border border-[#242424] bg-[#0a0a0a] p-0.5">
              <button
                type="button"
                onClick={() => setDensity('2-Col')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-mono-hud text-[11px] cursor-pointer whitespace-nowrap ${
                  density === '2-Col'
                    ? 'bg-[#f4f4f4] text-[#0a0a0a] font-bold'
                    : 'text-[#8a8f98] hover:text-[#f4f4f4]'
                }`}
              >
                <Grid2X2 className="h-3.5 w-3.5" />
                <span>2-Col</span>
              </button>
              <button
                type="button"
                onClick={() => setDensity('4-Col')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-mono-hud text-[11px] cursor-pointer whitespace-nowrap ${
                  density === '4-Col'
                    ? 'bg-[#f4f4f4] text-[#0a0a0a] font-bold'
                    : 'text-[#8a8f98] hover:text-[#f4f4f4]'
                }`}
              >
                <Grid3X3 className="h-3.5 w-3.5" />
                <span>4-Col</span>
              </button>
            </div>
          </div>
        </div>

        {/* Lookbook Grid */}
        {filtered.length === 0 ? (
          <div className="mt-8 border border-[#242424] bg-[#0a0a0a] p-10 text-center">
            <p className="font-mono-hud text-xs tracking-[0.16em] text-[#8a8f98]">
              NO ARCHIVE FRAMES MATCHING FILTER &ldquo;{query}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveTab('ALL');
                setQuery('');
              }}
              className="mt-4 border border-[#e11d48] px-4 py-2 font-mono-hud text-xs text-[#f4f4f4] hover:bg-[#e11d48] cursor-pointer"
            >
              RESET REGISTRY FILTERS
            </button>
          </div>
        ) : (
          <div
            className={`mt-8 grid gap-5 ${
              density === '2-Col'
                ? 'grid-cols-1 md:grid-cols-2'
                : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
            }`}
          >
            {filtered.map((frame) => {
              const isPinned = pinnedFrameIds.includes(frame.id);
              return (
                <article
                  key={frame.id}
                  className="group relative flex flex-col border border-[#242424] bg-[#0a0a0a] hover:border-[#f4f4f4] transition-colors"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#111316]">
                    <button
                      type="button"
                      onClick={() => handleOpenFrame(frame.linkedProductId)}
                      className="block h-full w-full cursor-pointer text-left"
                    >
                      <img
                        src={frame.image}
                        alt={frame.title}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </button>

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/85 via-transparent to-transparent" />

                    {/* Top Controls: Collection Code + Pin-to-Board Heart */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                      <span className="font-mono-hud text-[10px] tracking-[0.16em] text-[#eab308]">
                        {frame.code} · {frame.collection}
                      </span>
                      <button
                        type="button"
                        onClick={() => onTogglePin(frame.id)}
                        aria-label={isPinned ? 'Unpin frame from board' : 'Pin frame to board'}
                        className={`border p-2 transition-colors cursor-pointer ${
                          isPinned
                            ? 'border-[#e11d48] bg-[#e11d48] text-white'
                            : 'border-[#f4f4f4]/30 bg-[#0a0a0a]/80 text-[#f4f4f4] hover:border-[#e11d48]'
                        }`}
                      >
                        <Heart className={`h-3.5 w-3.5 ${isPinned ? 'fill-current' : ''}`} />
                      </button>
                    </div>

                    {frame.videoSrc && (
                      <button
                        type="button"
                        onClick={() => handleOpenFrame(frame.linkedProductId)}
                        className="absolute bottom-3 right-3 flex items-center gap-1.5 border border-[#f4f4f4]/40 bg-[#0a0a0a]/85 px-2.5 py-1 font-mono-hud text-[10px] text-[#f4f4f4] cursor-pointer"
                      >
                        <Play className="h-3 w-3 text-[#e11d48]" />
                        <span>MOTION</span>
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleOpenFrame(frame.linkedProductId)}
                    className="p-4 border-t border-[#242424] text-left cursor-pointer hover:bg-[#111316] transition-colors"
                  >
                    <span className="block font-semibold text-sm text-[#f4f4f4]">
                      {frame.title}
                    </span>
                    <span className="mt-1 block font-mono-hud text-[11px] text-[#8a8f98]">
                      {frame.specsSummary}
                    </span>
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
