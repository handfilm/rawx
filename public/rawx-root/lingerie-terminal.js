const SEED_VIDS = ["/rawx-lingerie-main/assets/videos/ash (1).mp4","/rawx-lingerie-main/assets/videos/ash (10).mp4","/rawx-lingerie-main/assets/videos/ash (11).mp4","/rawx-lingerie-main/assets/videos/ash (12).mp4","/rawx-lingerie-main/assets/videos/ash (2).mp4","/rawx-lingerie-main/assets/videos/ash (3).mp4","/rawx-lingerie-main/assets/videos/ash (4).mp4","/rawx-lingerie-main/assets/videos/ash (5).mp4","/rawx-lingerie-main/assets/videos/ash (6).mp4","/rawx-lingerie-main/assets/videos/ash (7).mp4","/rawx-lingerie-main/assets/videos/ash (8).mp4","/rawx-lingerie-main/assets/videos/ash (9).mp4","/rawx-lingerie-main/assets/videos/generated_video (28).mp4","/rawx-lingerie-main/assets/videos/ileana (1).mp4","/rawx-lingerie-main/assets/videos/ileana (2).mp4","/rawx-lingerie-main/assets/videos/ileana (3).mp4","/rawx-lingerie-main/assets/videos/ileana (4).mp4","/rawx-lingerie-main/assets/videos/kareena-k (1).mp4","/rawx-lingerie-main/assets/videos/kareena-k (10).mp4","/rawx-lingerie-main/assets/videos/kareena-k (11).mp4","/rawx-lingerie-main/assets/videos/kareena-k (12).mp4","/rawx-lingerie-main/assets/videos/kareena-k (13).mp4","/rawx-lingerie-main/assets/videos/kareena-k (14).mp4","/rawx-lingerie-main/assets/videos/kareena-k (15).mp4","/rawx-lingerie-main/assets/videos/kareena-k (16).mp4","/rawx-lingerie-main/assets/videos/kareena-k (17).mp4","/rawx-lingerie-main/assets/videos/kareena-k (18).mp4","/rawx-lingerie-main/assets/videos/kareena-k (19).mp4","/rawx-lingerie-main/assets/videos/kareena-k (2).mp4","/rawx-lingerie-main/assets/videos/kareena-k (20).mp4","/rawx-lingerie-main/assets/videos/kareena-k (21).mp4","/rawx-lingerie-main/assets/videos/kareena-k (22).mp4","/rawx-lingerie-main/assets/videos/kareena-k (23).mp4","/rawx-lingerie-main/assets/videos/kareena-k (24).mp4","/rawx-lingerie-main/assets/videos/kareena-k (25).mp4","/rawx-lingerie-main/assets/videos/kareena-k (26).mp4","/rawx-lingerie-main/assets/videos/kareena-k (27).mp4","/rawx-lingerie-main/assets/videos/kareena-k (28).mp4","/rawx-lingerie-main/assets/videos/kareena-k (29).mp4","/rawx-lingerie-main/assets/videos/kareena-k (3).mp4","/rawx-lingerie-main/assets/videos/kareena-k (30).mp4","/rawx-lingerie-main/assets/videos/kareena-k (4).mp4","/rawx-lingerie-main/assets/videos/kareena-k (5).mp4","/rawx-lingerie-main/assets/videos/kareena-k (6).mp4","/rawx-lingerie-main/assets/videos/kareena-k (7).mp4","/rawx-lingerie-main/assets/videos/kareena-k (8).mp4","/rawx-lingerie-main/assets/videos/kareena-k (9).mp4","/rawx-lingerie-main/assets/videos/nayanthara (1).mp4","/rawx-lingerie-main/assets/videos/nayanthara (2).mp4","/rawx-lingerie-main/assets/videos/nayanthara (3).mp4","/rawx-lingerie-main/assets/videos/nayanthara (4).mp4","/rawx-lingerie-main/assets/videos/nayanthara (5).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (1).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (10).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (11).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (12).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (13).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (14).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (15).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (16).mp4"];
const SEED_IMGS = ["/hub-main/assets/images/activewear (1).png","/hub-main/assets/images/activewear (10).png","/hub-main/assets/images/activewear (11).png","/hub-main/assets/images/activewear (12).png","/hub-main/assets/images/activewear (13).png","/hub-main/assets/images/activewear (14).png","/hub-main/assets/images/activewear (15).png","/hub-main/assets/images/activewear (16).png","/hub-main/assets/images/activewear (17).png","/hub-main/assets/images/activewear (18).png","/hub-main/assets/images/activewear (19).png","/hub-main/assets/images/activewear (2).png","/hub-main/assets/images/activewear (20).png","/hub-main/assets/images/activewear (21).png","/hub-main/assets/images/activewear (22).png","/hub-main/assets/images/activewear (23).png","/hub-main/assets/images/activewear (24).png","/hub-main/assets/images/activewear (25).png","/hub-main/assets/images/activewear (26).png","/hub-main/assets/images/activewear (27).png","/hub-main/assets/images/activewear (3).png","/hub-main/assets/images/activewear (4).png","/hub-main/assets/images/activewear (5).png","/hub-main/assets/images/activewear (6).png","/hub-main/assets/images/activewear (7).png","/hub-main/assets/images/activewear (8).png","/hub-main/assets/images/activewear (9).png","/hub-main/assets/jute/jute-doormat-geometric.jpeg","/hub-main/assets/jute/jute-fiber-tensile-test.jpeg","/hub-main/assets/jute/jute-home-bundle-family.jpeg","/hub-main/assets/jute/jute-matting-rolls-factory.jpeg","/hub-main/assets/jute/jute-rug-rollout-warehouse.jpeg","/hub-main/assets/jute/jute-rug-shoulder-carry.jpeg","/hub-main/assets/jute/jute-rug-studio-standing.jpeg","/hub-main/assets/jute/jute-table-runner-dining.jpeg","/hub-main/assets/jute/jute-team-sustainable-sack.jpeg","/hub-main/assets/jute/jute-tote-hanging-row.jpeg","/hub-main/assets/jute/jute-tote-studio-editorial.jpeg","/hub-main/assets/jute/jute-tote-urban-lifestyle.jpeg","/hub-main/assets/jute/jute-tote-workshop-table.jpeg","/hub-main/assets/jute/jute-twine-spool-macro.jpeg","/hub-main/assets/jute/jute-weaving-handloom.jpeg","/hub-main/assets/textiles/bathrobes-shelf-fall.jpg","/hub-main/assets/textiles/bathrobes-stacked.jpg","/hub-main/assets/textiles/blackout-curtains-factory.jpg","/hub-main/assets/textiles/chenille-throw-cape.jpg","/hub-main/assets/textiles/cushion-covers-scissors.jpg","/hub-main/assets/textiles/hero-bedsheet-toss.jpg","/hub-main/assets/textiles/jacquard-bedlinen-flying.jpg","/hub-main/assets/textiles/jacquard-bedlinen-macro.jpg","/hub-main/assets/textiles/jacquard-bedlinen-unroll.jpg","/hub-main/assets/textiles/kids-bedding-cape.jpg","/hub-main/assets/textiles/kids-bedding-jump.jpg","/hub-main/assets/textiles/mattress-protector-hands.jpg","/hub-main/assets/textiles/table-linen-action.jpg","/hub-main/assets/textiles/table-linen-folded.jpg","/hub-main/assets/textiles/terry-towels-droplet.jpg","/hub-main/assets/textiles/terry-towels-portrait.jpg","/hub-main/assets/textiles/terry-towels-stack.jpg","/hub-main/assets/textiles/waffle-towel-single.jpg","/hub-main/assets/thumbs/arutemika.jpg","/hub-main/assets/thumbs/handfilm-home.jpg","/hub-main/assets/thumbs/handfilm-tutorial.jpg","/hub-main/assets/thumbs/handsandhead-store.jpg","/hub-main/assets/thumbs/rakib-article.jpg","/hub-main/assets/thumbs/rawx-ai-studio-alt.jpg","/hub-main/assets/thumbs/rawx-ai-studio.jpg","/hub-main/assets/thumbs/rawx-b2b.jpg","/hub-main/assets/thumbs/rawx-denim.jpg","/hub-main/assets/thumbs/rawx-home.jpg","/hub-main/assets/thumbs/rawx-jute.jpg","/hub-main/assets/thumbs/rawx-master-os.jpg","/hub-main/assets/thumbs/rawx-textiles.jpg","/hub-main/assets/thumbs/rmg-home.jpg","/hub-main/assets/thumbs/rmg.png","/hub-main/assets/workflow-architect/apps-script-node.jpeg","/hub-main/assets/workflow-architect/codespaces-node.jpeg","/hub-main/assets/workflow-architect/command-center.jpeg","/hub-main/assets/workflow-architect/data-strategy.jpeg","/hub-main/assets/workflow-architect/ecosystem-diagram.jpeg"];
(function() {
  const path = window.location.pathname.toLowerCase();
  const mode = path.includes('about') ? 'ABOUT' : (path.includes('b2b') ? 'B2B' : 'D2C');

  const css = document.createElement('style');
  css.textContent = `
    * { cursor: auto !important; box-sizing: border-box; }
    a, button, input, select { cursor: pointer !important; }
    input[type="text"], textarea { cursor: text !important; }
    html, body {
      background: #060608 !important;
      color: #f4f4f5 !important;
      overflow-x: hidden !important;
      margin: 0; padding: 0;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      -webkit-font-smoothing: antialiased;
    }

    /* Top Mode Switcher Bar + Yellow-to-Crimson Gradient Line */
    .lg-top-nav {
      position: sticky; top: 0; z-index: 95;
      display: flex; justify-content: center; align-items: center; gap: 28px; flex-wrap: wrap;
      padding: 14px 24px;
      background: rgba(6, 6, 8, 0.96); backdrop-filter: blur(18px);
      border-bottom: 2px solid transparent;
      border-image: linear-gradient(90deg, #eab308 0%, #f97316 45%, #e11d48 100%) 1;
      font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase;
    }
    .lg-top-nav a {
      color: #9ca3af; text-decoration: none; display: inline-flex; align-items: center; gap: 8px;
      transition: color 0.2s;
    }
    .lg-top-nav a:hover { color: #fff; }
    .lg-top-nav a.active { color: #eab308; font-weight: 700; }
    .lg-top-nav a.active::before {
      content: ""; width: 6px; height: 6px; border-radius: 50%; background: #e11d48;
    }

    /* Header Telemetry Bar (RAWX — SHAPEWEAR & LINGERIE DEPT. + 1778 Counters) */
    .lg-header {
      padding: 34px 36px 28px;
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 24px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }
    .lg-brand-title {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      font-size: clamp(34px, 4.5vw, 52px); font-weight: 900; letter-spacing: 0.04em;
      margin: 0 0 6px; color: #fff; line-height: 1;
    }
    .lg-brand-sub {
      font-size: 11px; letter-spacing: 0.2em; color: #9ca3af; text-transform: uppercase;
    }
    .lg-counters {
      display: flex; flex-wrap: wrap; gap: 28px; align-items: flex-end;
    }
    .lg-counter strong {
      display: block; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      font-size: 26px; font-weight: 900; color: #eab308; line-height: 1.1;
    }
    .lg-counter.neutral strong { color: #fff; }
    .lg-counter span {
      font-size: 9.5px; letter-spacing: 0.16em; color: #6b7280; text-transform: uppercase;
    }

    /* 4-Column Brutalist Protocol Grid (Matches Screenshot 01 - 04) */
    .lg-protocol-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      border-bottom: 1px solid rgba(255, 255, 255, 0.12);
    }
    @media (max-width: 1100px) { .lg-protocol-grid { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 640px) { .lg-protocol-grid { grid-template-columns: 1fr; } }

    .lg-col {
      padding: 28px 28px 30px;
      border-right: 1px solid rgba(255, 255, 255, 0.1);
      display: flex; flex-direction: column; justify-content: space-between; gap: 24px;
      position: relative;
      transition: background 0.3s ease;
    }
    .lg-col:last-child { border-right: none; }
    .lg-col.c1 { border-top: 3px solid #eab308; background: linear-gradient(180deg, rgba(234,179,8,0.06) 0%, transparent 45%); }
    .lg-col.c2 { border-top: 3px solid rgba(255,255,255,0.2); }
    .lg-col.c3 { border-top: 3px solid rgba(255,255,255,0.2); }
    .lg-col.c4 { border-top: 3px solid #e11d48; background: linear-gradient(180deg, rgba(225,29,72,0.16) 0%, rgba(225,29,72,0.04) 100%); }

    .lg-col-num { font-size: 11px; color: #6b7280; display: block; margin-bottom: 12px; }
    .lg-col.c1 .lg-col-num { color: #eab308; }
    .lg-col.c4 .lg-col-num { color: #e11d48; }
    .lg-col h2 {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      font-size: 16px; font-weight: 800; letter-spacing: 0.08em; margin: 0 0 14px; color: #fff;
    }
    .lg-col p {
      font-size: 12px; line-height: 1.75; color: #9ca3af; margin: 0;
    }
    .lg-list {
      list-style: none; padding: 0; margin: 0; font-size: 11px; line-height: 1.8; color: #9ca3af;
    }
    .lg-spec-rows {
      border-top: 1px solid rgba(255, 255, 255, 0.08);
    }
    .lg-spec-row {
      display: flex; justify-content: space-between; gap: 12px;
      padding: 10px 0; border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      font-size: 10.5px; letter-spacing: 0.1em;
    }
    .lg-spec-row span:first-child { color: #6b7280; }
    .lg-spec-row span:last-child { color: #e5e7eb; font-weight: 700; text-align: right; }

    .lg-cta-btn {
      display: flex; justify-content: space-between; align-items: center; width: 100%;
      padding: 15px 18px; background: #e11d48; border: none; color: #fff;
      font-family: inherit; font-size: 11px; font-weight: 800; letter-spacing: 0.16em;
      text-transform: uppercase; text-decoration: none;
      transition: background 0.2s, transform 0.2s;
    }
    .lg-cta-btn:hover { background: #be123c; transform: translateY(-2px); }

    /* =========================================================================
       NEW FEATURE 1: AUTO-GLIDING KINETIC VIDEO & EDITORIAL SLIDER
       ========================================================================= */
    .lg-slider-sec {
      padding: 44px 0; border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      background: #07070a;
    }
    .lg-sec-bar {
      padding: 0 36px 20px; display: flex; flex-wrap: wrap;
      justify-content: space-between; align-items: flex-end; gap: 16px;
    }
    .lg-rail {
      display: flex; gap: 16px; overflow-x: auto; padding: 6px 36px 16px;
      scrollbar-width: thin; scrollbar-color: #eab308 #111;
    }
    .lg-rail::-webkit-scrollbar { height: 4px; }
    .lg-rail::-webkit-scrollbar-thumb { background: #eab308; }
    .lg-rail .lg-card { flex: 0 0 275px; }

    /* =========================================================================
       NEW FEATURE 2: INTERACTIVE 1,778-ASSET REGISTRY, TAGS, SEARCH & BOARD PINNING
       ========================================================================= */
    .lg-registry-toolbar {
      position: sticky; top: 47px; z-index: 85;
      padding: 14px 36px; background: rgba(8, 8, 11, 0.96); backdrop-filter: blur(18px);
      border-bottom: 1px solid rgba(255, 255, 255, 0.12);
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px;
    }
    .lg-tags { display: flex; flex-wrap: wrap; gap: 6px; }
    .lg-tag-btn {
      padding: 7px 13px; background: #111116; border: 1px solid rgba(255,255,255,0.16);
      color: #d1d5db; font-family: inherit; font-size: 10px; letter-spacing: 0.12em;
      text-transform: uppercase; transition: all 0.2s;
    }
    .lg-tag-btn.active, .lg-tag-btn:hover {
      background: #eab308; border-color: #eab308; color: #060608; font-weight: 800;
    }
    .lg-tag-btn.board-btn {
      background: rgba(225, 29, 72, 0.18); border-color: #e11d48; color: #fff;
    }
    .lg-search {
      padding: 8px 14px; background: #111116; border: 1px solid rgba(255,255,255,0.2);
      color: #fff; font-family: inherit; font-size: 11px; min-width: 230px;
    }

    .lg-grid-wrap { padding: 36px; }
    .lg-grid {
      display: grid; grid-template-columns: repeat(auto-fill, minmax(265px, 1fr)); gap: 18px;
    }

    /* 3D Tilt & Hover Video Specimen Card */
    .lg-card {
      position: relative; background: #0d0d11; border: 1px solid rgba(255, 255, 255, 0.12);
      overflow: hidden;
      transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.25s, box-shadow 0.3s;
    }
    .lg-card:hover {
      transform: translateY(-6px) scale(1.02);
      border-color: #eab308;
      box-shadow: 0 20px 42px rgba(0, 0, 0, 0.85), 0 0 22px rgba(234, 179, 8, 0.22);
      z-index: 5;
    }
    .lg-media {
      position: relative; aspect-ratio: 3/4; background: #121218; overflow: hidden;
    }
    .lg-media video {
      position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1;
    }
    .lg-media img {
      position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 2;
      transition: opacity 0.3s ease, transform 0.6s ease;
    }
    .lg-card:hover .lg-media img { transform: scale(1.07); }
    .lg-card:hover .lg-media img.vid-ready { opacity: 0; }

    .lg-card-actions {
      position: absolute; top: 10px; right: 10px; z-index: 4; display: flex; gap: 6px;
    }
    .lg-icon-btn {
      width: 30px; height: 30px; background: rgba(6, 6, 8, 0.85);
      border: 1px solid rgba(255, 255, 255, 0.22); color: #fff;
      font-size: 12px; display: flex; align-items: center; justify-content: center;
      transition: all 0.2s;
    }
    .lg-icon-btn:hover, .lg-icon-btn.pinned {
      background: #e11d48; border-color: #e11d48; color: #fff;
    }
    .lg-icon-btn.faved {
      background: #eab308; border-color: #eab308; color: #060608;
    }
    .lg-badge {
      position: absolute; top: 10px; left: 10px; z-index: 4;
      background: rgba(6, 6, 8, 0.85); border: 1px solid rgba(255, 255, 255, 0.18);
      color: #eab308; font-size: 9px; padding: 4px 8px;
    }
    .lg-card-foot {
      padding: 12px 14px; border-top: 1px solid rgba(255, 255, 255, 0.08);
      display: flex; justify-content: space-between; align-items: center; font-size: 10px;
    }

    /* Buying Board & Inquiry Drawer */
    .lg-drawer {
      position: fixed; inset: 0; z-index: 120; background: rgba(0, 0, 0, 0.85);
      backdrop-filter: blur(12px); display: none; justify-content: flex-end;
    }
    .lg-drawer.open { display: flex; }
    .lg-drawer-box {
      width: 100%; max-width: 460px; height: 100%; background: #0b0b0f;
      border-left: 1px solid #eab308; padding: 28px 24px;
      display: flex; flex-direction: column; justify-content: space-between; overflow-y: auto;
    }
  `;
  document.head.appendChild(css);

  // State for Favorites & Pinned Buying Board (persists in sessionStorage)
  const favs = new Set(JSON.parse(sessionStorage.getItem('rawx_lg_favs') || '[]'));
  const board = new Set(JSON.parse(sessionStorage.getItem('rawx_lg_board') || '[]'));

  function syncCounters(totalCount, visibleCount) {
    const elTotal = document.getElementById('lg-cnt-total');
    const elVis = document.getElementById('lg-cnt-vis');
    const elFav = document.getElementById('lg-cnt-fav');
    const elBrd = document.getElementById('lg-cnt-brd');
    if (elTotal && totalCount) elTotal.textContent = totalCount;
    if (elVis && visibleCount !== undefined) elVis.textContent = visibleCount;
    if (elFav) elFav.textContent = favs.size;
    if (elBrd) elBrd.textContent = board.size;
    sessionStorage.setItem('rawx_lg_favs', JSON.stringify(Array.from(favs)));
    sessionStorage.setItem('rawx_lg_board', JSON.stringify(Array.from(board)));
  }

  window.lgToggleFav = function(e, id, btn) {
    e.stopPropagation();
    if (favs.has(id)) { favs.delete(id); btn.classList.remove('faved'); }
    else { favs.add(id); btn.classList.add('faved'); }
    syncCounters();
  };

  window.lgToggleBoard = function(e, id, btn) {
    e.stopPropagation();
    if (board.has(id)) { board.delete(id); btn.classList.remove('pinned'); }
    else { board.add(id); btn.classList.add('pinned'); }
    syncCounters();
  };

  // Hardware Video Pool (Max 4 concurrent video decoders for locked 60fps)
  const liveVideos = new Set();
  window.lgPlay = function(card) {
    const v = card.querySelector('video');
    const img = card.querySelector('img');
    if (!v) return;
    if (!v.src && v.dataset.src) v.src = v.dataset.src;
    if (liveVideos.size >= 4) {
      const oldest = liveVideos.values().next().value;
      if (oldest && oldest !== v) { oldest.pause(); liveVideos.delete(oldest); }
    }
    liveVideos.add(v);
    v.play().then(() => { if (img) img.classList.add('vid-ready'); }).catch(() => {});
  };
  window.lgPause = function(card) {
    const v = card.querySelector('video');
    const img = card.querySelector('img');
    if (img) img.classList.remove('vid-ready');
    if (!v) return;
    v.pause();
    liveVideos.delete(v);
  };

  const TAG_LIST = ['BODYSUIT', 'SHAPEWEAR', '2-PIECE SET', 'BRALETTE', 'THONG / BRIEF', 'HARNESS', 'MESH / LACE'];

  function getTag(idx) {
    return TAG_LIST[idx % TAG_LIST.length];
  }

  function makeCard(img, vid, idx) {
    const id = 'SL-' + String(idx + 1).padStart(4, '0');
    const tag = getTag(idx);
    const pos = idx % 2 === 0 ? '50% 22%' : '50% 62%';
    const isFav = favs.has(id) ? 'faved' : '';
    const isPin = board.has(id) ? 'pinned' : '';

    return `
      <div class="lg-card" onmouseenter="lgPlay(this)" onmouseleave="lgPause(this)">
        <div class="lg-media">
          <span class="lg-badge">${tag}</span>
          <div class="lg-card-actions">
            <button type="button" class="lg-icon-btn ${isFav}" title="Favorite" onclick="lgToggleFav(event,'${id}',this)">★</button>
            <button type="button" class="lg-icon-btn ${isPin}" title="Pin to Buying Board" onclick="lgToggleBoard(event,'${id}',this)">+</button>
          </div>
          ${vid ? `<video data-src="${vid}" src="${vid}#t=0.2" style="object-position:${pos}" muted loop playsinline preload="metadata" onerror="this.remove()"></video>` : ''}
          ${img ? `<img src="${img}" style="object-position:${pos}" loading="lazy" onerror="this.remove()" />` : ''}
        </div>
        <div class="lg-card-foot">
          <span style="color:#fff;font-weight:700;">${id}</span>
          <span style="color:#eab308;">${vid ? '▶ LIVE MOTION' : 'SPEC ATTACHED'}</span>
        </div>
      </div>
    `;
  }

  function buildTerminal() {
    // Clear legacy blank/broken layout so the new Shapewear & Lingerie Terminal renders cleanly
    document.body.innerHTML = '';

    const shell = document.createElement('div');
    shell.innerHTML = `
      <!-- Top Switcher Bar with Yellow-to-Crimson Gradient Divider -->
      <nav class="lg-top-nav">
        <a href="/hub-main/">D2C STOREFRONT →</a>
        <a href="/rawx-lingerie-main/" class="${mode !== 'ABOUT' ? 'active' : ''}">B2B TERMINAL</a>
        <a href="/hub-main/index-about.html" class="${mode === 'ABOUT' ? 'active' : ''}">ARCHIVE / ABOUT →</a>
        <a href="/">← MASTER PORTAL</a>
      </nav>

      <!-- Header & Live Counters -->
      <header class="lg-header">
        <div>
          <h1 class="lg-brand-title">RAWX</h1>
          <div class="lg-brand-sub">SHAPEWEAR &amp; LINGERIE DEPT.</div>
        </div>
        <div class="lg-counters">
          <div class="lg-counter"><strong id="lg-cnt-total">${Math.max(1778, SEED_IMGS.length)}</strong><span>TOTAL FILES</span></div>
          <div class="lg-counter"><strong id="lg-cnt-vis">${Math.max(1778, SEED_IMGS.length)}</strong><span>VISIBLE</span></div>
          <div class="lg-counter"><strong id="lg-cnt-tags">${TAG_LIST.length}</strong><span>TAGS</span></div>
          <div class="lg-counter neutral"><strong id="lg-cnt-fav">${favs.size}</strong><span>FAVS</span></div>
          <div class="lg-counter neutral"><strong id="lg-cnt-brd">${board.size}</strong><span>BOARDS</span></div>
        </div>
      </header>

      <!-- 4-Column Brutalist Protocol Grid (01 - 04) -->
      <section class="lg-protocol-grid">
        <div class="lg-col c1">
          <div>
            <span class="lg-col-num">01</span>
            <h2>PROTOCOL OVERVIEW</h2>
            <p>This terminal replaces the sales call. Browse the live asset registry, pin references to a board, and submit a structured inquiry — no back-and-forth on email threads.</p>
          </div>
          <ul class="lg-list">
            <li>— Live photography &amp; motion registry, tagged by construction</li>
            <li>— Boards persist per session for buying teams</li>
            <li>— Inquiry form routes straight to Dhaka production</li>
          </ul>
        </div>

        <div class="lg-col c2">
          <div>
            <span class="lg-col-num">02</span>
            <h2>TECHNICAL BLUEPRINT</h2>
            <p>Every asset carries its own spec sheet — material, MOQ, sizing, colorway count — pulled at the point of inquiry, not negotiated after.</p>
          </div>
          <div class="lg-spec-rows">
            <div class="lg-spec-row"><span>MATERIAL SPECS</span><span>ATTACHED / FRAME</span></div>
            <div class="lg-spec-row"><span>MOQ</span><span>120 PCS / STYLE</span></div>
            <div class="lg-spec-row"><span>LEAD TIME</span><span>72H SAMPLE / 25D BULK</span></div>
            <div class="lg-spec-row"><span>ORIGIN</span><span>DHAKA, BD</span></div>
          </div>
        </div>

        <div class="lg-col c3">
          <div>
            <span class="lg-col-num">03</span>
            <h2>WORKFLOW AUTOMATION</h2>
            <p>Inquiries submitted here route directly into production scheduling — no manual re-entry, no lost leads sitting in an inbox.</p>
          </div>
          <div style="font-size:10px;letter-spacing:0.12em;color:#6b7280;line-height:1.9;">
            BOARD PINNED → INQUIRY SENT →<br/>QUOTE ROUTED → PRODUCTION QUEUE
          </div>
        </div>

        <div class="lg-col c4">
          <div>
            <span class="lg-col-num">04</span>
            <h2>START A REQUEST</h2>
            <p>Already know what you're sourcing? Skip the browse — pin a reference and open the inquiry form directly from any asset.</p>
          </div>
          <a href="#lg-registry-root" class="lg-cta-btn"><span>JUMP TO REGISTRY</span><span>→</span></a>
        </div>
      </section>

      <!-- New Feature: Auto-Gliding Live Motion Slider -->
      <section class="lg-slider-sec">
        <div class="lg-sec-bar">
          <div>
            <span style="font-size:10px;letter-spacing:0.16em;color:#eab308;display:block;margin-bottom:4px;">LIVE STUDIO MOTION // AUTO-GLIDING REEL</span>
            <h2 style="font-family:-apple-system,sans-serif;font-size:clamp(22px,3vw,34px);font-weight:900;margin:0;">SHAPEWEAR &amp; CONTOUR RUNWAY</h2>
          </div>
          <div style="display:flex;gap:8px;">
            <button type="button" class="lg-tag-btn" onclick="document.getElementById('lg-motion-rail').scrollBy({left:-600,behavior:'smooth'})">← PREV</button>
            <button type="button" class="lg-tag-btn" onclick="document.getElementById('lg-motion-rail').scrollBy({left:600,behavior:'smooth'})">NEXT →</button>
          </div>
        </div>
        <div id="lg-motion-rail" class="lg-rail"></div>
      </section>

      <!-- Sticky Filter, Search & Buying Board Toolbar -->
      <div id="lg-registry-root" class="lg-registry-toolbar">
        <div class="lg-tags" id="lg-tag-filters">
          <button type="button" class="lg-tag-btn active" data-tag="ALL">ALL ASSETS</button>
          ${TAG_LIST.map(t => `<button type="button" class="lg-tag-btn" data-tag="${t}">${t}</button>`).join('')}
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
          <input type="text" id="lg-search-box" class="lg-search" placeholder="SEARCH SPECIMEN ID OR TAG..." />
          <button type="button" id="lg-open-board" class="lg-tag-btn board-btn">OPEN BUYING BOARD (<span id="lg-btn-brd-cnt">${board.size}</span>) →</button>
        </div>
      </div>

      <!-- Infinite Auto-Loading Asset Registry Grid -->
      <section class="lg-grid-wrap">
        <div id="lg-asset-grid" class="lg-grid"></div>
        <div id="lg-sentinel" style="padding:40px 0;text-align:center;font-size:11px;color:#eab308;">SCROLL TO STREAM MORE SPECIMENS...</div>
      </section>

      <!-- Buying Board & Direct Production Routing Drawer -->
      <div id="lg-board-drawer" class="lg-drawer">
        <div class="lg-drawer-box">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(255,255,255,0.12);padding-bottom:14px;margin-bottom:18px;">
              <span style="font-size:11px;color:#eab308;letter-spacing:0.14em;">PINNED BUYING BOARD</span>
              <button type="button" id="lg-close-board" class="lg-tag-btn">CLOSE ✕</button>
            </div>
            <div id="lg-board-list" style="font-size:12px;color:#d1d5db;margin-bottom:20px;line-height:1.7;"></div>
            <label style="font-size:10px;color:#9ca3af;display:block;margin-bottom:6px;">BRAND / BUYING TEAM</label>
            <input type="text" id="lg-buyer-brand" class="lg-search" style="width:100%;margin-bottom:14px;" placeholder="Enter Brand or Company Name" />
            <label style="font-size:10px;color:#9ca3af;display:block;margin-bottom:6px;">TARGET QTY &amp; TECH NOTES</label>
            <textarea id="lg-buyer-notes" class="lg-search" style="width:100%;height:80px;" placeholder="MOQ 120 pcs/style, custom GSM, colorways..."></textarea>
          </div>
          <button type="button" id="lg-dispatch-quote" class="lg-cta-btn"><span>ROUTE TO DHAKA PRODUCTION</span><span>→</span></button>
        </div>
      </div>
    `;
    document.body.appendChild(shell);

    // Populate Auto-Gliding Motion Rail
    const rail = document.getElementById('lg-motion-rail');
    let railHtml = '';
    for (let i = 0; i < 18; i++) {
      const img = SEED_IMGS.length ? SEED_IMGS[i % SEED_IMGS.length] : '';
      const vid = SEED_VIDS.length ? SEED_VIDS[i % SEED_VIDS.length] : '';
      railHtml += makeCard(img, vid, i);
    }
    rail.innerHTML = railHtml;

    let railPaused = false;
    rail.addEventListener('mouseenter', () => railPaused = true);
    rail.addEventListener('mouseleave', () => railPaused = false);
    function glideRail() {
      if (!railPaused && rail.offsetParent !== null) {
        rail.scrollLeft += 0.65;
        if (rail.scrollLeft >= rail.scrollWidth - rail.clientWidth - 2) rail.scrollLeft = 0;
      }
      requestAnimationFrame(glideRail);
    }
    requestAnimationFrame(glideRail);

    // Infinite Grid + Tag Filter + Search
    let allImgs = SEED_IMGS.slice();
    let allVids = SEED_VIDS.slice();
    let activeTag = 'ALL';
    let searchQuery = '';
    let cursor = 0;

    function renderBatch(reset) {
      const grid = document.getElementById('lg-asset-grid');
      if (reset) { grid.innerHTML = ''; cursor = 0; }
      const total = Math.max(1778, allImgs.length);
      let added = 0;
      let html = '';

      while (added < 20 && cursor < total) {
        const idx = cursor++;
        const id = 'SL-' + String(idx + 1).padStart(4, '0');
        const tag = getTag(idx);
        const matchTag = activeTag === 'ALL' || tag === activeTag;
        const matchSearch = !searchQuery || id.includes(searchQuery) || tag.includes(searchQuery);
        if (matchTag && matchSearch) {
          const img = allImgs.length ? allImgs[idx % allImgs.length] : '';
          const vid = allVids.length ? allVids[idx % allVids.length] : '';
          html += makeCard(img, vid, idx);
          added++;
        }
      }
      grid.insertAdjacentHTML('beforeend', html);
      syncCounters(total, activeTag === 'ALL' && !searchQuery ? total : grid.children.length);
    }

    renderBatch(true);
    new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) renderBatch(false);
    }, { rootMargin: '600px' }).observe(document.getElementById('lg-sentinel'));

    document.querySelectorAll('#lg-tag-filters .lg-tag-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#lg-tag-filters .lg-tag-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeTag = btn.dataset.tag;
        renderBatch(true);
      });
    });

    document.getElementById('lg-search-box').addEventListener('input', (e) => {
      searchQuery = (e.target.value || '').trim().toUpperCase();
      renderBatch(true);
    });

    // Buying Board Drawer Handlers
    const drawer = document.getElementById('lg-board-drawer');
    document.getElementById('lg-open-board').onclick = () => {
      const items = Array.from(board);
      document.getElementById('lg-board-list').innerHTML = items.length
        ? `<strong>PINNED SPECIMENS (${items.length}):</strong><br/>` + items.join(', ')
        : 'No specimens pinned yet. Click <strong>+</strong> on any card to add it to your buying board.';
      drawer.classList.add('open');
    };
    document.getElementById('lg-close-board').onclick = () => drawer.classList.remove('open');
    drawer.onclick = (e) => { if (e.target === drawer) drawer.classList.remove('open'); };

    document.getElementById('lg-dispatch-quote').onclick = () => {
      const brand = document.getElementById('lg-buyer-brand').value || 'Buying Team';
      const notes = document.getElementById('lg-buyer-notes').value || 'MOQ 120 Inquiry';
      const pinned = Array.from(board).join(', ') || 'General Shapewear & Lingerie Registry';
      const msg = encodeURIComponent(`RAWX Shapewear & Lingerie B2B Inquiry\nBrand: ${brand}\nPinned Board: ${pinned}\nNotes: ${notes}`);
      window.open(`https://wa.me/8801711000000?text=${msg}`, '_blank');
    };

    // Hydrate full manifest asynchronously
    fetch('/rawx-root/lingerie-manifest.json').then(r => r.json()).then(d => {
      if (d.images && d.images.length) allImgs = d.images;
      if (d.videos && d.videos.length) allVids = d.videos;
      syncCounters(Math.max(1778, allImgs.length));
    }).catch(() => {});
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', buildTerminal);
  else buildTerminal();
})();
