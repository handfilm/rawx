import { useEffect, useRef, useState } from 'react';
import { ChevronDown, ExternalLink, Menu, ShoppingBag, X } from 'lucide-react';
import { Currency } from '../types/rawx';

export type DropdownKey = 'wings' | 'apps' | 'architect';

export interface DropdownMenuItem {
  label: string;
  href: string;
  tag: string;
  external?: boolean;
}

export interface HeaderProps {
  currency: Currency;
  onToggleCurrency: () => void;
  bagCount: number;
  onOpenBag: () => void;
  onNavigate: (sectionId: string) => void;
  onOpenPrototype?: () => void;
}

export const NAV_ITEMS = [
  { label: 'D2C STOREFRONT', target: 'd2c-storefront' },
  { label: 'RAWx HARNESS', target: 'rawx-harness' },
  { label: 'DUAL MODE', target: 'dual-mode' },
  { label: 'GALLERY & VIDEO', target: 'gallery-video' },
  { label: 'WHOLESALE TERMINAL', target: 'wholesale-terminal' },
  { label: 'QA PROTOCOL', target: 'qa-protocol' },
];

export const ATELIER_WINGS_ITEMS: DropdownMenuItem[] = [
  { label: '01 // SHAPEWEAR & LINGERIE', href: '/rawx-lingerie-main/', tag: '1,778' },
  { label: '02 // D2C STOREFRONT HUB', href: '/hub-main/', tag: 'LIVE' },
  { label: '03 // B2B SPEC ENGINE', href: '/hub-main/index-b2b.html', tag: '766' },
  { label: '04 // DUAL MODE (SERIOUS/CANDY)', href: '/hub-main/rawx-catalogue-dual-mode.html', tag: 'DROP' },
  { label: '05 // RAWx MOTION LAB', href: '/rawx-motion-lab/', tag: 'VIDEO' },
  { label: '06 // FULL-GRAIN JACKETS', href: '/jacket-main/', tag: 'HIDE' },
  { label: '07 // LEATHER & CUFFS', href: '/leather-main/', tag: 'CRAFT' },
  { label: '08 // HARNESS SYSTEMS', href: '/harness-main/', tag: 'STEEL' },
];

export const ECOSYSTEM_APPS_ITEMS: DropdownMenuItem[] = [
  { label: 'STORYBOARD ENGINE', href: 'https://storyboard.handsandhead.com', tag: 'AI CINEMA', external: true },
  { label: 'NEXOS COMMAND COCKPIT', href: 'https://admin.handsandhead.com', tag: 'OS', external: true },
  { label: 'B2B EXPORT PORTAL', href: 'https://b2b.handsandhead.com', tag: '2,400+', external: true },
  { label: 'GAPCUT BRUTALIST NLE', href: 'https://gapcut.handsandhead.com', tag: 'EDIT', external: true },
  { label: 'GAPSHOT MEDIA VAULT', href: 'https://gapshot.handsandhead.com', tag: 'R2', external: true },
  { label: 'HUMAN RESOURCE EXPORT', href: 'https://hr.handsandhead.com', tag: 'JP/BD', external: true },
];

export const ARCHITECT_ITEMS: DropdownMenuItem[] = [
  { label: 'RAKIB HIMON MONOGRAPH', href: '/me-main/', tag: 'FOUNDER' },
  { label: 'HANDS & HEAD (EST. 2006)', href: '/hub-main/index-about.html', tag: 'DHAKA' },
  { label: '72H PROTOTYPE PROTOCOL', href: '/hub-main/index-about.html#protocol', tag: 'MOQ 120' },
  { label: 'JOURNAL & MANIFESTO', href: '/articles-main/', tag: 'EDITORIAL' },
];

