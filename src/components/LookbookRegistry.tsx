import { useMemo, useState } from 'react';
import { Grid2X2, Grid3X3, Heart, Play, Search, Shuffle } from 'lucide-react';
import { LookbookFrame, LookbookTab, Product } from '../types/rawx';
import { shuffleNonRepeating, useSeededCycle } from '../utils/mediaShuffle';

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
  const [paused, setPaused] = useState(false);
  const [revealedId, setRevealedId] = useState<string | null>(null);
  const [filterSalt, setFilterSalt] = useState(0);

  const { seed, triggerShuffle } = useSeededCycle(
    67213,
    9000,
    paused || revealedId !== null
  );

  const filtered = useMemo(() => {
    const base = frames.filter((frame) => {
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
    return shuffleNonRepeating(base, (f) => f.image, seed ^ (filterSalt * 2654435761));
  }, [frames, activeTab, query, seed, filterSalt]);

  const handleOpenFrame = (linkedProductId: string) => {
    const product = products.find((p) => p.id === linkedProductId) || products[0];
    if (product) onOpenProduct(product);
  };

  const handleCardImageClick = (frame: LookbookFrame) => {
    const isTouchViewport =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(hover: none)').matches;
    if (isTouchViewport && revealedId !== frame.id) {
      setRevealedId(frame.id);
      return;
    }
    handleOpenFrame(frame.linkedProductId);
  };

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="border-b border-[#242424] bg-[#111316]"
    >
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

          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono-hud text-xs tracking-[0.14em] text-[#eab308] tabular-nums">
              BOARD PINNED: {pinnedFrameIds.length}
            </span>
            <button
              type="button"
              onClick={() => {
                setRevealedId(null);
                setFilterSalt((prev) => prev + 1);
                triggerShuffle(71);
              }}
              className="inline-flex items-center gap-2 border border-[#242424] bg-[#0a0a0a] px-3.5 py-2 font-mono-hud text-[11px] tracking-[0.14em] text-[#eab308] hover:border-[#eab308] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Shuffle className="h-3.5 w-3.5" />
              <span>SHUFFLE FRAMES</span>
            </button>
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
                  onClick={() => {
                    setRevealedId(null);
                    setFilterSalt((prev) => prev + 1);
                    setActiveTab(tab);
                  }}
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
              const isRevealed = revealedId === frame.id;
              return (
                <article
                  key={frame.id}
                  className={`group relative flex flex-col border bg-[#0a0a0a] transition-colors ${
                    isRevealed
                      ? 'border-[#eab308]'
                      : 'border-[#242424] hover:border-[#f4f4f4]'
                  }`}
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#111316]">
                    <button
                      type="button"
                      onClick={() => handleCardImageClick(frame)}
                      className="block h-full w-full cursor-pointer text-left"
                      aria-label={`Inspect ${frame.title}`}
                    >
                      <img
                        src={frame.image}
                        alt={frame.title}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </button>

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/85 via-transparent to-transparent" />

                    {/* Top Controls */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      {frame.videoSrc ? (
                        <span className="inline-flex items-center gap-1 border border-[#f4f4f4]/30 bg-[#0a0a0a]/80 px-2 py-1 font-mono-hud text-[9px] text-[#f4f4f4]">
                          <Play className="h-2.5 w-2.5 text-[#e11d48]" />
                          MOTION
                        </span>
                      ) : (
                        <span className="font-mono-hud text-[10px] tracking-[0.14em] text-[#eab308]">
                          {frame.code}
                        </span>
                      )}

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            setRevealedId((prev) => (prev === frame.id ? null : frame.id))
                          }
                          className="sm:hidden border border-[#f4f4f4]/30 bg-[#0a0a0a]/85 px-2 py-1 font-mono-hud text-[9px] text-[#eab308] cursor-pointer"
                        >
                          {isRevealed ? 'CLOSE' : 'SPECS'}
                        </button>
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
                    </div>

                    {/* Smooth Hover / Tap Detail Overlay */}
                    <div
                      className={`absolute inset-x-0 bottom-0 z-10 border-t border-[#242424] bg-[#0a0a0a]/92 backdrop-blur-md p-4 transition-all duration-300 ${
                        isRevealed
                          ? 'translate-y-0 opacity-100 pointer-events-auto'
                          : 'translate-y-3 opacity-0 pointer-events-none group-hover:translate-y-0 group-hover:opacity-100 group-hover:pointer-events-auto group-focus-within:translate-y-0 group-focus-within:opacity-100 group-focus-within:pointer-events-auto'
                      }`}
                    >
                      <span className="block font-mono-hud text-[10px] tracking-[0.16em] text-[#eab308]">
                        {frame.code} · {frame.collection}
                      </span>
                      <span className="mt-1 block font-mono-hud text-[11px] text-[#d1d5db]">
                        {frame.specsSummary}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleOpenFrame(frame.linkedProductId)}
                        className="mt-3 w-full border border-[#f4f4f4]/40 bg-[#111316] px-3 py-1.5 font-mono-hud text-[10px] tracking-[0.14em] text-[#f4f4f4] hover:border-[#e11d48] hover:bg-[#e11d48] transition-colors cursor-pointer"
                      >
                        INSPECT SPEC
                      </button>
                    </div>
                  </div>

                  {/* Minimalist Title-First Hairline Base */}
                  <button
                    type="button"
                    onClick={() => handleOpenFrame(frame.linkedProductId)}
                    className="flex items-center justify-between gap-2 px-4 py-3.5 border-t border-[#242424] text-left cursor-pointer hover:bg-[#111316] transition-colors"
                  >
                    <span className="truncate font-display text-base font-bold uppercase tracking-wide text-[#f4f4f4]">
                      {frame.title}
                    </span>
                    <span className="font-mono-hud text-[10px] tracking-[0.12em] text-[#8a8f98] shrink-0">
                      {frame.collection}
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
