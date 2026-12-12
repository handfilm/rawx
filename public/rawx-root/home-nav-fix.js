(function() {
  // UTF-8 ক্যারেক্টার ক্লিনআপ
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

  // স্টাইল: প্রথম হোমপেজের মতো ক্লিন ও সম্পূর্ণ ক্লিকেবল টপ বার + হিরো কার্ড ফিক্স
  const css = document.createElement('style');
  css.textContent = `
    * { cursor: auto !important; box-sizing: border-box; }
    a, button { cursor: pointer !important; }

    /* পুরনো অকার্যকর হেডার হাইড করে নতুন সুপার-ফাস্ট নেভিগেশন বার বসানো */
    body > header:not(#rx-master-header), .site-header:not(#rx-master-header) {
      display: none !important;
    }

    #rx-master-header {
      position: fixed; top: 0; left: 0; right: 0; z-index: 99999;
      display: flex; align-items: center; justify-content: space-between; gap: 12px;
      padding: 12px 28px;
      background: rgba(6, 6, 8, 0.94);
      backdrop-filter: blur(20px);
      border-bottom: 1px solid rgba(255, 255, 255, 0.12);
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    }
    .rx-h-left, .rx-h-center, .rx-h-right {
      display: flex; align-items: center; gap: 10px;
    }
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
    .rx-nav-link:hover {
      color: #fff; border-color: rgba(230, 199, 156, 0.45); background: rgba(255, 255, 255, 0.05);
    }
    .rx-nav-link.highlight {
      color: #e6c79c; border-color: rgba(230, 199, 156, 0.35);
    }
    .rx-top-btn {
      padding: 9px 15px; font-size: 10px; font-weight: 700; letter-spacing: 0.14em;
      text-transform: uppercase; border: 1px solid rgba(255, 255, 255, 0.22);
      background: #121217; color: #fff; transition: all 0.2s ease; white-space: nowrap;
    }
    .rx-top-btn:hover { border-color: #e6c79c; background: #1c1c24; }
    .rx-top-btn.crimson {
      border-color: #e11d48; background: rgba(225, 29, 72, 0.16); color: #fff;
    }
    .rx-top-btn.crimson:hover { background: #e11d48; }

    @media (max-width: 1024px) {
      .rx-h-center { display: none; }
      #rx-master-header { padding: 12px 16px; }
    }

    /* হিরো সেকশন ও নিচের ৪টি উইং কার্ড যেন কখনোই কেটে বা ওভারল্যাপ না হয় */
    main, section:first-of-type { padding-top: 64px; }
    [class*="wing-grid"], [class*="hero-cards"] {
      display: grid !important;
      grid-template-columns: repeat(2, minmax(180px, 220px)) !important;
      gap: 10px !important;
      z-index: 30 !important;
    }
    [class*="wing-grid"] > *, [class*="hero-cards"] > * {
      min-height: 112px !important;
      max-height: 132px !important;
      padding: 12px !important;
      overflow: hidden !important;
      background: rgba(10, 10, 14, 0.9) !important;
      border: 1px solid rgba(255, 255, 255, 0.18) !important;
      transition: transform 0.3s ease, border-color 0.3s ease !important;
    }
    [class*="wing-grid"] > *:hover, [class*="hero-cards"] > *:hover {
      transform: translateY(-4px) !important;
      border-color: #e11d48 !important;
    }

    /* হিরো রিল ট্যাব বাটনগুলো (01 // ATELIER RUNWAY ইত্যাদি) ক্লিকেবল রাখা */
    button, a { pointer-events: auto !important; position: relative; }

    /* ফুল-স্ক্রিন কার্টেন মেনু */
    #rx-curtain-menu {
      position: fixed; inset: 0; z-index: 100000;
      background: rgba(6, 6, 8, 0.98); backdrop-filter: blur(24px);
      display: none; flex-direction: column; justify-content: space-between;
      padding: 28px 32px; overflow-y: auto;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    }
    #rx-curtain-menu.open { display: flex; }
    .rx-menu-grid {
      display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 16px; margin: 24px 0;
    }
    .rx-menu-card {
      background: #101015; border: 1px solid rgba(255,255,255,0.15);
      padding: 22px; text-decoration: none; color: #f4f4f5;
      display: flex; flex-direction: column; gap: 8px; transition: all 0.25s;
    }
    .rx-menu-card:hover { border-color: #e11d48; transform: translateY(-3px); }

    /* 72H প্রোটোটাইপ ড্রয়ার */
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
    .rx-submit {
      width: 100%; padding: 14px; background: #e11d48; border: none;
      color: #fff; font-weight: 800; font-size: 12px; letter-spacing: 0.14em; text-transform: uppercase;
    }
  `;
  document.head.appendChild(css);

  function buildMasterHeaderAndOverlays() {
    // ১. প্রথম হোমপেজের মতো সম্পূর্ণ টপ বার তৈরি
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

    // ২. কার্টেন মেনু ওভারলে
    if (!document.getElementById('rx-curtain-menu')) {
      const menu = document.createElement('div');
      menu.id = 'rx-curtain-menu';
      menu.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(255,255,255,0.14);padding-bottom:16px;">
          <span style="font-family:monospace;font-size:12px;letter-spacing:0.16em;color:#e11d48;font-weight:800;">RAWx // FULL ATELIER DIRECTORY</span>
          <button type="button" id="rx-close-menu" class="rx-top-btn">CLOSE ✕</button>
        </div>
        <div class="rx-menu-grid">
          <a href="/rawx-lingerie-main/" class="rx-menu-card">
            <span style="font-family:monospace;font-size:10px;color:#e6c79c;">01 // INTIMATE FLAGSHIP</span>
            <strong style="font-size:18px;">SECOND-SKIN LINGERIE</strong>
            <span style="font-size:12px;color:#9ca3af;">1,700+ intimate &amp; technical bodywear specimens</span>
          </a>
          <a href="/hub-main/" class="rx-menu-card">
            <span style="font-family:monospace;font-size:10px;color:#e6c79c;">02 // MULTIVERSE HUB</span>
            <strong style="font-size:18px;">D2C &amp; B2B TERMINAL</strong>
            <span style="font-size:12px;color:#9ca3af;">766-frame B2B engine, Dual Mode &amp; wholesale</span>
          </a>
          <a href="/rawx-motion-lab/" class="rx-menu-card">
            <span style="font-family:monospace;font-size:10px;color:#e6c79c;">03 // CINEMA ENGINE</span>
            <strong style="font-size:18px;">RAWx MOTION LAB</strong>
            <span style="font-size:12px;color:#9ca3af;">Kinetic video reels &amp; deep archive vault</span>
          </a>
          <a href="/jacket-main/" class="rx-menu-card">
            <span style="font-family:monospace;font-size:10px;color:#e6c79c;">04 // BESPOKE OUTERWEAR</span>
            <strong style="font-size:18px;">FULL-GRAIN JACKETS</strong>
            <span style="font-size:12px;color:#9ca3af;">Custom pattern leather &amp; STEEL steel hardware</span>
          </a>
          <a href="/leather-main/" class="rx-menu-card">
            <span style="font-family:monospace;font-size:10px;color:#e6c79c;">05 // HIDE &amp; GOODS</span>
            <strong style="font-size:18px;">LEATHER &amp; HARNESS</strong>
            <span style="font-size:12px;color:#9ca3af;">Buffalo/cowhide bags, harnesses &amp; bracelets</span>
          </a>
          <a href="https://storyboard.handsandhead.com" target="_blank" class="rx-menu-card" style="border-color:rgba(225,29,72,0.55);">
            <span style="font-family:monospace;font-size:10px;color:#e11d48;">06 // COMMERCIAL AI STACK</span>
            <strong style="font-size:18px;">STORYBOARD.HANDSANDHEAD ↗</strong>
            <span style="font-size:12px;color:#9ca3af;">License codebase &amp; AI cinema pipelines</span>
          </a>
        </div>
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;border-top:1px solid rgba(255,255,255,0.14);padding-top:16px;font-family:monospace;font-size:10px;color:#9ca3af;">
          <span>ARCHITECTED BY RAKIB HIMON // HANDS &amp; HEAD (DHAKA)</span>
          <a href="/me-main/" style="color:#e6c79c;">ARCHITECT DOSSIER →</a>
        </div>
      `;
      document.body.appendChild(menu);
    }

    // ৩. 72H প্রোটোটাইপ ড্রয়ার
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

    // ইভেন্ট বাইন্ডিং
    document.getElementById('rx-btn-menu').onclick = () => document.getElementById('rx-curtain-menu').classList.toggle('open');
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

    // হিরোর ভেতরের রিল বাটনগুলো (01 // ATELIER RUNWAY, 02 // MOTION LAB, 03 // HIDE & STEEL, HANDFILM) সক্রিয় করা
    document.querySelectorAll('button, a').forEach(el => {
      const t = (el.innerText || '').trim().toUpperCase();
      if (t.includes('02 // MOTION LAB')) {
        el.onclick = (e) => { e.preventDefault(); window.location.href = '/rawx-motion-lab/'; };
      } else if (t.includes('03 // HIDE & STEEL')) {
        el.onclick = (e) => { e.preventDefault(); window.location.href = '/leather-main/'; };
      } else if (t.includes('HANDFILM')) {
        el.onclick = (e) => { e.preventDefault(); window.open('https://storyboard.handsandhead.com', '_blank'); };
      }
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