export function Header({
  currency,
  onToggleCurrency,
  bagCount,
  onOpenBag,
  onNavigate,
  onOpenPrototype,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<DropdownKey | null>(null);
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleToggleMenu = (key: DropdownKey) => {
    setOpenMenu((prev) => (prev === key ? null : key));
  };

  const handleNavClick = (target: string) => {
    setMobileOpen(false);
    setOpenMenu(null);
    onNavigate(target);
  };

  const handlePrototypeClick = () => {
    setMobileOpen(false);
    setOpenMenu(null);
    if (onOpenPrototype) {
      onOpenPrototype();
    } else {
      onNavigate('wholesale-terminal');
    }
  };

  const renderDropdownPanel = (
    items: DropdownMenuItem[],
    sectionLabel?: string,
    sectionTargets?: typeof NAV_ITEMS
  ) => (
    <div
      role="menu"
      className="fixed inset-x-3 top-[108px] sm:inset-x-auto sm:absolute sm:left-0 sm:top-[calc(100%+10px)] z-50 sm:min-w-[295px] max-h-[72vh] overflow-y-auto border border-[#eab308]/35 bg-[#0a0a0e]/98 p-1.5 shadow-[0_24px_52px_rgba(0,0,0,0.92)] backdrop-blur-xl"
    >
      <div className="flex flex-col gap-0.5">
        {items.map((item) => (
          <a
            key={item.href}
            href={item.href}
            role="menuitem"
            target={item.external ? '_blank' : undefined}
            rel={item.external ? 'noopener noreferrer' : undefined}
            onClick={() => setOpenMenu(null)}
            className="flex items-center justify-between gap-3 px-3 py-2.5 font-mono-hud text-[10.5px] tracking-[0.11em] uppercase text-[#d1d5db] hover:bg-[#e11d48]/20 hover:text-white transition-colors"
          >
            <span className="inline-flex items-center gap-1.5">
              <span>{item.label}</span>
              {item.external && <ExternalLink className="h-3 w-3 opacity-70" />}
            </span>
            <span className="text-[9px] text-[#eab308] shrink-0">{item.tag}</span>
          </a>
        ))}
      </div>

      {sectionLabel && sectionTargets && sectionTargets.length > 0 && (
        <div className="mt-1.5 border-t border-[#242424] pt-1.5">
          <div className="px-3 py-1 font-mono-hud text-[9px] tracking-[0.18em] text-[#6b7280] uppercase">
            {sectionLabel}
          </div>
          <div className="flex flex-col gap-0.5">
            {sectionTargets.map((section) => (
              <button
                key={section.target}
                type="button"
                role="menuitem"
                onClick={() => handleNavClick(section.target)}
                className="w-full text-left px-3 py-2 font-mono-hud text-[10px] tracking-[0.12em] uppercase text-[#9ca3af] hover:bg-[#15181c] hover:text-[#f4f4f4] transition-colors cursor-pointer"
              >
                {section.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-[#242424] bg-[#0a0a0a]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] flex-wrap lg:flex-nowrap items-center justify-between gap-x-3 gap-y-2 px-3 sm:px-6 lg:px-8 py-2 lg:py-0 lg:h-14">
        {/* Left: Brand */}
        <div className="order-1 flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('hero-editorial')}
            className="font-anton text-2xl tracking-[0.14em] text-[#f4f4f4] transition-colors hover:text-[#e11d48] whitespace-nowrap shrink-0 cursor-pointer"
          >
            RAWx
          </button>
        </div>

        {/* Center: 3-Dropdown Master Topbar (Always visible on desktop and mobile) */}
        <nav
          ref={navRef}
          className="order-3 lg:order-2 w-full lg:w-auto flex flex-wrap items-center justify-center gap-1.5 sm:gap-2.5 border-t border-[#1b1d21] pt-2 lg:border-t-0 lg:pt-0"
          aria-label="Primary navigation"
        >
          {/* Dropdown 1: ATELIER WINGS */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={openMenu === 'wings'}
              aria-haspopup="true"
              onClick={() => handleToggleMenu('wings')}
              className={`inline-flex h-8 lg:h-8.5 items-center gap-1.5 sm:gap-2 border px-2 sm:px-3 font-mono-hud text-[9.5px] sm:text-[10px] font-bold tracking-[0.1em] sm:tracking-[0.14em] uppercase whitespace-nowrap transition-colors cursor-pointer ${
                openMenu === 'wings'
                  ? 'border-[#eab308] bg-[#1a1a22] text-white'
                  : 'border-[#242424] bg-[#111316] text-[#f4f4f5] hover:border-[#eab308]'
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#e11d48]" aria-hidden="true" />
              <span>ATELIER WINGS</span>
              <ChevronDown
                className={`h-3 w-3 transition-transform ${openMenu === 'wings' ? 'rotate-180' : ''}`}
              />
            </button>
            {openMenu === 'wings' &&
              renderDropdownPanel(ATELIER_WINGS_ITEMS, 'PAGE SECTIONS', NAV_ITEMS)}
          </div>

          {/* Dropdown 2: ECOSYSTEM APPS */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={openMenu === 'apps'}
              aria-haspopup="true"
              onClick={() => handleToggleMenu('apps')}
              className={`inline-flex h-8 lg:h-8.5 items-center gap-1.5 sm:gap-2 border px-2 sm:px-3 font-mono-hud text-[9.5px] sm:text-[10px] font-bold tracking-[0.1em] sm:tracking-[0.14em] uppercase whitespace-nowrap transition-colors cursor-pointer ${
                openMenu === 'apps'
                  ? 'border-[#eab308] bg-[#1a1a22] text-white'
                  : 'border-[#242424] bg-[#111316] text-[#f4f4f5] hover:border-[#eab308]'
              }`}
            >
              <span>ECOSYSTEM APPS</span>
              <ChevronDown
                className={`h-3 w-3 transition-transform ${openMenu === 'apps' ? 'rotate-180' : ''}`}
              />
            </button>
            {openMenu === 'apps' && renderDropdownPanel(ECOSYSTEM_APPS_ITEMS)}
          </div>

          {/* Dropdown 3: ARCHITECT */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={openMenu === 'architect'}
              aria-haspopup="true"
              onClick={() => handleToggleMenu('architect')}
              className={`inline-flex h-8 lg:h-8.5 items-center gap-1.5 sm:gap-2 border px-2 sm:px-3 font-mono-hud text-[9.5px] sm:text-[10px] font-bold tracking-[0.1em] sm:tracking-[0.14em] uppercase whitespace-nowrap transition-colors cursor-pointer ${
                openMenu === 'architect'
                  ? 'border-[#eab308] bg-[#1a1a22] text-white'
                  : 'border-[#242424] bg-[#111316] text-[#f4f4f5] hover:border-[#eab308]'
              }`}
            >
              <span>ARCHITECT</span>
              <ChevronDown
                className={`h-3 w-3 transition-transform ${openMenu === 'architect' ? 'rotate-180' : ''}`}
              />
            </button>
            {openMenu === 'architect' &&
              renderDropdownPanel(ARCHITECT_ITEMS, 'MASTER ARCHIVE SECTIONS', [
                NAV_ITEMS[1],
                NAV_ITEMS[4],
                NAV_ITEMS[5],
              ])}
          </div>
        </nav>

        {/* Right: Currency, Bag, 72H Prototype, Mobile Sections Toggle */}
        <div className="order-2 lg:order-3 flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleCurrency}
            className="hidden sm:inline-flex border border-[#242424] bg-[#111316] px-2.5 py-1.5 font-mono-hud text-[10px] tracking-[0.12em] text-[#f4f4f4] hover:border-[#eab308] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            title="Switch currency between BDT and USD"
          >
            {currency === 'BDT' ? 'BDT ৳' : 'USD $'}
          </button>

          <button
            type="button"
            onClick={onOpenBag}
            className="inline-flex items-center gap-1.5 border border-[#242424] bg-[#111316] px-2 sm:px-2.5 py-1.5 font-mono-hud text-[10px] font-bold tracking-[0.1em] sm:tracking-[0.12em] text-[#f4f4f4] hover:border-[#f4f4f4] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="h-3.5 w-3.5 text-[#eab308]" />
            <span>BAG [{bagCount}]</span>
          </button>

          <button
            type="button"
            onClick={handlePrototypeClick}
            className="inline-flex items-center border border-[#e11d48] bg-[#e11d48]/15 px-2.5 sm:px-3 py-1.5 font-mono-hud text-[9.5px] sm:text-[10px] font-bold tracking-[0.11em] sm:tracking-[0.14em] text-white hover:bg-[#e11d48] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            72H PROTOTYPE
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center border border-[#242424] bg-[#111316] p-1.5 sm:p-2 text-[#f4f4f4] hover:border-[#f4f4f4] cursor-pointer"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden max-h-[80vh] overflow-y-auto border-t border-[#242424] bg-[#0a0a0a] px-4 py-4">
          <div className="flex flex-col gap-5">
            <div>
              <p className="mb-2 font-mono-hud text-[10px] tracking-[0.18em] text-[#eab308]">
                ATELIER WINGS
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {ATELIER_WINGS_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between border border-[#242424] bg-[#111316] px-3 py-2.5 font-mono-hud text-[11px] tracking-[0.12em] text-[#f4f4f4] hover:border-[#e11d48]"
                  >
                    <span>{item.label}</span>
                    <span className="text-[9px] text-[#eab308]">{item.tag}</span>
                  </a>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 font-mono-hud text-[10px] tracking-[0.18em] text-[#eab308]">
                ECOSYSTEM APPS
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {ECOSYSTEM_APPS_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between border border-[#242424] bg-[#111316] px-3 py-2.5 font-mono-hud text-[11px] tracking-[0.12em] text-[#f4f4f4] hover:border-[#e11d48]"
                  >
                    <span>{item.label} ↗</span>
                    <span className="text-[9px] text-[#eab308]">{item.tag}</span>
                  </a>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 font-mono-hud text-[10px] tracking-[0.18em] text-[#eab308]">
                ARCHITECT &amp; SECTIONS
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {ARCHITECT_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between border border-[#242424] bg-[#111316] px-3 py-2.5 font-mono-hud text-[11px] tracking-[0.12em] text-[#f4f4f4] hover:border-[#e11d48]"
                  >
                    <span>{item.label}</span>
                    <span className="text-[9px] text-[#eab308]">{item.tag}</span>
                  </a>
                ))}
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.target}
                    type="button"
                    onClick={() => handleNavClick(item.target)}
                    className="w-full text-left border border-[#242424] bg-[#111316] px-3 py-2.5 font-mono-hud text-[11px] tracking-[0.12em] text-[#f4f4f4] hover:border-[#e11d48] cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
