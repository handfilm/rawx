const B2B_VIDS = ["/rawx-lingerie-main/assets/videos/ash (1).mp4","/rawx-lingerie-main/assets/videos/ash (10).mp4","/rawx-lingerie-main/assets/videos/ash (11).mp4","/rawx-lingerie-main/assets/videos/ash (12).mp4","/rawx-lingerie-main/assets/videos/ash (2).mp4","/rawx-lingerie-main/assets/videos/ash (3).mp4","/rawx-lingerie-main/assets/videos/ash (4).mp4","/rawx-lingerie-main/assets/videos/ash (5).mp4","/rawx-lingerie-main/assets/videos/ash (6).mp4","/rawx-lingerie-main/assets/videos/ash (7).mp4","/rawx-lingerie-main/assets/videos/ash (8).mp4","/rawx-lingerie-main/assets/videos/ash (9).mp4","/rawx-lingerie-main/assets/videos/generated_video (28).mp4","/rawx-lingerie-main/assets/videos/ileana (1).mp4","/rawx-lingerie-main/assets/videos/ileana (2).mp4"];
const B2B_IMGS = ["/hub-main/assets/images/activewear (1).png","/hub-main/assets/images/activewear (10).png","/hub-main/assets/images/activewear (11).png","/hub-main/assets/images/activewear (12).png","/hub-main/assets/images/activewear (13).png","/hub-main/assets/images/activewear (14).png","/hub-main/assets/images/activewear (15).png","/hub-main/assets/images/activewear (16).png","/hub-main/assets/images/activewear (17).png","/hub-main/assets/images/activewear (18).png","/hub-main/assets/images/activewear (19).png","/hub-main/assets/images/activewear (2).png","/hub-main/assets/images/activewear (20).png","/hub-main/assets/images/activewear (21).png","/hub-main/assets/images/activewear (22).png","/hub-main/assets/images/activewear (23).png","/hub-main/assets/images/activewear (24).png","/hub-main/assets/images/activewear (25).png","/hub-main/assets/images/activewear (26).png","/hub-main/assets/images/activewear (27).png"];
(function() {
  // Clean minor UTF-8 mojibake (e.g. Aâ†’Z -> A→Z) without altering layout
  function cleanText(root) {
    const walker = document.createTreeWalker(root || document.body, NodeFilter.SHOW_TEXT, null, false);
    let n;
    while ((n = walker.nextNode())) {
      if (n.nodeValue && (n.nodeValue.includes('Â') || n.nodeValue.includes('â'))) {
        n.nodeValue = n.nodeValue
          .replace(/â†’/g, '→').replace(/â€”/g, '—').replace(/â€“/g, '–')
          .replace(/Â·/g, '·').replace(/Â±/g, '±').replace(/Â/g, '');
      }
    }
  }

  const css = document.createElement('style');
  css.textContent = `
    .b2b-hero-slider {
      position: relative;
      width: 100%;
      height: 76vh;
      min-height: 520px;
      max-height: 760px;
      background: #060608;
      overflow: hidden;
      border-bottom: 2px solid transparent;
      border-image: linear-gradient(90deg, #eab308 0%, #f97316 50%, #e11d48 100%) 1;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }
    .b2b-slide {
      position: absolute;
      inset: 0;
      opacity: 0;
      visibility: hidden;
      transition: opacity 0.75s cubic-bezier(0.16, 1, 0.3, 1), visibility 0.75s;
      display: flex;
      align-items: flex-end;
      padding: 48px 44px;
    }
    .b2b-slide.active {
      opacity: 1;
      visibility: visible;
      z-index: 2;
    }
    .b2b-slide img, .b2b-slide video {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: 50% 25%;
      filter: brightness(0.62) contrast(1.1);
      transform: scale(1.02);
      transition: transform 7s ease-out;
    }
    .b2b-slide.active img, .b2b-slide.active video {
      transform: scale(1.08);
    }
    .b2b-slide-grad {
      position: absolute;
      inset: 0;
      z-index: 1;
      background:
        radial-gradient(circle at 80% 30%, rgba(234, 179, 8, 0.14), transparent 55%),
        linear-gradient(to top, #060608 8%, rgba(6, 6, 8, 0.25) 55%, rgba(6, 6, 8, 0.72) 100%);
    }
    .b2b-slide-content {
      position: relative;
      z-index: 3;
      max-width: 960px;
      width: 100%;
    }
    .b2b-kicker {
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 11px;
      letter-spacing: 0.18em;
      color: #eab308;
      text-transform: uppercase;
      display: block;
      margin-bottom: 10px;
    }
    .b2b-hero-title {
      font-size: clamp(38px, 6vw, 78px);
      font-weight: 900;
      line-height: 0.94;
      letter-spacing: -0.025em;
      color: #ffffff;
      text-transform: uppercase;
      margin: 0 0 14px;
    }
    .b2b-hero-title em {
      font-style: italic;
      font-weight: 300;
      color: #e6c79c;
    }
    .b2b-hero-desc {
      font-size: 15px;
      color: #d1d5db;
      max-width: 640px;
      line-height: 1.6;
      margin: 0 0 24px;
    }
    .b2b-hero-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      align-items: center;
    }
    .b2b-hbtn {
      padding: 12px 22px;
      font-family: ui-monospace, monospace;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      text-decoration: none;
      border: 1px solid rgba(255, 255, 255, 0.24);
      background: rgba(10, 10, 14, 0.85);
      color: #fff;
      cursor: pointer;
      transition: all 0.25s ease;
    }
    .b2b-hbtn:hover {
      border-color: #eab308;
      transform: translateY(-2px);
    }
    .b2b-hbtn.gold {
      background: #eab308;
      border-color: #eab308;
      color: #060608;
    }
    .b2b-hbtn.gold:hover {
      background: #fff;
      border-color: #fff;
    }

    /* Slider Navigation Arrows & Slide Dots */
    .b2b-slider-nav {
      position: absolute;
      right: 44px;
      bottom: 48px;
      z-index: 4;
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .b2b-dot {
      width: 28px;
      height: 4px;
      background: rgba(255, 255, 255, 0.25);
      border: none;
      padding: 0;
      cursor: pointer;
      transition: background 0.25s, width 0.25s;
    }
    .b2b-dot.active {
      width: 44px;
      background: #eab308;
    }
    .b2b-arrow-btn {
      width: 40px;
      height: 40px;
      background: rgba(6, 6, 8, 0.84);
      border: 1px solid rgba(255, 255, 255, 0.22);
      color: #fff;
      font-size: 15px;
      cursor: pointer;
      transition: border-color 0.2s, background 0.2s;
    }
    .b2b-arrow-btn:hover {
      border-color: #eab308;
      background: #eab308;
      color: #060608;
    }
    @media (max-width: 768px) {
      .b2b-slide { padding: 32px 20px 84px; }
      .b2b-slider-nav { right: 20px; bottom: 24px; }
    }
  `;
  document.head.appendChild(css);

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
      kicker: '03 // 316L SURGICAL STEEL & TENSION',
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

    // Insert cleanly at the very top of body, leaving RAWX // ENGINE 100% untouched below
    document.body.insertBefore(slider, document.body.firstChild);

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
    injectHeroSlider();
    setTimeout(() => cleanText(document.body), 600);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
