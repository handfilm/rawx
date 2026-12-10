const HERO_VIDS = ["/rawx-lingerie-main/assets/videos/ash (1).mp4","/rawx-lingerie-main/assets/videos/ash (10).mp4","/rawx-lingerie-main/assets/videos/ash (11).mp4","/rawx-lingerie-main/assets/videos/ash (12).mp4","/rawx-lingerie-main/assets/videos/ash (2).mp4","/rawx-lingerie-main/assets/videos/ash (3).mp4","/rawx-lingerie-main/assets/videos/ash (4).mp4","/rawx-lingerie-main/assets/videos/ash (5).mp4","/rawx-lingerie-main/assets/videos/ash (6).mp4","/rawx-lingerie-main/assets/videos/ash (7).mp4","/rawx-lingerie-main/assets/videos/ash (8).mp4","/rawx-lingerie-main/assets/videos/ash (9).mp4","/rawx-lingerie-main/assets/videos/generated_video (28).mp4","/rawx-lingerie-main/assets/videos/ileana (1).mp4","/rawx-lingerie-main/assets/videos/ileana (2).mp4","/rawx-lingerie-main/assets/videos/ileana (3).mp4"];
const HERO_IMGS = ["/hub-main/assets/images/activewear (1).png","/hub-main/assets/images/activewear (10).png","/hub-main/assets/images/activewear (11).png","/hub-main/assets/images/activewear (12).png","/hub-main/assets/images/activewear (13).png","/hub-main/assets/images/activewear (14).png","/hub-main/assets/images/activewear (15).png","/hub-main/assets/images/activewear (16).png","/hub-main/assets/images/activewear (17).png","/hub-main/assets/images/activewear (18).png","/hub-main/assets/images/activewear (19).png","/hub-main/assets/images/activewear (2).png","/hub-main/assets/images/activewear (20).png","/hub-main/assets/images/activewear (21).png","/hub-main/assets/images/activewear (22).png","/hub-main/assets/images/activewear (23).png","/hub-main/assets/images/activewear (24).png","/hub-main/assets/images/activewear (25).png","/hub-main/assets/images/activewear (26).png","/hub-main/assets/images/activewear (27).png","/hub-main/assets/images/activewear (3).png","/hub-main/assets/images/activewear (4).png","/hub-main/assets/images/activewear (5).png","/hub-main/assets/images/activewear (6).png"];
(function() {
  // কোনো কিছু না মুছে শুধুমাত্র ভাঙা UTF-8 ক্যারেক্টার পরিষ্কার করা
  function cleanUTF8(root) {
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
    a, button { cursor: pointer !important; }
    body { padding-top: 54px !important; }

    /* ১. উপরে এক সারির স্মার্ট কমান্ড বার (সব বাটন ও নতুন ফিচারসহ) */
    #lg-master-bar {
      position: fixed; top: 0; left: 0; right: 0; height: 54px; z-index: 99999;
      display: flex; align-items: center; justify-content: space-between; gap: 10px;
      padding: 0 24px;
      background: rgba(6, 6, 8, 0.96); backdrop-filter: blur(20px);
      border-bottom: 2px solid transparent;
      border-image: linear-gradient(90deg, #eab308 0%, #f97316 50%, #e11d48 100%) 1;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    }
    .lg-mb-group { display: flex; align-items: center; gap: 8px; overflow-x: auto; scrollbar-width: none; }
    .lg-mb-group::-webkit-scrollbar { display: none; }
    .lg-mb-logo {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      font-weight: 900; font-size: 16px; letter-spacing: 0.16em; color: #fff;
      text-decoration: none; margin-right: 6px; white-space: nowrap;
    }
    .lg-mb-logo span { color: #e11d48; }
    .lg-mb-btn {
      height: 32px; padding: 0 12px; display: inline-flex; align-items: center; gap: 6px;
      background: #111116; border: 1px solid rgba(255,255,255,0.16);
      color: #e5e7eb; font-family: inherit; font-size: 10px; font-weight: 700;
      letter-spacing: 0.12em; text-transform: uppercase; text-decoration: none;
      white-space: nowrap; transition: all 0.2s ease;
    }
    .lg-mb-btn:hover { border-color: #eab308; background: #1a1a22; color: #fff; }
    .lg-mb-btn.active { background: #eab308; border-color: #eab308; color: #060608; font-weight: 800; }
    .lg-mb-btn.crimson { background: #e11d48; border-color: #e11d48; color: #fff; }
    .lg-mb-btn.crimson:hover { background: #be123c; }

    /* ২. নতুন ফুল-ব্লিড হিরো স্লাইডার (আসল ১,৭৭৮ পেজের ঠিক ওপরে বসবে) */
    #lg-added-hero {
      position: relative; width: 100%; height: 74vh; min-height: 520px; max-height: 760px;
      background: #060608; overflow: hidden;
      border-bottom: 1px solid rgba(255, 255, 255, 0.14);
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }
    .lg-h-slide {
      position: absolute; inset: 0; display: none; align-items: flex-end;
      padding: 48px 44px; z-index: 1;
    }
    .lg-h-slide.active {
      display: flex; z-index: 2;
      animation: lgSlideIn 0.55s cubic-bezier(0.16, 1, 0.3, 1);
    }
    @keyframes lgSlideIn {
      from { opacity: 0; transform: translateY(8px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .lg-h-slide img, .lg-h-slide video {
      position: absolute; inset: 0; width: 100%; height: 100%;
      object-fit: cover; object-position: 50% 25%;
      filter: brightness(0.62) contrast(1.1);
      transform: scale(1.03); transition: transform 7s ease-out;
    }
    .lg-h-slide.active img, .lg-h-slide.active video { transform: scale(1.08); }
    .lg-h-grad {
      position: absolute; inset: 0; z-index: 1;
      background:
        radial-gradient(circle at 82% 28%, rgba(225, 29, 72, 0.16), transparent 55%),
        linear-gradient(to top, #060608 8%, rgba(6, 6, 8, 0.25) 55%, rgba(6, 6, 8, 0.72) 100%);
    }
    .lg-h-body { position: relative; z-index: 3; max-width: 920px; width: 100%; }
    .lg-h-kicker {
      font-family: ui-monospace, monospace; font-size: 11px; letter-spacing: 0.18em;
      color: #e6c79c; text-transform: uppercase; display: block; margin-bottom: 10px;
    }
    .lg-h-title {
      font-size: clamp(38px, 6vw, 76px); font-weight: 900; line-height: 0.94;
      letter-spacing: -0.025em; color: #fff; text-transform: uppercase; margin: 0 0 14px;
    }
    .lg-h-title em { font-style: italic; font-weight: 300; color: #e6c79c; }
    .lg-h-sub { font-size: 15px; color: #d1d5db; max-width: 640px; line-height: 1.6; margin: 0 0 24px; }
    .lg-h-actions { display: flex; flex-wrap: wrap; gap: 12px; }
    .lg-h-cta {
      padding: 12px 22px; font-family: ui-monospace, monospace; font-size: 11px;
      font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase;
      text-decoration: none; border: 1px solid rgba(255,255,255,0.24);
      background: rgba(10, 10, 14, 0.85); color: #fff; transition: all 0.2s;
    }
    .lg-h-cta:hover { border-color: #eab308; transform: translateY(-2px); }
    .lg-h-cta.champagne { background: #e6c79c; border-color: #e6c79c; color: #060608; }
    .lg-h-cta.champagne:hover { background: #fff; border-color: #fff; }

    .lg-h-controls {
      position: absolute; right: 44px; bottom: 48px; z-index: 4;
      display: flex; align-items: center; gap: 10px;
    }
    .lg-h-dot {
      width: 28px; height: 4px; background: rgba(255,255,255,0.25);
      border: none; padding: 0; transition: all 0.25s;
    }
    .lg-h-dot.active { width: 44px; background: #eab308; }
    .lg-h-arrow {
      width: 40px; height: 40px; background: rgba(6,6,8,0.85);
      border: 1px solid rgba(255,255,255,0.22); color: #fff; font-size: 15px;
    }
    .lg-h-arrow:hover { background: #e11d48; border-color: #e11d48; }
    @media (max-width: 768px) {
      .lg-h-slide { padding: 32px 20px 84px; }
      .lg-h-controls { right: 20px; bottom: 24px; }
    }
  `;
  document.head.appendChild(css);

  const SLIDES = [
    {
      kicker: 'SECOND-SKIN ARCHITECTURE // 1,778+ LIVE ARCHIVE PIECES',
      title: 'SCULPTED IN <em>Shadow &amp; Tension.</em>',
      sub: 'Micro-modal compression, 316L surgical-steel hardware, and zero-seam edge bonding. Engineered directly inside HANDS & HEAD in Dhaka—no showroom markup, no middlemen.',
      vIdx: 0, iIdx: 0, pos: '50% 25%'
    },
    {
      kicker: '02 // BANGLADESH TO GLOBAL WHOLESALE PROTOCOL',
      title: '1,778 VERIFIED <em>Specimens</em>',
      sub: 'Browse the complete 1,778-piece archive right below. Filter by two-piece sets, activewear, bodysuits, thongs, or panties—and pin references straight to your buying board.',
      vIdx: 2, iIdx: 3, pos: '50% 60%'
    },
    {
      kicker: '03 // 72-HOUR PROTOTYPE DISPATCH & 1,000M IN 3 DAYS',
      title: 'DHAKA ATELIER <em>Direct Run</em>',
      sub: 'Ready to produce 1,000 meters of any custom fabric in 3 days at MOQ 120 pcs/style. FOB & EXW global shipping directly from our Dhaka production floor.',
      vIdx: 4, iIdx: 6, pos: '50% 22%'
    },
    {
      kicker: '04 // MOTION REELS & LIVE CHARACTER CAPTURE',
      title: 'KINETIC <em>Contour Lab</em>',
      sub: 'Switch seamlessly between D2C Intimate Flagship, B2B Wholesale Terminal, and RAWx Motion Lab reels from the unified command bar above.',
      vIdx: 6, iIdx: 9, pos: '50% 55%'
    }
  ];

  function buildMasterBarAndHeroSlider() {
    const p = window.location.pathname.toLowerCase();

    // ১. টপ বার: সব বাটন ও নতুন ফিচারসহ (আসল পেজের কোনো বাটন না মুছে)
    if (!document.getElementById('lg-master-bar')) {
      const bar = document.createElement('div');
      bar.id = 'lg-master-bar';
      bar.innerHTML = `
        <div class="lg-mb-group">
          <a href="/" class="lg-mb-logo">RAW<span>x</span></a>
          <a href="/rawx-lingerie-main/" class="lg-mb-btn ${!p.includes('b2b') && !p.includes('about') ? 'active' : ''}">D2C FLAGSHIP (1,778)</a>
          <a href="/rawx-lingerie-main/index-b2b.html" class="lg-mb-btn ${p.includes('b2b') ? 'active' : ''}">B2B TERMINAL</a>
          <a href="/rawx-lingerie-main/index-about.html" class="lg-mb-btn ${p.includes('about') ? 'active' : ''}">ARCHIVE / ABOUT</a>
          <a href="/rawx-motion-lab/" class="lg-mb-btn">MOTION REELS</a>
          <a href="/hub-main/" class="lg-mb-btn">HUB &amp; STEEL</a>
        </div>
        <div class="lg-mb-group">
          <button type="button" id="lg-btn-next-reel" class="lg-mb-btn">NEXT REEL ↻</button>
          <a href="https://wa.me/8801711000000?text=RAWx%20Lingerie%2072H%20B2B%20Sample%20Request" target="_blank" class="lg-mb-btn crimson">72H B2B SAMPLE ↗</a>
        </div>
      `;
      document.body.insertBefore(bar, document.body.firstChild);
    }

    // ২. হিরো স্লাইডার: আসল ১,৭৭৮ পেজের একদম ওপরে যোগ করা (নিচের আসল পেজ ১০০% অক্ষত থাকবে)
    if (!document.getElementById('lg-added-hero')) {
      const hero = document.createElement('section');
      hero.id = 'lg-added-hero';

      const slidesHtml = SLIDES.map((s, idx) => {
        const img = HERO_IMGS.length ? HERO_IMGS[s.iIdx % HERO_IMGS.length] : '';
        const vid = HERO_VIDS.length ? HERO_VIDS[s.vIdx % HERO_VIDS.length] : '';
        return `
          <div class="lg-h-slide ${idx === 0 ? 'active' : ''}">
            ${img ? `<img src="${img}" style="object-position:${s.pos}" alt="RAWx Intimate" onerror="this.remove()" />` : ''}
            ${vid ? `<video src="${vid}" style="object-position:${s.pos}" muted loop playsinline ${idx === 0 ? 'autoplay' : 'preload="metadata"'} onerror="this.remove()"></video>` : ''}
            <div class="lg-h-grad"></div>
            <div class="lg-h-body">
              <span class="lg-h-kicker">${s.kicker}</span>
              <h1 class="lg-h-title">${s.title}</h1>
              <p class="lg-h-sub">${s.sub}</p>
              <div class="lg-h-actions">
                <button type="button" class="lg-h-cta champagne" onclick="window.scrollBy({top: window.innerHeight * 0.74, behavior: 'smooth'})">EXPLORE 1,778 ARCHIVE ↓</button>
                <button type="button" class="lg-h-cta" onclick="document.getElementById('lg-next-slide').click()">NEXT HERO REEL ↻</button>
                <a href="https://wa.me/8801711000000?text=RAWx%2072H%20B2B%20Sample" target="_blank" class="lg-h-cta">72H B2B SAMPLE ↗</a>
              </div>
            </div>
          </div>
        `;
      }).join('');

      const dotsHtml = SLIDES.map((_, idx) =>
        `<button type="button" class="lg-h-dot ${idx === 0 ? 'active' : ''}" data-idx="${idx}"></button>`
      ).join('');

      hero.innerHTML = `
        ${slidesHtml}
        <div class="lg-h-controls">
          <div style="display:flex;gap:6px;margin-right:8px;">${dotsHtml}</div>
          <button type="button" id="lg-prev-slide" class="lg-h-arrow">←</button>
          <button type="button" id="lg-next-slide" class="lg-h-arrow">→</button>
        </div>
      `;

      const bar = document.getElementById('lg-master-bar');
      bar.parentNode.insertBefore(hero, bar.nextSibling);

      let current = 0;
      const slideEls = hero.querySelectorAll('.lg-h-slide');
      const dotEls = hero.querySelectorAll('.lg-h-dot');

      function showSlide(next) {
        current = (next + slideEls.length) % slideEls.length;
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

      document.getElementById('lg-prev-slide').onclick = () => showSlide(current - 1);
      document.getElementById('lg-next-slide').onclick = () => showSlide(current + 1);
      document.getElementById('lg-btn-next-reel').onclick = () => showSlide(current + 1);
      dotEls.forEach(d => d.onclick = () => showSlide(parseInt(d.dataset.idx, 10)));

      let paused = false;
      hero.addEventListener('mouseenter', () => paused = true);
      hero.addEventListener('mouseleave', () => paused = false);
      setInterval(() => { if (!paused) showSlide(current + 1); }, 6000);
    }
  }

  function init() {
    cleanUTF8(document.body);
    buildMasterBarAndHeroSlider();
    setTimeout(() => cleanUTF8(document.body), 600);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
