(function() {
  // Clean UTF-8 mojibake across visible text
  function cleanUTF8(root) {
    const walker = document.createTreeWalker(root || document.body, NodeFilter.SHOW_TEXT, null, false);
    let node;
    while ((node = walker.nextNode())) {
      if (node.nodeValue && (node.nodeValue.includes('Â') || node.nodeValue.includes('â'))) {
        node.nodeValue = node.nodeValue
          .replace(/Â±/g, '±').replace(/Â·/g, '·').replace(/Â°/g, '°')
          .replace(/â€”/g, '—').replace(/â€“/g, '–').replace(/â†’/g, '→')
          .replace(/Â/g, '');
      }
    }
  }

  // Resolve any hash links (#storyboard-engine, etc.) to real URLs
  function resolveRoute(label, href) {
    const t = (label || '').toUpperCase().trim();
    const h = (href || '').toLowerCase();
    if (t.includes('STORYBOARD') || h.includes('storyboard')) return { url: 'https://storyboard.handsandhead.com', ext: true };
    if (t.includes('NEXOS') || t.includes('ADMIN')) return { url: 'https://admin.handsandhead.com', ext: true };
    if (t.includes('B2B DESK') || t.includes('RMG BULK')) return { url: '/hub-main/index-b2b.html', ext: false };
    if (t.includes('ATELIER HUB') || t === 'HUB') return { url: '/hub-main/', ext: false };
    if (t.includes('LINGERIE')) return { url: '/rawx-lingerie-main/', ext: false };
    if (t.includes('MOTION LAB') || t.includes('HANDFILM')) return { url: '/rawx-motion-lab/', ext: false };
    if (t.includes('JACKET')) return { url: '/jacket-main/', ext: false };
    if (t.includes('HARNESS')) return { url: '/harness-main/', ext: false };
    if (t.includes('LEATHER') || t.includes('BRACELET')) return { url: '/leather-main/', ext: false };
    if (t.includes('RAKIB') || t.includes('ARCHITECT') || t.includes('JOURNAL')) return { url: '/me-main/', ext: false };
    return null;
  }

  const style = document.createElement('style');
  style.textContent = `
    * { cursor: auto !important; box-sizing: border-box; }
    a, button { cursor: pointer !important; }

    /* Remove the old cluttered 2-row headers & extra strip */
    #rx-all-apps-strip,
    body > header:not(#rx-smart-header),
    .site-header:not(#rx-smart-header) {
      display: none !important;
    }

    /* Single, Ultra-Clean 56px Master Top Bar */
    #rx-smart-header {
      position: fixed; top: 0; left: 0; right: 0; height: 56px; z-index: 99999;
      display: flex; align-items: center; justify-content: space-between; gap: 12px;
      padding: 0 28px;
      background: rgba(6, 6, 8, 0.94);
      backdrop-filter: blur(22px);
      border-bottom: 1px solid rgba(255, 255, 255, 0.12);
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    }
    .rx-sh-left, .rx-sh-center, .rx-sh-right {
      display: flex; align-items: center; gap: 10px;
    }
    .rx-sh-brand {
      display: inline-flex; align-items: center; gap: 8px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      font-weight: 900; font-size: 17px; letter-spacing: 0.18em; color: #fff;
      text-decoration: none; margin-left: 4px;
    }
    .rx-sh-brand span { color: #e11d48; }

    /* Clean Glass Toggle Buttons & Smart Dropdowns */
    .rx-drop { position: relative; }
    .rx-sh-btn {
      height: 34px; padding: 0 14px;
      display: inline-flex; align-items: center; gap: 8px;
      background: #111116; border: 1px solid rgba(255, 255, 255, 0.16);
      color: #f4f4f5; font-family: inherit; font-size: 10px; font-weight: 700;
      letter-spacing: 0.14em; text-transform: uppercase; white-space: nowrap;
      transition: border-color 0.2s, background 0.2s, color 0.2s;
    }
    .rx-sh-btn:hover, .rx-drop.open .rx-sh-btn {
      border-color: #e6c79c; background: #1a1a22; color: #fff;
    }
    .rx-sh-btn .pulse {
      width: 6px; height: 6px; border-radius: 50%; background: #e11d48;
    }
    .rx-sh-btn.crimson {
      border-color: #e11d48; background: rgba(225, 29, 72, 0.16); color: #fff;
    }
    .rx-sh-btn.crimson:hover { background: #e11d48; }

    /* Dropdown Glass Panel */
    .rx-drop-panel {
      position: absolute; top: calc(100% + 10px); left: 0;
      min-width: 290px; max-height: 76vh; overflow-y: auto;
      background: rgba(10, 10, 14, 0.98);
      backdrop-filter: blur(24px);
      border: 1px solid rgba(230, 199, 156, 0.34);
      box-shadow: 0 24px 52px rgba(0, 0, 0, 0.92);
      padding: 6px; display: none; flex-direction: column; gap: 2px;
      z-index: 100000;
    }
    .rx-drop.open .rx-drop-panel {
      display: flex;
      animation: rxDropReveal 0.18s cubic-bezier(0.16, 1, 0.3, 1);
    }
    @keyframes rxDropReveal {
      from { opacity: 0; transform: translateY(-6px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .rx-drop-item {
      display: flex; justify-content: space-between; align-items: center; gap: 14px;
      padding: 10px 12px; color: #d1d5db; text-decoration: none;
      font-size: 10.5px; letter-spacing: 0.11em; text-transform: uppercase;
      transition: background 0.15s, color 0.15s;
    }
    .rx-drop-item:hover {
      background: rgba(225, 29, 72, 0.18); color: #fff;
    }
    .rx-drop-item span.tag {
      font-size: 9px; color: #e6c79c; opacity: 0.85;
    }

    @media (max-width: 960px) {
      .rx-sh-center { display: none !important; }
      #rx-smart-header { padding: 0 16px; }
    }

    /* Restore proper single-header spacing so Zero-Deviation APPAREL never clips */
    main, section:first-of-type { padding-top: 56px !important; }
    #curtain-menu, [class*="curtain"], [id*="curtain"] {
      padding-top: 64px !important;
      z-index: 100010 !important;
    }
  `;
  document.head.appendChild(style);

  function buildSmartHeader() {
    if (document.getElementById('rx-smart-header')) return;

    const hdr = document.createElement('header');
    hdr.id = 'rx-smart-header';
    hdr.innerHTML = `
      <div class="rx-sh-left">
        <button type="button" id="rx-smart-menu-trigger" class="rx-sh-btn">☰ MENU</button>
        <a href="/" class="rx-sh-brand">RAW<span>x</span></a>
      </div>

      <nav class="rx-sh-center">
        <!-- Smart Dropdown 1: All Atelier Wings -->
        <div class="rx-drop" id="rx-drop-wings">
          <button type="button" class="rx-sh-btn"><span class="pulse"></span> ATELIER WINGS ▾</button>
          <div class="rx-drop-panel">
            <a href="/rawx-lingerie-main/" class="rx-drop-item"><span>01 // SHAPEWEAR &amp; LINGERIE</span><span class="tag">1,778</span></a>
            <a href="/hub-main/" class="rx-drop-item"><span>02 // D2C STOREFRONT HUB</span><span class="tag">LIVE</span></a>
            <a href="/hub-main/index-b2b.html" class="rx-drop-item"><span>03 // B2B SPEC ENGINE</span><span class="tag">766</span></a>
            <a href="/hub-main/rawx-catalogue-dual-mode.html" class="rx-drop-item"><span>04 // DUAL MODE (SERIOUS/CANDY)</span><span class="tag">DROP</span></a>
            <a href="/rawx-motion-lab/" class="rx-drop-item"><span>05 // RAWx MOTION LAB</span><span class="tag">VIDEO</span></a>
            <a href="/jacket-main/" class="rx-drop-item"><span>06 // FULL-GRAIN JACKETS</span><span class="tag">HIDE</span></a>
            <a href="/leather-main/" class="rx-drop-item"><span>07 // LEATHER &amp; BRACELETS</span><span class="tag">316L</span></a>
            <a href="/harness-main/" class="rx-drop-item"><span>08 // HARNESS SYSTEMS</span><span class="tag">STEEL</span></a>
          </div>
        </div>

        <!-- Smart Dropdown 2: Ecosystem & AI Portals -->
        <div class="rx-drop" id="rx-drop-apps">
          <button type="button" class="rx-sh-btn">ECOSYSTEM APPS ▾</button>
          <div class="rx-drop-panel">
            <a href="https://storyboard.handsandhead.com" target="_blank" class="rx-drop-item"><span>STORYBOARD ENGINE ↗</span><span class="tag">AI CINEMA</span></a>
            <a href="https://admin.handsandhead.com" target="_blank" class="rx-drop-item"><span>NEXOS COMMAND COCKPIT ↗</span><span class="tag">OS</span></a>
            <a href="https://b2b.handsandhead.com" target="_blank" class="rx-drop-item"><span>B2B EXPORT PORTAL ↗</span><span class="tag">2,400+</span></a>
            <a href="https://gapcut.handsandhead.com" target="_blank" class="rx-drop-item"><span>GAPCUT BRUTALIST NLE ↗</span><span class="tag">EDIT</span></a>
            <a href="https://gapshot.handsandhead.com" target="_blank" class="rx-drop-item"><span>GAPSHOT MEDIA VAULT ↗</span><span class="tag">R2</span></a>
            <a href="https://hr.handsandhead.com" target="_blank" class="rx-drop-item"><span>HUMAN RESOURCE EXPORT ↗</span><span class="tag">JP/BD</span></a>
          </div>
        </div>

        <!-- Smart Dropdown 3: Architect & Dossier -->
        <div class="rx-drop" id="rx-drop-arch">
          <button type="button" class="rx-sh-btn">ARCHITECT ▾</button>
          <div class="rx-drop-panel">
            <a href="/me-main/" class="rx-drop-item"><span>RAKIB HIMON MONOGRAPH</span><span class="tag">FOUNDER</span></a>
            <a href="/hub-main/index-about.html" class="rx-drop-item"><span>HANDS &amp; HEAD (EST. 2006)</span><span class="tag">DHAKA</span></a>
            <a href="/hub-main/index-about.html#protocol" class="rx-drop-item"><span>72H PROTOTYPE PROTOCOL</span><span class="tag">MOQ 120</span></a>
          </div>
        </div>
      </nav>

      <div class="rx-sh-right">
        <button type="button" id="rx-smart-proto-trigger" class="rx-sh-btn crimson">72H PROTOTYPE</button>
      </div>
    `;
    document.body.insertBefore(hdr, document.body.firstChild);

    // Toggle smart dropdowns cleanly (closes others automatically)
    hdr.querySelectorAll('.rx-drop').forEach(drop => {
      const btn = drop.querySelector('.rx-sh-btn');
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = drop.classList.contains('open');
        hdr.querySelectorAll('.rx-drop').forEach(d => d.classList.remove('open'));
        if (!isOpen) drop.classList.add('open');
      });
    });
    document.addEventListener('click', () => {
      hdr.querySelectorAll('.rx-drop').forEach(d => d.classList.remove('open'));
    });

    // Forward ☰ MENU click to the native Curtain Menu button
    document.getElementById('rx-smart-menu-trigger').addEventListener('click', () => {
      const nativeMenuBtn = Array.from(document.querySelectorAll('button')).find(b =>
        !b.closest('#rx-smart-header') && (b.innerText || '').toUpperCase().includes('MENU')
      );
      if (nativeMenuBtn) nativeMenuBtn.click();
    });

    // Forward 72H PROTOTYPE click to the native Prototype Drawer button (or WhatsApp fallback)
    document.getElementById('rx-smart-proto-trigger').addEventListener('click', () => {
      const nativeProtoBtn = Array.from(document.querySelectorAll('button, a')).find(b =>
        !b.closest('#rx-smart-header') && (b.innerText || '').toUpperCase().includes('72H PROTOTYPE')
      );
      if (nativeProtoBtn) nativeProtoBtn.click();
      else window.open('https://wa.me/8801711000000?text=RAWx%2072H%20Prototype%20Commission', '_blank');
    });
  }

  function repairLinks() {
    document.querySelectorAll('a').forEach(a => {
      const href = a.getAttribute('href') || '';
      const label = a.innerText || a.textContent || '';
      const resolved = resolveRoute(label, href);
      if (resolved) {
        a.setAttribute('href', resolved.url);
        if (resolved.ext) a.setAttribute('target', '_blank');
      }
    });
  }

  function boot() {
    cleanUTF8(document.body);
    buildSmartHeader();
    repairLinks();
    setTimeout(() => { cleanUTF8(document.body); repairLinks(); }, 600);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
