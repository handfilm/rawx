const NEXT_VIDS = ["/rawx-lingerie-main/assets/videos/ash (1).mp4","/rawx-lingerie-main/assets/videos/ash (10).mp4","/rawx-lingerie-main/assets/videos/ash (11).mp4","/rawx-lingerie-main/assets/videos/ash (12).mp4","/rawx-lingerie-main/assets/videos/ash (2).mp4","/rawx-lingerie-main/assets/videos/ash (3).mp4","/rawx-lingerie-main/assets/videos/ash (4).mp4","/rawx-lingerie-main/assets/videos/ash (5).mp4","/rawx-lingerie-main/assets/videos/ash (6).mp4","/rawx-lingerie-main/assets/videos/ash (7).mp4","/rawx-lingerie-main/assets/videos/ash (8).mp4","/rawx-lingerie-main/assets/videos/ash (9).mp4","/rawx-lingerie-main/assets/videos/generated_video (28).mp4","/rawx-lingerie-main/assets/videos/ileana (1).mp4","/rawx-lingerie-main/assets/videos/ileana (2).mp4","/rawx-lingerie-main/assets/videos/ileana (3).mp4","/rawx-lingerie-main/assets/videos/ileana (4).mp4","/rawx-lingerie-main/assets/videos/kareena-k (1).mp4","/rawx-lingerie-main/assets/videos/kareena-k (10).mp4","/rawx-lingerie-main/assets/videos/kareena-k (11).mp4","/rawx-lingerie-main/assets/videos/kareena-k (12).mp4","/rawx-lingerie-main/assets/videos/kareena-k (13).mp4","/rawx-lingerie-main/assets/videos/kareena-k (14).mp4","/rawx-lingerie-main/assets/videos/kareena-k (15).mp4","/rawx-lingerie-main/assets/videos/kareena-k (16).mp4","/rawx-lingerie-main/assets/videos/kareena-k (17).mp4","/rawx-lingerie-main/assets/videos/kareena-k (18).mp4","/rawx-lingerie-main/assets/videos/kareena-k (19).mp4","/rawx-lingerie-main/assets/videos/kareena-k (2).mp4","/rawx-lingerie-main/assets/videos/kareena-k (20).mp4","/rawx-lingerie-main/assets/videos/kareena-k (21).mp4","/rawx-lingerie-main/assets/videos/kareena-k (22).mp4"];
const NEXT_IMGS = ["/hub-main/assets/images/activewear (1).png","/hub-main/assets/images/activewear (10).png","/hub-main/assets/images/activewear (11).png","/hub-main/assets/images/activewear (12).png","/hub-main/assets/images/activewear (13).png","/hub-main/assets/images/activewear (14).png","/hub-main/assets/images/activewear (15).png","/hub-main/assets/images/activewear (16).png","/hub-main/assets/images/activewear (17).png","/hub-main/assets/images/activewear (18).png","/hub-main/assets/images/activewear (19).png","/hub-main/assets/images/activewear (2).png","/hub-main/assets/images/activewear (20).png","/hub-main/assets/images/activewear (21).png","/hub-main/assets/images/activewear (22).png","/hub-main/assets/images/activewear (23).png","/hub-main/assets/images/activewear (24).png","/hub-main/assets/images/activewear (25).png","/hub-main/assets/images/activewear (26).png","/hub-main/assets/images/activewear (27).png","/hub-main/assets/images/activewear (3).png","/hub-main/assets/images/activewear (4).png","/hub-main/assets/images/activewear (5).png","/hub-main/assets/images/activewear (6).png","/hub-main/assets/images/activewear (7).png","/hub-main/assets/images/activewear (8).png","/hub-main/assets/images/activewear (9).png","/hub-main/assets/jute/jute-doormat-geometric.jpeg","/hub-main/assets/jute/jute-fiber-tensile-test.jpeg","/hub-main/assets/jute/jute-home-bundle-family.jpeg","/hub-main/assets/jute/jute-matting-rolls-factory.jpeg","/hub-main/assets/jute/jute-rug-rollout-warehouse.jpeg","/hub-main/assets/jute/jute-rug-shoulder-carry.jpeg","/hub-main/assets/jute/jute-rug-studio-standing.jpeg","/hub-main/assets/jute/jute-table-runner-dining.jpeg","/hub-main/assets/jute/jute-team-sustainable-sack.jpeg","/hub-main/assets/jute/jute-tote-hanging-row.jpeg","/hub-main/assets/jute/jute-tote-studio-editorial.jpeg","/hub-main/assets/jute/jute-tote-urban-lifestyle.jpeg","/hub-main/assets/jute/jute-tote-workshop-table.jpeg","/hub-main/assets/jute/jute-twine-spool-macro.jpeg","/hub-main/assets/jute/jute-weaving-handloom.jpeg","/hub-main/assets/textiles/bathrobes-shelf-fall.jpg","/hub-main/assets/textiles/bathrobes-stacked.jpg","/hub-main/assets/textiles/blackout-curtains-factory.jpg","/hub-main/assets/textiles/chenille-throw-cape.jpg","/hub-main/assets/textiles/cushion-covers-scissors.jpg","/hub-main/assets/textiles/hero-bedsheet-toss.jpg"];
(function() {
  // 1. Clean UTF-8 Mojibake (Â± -> ±, Â· -> ·, â€” -> —)
  function fixEncoding(root) {
    const walker = document.createTreeWalker(root || document.body, NodeFilter.SHOW_TEXT, null, false);
    let node;
    while ((node = walker.nextNode())) {
      if (node.nodeValue && (node.nodeValue.includes('Â') || node.nodeValue.includes('â'))) {
        node.nodeValue = node.nodeValue
          .replace(/Â±/g, '±')
          .replace(/Â·/g, '·')
          .replace(/Â°/g, '°')
          .replace(/â€”/g, '—')
          .replace(/â€“/g, '–')
          .replace(/â†’/g, '→')
          .replace(/Â/g, '');
      }
    }
  }

  // 2. Inject Next-Level Massive Card Styles (Transforms tiny 14-wing rows into huge full-bleed visual cards)
  const css = document.createElement('style');
  css.textContent = `
    * { cursor: auto !important; box-sizing: border-box; }
    a, button { cursor: pointer !important; }

    /* Transform the 14 Live Production Wings grid into Massive 2-Column Full-Bleed Visual Cards */
    .rx-massive-wing-grid {
      display: grid !important;
      grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
      gap: 16px !important;
      margin-top: 18px !important;
      margin-bottom: 32px !important;
      perspective: 1200px !important;
    }
    @media (max-width: 720px) {
      .rx-massive-wing-grid { grid-template-columns: 1fr !important; }
    }

    .rx-massive-wing-card {
      position: relative !important;
      height: 185px !important;
      min-height: 185px !important;
      padding: 20px !important;
      border-radius: 3px !important;
      background: #0c0c10 !important;
      border: 1px solid rgba(255, 255, 255, 0.16) !important;
      display: flex !important;
      flex-direction: column !important;
      justify-content: flex-end !important;
      align-items: flex-start !important;
      overflow: hidden !important;
      text-decoration: none !important;
      transform-style: preserve-3d !important;
      transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s ease, box-shadow 0.35s ease !important;
    }
    .rx-massive-wing-card::before {
      content: "";
      position: absolute; inset: 0; z-index: 1;
      background: linear-gradient(to top, rgba(5, 5, 7, 0.94) 12%, rgba(5, 5, 7, 0.25) 62%, rgba(5, 5, 7, 0.48) 100%);
      pointer-events: none;
    }
    .rx-massive-wing-card::after {
      content: "";
      position: absolute; inset: 0; z-index: 2;
      background: radial-gradient(circle at var(--mx, 50%) var(--my, 50%), rgba(230, 199, 156, 0.24), transparent 60%);
      opacity: 0; transition: opacity 0.25s ease; pointer-events: none;
    }
    .rx-massive-wing-card:hover::after { opacity: 1; }
    .rx-massive-wing-card:hover {
      border-color: #e11d48 !important;
      box-shadow: 0 22px 44px rgba(0, 0, 0, 0.88), 0 0 28px rgba(225, 29, 72, 0.38) !important;
      z-index: 5 !important;
    }

    /* Full-bleed background media inside every card */
    .rx-massive-wing-card img.rx-card-bg,
    .rx-massive-wing-card video.rx-card-bg {
      position: absolute !important;
      inset: 0 !important;
      width: 100% !important;
      height: 100% !important;
      max-width: none !important;
      max-height: none !important;
      object-fit: cover !important;
      object-position: 50% 25% !important;
      margin: 0 !important;
      border-radius: 0 !important;
      z-index: 0 !important;
      filter: brightness(0.68) contrast(1.1) !important;
      transition: transform 0.65s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.35s ease, filter 0.35s ease !important;
    }
    .rx-massive-wing-card video.rx-card-bg { opacity: 0; }
    .rx-massive-wing-card:hover video.rx-card-bg {
      opacity: 1 !important;
      transform: scale(1.08) !important;
      filter: brightness(0.82) contrast(1.12) !important;
    }
    .rx-massive-wing-card:hover img.rx-card-bg {
      transform: scale(1.08) !important;
      filter: brightness(0.8) contrast(1.12) !important;
    }

    /* Elevated Typography & Live Pill inside Massive Card */
    .rx-card-content {
      position: relative; z-index: 3; width: 100%;
      display: flex; justify-content: space-between; align-items: flex-end; gap: 12px;
    }
    .rx-card-index {
      font-family: ui-monospace, monospace; font-size: 10px; letter-spacing: 0.16em;
      color: #e6c79c; display: block; margin-bottom: 4px;
    }
    .rx-card-heading {
      font-size: clamp(16px, 1.35vw, 21px) !important;
      font-weight: 900 !important;
      letter-spacing: 0.04em !important;
      color: #ffffff !important;
      text-transform: uppercase !important;
      margin: 0 !important;
      line-height: 1.1 !important;
    }
    .rx-card-arrow {
      width: 34px; height: 34px; flex-shrink: 0;
      display: flex; align-items: center; justify-content: center;
      border: 1px solid rgba(255, 255, 255, 0.25);
      background: rgba(5, 5, 7, 0.75);
      color: #fff; font-size: 14px;
      transition: background 0.25s, border-color 0.25s, transform 0.25s;
    }
    .rx-massive-wing-card:hover .rx-card-arrow {
      background: #e11d48; border-color: #e11d48; transform: translateX(3px);
    }

    /* Also make Pillar 02 (MOTION LAB & HANDFILM) & Pillar 03 (THE ARCHITECT) big visual banners */
    .rx-pillar-banner {
      position: relative !important;
      min-height: 135px !important;
      padding: 22px 24px !important;
      margin-top: 14px !important;
      border: 1px solid rgba(255, 255, 255, 0.16) !important;
      background: linear-gradient(120deg, #111116 0%, #09090d 100%) !important;
      overflow: hidden !important;
      transition: transform 0.3s ease, border-color 0.3s ease !important;
    }
    .rx-pillar-banner:hover {
      transform: translateY(-4px) !important;
      border-color: #e6c79c !important;
    }
  `;
  document.head.appendChild(css);

  function upgradeWingsToMassiveCards() {
    fixEncoding(document.body);

    // Find all wing links inside the curtain menu (e.g. ATELIER HUB, LINGERIE, HARNESS, JACKET SYSTEMS, etc.)
    const wingLinks = Array.from(document.querySelectorAll('a')).filter(a => {
      const h = (a.getAttribute('href') || '').toLowerCase();
      return (
        h.includes('-main') ||
        h.includes('motion-lab') ||
        h.includes('hub-main')
      ) && a.closest('#curtain-menu, [class*="curtain"], [class*="menu"], [class*="drawer"], nav, div');
    });

    // Group sibling wing links that sit inside the 14-wing grid container
    const grids = new Set();
    wingLinks.forEach(a => {
      if (a.parentElement && a.parentElement.children.length >= 4) {
        grids.add(a.parentElement);
      }
    });

    grids.forEach(grid => {
      if (grid.dataset.massiveUpgraded) return;
      grid.dataset.massiveUpgraded = '1';
      grid.classList.add('rx-massive-wing-grid');

      Array.from(grid.children).forEach((card, idx) => {
        if (card.tagName !== 'A') return;
        const titleText = (card.innerText || '').replace(/[→↗•·]/g, '').trim();
        const existingImg = card.querySelector('img');
        const imgSrc = (existingImg && existingImg.getAttribute('src'))
          ? existingImg.getAttribute('src')
          : (NEXT_IMGS.length ? NEXT_IMGS[idx % NEXT_IMGS.length] : '');
        const vidSrc = NEXT_VIDS.length ? NEXT_VIDS[idx % NEXT_VIDS.length] : '';

        card.className = 'rx-massive-wing-card';
        card.innerHTML = `
          ${imgSrc ? `<img class="rx-card-bg" src="${imgSrc}" alt="${titleText}" loading="lazy" onerror="this.remove()" />` : ''}
          ${vidSrc ? `<video class="rx-card-bg" data-src="${vidSrc}" muted loop playsinline preload="none" onerror="this.remove()"></video>` : ''}
          <div class="rx-card-content">
            <div>
              <span class="rx-card-index">01.${String(idx + 1).padStart(2, '0')} // LIVE WING</span>
              <h3 class="rx-card-heading">${titleText}</h3>
            </div>
            <span class="rx-card-arrow">→</span>
          </div>
        `;

        // 3D Tilt + Spotlight + Video Playback on Hover
        card.addEventListener('mousemove', (e) => {
          const r = card.getBoundingClientRect();
          const x = e.clientX - r.left;
          const y = e.clientY - r.top;
          card.style.setProperty('--mx', ((x / r.width) * 100) + '%');
          card.style.setProperty('--my', ((y / r.height) * 100) + '%');
          const rotY = ((x / r.width) - 0.5) * 9;
          const rotX = (0.5 - (y / r.height)) * 9;
          card.style.transform = `perspective(900px) rotateX(${rotX.toFixed(1)}deg) rotateY(${rotY.toFixed(1)}deg) translateY(-5px) scale(1.02)`;
        });

        card.addEventListener('mouseenter', () => {
          const v = card.querySelector('video.rx-card-bg');
          if (v) {
            if (!v.src && v.dataset.src) v.src = v.dataset.src;
            v.play().catch(() => {});
          }
        });

        card.addEventListener('mouseleave', () => {
          card.style.transform = '';
          const v = card.querySelector('video.rx-card-bg');
          if (v) v.pause();
        });
      });
    });
  }

  // Run on boot & whenever the user clicks MENU to open the curtain
  function boot() {
    upgradeWingsToMassiveCards();
    setTimeout(upgradeWingsToMassiveCards, 500);
    document.addEventListener('click', () => {
      setTimeout(upgradeWingsToMassiveCards, 60);
    }, true);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
