import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { Currency } from '../types/rawx';

interface HeaderProps {
  currency: Currency;
  onToggleCurrency: () => void;
  bagCount: number;
  onOpenBag: () => void;
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { label: 'D2C STOREFRONT', target: 'd2c-storefront' },
  { label: 'DUAL MODE', target: 'dual-mode' },
  { label: 'GALLERY & VIDEO', target: 'gallery-video' },
  { label: 'WHOLESALE TERMINAL', target: 'wholesale-terminal' },
  { label: 'QA PROTOCOL', target: 'qa-protocol' },
];

export function Header({
  currency,
  onToggleCurrency,
  bagCount,
  onOpenBag,
  onNavigate,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (target: string) => {
    setMobileOpen(false);
    onNavigate(target);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#242424] bg-[#0a0a0a]/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Brand + Primary Nav */}
        <div className="flex items-center gap-6 lg:gap-8">
          <button
            type="button"
            onClick={() => handleNavClick('hero-editorial')}
            className="font-anton text-2xl tracking-[0.14em] text-[#f4f4f4] transition-colors hover:text-[#e11d48] whitespace-nowrap shrink-0 cursor-pointer"
          >
            RAWx
          </button>

          <nav className="hidden xl:flex items-center gap-6" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.target}
                type="button"
                onClick={() => handleNavClick(item.target)}
                className="font-mono-hud text-[11px] tracking-[0.16em] text-[#9ca3af] hover:text-[#f4f4f4] border-b border-transparent hover:border-[#e11d48] py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Right: Currency, Lang, Bag */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleCurrency}
            className="border border-[#242424] bg-[#111316] px-3 py-1.5 font-mono-hud text-[11px] tracking-[0.12em] text-[#f4f4f4] hover:border-[#eab308] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            title="Switch currency between BDT and USD"
          >
            {currency === 'BDT' ? 'BDT ৳' : 'USD $'}
          </button>

          <span className="hidden sm:inline-flex items-center border border-[#242424] px-2.5 py-1.5 font-mono-hud text-[11px] tracking-[0.14em] text-[#8a8f98] whitespace-nowrap shrink-0">
            EN
          </span>

          <button
            type="button"
            onClick={onOpenBag}
            className="inline-flex items-center gap-2 bg-[#e11d48] px-3.5 py-1.5 font-mono-hud text-[11px] font-bold tracking-[0.14em] text-white hover:bg-[#be123c] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>BAG [{bagCount}]</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden inline-flex items-center justify-center border border-[#242424] bg-[#111316] p-2 text-[#f4f4f4] hover:border-[#f4f4f4] cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-[#242424] bg-[#0a0a0a] px-4 py-4">
          <div className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.target}
                type="button"
                onClick={() => handleNavClick(item.target)}
                className="w-full text-left border border-[#242424] bg-[#111316] px-4 py-3 font-mono-hud text-xs tracking-[0.16em] text-[#f4f4f4] hover:border-[#e11d48] cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
