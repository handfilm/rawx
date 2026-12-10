interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#0a0a0a] border-t border-[#242424]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <span className="font-anton text-2xl tracking-[0.15em] text-[#f4f4f4]">
            RAWx
          </span>
          <p className="mt-1 font-mono-hud text-[11px] tracking-[0.14em] text-[#8a8f98]">
            ZERO-DEVIATION APPAREL · MANUFACTURED BY HANDS & HEAD · DHAKA, BD
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 font-mono-hud text-[11px] tracking-[0.14em] text-[#8a8f98]">
          <button
            type="button"
            onClick={() => onNavigate('d2c-storefront')}
            className="hover:text-[#f4f4f4] cursor-pointer"
          >
            D2C STOREFRONT
          </button>
          <button
            type="button"
            onClick={() => onNavigate('dual-mode')}
            className="hover:text-[#f4f4f4] cursor-pointer"
          >
            DUAL MODE
          </button>
          <button
            type="button"
            onClick={() => onNavigate('gallery-video')}
            className="hover:text-[#f4f4f4] cursor-pointer"
          >
            HANDFILM
          </button>
          <button
            type="button"
            onClick={() => onNavigate('wholesale-terminal')}
            className="hover:text-[#f4f4f4] cursor-pointer"
          >
            WHOLESALE
          </button>
          <button
            type="button"
            onClick={() => onNavigate('qa-protocol')}
            className="hover:text-[#f4f4f4] cursor-pointer"
          >
            QA PROTOCOL
          </button>
        </div>

        <div className="font-mono-hud text-[11px] tracking-[0.14em] text-[#6b7280]">
          © 2026 RAWx · rawx.handsandhead.com
        </div>
      </div>
    </footer>
  );
}
