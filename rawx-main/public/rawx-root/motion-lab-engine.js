const ML_VIDEOS = ["/rawx-lingerie-main/assets/videos/ash (1).mp4","/rawx-lingerie-main/assets/videos/ash (10).mp4","/rawx-lingerie-main/assets/videos/ash (11).mp4","/rawx-lingerie-main/assets/videos/ash (12).mp4","/rawx-lingerie-main/assets/videos/ash (2).mp4","/rawx-lingerie-main/assets/videos/ash (3).mp4","/rawx-lingerie-main/assets/videos/ash (4).mp4","/rawx-lingerie-main/assets/videos/ash (5).mp4","/rawx-lingerie-main/assets/videos/ash (6).mp4","/rawx-lingerie-main/assets/videos/ash (7).mp4","/rawx-lingerie-main/assets/videos/ash (8).mp4","/rawx-lingerie-main/assets/videos/ash (9).mp4","/rawx-lingerie-main/assets/videos/generated_video (28).mp4","/rawx-lingerie-main/assets/videos/ileana (1).mp4","/rawx-lingerie-main/assets/videos/ileana (2).mp4","/rawx-lingerie-main/assets/videos/ileana (3).mp4","/rawx-lingerie-main/assets/videos/ileana (4).mp4","/rawx-lingerie-main/assets/videos/kareena-k (1).mp4","/rawx-lingerie-main/assets/videos/kareena-k (10).mp4","/rawx-lingerie-main/assets/videos/kareena-k (11).mp4","/rawx-lingerie-main/assets/videos/kareena-k (12).mp4","/rawx-lingerie-main/assets/videos/kareena-k (13).mp4","/rawx-lingerie-main/assets/videos/kareena-k (14).mp4","/rawx-lingerie-main/assets/videos/kareena-k (15).mp4","/rawx-lingerie-main/assets/videos/kareena-k (16).mp4","/rawx-lingerie-main/assets/videos/kareena-k (17).mp4","/rawx-lingerie-main/assets/videos/kareena-k (18).mp4","/rawx-lingerie-main/assets/videos/kareena-k (19).mp4","/rawx-lingerie-main/assets/videos/kareena-k (2).mp4","/rawx-lingerie-main/assets/videos/kareena-k (20).mp4","/rawx-lingerie-main/assets/videos/kareena-k (21).mp4","/rawx-lingerie-main/assets/videos/kareena-k (22).mp4","/rawx-lingerie-main/assets/videos/kareena-k (23).mp4","/rawx-lingerie-main/assets/videos/kareena-k (24).mp4","/rawx-lingerie-main/assets/videos/kareena-k (25).mp4","/rawx-lingerie-main/assets/videos/kareena-k (26).mp4","/rawx-lingerie-main/assets/videos/kareena-k (27).mp4","/rawx-lingerie-main/assets/videos/kareena-k (28).mp4","/rawx-lingerie-main/assets/videos/kareena-k (29).mp4","/rawx-lingerie-main/assets/videos/kareena-k (3).mp4","/rawx-lingerie-main/assets/videos/kareena-k (30).mp4","/rawx-lingerie-main/assets/videos/kareena-k (4).mp4","/rawx-lingerie-main/assets/videos/kareena-k (5).mp4","/rawx-lingerie-main/assets/videos/kareena-k (6).mp4","/rawx-lingerie-main/assets/videos/kareena-k (7).mp4","/rawx-lingerie-main/assets/videos/kareena-k (8).mp4","/rawx-lingerie-main/assets/videos/kareena-k (9).mp4","/rawx-lingerie-main/assets/videos/nayanthara (1).mp4","/rawx-lingerie-main/assets/videos/nayanthara (2).mp4","/rawx-lingerie-main/assets/videos/nayanthara (3).mp4","/rawx-lingerie-main/assets/videos/nayanthara (4).mp4","/rawx-lingerie-main/assets/videos/nayanthara (5).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (1).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (10).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (11).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (12).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (13).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (14).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (15).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (16).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (17).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (18).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (19).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (2).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (20).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (3).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (4).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (5).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (6).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (7).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (8).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (9).mp4","/rawx-lingerie-main/assets/videos/rawx-bolly-new (1).mp4","/rawx-lingerie-main/assets/videos/rawx-bolly-new (10).mp4","/rawx-lingerie-main/assets/videos/rawx-bolly-new (11).mp4","/rawx-lingerie-main/assets/videos/rawx-bolly-new (12).mp4","/rawx-lingerie-main/assets/videos/rawx-bolly-new (13).mp4","/rawx-lingerie-main/assets/videos/rawx-bolly-new (14).mp4","/rawx-lingerie-main/assets/videos/rawx-bolly-new (15).mp4","/rawx-lingerie-main/assets/videos/rawx-bolly-new (16).mp4"];
(function() {
  const css = document.createElement('style');
  css.textContent = `
    * { cursor: auto !important; box-sizing: border-box; }
    a, button, select { cursor: pointer !important; }
    html, body, #root, main {
      height: auto !important;
      min-height: 100vh !important;
      max-height: none !important;
      overflow-y: auto !important;
      overflow-x: hidden !important;
      background: #060608 !important;
      color: #f4f4f5 !important;
      margin: 0 !important;
      padding: 0 !important;
    }

    /* Compact Single-Row Inline Top Bar (Fixes full-width stretched PANELS & SIGN IN buttons) */
    header, nav {
      position: sticky !important; top: 0 !important; z-index: 90 !important;
      display: flex !important; flex-direction: row !important; align-items: center !important;
      justify-content: flex-start !important; flex-wrap: wrap !important;
      gap: 8px !important; padding: 10px 20px !important;
      background: rgba(6,6,8,0.95) !important; backdrop-filter: blur(18px) !important;
      border-bottom: 1px solid rgba(225,29,72,0.35) !important;
      width: 100% !important;
    }
    header > *, nav > * {
      width: auto !important;
      flex: 0 0 auto !important;
    }
    header button, header a, header select, nav button, nav a, nav select {
      display: inline-flex !important; align-items: center !important; justify-content: center !important;
      width: auto !important; max-width: fit-content !important;
      padding: 7px 12px !important;
      font-size: 10px !important; letter-spacing: 0.12em !important;
      border: 1px solid rgba(255,255,255,0.18) !important;
      background: #111116 !important; color: #f4f4f5 !important;
      border-radius: 2px !important; white-space: nowrap !important;
      margin: 0 !important;
      transition: all 0.2s ease !important;
    }
    header button:hover, header a:hover, nav button:hover, nav a:hover {
      border-color: #e11d48 !important; background: #e11d48 !important; color: #fff !important;
    }

    /* Collapse empty desktop canvas box so video grid sits immediately visible */
    .os-desktop, .workspace, [class*="canvas-stage"] {
      min-height: 0 !important; height: auto !important; padding: 0 !important; margin: 0 !important;
    }
    .window:empty, [class*="panel"]:empty { display: none !important; }

    /* Clean Floating Bottom Control Dock */
    [class*="dock"], [class*="footer-bar"], [class*="bottom-bar"] {
      position: fixed !important; bottom: 12px !important; left: 50% !important;
      transform: translateX(-50%) !important; z-index: 95 !important;
      display: flex !important; flex-wrap: nowrap !important; gap: 8px !important; align-items: center !important;
      background: rgba(10,10,14,0.92) !important; backdrop-filter: blur(16px) !important;
      padding: 7px 12px !important; border: 1px solid rgba(225,29,72,0.4) !important;
      width: auto !important; max-width: 96vw !important;
    }

    /* Dedicated Motion Lab Video Showcase & Sliders */
    #ml-cinema-root {
      padding: 28px 24px 100px;
      max-width: 1480px;
      margin: 0 auto;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    }
    .ml-head {
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end;
      gap: 14px; margin-bottom: 20px; padding-bottom: 14px;
      border-bottom: 1px solid rgba(255,255,255,0.12);
    }
    .ml-tag {
      font-family: ui-monospace, monospace; font-size: 10px; letter-spacing: 0.16em;
      color: #e11d48; text-transform: uppercase; display: block; margin-bottom: 4px;
    }
    .ml-title {
      font-size: clamp(22px, 3.4vw, 40px); font-weight: 900; margin: 0;
      text-transform: uppercase; letter-spacing: -0.02em;
    }
    .ml-controls { display: flex; flex-wrap: wrap; gap: 6px; }
    .ml-pill {
      padding: 7px 13px; background: #121217; border: 1px solid rgba(255,255,255,0.18);
      color: #e5e7eb; font-family: ui-monospace, monospace; font-size: 10px;
      letter-spacing: 0.12em; text-transform: uppercase; transition: all 0.2s;
    }
    .ml-pill.active, .ml-pill:hover { background: #e11d48; border-color: #e11d48; color: #fff; }

    .ml-rail {
      display: flex; gap: 16px; overflow-x: auto; padding: 6px 0 18px; margin-bottom: 36px;
      scrollbar-width: thin; scrollbar-color: #e11d48 #111;
    }
    .ml-rail::-webkit-scrollbar { height: 4px; }
    .ml-rail::-webkit-scrollbar-thumb { background: #e11d48; }
    .ml-rail .ml-card { flex: 0 0 300px; }

    .ml-grid {
      display: grid; grid-template-columns: repeat(auto-fill, minmax(290px, 1fr)); gap: 18px;
    }
    .ml-card {
      background: #0d0d12; border: 1px solid rgba(255,255,255,0.12);
      overflow: hidden;
      transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s, box-shadow 0.35s;
    }
    .ml-card:hover {
      transform: translateY(-6px) scale(1.02);
      border-color: #e11d48;
      box-shadow: 0 18px 38px rgba(0,0,0,0.85), 0 0 22px rgba(225,29,72,0.3);
    }
    .ml-vid-wrap { position: relative; aspect-ratio: 16 / 10; background: #09090c; overflow: hidden; }
    .ml-vid-wrap video { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.6s ease; }
    .ml-card:hover .ml-vid-wrap video { transform: scale(1.05); }
    .ml-badge {
      position: absolute; top: 8px; left: 8px; z-index: 3;
      background: rgba(6,6,8,0.85); border: 1px solid rgba(225,29,72,0.5);
      color: #fff; font-family: ui-monospace, monospace; font-size: 9px; padding: 3px 7px;
    }
    .ml-meta {
      padding: 11px 13px; display: flex; justify-content: space-between; align-items: center;
      font-family: ui-monospace, monospace; font-size: 10px; color: #9ca3af;
      border-top: 1px solid rgba(255,255,255,0.08);
    }

    .ml-modal {
      position: fixed; inset: 0; background: rgba(0,0,0,0.92); backdrop-filter: blur(12px);
      z-index: 150; display: none; align-items: center; justify-content: center; padding: 24px;
    }
    .ml-modal.open { display: flex; }
    .ml-modal-inner {
      width: 100%; max-width: 1040px; background: #0b0b0f; border: 1px solid rgba(225,29,72,0.45);
      padding: 16px;
    }
    .ml-modal-inner video { width: 100%; max-height: 78vh; background: #000; display: block; }
  `;
  document.head.appendChild(css);

  const pool = new Set();
  window.mlPlay = function(card) {
    const v = card.querySelector('video');
    if (!v) return;
    if (pool.size >= 4) {
      const oldest = pool.values().next().value;
      if (oldest && oldest !== v) { oldest.pause(); pool.delete(oldest); }
    }
    pool.add(v);
    v.play().catch(() => {});
  };
  window.mlPause = function(card) {
    const v = card.querySelector('video');
    if (!v) return;
    v.pause();
    pool.delete(v);
  };

  window.mlOpen = function(src, label) {
    let modal = document.getElementById('ml-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'ml-modal';
      modal.className = 'ml-modal';
      modal.onclick = e => { if (e.target === modal) { document.getElementById('ml-modal-v').pause(); modal.classList.remove('open'); } };
      modal.innerHTML = `
        <div class="ml-modal-inner">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;font-family:monospace;font-size:11px;">
            <span id="ml-modal-title" style="color:#e11d48;"></span>
            <button onclick="document.getElementById('ml-modal-v').pause();document.getElementById('ml-modal').classList.remove('open');" class="ml-pill">CLOSE ✕</button>
          </div>
          <video id="ml-modal-v" controls autoplay loop playsinline></video>
        </div>
      `;
      document.body.appendChild(modal);
    }
    document.getElementById('ml-modal-title').textContent = label;
    const v = document.getElementById('ml-modal-v');
    v.src = src;
    modal.classList.add('open');
    v.play().catch(() => {});
  };

  function getCategory(src) {
    const s = src.toLowerCase();
    if (s.includes('deeper')) return 'DEEPER';
    if (s.includes('xvideos')) return 'XVIDEOS';
    const parts = src.split('/').filter(Boolean);
    return parts.length > 1 ? parts[parts.length - 2].toUpperCase() : 'MOTION LAB';
  }

  function makeVidCard(src, idx) {
    const cat = getCategory(src);
    const fileName = decodeURIComponent(src.split('/').pop().replace(/\.[^.]+$/, '')).slice(0, 26);
    return `
      <div class="ml-card" onclick="mlOpen('${src}','${cat} // ${fileName}')" onmouseenter="mlPlay(this)" onmouseleave="mlPause(this)">
        <div class="ml-vid-wrap">
          <span class="ml-badge">${cat}</span>
          <video src="${src}#t=0.5" muted loop playsinline preload="metadata" onerror="this.closest('.ml-card').remove()"></video>
        </div>
        <div class="ml-meta">
          <span>${fileName || 'CLIP #' + (idx + 1)}</span>
          <span style="color:#e11d48;">▶ EXPAND</span>
        </div>
      </div>
    `;
  }

  function buildStream() {
    if (!ML_VIDEOS.length || document.getElementById('ml-cinema-root')) return;

    // Hide giant empty black boxes above the stream
    document.querySelectorAll('div').forEach(d => {
      if (d.offsetHeight > 220 && d.innerText.trim() === '' && !d.querySelector('video, img, canvas')) {
        d.style.display = 'none';
      }
    });

    const root = document.createElement('section');
    root.id = 'ml-cinema-root';
    const cats = ['ALL', ...Array.from(new Set(ML_VIDEOS.map(getCategory))).slice(0, 8)];

    root.innerHTML = `
      <div class="ml-head">
        <div>
          <span class="ml-tag">MOTION LAB // DEDICATED VIDEO STREAM (${ML_VIDEOS.length} CLIPS)</span>
          <h2 class="ml-title">KINETIC CLIP SLIDER &amp; VAULT</h2>
        </div>
        <div class="ml-controls" id="ml-filters">
          ${cats.map((c, i) => `<button class="ml-pill ${i===0?'active':''}" data-cat="${c}">${c}</button>`).join('')}
        </div>
      </div>
      <div id="ml-slider" class="ml-rail">
        ${ML_VIDEOS.slice(0, 20).map((v, i) => makeVidCard(v, i)).join('')}
      </div>
      <div class="ml-head" style="margin-top:20px;">
        <div>
          <span class="ml-tag">INFINITE SCROLL ARCHIVE</span>
          <h2 class="ml-title" style="font-size:clamp(20px,3vw,32px);">ALL MOTION LAB &amp; FOLDER CLIPS</h2>
        </div>
        <span id="ml-count" style="font-family:monospace;font-size:11px;color:#9ca3af;"></span>
      </div>
      <div id="ml-grid" class="ml-grid"></div>
      <div id="ml-sentinel" style="padding:36px 0;text-align:center;font-family:monospace;font-size:11px;color:#e11d48;">SCROLL TO LOAD MORE CLIPS...</div>
    `;
    document.body.appendChild(root);

    const slider = document.getElementById('ml-slider');
    let paused = false;
    slider.addEventListener('mouseenter', () => paused = true);
    slider.addEventListener('mouseleave', () => paused = false);
    function glide() {
      if (!paused && slider.offsetParent !== null) {
        slider.scrollLeft += 0.65;
        if (slider.scrollLeft >= slider.scrollWidth - slider.clientWidth - 2) slider.scrollLeft = 0;
      }
      requestAnimationFrame(glide);
    }
    requestAnimationFrame(glide);

    let filtered = ML_VIDEOS.slice();
    let rendered = 0;
    function renderMore() {
      const grid = document.getElementById('ml-grid');
      const slice = filtered.slice(rendered, rendered + 16);
      grid.insertAdjacentHTML('beforeend', slice.map((v, i) => makeVidCard(v, rendered + i)).join(''));
      rendered += slice.length;
      document.getElementById('ml-count').textContent = `SHOWING ${rendered} OF ${filtered.length} VIDEOS`;
      if (rendered >= filtered.length) document.getElementById('ml-sentinel').textContent = `ALL ${filtered.length} VIDEOS LOADED`;
    }

    document.querySelectorAll('#ml-filters .ml-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#ml-filters .ml-pill').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.dataset.cat;
        filtered = cat === 'ALL' ? ML_VIDEOS.slice() : ML_VIDEOS.filter(v => getCategory(v) === cat);
        rendered = 0;
        document.getElementById('ml-grid').innerHTML = '';
        renderMore();
      });
    });

    renderMore();
    new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && rendered < filtered.length) renderMore();
    }, { rootMargin: '500px' }).observe(document.getElementById('ml-sentinel'));
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', buildStream);
  else buildStream();
})();
