const B2B_VIDS = ["/rawx-lingerie-main/assets/videos/ash (1).mp4","/rawx-lingerie-main/assets/videos/ash (10).mp4","/rawx-lingerie-main/assets/videos/ash (11).mp4","/rawx-lingerie-main/assets/videos/ash (12).mp4","/rawx-lingerie-main/assets/videos/ash (2).mp4","/rawx-lingerie-main/assets/videos/ash (3).mp4","/rawx-lingerie-main/assets/videos/ash (4).mp4","/rawx-lingerie-main/assets/videos/ash (5).mp4","/rawx-lingerie-main/assets/videos/ash (6).mp4","/rawx-lingerie-main/assets/videos/ash (7).mp4","/rawx-lingerie-main/assets/videos/ash (8).mp4","/rawx-lingerie-main/assets/videos/ash (9).mp4","/rawx-lingerie-main/assets/videos/generated_video (28).mp4","/rawx-lingerie-main/assets/videos/ileana (1).mp4","/rawx-lingerie-main/assets/videos/ileana (2).mp4"];
const B2B_IMGS = ["/hub-main/assets/images/activewear (1).png","/hub-main/assets/images/activewear (10).png","/hub-main/assets/images/activewear (11).png","/hub-main/assets/images/activewear (12).png","/hub-main/assets/images/activewear (13).png","/hub-main/assets/images/activewear (14).png","/hub-main/assets/images/activewear (15).png","/hub-main/assets/images/activewear (16).png","/hub-main/assets/images/activewear (17).png","/hub-main/assets/images/activewear (18).png","/hub-main/assets/images/activewear (19).png","/hub-main/assets/images/activewear (2).png","/hub-main/assets/images/activewear (20).png","/hub-main/assets/images/activewear (21).png","/hub-main/assets/images/activewear (22).png","/hub-main/assets/images/activewear (23).png","/hub-main/assets/images/activewear (24).png","/hub-main/assets/images/activewear (25).png","/hub-main/assets/images/activewear (26).png","/hub-main/assets/images/activewear (27).png"];
(function() {
  function cleanText(root) {
    const walker = document.createTreeWalker(root || document.body, NodeFilter.SHOW_TEXT, null, false);
    let n;
    while ((n = walker.nextNode())) {
      if (n.nodeValue && (n.nodeValue.includes('\u00C2') || n.nodeValue.includes('\u00E2'))) {
        n.nodeValue = n.nodeValue
          .replace(/\u00E2\u2020\u2019/g, '\u2192')
          .replace(/\u00E2\u20AC\u201D/g, '\u2014')
          .replace(/\u00E2\u20AC\u201C/g, '\u2013')
          .replace(/\u00C2\u00B7/g, '\u00B7')
          .replace(/\u00C2\u00B1/g, '\u00B1')
          .replace(/\u00C2\u00B0/g, '\u00B0')
          .replace(/\u00C2/g, '');
      }
    }
  }

  const css = document.createElement('style');
  css.textContent = `
    * { cursor: auto !important; box-sizing: border-box; }
    a, button, select { cursor: pointer !important; }
    body { padding-top: 56px !important; background: #060608 !important; }

    /* =========================================================================
       STORYBOARD-STYLE MASTER TOP BAR (CLEAN, SINGLE-ROW, ZERO CROSSOVER)
       ========================================================================= */
    #rx-sb-topbar {
      position: fixed; top: 0; left: 0; right: 0; height: 56px; z-index: 99999;
      display: flex; align-items: center; justify-content: space-between; gap: 12px;
      padding: 0 24px;
      background: rgba(6, 6, 8, 0.96);
      backdrop-filter: blur(22px);
      border-bottom: 1px solid rgba(255, 255, 255, 0.12);
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    }
    .sb-group { display: flex; align-items: center; gap: 8px; }
    .sb-brand {
      display: inline-flex; align-items: center; gap: 8px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      font-weight: 900; font-size: 16px; letter-spacing: 0.14em; color: #fff;
      text-decoration: none; margin-right: 6px; white-space: nowrap;
    }
    .sb-brand span { color: #eab308; }

    /* Smart Dropdown Triggers */
    .sb-drop-wrap { position: relative; }
    .sb-trigger {
      display: inline-flex; align-items: center; gap: 8px;
      height: 34px; padding: 0 13px;
      background: #111116; border: 1px solid rgba(255, 255, 255, 0.16);
      color: #f4f4f5; font-family: inherit; font-size: 10px; font-weight: 700;
      letter-spacing: 0.12em; text-transform: uppercase; white-space: nowrap;
      transition: border-color 0.2s, background 0.2s;
    }
    .sb-trigger:hover, .sb-drop-wrap.open .sb-trigger {
      border-color: #eab308; background: #191922; color: #fff;
    }
    .sb-trigger .dot {
      width: 6px; height: 6px; border-radius: 50%; background: #eab308;
    }

    /* Smart Dropdown Menu Panel */
    .sb-menu {
      position: absolute; top: calc(100% + 8px); left: 0;
      min-width: 280px; max-height: 75vh; overflow-y: auto;
      background: #0c0c10; border: 1px solid rgba(234, 179, 8, 0.38);
      box-shadow: 0 24px 48px rgba(0, 0, 0, 0.92);
      padding: 6px; display: none; flex-direction: column; gap: 2px; z-index: 100000;
    }
    .sb-drop-wrap.open .sb-menu { display: flex; }
    .sb-menu-item {
      display: flex; justify-content: space-between; align-items: center; gap: 12px;
      padding: 10px 12px; background: transparent; border: none; width: 100%;
      color: #d1d5db; font-family: inherit; font-size: 10.5px; letter-spacing: 0.1em;
      text-align: left; text-decoration: none; text-transform: uppercase;
      transition: background 0.15s, color 0.15s;
    }
    .sb-menu-item:hover {
      background: rgba(234, 179, 8, 0.14); color: #fff;
    }
    .sb-menu-item.active {
      background: #eab308; color: #060608; font-weight: 800;
    }
    .sb-menu-item span.badge {
      font-size: 9px; opacity: 0.75;
    }

    .sb-search {
      height: 34px; width: 190px; padding: 0 12px;
      background: #111116; border: 1px solid rgba(255, 255, 255, 0.16);
      color: #fff; font-family: inherit; font-size: 10.5px; letter-spacing: 0.08em;
    }
    .sb-search:focus { outline: none; border-color: #eab308; width: 230px; }

    .sb-cta {
      height: 34px; padding: 0 15px; display: inline-flex; align-items: center; gap: 6px;
      background: #e11d48; border: none; color: #fff;
      font-family: inherit; font-size: 10px; font-weight: 800; letter-spacing: 0.14em;
      text-transform: uppercase; text-decoration: none; white-space: nowrap;
      transition: background 0.2s;
    }
    .sb-cta:hover { background: #be123c; }

    @media (max-width: 960px) {
      body { padding-top: 108px !important; }
      .sb-search { display: none !important; }
      #rx-sb-topbar { height: auto; min-height: 56px; flex-wrap: wrap; padding: 8px 12px; gap: 8px; }
      .sb-group { flex-wrap: wrap; gap: 6px; }
      .sb-trigger { height: 32px; padding: 0 9px; font-size: 9px; letter-spacing: 0.08em; }
    }
    @media (max-width: 640px) {
      .sb-menu { position: fixed; left: 12px; right: 12px; top: 106px; min-width: 0; max-height: 70vh; }
    }

    /* =========================================================================
       GHOST-FREE HERO SLIDER (FIXES OVERLAPPING TEXT BUG)
       ========================================================================= */
    .b2b-hero-slider {
      position: relative; width: 100%; height: 72vh; min-height: 500px; max-height: 740px;
      background: #060608; overflow: hidden;
      border-bottom: 2px solid transparent;
      border-image: linear-gradient(90deg, #eab308 0%, #f97316 50%, #e11d48 100%) 1;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }
    .b2b-slide {
      position: absolute; inset: 0;
      display: none;
      align-items: flex-end;
      padding: 48px 44px;
      z-index: 1;
    }
    .b2b-slide.active {
      display: flex;
      z-index: 2;
      animation: b2bFadeSlide 0.55s cubic-bezier(0.16, 1, 0.3, 1);
    }
    @keyframes b2bFadeSlide {
      from { opacity: 0; transform: translateY(8px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .b2b-slide img, .b2b-slide video {
      position: absolute; inset: 0; width: 100%; height: 100%;
      object-fit: cover; object-position: 50% 25%;
      filter: brightness(0.6) contrast(1.1);
    }
    .b2b-slide-grad {
      position: absolute; inset: 0; z-index: 1;
      background:
        radial-gradient(circle at 80% 30%, rgba(234, 179, 8, 0.14), transparent 55%),
        linear-gradient(to top, #060608 8%, rgba(6, 6, 8, 0.25) 55%, rgba(6, 6, 8, 0.72) 100%);
    }
    .b2b-slide-content { position: relative; z-index: 3; max-width: 960px; width: 100%; }
    .b2b-kicker {
      font-family: ui-monospace, monospace; font-size: 11px; letter-spacing: 0.18em;
      color: #eab308; text-transform: uppercase; display: block; margin-bottom: 10px;
    }
    .b2b-hero-title {
      font-size: clamp(38px, 6vw, 76px); font-weight: 900; line-height: 0.94;
      letter-spacing: -0.025em; color: #ffffff; text-transform: uppercase; margin: 0 0 14px;
    }
    .b2b-hero-title em { font-style: italic; font-weight: 300; color: #e6c79c; }
    .b2b-hero-desc { font-size: 15px; color: #d1d5db; max-width: 640px; line-height: 1.6; margin: 0 0 24px; }
    .b2b-hero-actions { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; }
    .b2b-hbtn {
      padding: 12px 22px; font-family: ui-monospace, monospace; font-size: 11px; font-weight: 800;
      letter-spacing: 0.14em; text-transform: uppercase; text-decoration: none;
      border: 1px solid rgba(255, 255, 255, 0.24); background: rgba(10, 10, 14, 0.85); color: #fff;
      cursor: pointer; transition: all 0.2s ease;
    }
    .b2b-hbtn:hover { border-color: #eab308; transform: translateY(-2px); }
    .b2b-hbtn.gold { background: #eab308; border-color: #eab308; color: #060608; }
    .b2b-hbtn.gold:hover { background: #fff; border-color: #fff; }

    .b2b-slider-nav {
      position: absolute; right: 44px; bottom: 48px; z-index: 4;
      display: flex; align-items: center; gap: 10px;
    }
    .b2b-dot {
      width: 28px; height: 4px; background: rgba(255, 255, 255, 0.25);
      border: none; padding: 0; cursor: pointer; transition: all 0.25s;
    }
    .b2b-dot.active { width: 44px; background: #eab308; }
    .b2b-arrow-btn {
      width: 40px; height: 40px; background: rgba(6, 6, 8, 0.84);
      border: 1px solid rgba(255, 255, 255, 0.22); color: #fff; font-size: 15px;
    }
    .b2b-arrow-btn:hover { border-color: #eab308; background: #eab308; color: #060608; }
  `;
  document.head.appendChild(css);

  function buildStoryboardTopBar() {
    if (document.getElementById('rx-sb-topbar')) return;

    const bar = document.createElement('header');
    bar.id = 'rx-sb-topbar';
    bar.innerHTML = `
      <div class="sb-group">
        <a href="/" class="sb-brand">RAW<span>x</span></a>

        <!-- Smart Dropdown 1: All Dimensions & Portals -->
        <div class="sb-drop-wrap" id="sb-drop-dims">
          <button type="button" class="sb-trigger"><span class="dot"></span> B2B ENGINE (766) ▾</button>
          <div class="sb-menu">
            <a href="/" class="sb-menu-item"><span>00 // MASTER ATELIER HOME</span><span class="badge">PORTAL</span></a>
            <a href="/hub-main/" class="sb-menu-item"><span>01 // D2C STOREFRONT</span><span class="badge">LIVE</span></a>
            <a href="/hub-main/index-b2b.html" class="sb-menu-item active"><span>02 // B2B ENGINE</span><span class="badge">766</span></a>
            <a href="/hub-main/rawx-catalogue-dual-mode.html" class="sb-menu-item"><span>03 // DUAL MODE (SERIOUS/CANDY)</span><span class="badge">SPEC</span></a>
            <a href="/rawx-lingerie-main/" class="sb-menu-item"><span>04 // SHAPEWEAR &amp; LINGERIE</span><span class="badge">1,778</span></a>
            <a href="/rawx-motion-lab/" class="sb-menu-item"><span>05 // RAWx MOTION LAB</span><span class="badge">VIDEO</span></a>
            <a href="/jacket-main/" class="sb-menu-item"><span>06 // FULL-GRAIN JACKETS</span><span class="badge">HIDE</span></a>
            <a href="/leather-main/" class="sb-menu-item"><span>07 // LEATHER &amp; HARNESS</span><span class="badge">STEEL</span></a>
            <a href="/hub-main/index-about.html" class="sb-menu-item"><span>08 // ARCHITECT DOSSIER</span><span class="badge">DHAKA</span></a>
            <a href="https://storyboard.handsandhead.com" target="_blank" class="sb-menu-item" style="color:#eab308;"><span>09 // STORYBOARD.HANDSANDHEAD ↗</span><span class="badge">AI</span></a>
          </div>
        </div>

        <!-- Smart Dropdown 2: Category Filter Switcher (Cleanly triggers existing B2B filter pills) -->
        <div class="sb-drop-wrap" id="sb-drop-cats">
          <button type="button" class="sb-trigger" id="sb-cat-label">CATEGORY: ALL 766 ▾</button>
          <div class="sb-menu" id="sb-cat-menu">
            <button type="button" class="sb-menu-item active" data-match="ALL 766"><span>ALL SPECIMENS</span><span class="badge">766</span></button>
            <button type="button" class="sb-menu-item" data-match="HUNKEMOLLER"><span>HUNKEMOLLER</span><span class="badge">384</span></button>
            <button type="button" class="sb-menu-item" data-match="ACTIVEWEAR"><span>ACTIVEWEAR</span><span class="badge">59</span></button>
            <button type="button" class="sb-menu-item" data-match="BODYSUIT"><span>BODYSUIT</span><span class="badge">27</span></button>
            <button type="button" class="sb-menu-item" data-match="LINGERIE"><span>LINGERIE / LUXURY</span><span class="badge">36</span></button>
            <button type="button" class="sb-menu-item" data-match="2-PIECE"><span>2-PIECE SET</span><span class="badge">41</span></button>
            <button type="button" class="sb-menu-item" data-match="PANTY"><span>PANTY / THONG</span><span class="badge">93</span></button>
            <button type="button" class="sb-menu-item" data-match="ESSENTIAL"><span>ESSENTIAL</span><span class="badge">9</span></button>
            <button type="button" class="sb-menu-item" data-match="SOCIAL"><span>SOCIAL / PIN</span><span class="badge">88</span></button>
            <button type="button" class="sb-menu-item" data-match="SCRAP"><span>SCRAP / OTHER</span><span class="badge">119</span></button>
          </div>
        </div>

        <!-- Smart Dropdown 3: Sort & View Actions -->
        <div class="sb-drop-wrap sb-hide-mobile" id="sb-drop-sort">
          <button type="button" class="sb-trigger">SORT &amp; TOOLS ▾</button>
          <div class="sb-menu">
            <button type="button" class="sb-menu-item" data-match="NEWEST"><span>SORT: NEWEST FIRST</span></button>
            <button type="button" class="sb-menu-item" data-match="SHUFFLE"><span>SHUFFLE ARCHIVE</span></button>
            <button type="button" class="sb-menu-item" data-match="FAVS"><span>VIEW FAVORITES</span></button>
            <button type="button" class="sb-menu-item" data-match="STATS"><span>TOGGLE TELEMETRY STATS</span></button>
          </div>
        </div>
      </div>

      <div class="sb-group">
        <input type="text" id="sb-top-search" class="sb-search" placeholder="SEARCH 766 FRAMES..." />
        <a href="https://wa.me/8801711000000?text=RAWx%20B2B%20766%20Engine%2072H%20Prototype%20Request" target="_blank" class="sb-cta">72H PROTOTYPE ↗</a>
      </div>
    `;
    document.body.insertBefore(bar, document.body.firstChild);

    // Dropdown open/close toggle logic
    bar.querySelectorAll('.sb-drop-wrap').forEach(wrap => {
      const btn = wrap.querySelector('.sb-trigger');
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const wasOpen = wrap.classList.contains('open');
        bar.querySelectorAll('.sb-drop-wrap').forEach(w => w.classList.remove('open'));
        if (!wasOpen) wrap.classList.add('open');
      });
    });
    document.addEventListener('click', () => {
      bar.querySelectorAll('.sb-drop-wrap').forEach(w => w.classList.remove('open'));
    });

    // Proxy clicks from Smart Dropdowns straight to the native B2B Engine buttons
    bar.querySelectorAll('.sb-menu-item[data-match]').forEach(item => {
      item.addEventListener('click', () => {
        const key = item.dataset.match;
        if (item.closest('#sb-cat-menu')) {
          bar.querySelectorAll('#sb-cat-menu .sb-menu-item').forEach(i => i.classList.remove('active'));
          item.classList.add('active');
          document.getElementById('sb-cat-label').textContent = 'CATEGORY: ' + key + ' ▾';
        }
        const nativeBtn = Array.from(document.querySelectorAll('button')).find(b =>
          !b.closest('#rx-sb-topbar') && (b.innerText || '').toUpperCase().includes(key)
        );
        if (nativeBtn) {
          nativeBtn.click();
          nativeBtn.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
    });

    // Sync top bar search box with native SEARCH FRAMES input
    const topSearch = document.getElementById('sb-top-search');
    topSearch.addEventListener('input', () => {
      const nativeInput = Array.from(document.querySelectorAll('input')).find(inp =>
        inp.id !== 'sb-top-search' && (inp.placeholder || '').toUpperCase().includes('SEARCH')
      );
      if (nativeInput) {
        nativeInput.value = topSearch.value;
        nativeInput.dispatchEvent(new Event('input', { bubbles: true }));
      }
    });
  }

  const SLIDES = [
    {
      kicker: '01 // FACTORY-DIRECT COMMERCIAL PROTOCOL V3',
      title: 'SECOND-SKIN <em>Architecture</em>',
      desc: '766 verified production frames across shapewear, bodysuits, activewear, and luxury intimates—manufactured directly in Dhaka at MOQ 120 pcs.',
      vIdx: 0, iIdx: 0, pos: '50% 25%'
    },
    {
      kicker: '02 // 72-HOUR PROTOTYPE DISPATCH',
      title: 'ZERO-DEVIATION <em>Construction</em>',
      desc: 'Ready to produce 1,000 meters of any custom knit or power-mesh fabric in 3 days. Every frame below carries attached material specs and board pinning.',
      vIdx: 2, iIdx: 3, pos: '50% 60%'
    },
    {
      kicker: '03 // STEEL SURGICAL STEEL & TENSION',
      title: 'ENGINEERED <em>For Scale</em>',
      desc: '±1.2mm 4-needle flatlock stitch tolerances, CAD laser nesting, and FOB/EXW Dhaka global logistics without middleman markups.',
      vIdx: 4, iIdx: 6, pos: '50% 22%'
    },
    {
      kicker: '04 // ACTIVEWEAR & LUXURY SETS',
      title: 'DHAKA ATELIER <em>To Global</em>',
      desc: 'Filter 766 live specimens by category below, favorite styles, pin to your buying board, and route structured tech-packs straight to production.',
      vIdx: 6, iIdx: 9, pos: '50% 55%'
    }
  ];

  function injectHeroSlider() {
    if (document.getElementById('b2b-hero-slider')) return;

    const slider = document.createElement('section');
    slider.id = 'b2b-hero-slider';
    slider.className = 'b2b-hero-slider';

    const slidesHtml = SLIDES.map((s, idx) => {
      const img = B2B_IMGS.length ? B2B_IMGS[s.iIdx % B2B_IMGS.length] : '';
      const vid = B2B_VIDS.length ? B2B_VIDS[s.vIdx % B2B_VIDS.length] : '';
      return `
        <div class="b2b-slide ${idx === 0 ? 'active' : ''}" data-idx="${idx}">
          ${img ? `<img src="${img}" style="object-position:${s.pos}" alt="RAWX" onerror="this.remove()" />` : ''}
          ${vid ? `<video src="${vid}" style="object-position:${s.pos}" muted loop playsinline ${idx === 0 ? 'autoplay' : 'preload="metadata"'} onerror="this.remove()"></video>` : ''}
          <div class="b2b-slide-grad"></div>
          <div class="b2b-slide-content">
            <span class="b2b-kicker">${s.kicker}</span>
            <h1 class="b2b-hero-title">${s.title}</h1>
            <p class="b2b-hero-desc">${s.desc}</p>
            <div class="b2b-hero-actions">
              <button type="button" class="b2b-hbtn gold" onclick="window.scrollBy({top: window.innerHeight * 0.72, behavior: 'smooth'})">BROWSE 766 FRAMES ↓</button>
              <a href="/hub-main/" class="b2b-hbtn">D2C STOREFRONT →</a>
              <a href="/" class="b2b-hbtn">← MASTER HUB</a>
            </div>
          </div>
        </div>
      `;
    }).join('');

    const dotsHtml = SLIDES.map((_, idx) =>
      `<button type="button" class="b2b-dot ${idx === 0 ? 'active' : ''}" data-dot="${idx}" aria-label="Slide ${idx + 1}"></button>`
    ).join('');

    slider.innerHTML = `
      ${slidesHtml}
      <div class="b2b-slider-nav">
        <div style="display:flex;gap:6px;margin-right:8px;">${dotsHtml}</div>
        <button type="button" id="b2b-prev-slide" class="b2b-arrow-btn" aria-label="Previous">←</button>
        <button type="button" id="b2b-next-slide" class="b2b-arrow-btn" aria-label="Next">→</button>
      </div>
    `;

    const topbar = document.getElementById('rx-sb-topbar');
    topbar.parentNode.insertBefore(slider, topbar.nextSibling);

    let current = 0;
    const slideEls = slider.querySelectorAll('.b2b-slide');
    const dotEls = slider.querySelectorAll('.b2b-dot');

    function goTo(nextIdx) {
      current = (nextIdx + slideEls.length) % slideEls.length;
      slideEls.forEach((el, i) => {
        const v = el.querySelector('video');
        if (i === current) {
          el.classList.add('active');
          if (v) v.play().catch(() => {});
        } else {
          el.classList.remove('active');
          if (v) v.pause();
        }
      });
      dotEls.forEach((d, i) => d.classList.toggle('active', i === current));
    }

    document.getElementById('b2b-prev-slide').onclick = () => goTo(current - 1);
    document.getElementById('b2b-next-slide').onclick = () => goTo(current + 1);
    dotEls.forEach(d => d.onclick = () => goTo(parseInt(d.dataset.dot, 10)));

    let paused = false;
    slider.addEventListener('mouseenter', () => paused = true);
    slider.addEventListener('mouseleave', () => paused = false);
    setInterval(() => { if (!paused) goTo(current + 1); }, 6000);
  }

  function init() {
    cleanText(document.body);
    buildStoryboardTopBar();
    injectHeroSlider();
    setTimeout(() => cleanText(document.body), 600);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

