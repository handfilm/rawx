const MENU_VIDS = ["/rawx-lingerie-main/assets/videos/ash (1).mp4","/rawx-lingerie-main/assets/videos/ash (10).mp4","/rawx-lingerie-main/assets/videos/ash (11).mp4","/rawx-lingerie-main/assets/videos/ash (12).mp4","/rawx-lingerie-main/assets/videos/ash (2).mp4","/rawx-lingerie-main/assets/videos/ash (3).mp4","/rawx-lingerie-main/assets/videos/ash (4).mp4","/rawx-lingerie-main/assets/videos/ash (5).mp4","/rawx-lingerie-main/assets/videos/ash (6).mp4","/rawx-lingerie-main/assets/videos/ash (7).mp4","/rawx-lingerie-main/assets/videos/ash (8).mp4","/rawx-lingerie-main/assets/videos/ash (9).mp4","/rawx-lingerie-main/assets/videos/generated_video (28).mp4","/rawx-lingerie-main/assets/videos/ileana (1).mp4","/rawx-lingerie-main/assets/videos/ileana (2).mp4","/rawx-lingerie-main/assets/videos/ileana (3).mp4","/rawx-lingerie-main/assets/videos/ileana (4).mp4","/rawx-lingerie-main/assets/videos/kareena-k (1).mp4","/rawx-lingerie-main/assets/videos/kareena-k (10).mp4","/rawx-lingerie-main/assets/videos/kareena-k (11).mp4","/rawx-lingerie-main/assets/videos/kareena-k (12).mp4","/rawx-lingerie-main/assets/videos/kareena-k (13).mp4","/rawx-lingerie-main/assets/videos/kareena-k (14).mp4","/rawx-lingerie-main/assets/videos/kareena-k (15).mp4"];
const MENU_IMGS = ["/hub-main/assets/images/activewear (1).png","/hub-main/assets/images/activewear (10).png","/hub-main/assets/images/activewear (11).png","/hub-main/assets/images/activewear (12).png","/hub-main/assets/images/activewear (13).png","/hub-main/assets/images/activewear (14).png","/hub-main/assets/images/activewear (15).png","/hub-main/assets/images/activewear (16).png","/hub-main/assets/images/activewear (17).png","/hub-main/assets/images/activewear (18).png","/hub-main/assets/images/activewear (19).png","/hub-main/assets/images/activewear (2).png","/hub-main/assets/images/activewear (20).png","/hub-main/assets/images/activewear (21).png","/hub-main/assets/images/activewear (22).png","/hub-main/assets/images/activewear (23).png","/hub-main/assets/images/activewear (24).png","/hub-main/assets/images/activewear (25).png","/hub-main/assets/images/activewear (26).png","/hub-main/assets/images/activewear (27).png","/hub-main/assets/images/activewear (3).png","/hub-main/assets/images/activewear (4).png","/hub-main/assets/images/activewear (5).png","/hub-main/assets/images/activewear (6).png","/hub-main/assets/images/activewear (7).png","/hub-main/assets/images/activewear (8).png","/hub-main/assets/images/activewear (9).png","/hub-main/assets/jute/jute-doormat-geometric.jpeg","/hub-main/assets/jute/jute-fiber-tensile-test.jpeg","/hub-main/assets/jute/jute-home-bundle-family.jpeg","/hub-main/assets/jute/jute-matting-rolls-factory.jpeg","/hub-main/assets/jute/jute-rug-rollout-warehouse.jpeg"];
(function() {
  function cleanUTF8(root) {
    const walker = document.createTreeWalker(root || document.body, NodeFilter.SHOW_TEXT, null, false);
    let node;
    while ((node = walker.nextNode())) {
      if (node.nodeValue && (node.nodeValue.includes('Â') || node.nodeValue.includes('â'))) {
        node.nodeValue = node.nodeValue
          .replace(/Â·/g, '·').replace(/Â°/g, '°')
          .replace(/â€”/g, '—').replace(/â€“/g, '–')
          .replace(/â†’/g, '→').replace(/â–¼/g, '▼').replace(/â–¶/g, '▶')
          .replace(/Â/g, '');
      }
    }
  }

  const css = document.createElement('style');
  css.textContent = `
    * { cursor: auto !important; box-sizing: border-box; }
    a, button { cursor: pointer !important; }

    body > header:not(#rx-master-header), .site-header:not(#rx-master-header) {
      display: none !important;
    }

    /* Master Fixed Top Bar */
    #rx-master-header {
      position: fixed; top: 0; left: 0; right: 0; z-index: 99999;
      display: flex; align-items: center; justify-content: space-between; gap: 12px;
      padding: 12px 28px;
      background: rgba(6, 6, 8, 0.94);
      backdrop-filter: blur(20px);
      border-bottom: 1px solid rgba(255, 255, 255, 0.12);
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    }
    .rx-h-left, .rx-h-center, .rx-h-right { display: flex; align-items: center; gap: 10px; }
    .rx-logo {
      display: inline-flex; align-items: center; gap: 8px;
      font-weight: 900; font-size: 17px; letter-spacing: 0.2em; color: #fff; text-decoration: none;
    }
    .rx-logo span { color: #e11d48; }
    .rx-nav-link {
      padding: 8px 12px; font-size: 10px; letter-spacing: 0.14em; text-transform: uppercase;
      color: #d1d5db; text-decoration: none; border: 1px solid transparent;
      transition: all 0.2s ease; white-space: nowrap;
    }
    .rx-nav-link:hover { color: #fff; border-color: rgba(230, 199, 156, 0.45); background: rgba(255, 255, 255, 0.05); }
    .rx-nav-link.highlight { color: #e6c79c; border-color: rgba(230, 199, 156, 0.35); }
    .rx-top-btn {
      padding: 9px 15px; font-size: 10px; font-weight: 700; letter-spacing: 0.14em;
      text-transform: uppercase; border: 1px solid rgba(255, 255, 255, 0.22);
      background: #121217; color: #fff; transition: all 0.2s ease; white-space: nowrap;
    }
    .rx-top-btn:hover { border-color: #e6c79c; background: #1c1c24; }
    .rx-top-btn.crimson { border-color: #e11d48; background: rgba(225, 29, 72, 0.16); color: #fff; }
    .rx-top-btn.crimson:hover { background: #e11d48; }
    @media (max-width: 1024px) { .rx-h-center { display: none; } #rx-master-header { padding: 12px 16px; } }

    /* Hero Wing Cards Fix */
    main, section:first-of-type { padding-top: 64px; }
    [class*="wing-grid"], [class*="hero-cards"] {
      display: grid !important; grid-template-columns: repeat(2, minmax(180px, 220px)) !important;
      gap: 10px !important; z-index: 30 !important;
    }
    [class*="wing-grid"] > *, [class*="hero-cards"] > * {
      min-height: 112px !important; max-height: 132px !important; padding: 12px !important;
      overflow: hidden !important; background: rgba(10, 10, 14, 0.9) !important;
      border: 1px solid rgba(255, 255, 255, 0.18) !important;
      transition: transform 0.3s ease, border-color 0.3s ease !important;
    }
    [class*="wing-grid"] > *:hover, [class*="hero-cards"] > *:hover {
      transform: translateY(-4px) !important; border-color: #e11d48 !important;
    }

    /* =========================================================================
       MASSIVE SPLIT-SCREEN VISUAL PORTAL (LEFT WING MATRIX + RIGHT LIVE STAGE)
       ========================================================================= */
    #rx-curtain-menu {
      position: fixed; inset: 0; z-index: 100000;
      background: radial-gradient(circle at 75% 35%, #180c11 0%, #050507 70%);
      backdrop-filter: blur(26px);
      display: none; flex-direction: column;
      padding: 20px 28px 24px; overflow-y: auto;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    }
    #rx-curtain-menu.open { display: flex; animation: rxFadeIn 0.28s cubic-bezier(0.16, 1, 0.3, 1); }
    @keyframes rxFadeIn { from { opacity: 0; transform: scale(0.985); } to { opacity: 1; transform: scale(1); } }

    .rx-portal-split {
      display: grid;
      grid-template-columns: 1.55fr 1fr;
      gap: 24px;
      flex: 1;
      margin: 18px 0;
      min-height: 0;
    }
    @media (max-width: 960px) {
      .rx-portal-split { grid-template-columns: 1fr; }
      .rx-stage-right { min-height: 380px; }
    }

    /* Left 3x3 Visual Media Cards */
    .rx-menu-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
      gap: 14px;
      align-content: start;
    }
    .rx-menu-card {
      position: relative;
      height: 185px;
      background: #0e0e13;
      border: 1px solid rgba(255, 255, 255, 0.14);
      text-decoration: none;
      color: #f4f4f5;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      padding: 16px;
      transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s, box-shadow 0.35s;
    }
    .rx-menu-card img, .rx-menu-card video {
      position: absolute; inset: 0; width: 100%; height: 100%;
      object-fit: cover; object-position: 50% 25%;
      filter: brightness(0.55) contrast(1.08);
      transition: transform 0.65s cubic-bezier(0.16, 1, 0.3, 1), filter 0.35s, opacity 0.35s;
      z-index: 0;
    }
    .rx-menu-card video { opacity: 0; }
    .rx-menu-card:hover video { opacity: 1; transform: scale(1.08); filter: brightness(0.75); }
    .rx-menu-card:hover img { transform: scale(1.08); filter: brightness(0.72); }
    .rx-menu-card::after {
      content: ""; position: absolute; inset: 0; z-index: 1;
      background: linear-gradient(to top, rgba(5,5,7,0.94) 10%, rgba(5,5,7,0.25) 65%, rgba(5,5,7,0.5) 100%);
    }
    .rx-menu-card > div { position: relative; z-index: 2; }
    .rx-menu-card:hover, .rx-menu-card.is-active {
      transform: translateY(-4px) scale(1.02);
      border-color: #e11d48;
      box-shadow: 0 18px 36px rgba(0, 0, 0, 0.85), 0 0 24px rgba(225, 29, 72, 0.35);
    }

    /* Right Side Massive Live Cinema Preview Stage */
    .rx-stage-right {
      position: sticky; top: 0;
      background: #0a0a0e;
      border: 1px solid rgba(230, 199, 156, 0.3);
      overflow: hidden;
      display: flex; flex-direction: column; justify-content: flex-end;
      padding: 28px;
      min-height: 520px;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.9);
    }
    .rx-stage-right video, .rx-stage-right img {
      position: absolute; inset: 0; width: 100%; height: 100%;
      object-fit: cover; object-position: 50% 25%;
      filter: brightness(0.68) contrast(1.1);
      transition: opacity 0.45s ease, transform 6s ease-out;
      z-index: 0;
    }
    .rx-stage-right::after {
      content: ""; position: absolute; inset: 0; z-index: 1;
      background: linear-gradient(to top, #060608 12%, rgba(6,6,8,0.25) 55%, rgba(6,6,8,0.65) 100%);
    }
    .rx-stage-content { position: relative; z-index: 2; }

    /* 72H Prototype Drawer */
    #rx-proto-drawer {
      position: fixed; inset: 0; z-index: 100010;
      background: rgba(0,0,0,0.84); backdrop-filter: blur(12px);
      display: none; justify-content: flex-end;
    }
    #rx-proto-drawer.open { display: flex; }
    .rx-drawer-panel {
      width: 100%; max-width: 440px; height: 100%; background: #0c0c10;
      border-left: 1px solid rgba(225,29,72,0.5); padding: 28px 24px;
      display: flex; flex-direction: column; justify-content: space-between; overflow-y: auto;
      color: #f4f4f5; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    }
    .rx-input {
      width: 100%; padding: 12px 14px; background: #14141a;
      border: 1px solid rgba(255,255,255,0.2); color: #fff; font-size: 13px;
      margin-top: 6px; margin-bottom: 14px;
    }
        /* =========================================================================
       FLUID 100DVH AUTO-FIT SCALING (WORKS AT 100% ZOOM ON ANY SCREEN SIZE)
       ========================================================================= */
    #rx-curtain-menu {
      height: 100dvh !important;
      max-height: 100dvh !important;
      padding: clamp(12px, 1.8vh, 22px) clamp(16px, 2.2vw, 32px) !important;
      justify-content: space-between !important;
      overflow: hidden !important;
    }
    .rx-portal-split {
      display: grid !important;
      grid-template-columns: minmax(0, 1.55fr) minmax(320px, 1fr) !important;
      gap: clamp(12px, 1.6vw, 22px) !important;
      flex: 1 1 auto !important;
      min-height: 0 !important;
      height: 100% !important;
      margin: clamp(10px, 1.4vh, 18px) 0 !important;
    }
    .rx-menu-grid {
      display: grid !important;
      grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
      grid-template-rows: repeat(3, minmax(0, 1fr)) !important;
      gap: clamp(8px, 1.2vh, 14px) !important;
      height: 100% !important;
      min-height: 0 !important;
    }
    .rx-menu-card {
      height: 100% !important;
      min-height: 0 !important;
      padding: clamp(10px, 1.4vh, 16px) clamp(12px, 1.2vw, 18px) !important;
    }
    .rx-menu-card strong {
      font-size: clamp(13px, 1.15vw, 17px) !important;
      line-height: 1.15 !important;
      white-space: nowrap !important;
      overflow: hidden !important;
      text-overflow: ellipsis !important;
    }
    .rx-menu-card span:last-child {
      font-size: clamp(10px, 0.85vw, 12px) !important;
      display: -webkit-box !important;
      -webkit-line-clamp: 2 !important;
      -webkit-box-orient: vertical !important;
      overflow: hidden !important;
    }
    .rx-stage-right {
      position: relative !important;
      height: 100% !important;
      min-height: 0 !important;
      padding: clamp(16px, 2.2vh, 28px) !important;
    }
    #rx-stage-title {
      font-size: clamp(22px, 2.4vw, 38px) !important;
    }
    #rx-stage-sub {
      font-size: clamp(12px, 0.95vw, 14px) !important;
    }
    #rx-stage-spec {
      font-size: clamp(9px, 0.78vw, 11px) !important;
      padding: clamp(7px, 1vh, 10px) 12px !important;
      margin-bottom: clamp(10px, 1.4vh, 16px) !important;
    }

    @media (max-width: 1024px) {
      #rx-curtain-menu { overflow-y: auto !important; height: auto !important; min-height: 100dvh !important; }
      .rx-portal-split { grid-template-columns: 1fr !important; height: auto !important; }
      .rx-menu-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; grid-template-rows: auto !important; height: auto !important; }
      .rx-menu-card { height: 150px !important; }
      .rx-stage-right { min-height: 360px !important; }
    }
    @media (max-width: 600px) {
      .rx-menu-grid { grid-template-columns: 1fr !important; }
    }
  ;
  document.head.appendChild(css);

  const WINGS = [
    {
      num: '01 // INTIMATE FLAGSHIP',
      title: 'SECOND-SKIN LINGERIE',
      sub: '1,700+ intimate & technical bodywear specimens with live hover reels',
      href: '/rawx-lingerie-main/',
      spec: '240 GSM MICRO-MODAL · 316L RINGS · MOQ 120 PCS',
      vIdx: 0, iIdx: 0
    },
    {
      num: '02 // MULTIVERSE HUB',
      title: 'D2C & B2B TERMINAL',
      sub: '766-frame commercial engine, Dual Mode & FW26 Director Cut',
      href: '/hub-main/',
      spec: '1,500+ HUB SPECIMENS · 72H SAMPLE DISPATCH',
      vIdx: 2, iIdx: 3
    },
    {
      num: '03 // CINEMA ENGINE',
      title: 'RAWx MOTION LAB',
      sub: 'Kinetic video reels, deeper archive & character consistency lab',
      href: '/rawx-motion-lab/',
      spec: '60FPS HARDWARE DECODER POOL · FULLSCREEN VAULT',
      vIdx: 4, iIdx: 6
    },
    {
      num: '04 // BESPOKE OUTERWEAR',
      title: 'FULL-GRAIN JACKETS',
      sub: 'Custom pattern buffalo & cowhide leather with 316L steel hardware',
      href: '/jacket-main/',
      spec: 'FULL-GRAIN HIDE · SURGICAL STEEL ZIPPERS',
      vIdx: 6, iIdx: 9
    },
    {
      num: '05 // HIDE & GOODS',
      title: 'LEATHER & HARNESS',
      sub: 'Architectural leather harnesses, bags & modular steel accessories',
      href: '/leather-main/',
      spec: 'SAVAR & HEMAYETPUR TANNERY DIRECT · ZERO PU',
      vIdx: 8, iIdx: 12
    },
    {
      num: '06 // B2B WHOLESALE ENGINE',
      title: '766-FRAME SPEC ENGINE',
      sub: 'Filter by silhouette, inspect stitch tolerances & request tech-packs',
      href: '/hub-main/index-b2b.html',
      spec: '1,000M FABRIC IN 3 DAYS · ±1.2MM TOLERANCE',
      vIdx: 10, iIdx: 15
    },
    {
      num: '07 // DUAL POLARITY',
      title: 'SERIOUS vs CANDY DROP',
      sub: 'Switch between tactical steel hardware & high-saturation editorial',
      href: '/hub-main/rawx-catalogue-dual-mode.html',
      spec: '99.2% CAD LASER NEST · FOB / EXW DHAKA',
      vIdx: 12, iIdx: 18
    },
    {
      num: '08 // ARCHITECT DOSSIER',
      title: 'RAKIB HIMON MONOGRAPH',
      sub: '25+ years Dhaka export mastery & HANDS & HEAD systems architecture',
      href: '/me-main/',
      spec: 'FOUNDED 2006 · CREATIVE & SYSTEMS ARCHITECT',
      vIdx: 14, iIdx: 21
    },
    {
      num: '09 // COMMERCIAL AI STACK',
      title: 'STORYBOARD.HANDSANDHEAD ↗',
      sub: 'License the zero-server AI cinema & storyboard codebase',
      href: 'https://storyboard.handsandhead.com',
      target: '_blank',
      spec: 'CLOUDFLARE EDGE · ZERO RECURRING OVERHEAD',
      vIdx: 16, iIdx: 24,
      accent: true
    }
  ];

  function buildMasterHeaderAndOverlays() {
    if (!document.getElementById('rx-master-header')) {
      const hdr = document.createElement('header');
      hdr.id = 'rx-master-header';
      hdr.innerHTML = `
        <div class="rx-h-left">
          <button type="button" id="rx-btn-menu" class="rx-top-btn">☰ MENU</button>
          <a href="/" class="rx-logo">RAW<span>x</span></a>
        </div>
        <nav class="rx-h-center">
          <a href="/rawx-lingerie-main/" class="rx-nav-link">LINGERIE</a>
          <a href="/hub-main/" class="rx-nav-link">HUB &amp; B2B</a>
          <a href="/rawx-motion-lab/" class="rx-nav-link">MOTION LAB</a>
          <a href="/jacket-main/" class="rx-nav-link">JACKETS</a>
          <a href="/leather-main/" class="rx-nav-link">LEATHER</a>
          <a href="https://storyboard.handsandhead.com" target="_blank" class="rx-nav-link highlight">STORYBOARD ↗</a>
        </nav>
        <div class="rx-h-right">
          <a href="/me-main/" class="rx-nav-link" style="display:inline-flex;">ARCHITECT</a>
          <button type="button" id="rx-btn-proto" class="rx-top-btn crimson">72H PROTOTYPE</button>
        </div>
      `;
      document.body.insertBefore(hdr, document.body.firstChild);
    }

    if (!document.getElementById('rx-curtain-menu')) {
      const firstVid = MENU_VIDS.length ? MENU_VIDS[0] : '';
      const firstImg = MENU_IMGS.length ? MENU_IMGS[0] : '';

      const cardsHtml = WINGS.map((w, idx) => {
        const vSrc = MENU_VIDS.length ? MENU_VIDS[w.vIdx % MENU_VIDS.length] : '';
        const iSrc = MENU_IMGS.length ? MENU_IMGS[w.iIdx % MENU_IMGS.length] : '';
        return `
          <a href="${w.href}" ${w.target ? 'target="_blank"' : ''}
             class="rx-menu-card ${idx === 0 ? 'is-active' : ''}"
             data-widx="${idx}"
             style="${w.accent ? 'border-color:rgba(225,29,72,0.55);' : ''}">
            ${iSrc ? `<img src="${iSrc}" alt="${w.title}" loading="lazy" onerror="this.remove()" />` : ''}
            ${vSrc ? `<video src="${vSrc}#t=0.2" muted loop playsinline preload="metadata" onerror="this.remove()"></video>` : ''}
            <div>
              <span style="font-family:monospace;font-size:9px;letter-spacing:0.14em;color:${w.accent ? '#e11d48' : '#e6c79c'};display:block;margin-bottom:4px;">${w.num}</span>
              <strong style="font-size:16px;font-weight:900;display:block;margin-bottom:4px;letter-spacing:-0.01em;">${w.title}</strong>
              <span style="font-size:11px;color:#d1d5db;line-height:1.4;display:block;">${w.sub}</span>
            </div>
          </a>
        `;
      }).join('');

      const menu = document.createElement('div');
      menu.id = 'rx-curtain-menu';
      menu.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(255,255,255,0.14);padding-bottom:14px;">
          <div style="display:flex;align-items:center;gap:14px;">
            <span style="font-family:monospace;font-size:12px;letter-spacing:0.16em;color:#e11d48;font-weight:800;">RAWx // MULTIVERSE COMMAND PORTAL</span>
            <span style="font-family:monospace;font-size:10px;color:#e6c79c;border:1px solid rgba(230,199,156,0.3);padding:4px 8px;">3,200+ LIVE ATELIER ASSETS</span>
          </div>
          <button type="button" id="rx-close-menu" class="rx-top-btn">CLOSE ✕</button>
        </div>

        <div class="rx-portal-split">
          <div class="rx-menu-grid" id="rx-wing-cards">
            ${cardsHtml}
          </div>

          <aside class="rx-stage-right" id="rx-stage-preview">
            ${firstImg ? `<img id="rx-stage-img" src="${firstImg}" alt="Preview" onerror="this.style.display='none'" />` : ''}
            ${firstVid ? `<video id="rx-stage-vid" src="${firstVid}" autoplay muted loop playsinline></video>` : ''}
            <div class="rx-stage-content">
              <span id="rx-stage-num" style="font-family:monospace;font-size:10px;letter-spacing:0.16em;color:#e11d48;font-weight:700;display:block;margin-bottom:8px;">${WINGS[0].num}</span>
              <h2 id="rx-stage-title" style="font-size:clamp(26px,3vw,38px);font-weight:900;margin:0 0 10px;line-height:1.05;color:#fff;">${WINGS[0].title}</h2>
              <p id="rx-stage-sub" style="font-size:13px;color:#e5e7eb;line-height:1.55;margin:0 0 14px;">${WINGS[0].sub}</p>
              <div id="rx-stage-spec" style="font-family:monospace;font-size:10px;letter-spacing:0.12em;color:#e6c79c;padding:10px 12px;background:rgba(5,5,7,0.8);border:1px solid rgba(255,255,255,0.14);margin-bottom:16px;">${WINGS[0].spec}</div>
              <a id="rx-stage-cta" href="${WINGS[0].href}" class="rx-top-btn crimson" style="display:inline-flex;padding:12px 22px;background:#e11d48;">ENTER DIMENSION →</a>
            </div>
          </aside>
        </div>

        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;border-top:1px solid rgba(255,255,255,0.14);padding-top:12px;font-family:monospace;font-size:10px;color:#9ca3af;">
          <span>ARCHITECTED BY RAKIB HIMON // HANDS &amp; HEAD (DHAKA)</span>
          <span>HOVER ANY WING CARD TO PREVIEW LIVE CINEMA FEED</span>
        </div>
      `;
      document.body.appendChild(menu);

      // Dynamic Hover Synchronization between Left Wing Cards and Right Live Cinema Stage
      const stageVid = document.getElementById('rx-stage-vid');
      const stageImg = document.getElementById('rx-stage-img');
      document.querySelectorAll('#rx-wing-cards .rx-menu-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
          document.querySelectorAll('#rx-wing-cards .rx-menu-card').forEach(c => c.classList.remove('is-active'));
          card.classList.add('is-active');

          const v = card.querySelector('video');
          if (v) v.play().catch(() => {});

          const w = WINGS[parseInt(card.dataset.widx, 10)];
          if (!w) return;
          document.getElementById('rx-stage-num').textContent = w.num;
          document.getElementById('rx-stage-title').textContent = w.title;
          document.getElementById('rx-stage-sub').textContent = w.sub;
          document.getElementById('rx-stage-spec').textContent = w.spec;
          const cta = document.getElementById('rx-stage-cta');
          cta.href = w.href;
          if (w.target) cta.setAttribute('target', '_blank');
          else cta.removeAttribute('target');

          const nextImg = MENU_IMGS.length ? MENU_IMGS[w.iIdx % MENU_IMGS.length] : '';
          const nextVid = MENU_VIDS.length ? MENU_VIDS[w.vIdx % MENU_VIDS.length] : '';
          if (stageImg && nextImg) stageImg.src = nextImg;
          if (stageVid && nextVid) {
            stageVid.src = nextVid;
            stageVid.play().catch(() => {});
          }
        });
        card.addEventListener('mouseleave', () => {
          const v = card.querySelector('video');
          if (v) v.pause();
        });
      });
    }

    if (!document.getElementById('rx-proto-drawer')) {
      const drawer = document.createElement('div');
      drawer.id = 'rx-proto-drawer';
      drawer.innerHTML = `
        <div class="rx-drawer-panel">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(255,255,255,0.14);padding-bottom:14px;margin-bottom:18px;">
              <span style="font-family:monospace;font-size:11px;color:#e11d48;letter-spacing:0.14em;">72H PROTOTYPE // DIRECT BRIEF</span>
              <button type="button" id="rx-close-drawer" class="rx-top-btn">CLOSE ✕</button>
            </div>
            <h3 style="font-size:22px;font-weight:900;margin:0 0 8px;">COMMISSION ATELIER OR TECH STACK</h3>
            <p style="font-size:12px;color:#9ca3af;line-height:1.5;margin-bottom:18px;">72-hour physical sample dispatch from Dhaka (MOQ 120 pcs) or Storyboard.handsandhead.com codebase licensing.</p>
            <label style="font-family:monospace;font-size:10px;color:#e6c79c;">SELECT TRACK</label>
            <select id="rx-track" class="rx-input">
              <option value="72H Physical Prototype (Apparel / Lingerie / Leather)">72H Physical Prototype (Apparel / Lingerie / Leather)</option>
              <option value="Storyboard.handsandhead.com Codebase License">Storyboard.handsandhead.com Codebase License</option>
              <option value="Bespoke AI & Zero-Server Architecture">Bespoke AI &amp; Zero-Server Architecture</option>
            </select>
            <label style="font-family:monospace;font-size:10px;color:#e6c79c;">BRAND / COMPANY</label>
            <input id="rx-brand" class="rx-input" placeholder="Your Brand or Studio Name" />
            <label style="font-family:monospace;font-size:10px;color:#e6c79c;">SPECIFICATIONS</label>
            <textarea id="rx-notes" class="rx-input" rows="3" placeholder="Fabric GSM, hardware finish, or stack requirements..."></textarea>
          </div>
          <button type="button" id="rx-send-brief" class="rx-submit">DISPATCH DIRECT BRIEF →</button>
        </div>
      `;
      document.body.appendChild(drawer);
    }

    document.getElementById('rx-btn-menu').onclick = () => {
      const m = document.getElementById('rx-curtain-menu');
      m.classList.toggle('open');
      if (m.classList.contains('open')) {
        const sv = document.getElementById('rx-stage-vid');
        if (sv) sv.play().catch(() => {});
      }
    };
    document.getElementById('rx-close-menu').onclick = () => document.getElementById('rx-curtain-menu').classList.remove('open');
    document.getElementById('rx-btn-proto').onclick = () => document.getElementById('rx-proto-drawer').classList.add('open');
    document.getElementById('rx-close-drawer').onclick = () => document.getElementById('rx-proto-drawer').classList.remove('open');
    document.getElementById('rx-proto-drawer').onclick = (e) => {
      if (e.target.id === 'rx-proto-drawer') e.target.classList.remove('open');
    };
    document.getElementById('rx-send-brief').onclick = () => {
      const track = document.getElementById('rx-track').value;
      const brand = document.getElementById('rx-brand').value || 'Direct Client';
      const notes = document.getElementById('rx-notes').value || '72H Prototype Inquiry';
      window.open(`https://wa.me/8801711000000?text=${encodeURIComponent(`RAWx Brief [${track}]\nBrand: ${brand}\nDetails: ${notes}`)}`, '_blank');
    };

    document.querySelectorAll('button, a').forEach(el => {
      const t = (el.innerText || '').trim().toUpperCase();
      if (t.includes('02 // MOTION LAB')) el.onclick = (e) => { e.preventDefault(); window.location.href = '/rawx-motion-lab/'; };
      else if (t.includes('03 // HIDE & STEEL')) el.onclick = (e) => { e.preventDefault(); window.location.href = '/leather-main/'; };
      else if (t.includes('HANDFILM')) el.onclick = (e) => { e.preventDefault(); window.open('https://storyboard.handsandhead.com', '_blank'); };
    });
  }

  function boot() {
    cleanUTF8(document.body);
    buildMasterHeaderAndOverlays();
    setTimeout(() => cleanUTF8(document.body), 600);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

