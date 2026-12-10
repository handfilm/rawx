(function() {
  // Force top bar above all hero overlays & enable instant mobile touch response
  const css = document.createElement('style');
  css.textContent = `
    header, .site-header, nav[role="banner"] {
      position: fixed !important;
      top: 0 !important;
      left: 0 !important;
      right: 0 !important;
      z-index: 9999 !important;
      pointer-events: auto !important;
      touch-action: manipulation !important;
    }
    header button, header a, .hero-tabs button, .reel-switcher button {
      pointer-events: auto !important;
      touch-action: manipulation !important;
      cursor: pointer !important;
      position: relative !important;
      z-index: 10000 !important;
    }

    /* Full-Screen 4-Pillar Curtain Menu */
    #rx-curtain-menu {
      position: fixed; inset: 0; z-index: 10050;
      background: rgba(6,6,8,0.97); backdrop-filter: blur(22px);
      display: none; flex-direction: column; justify-content: space-between;
      padding: 28px 24px 36px; overflow-y: auto;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    }
    #rx-curtain-menu.open { display: flex; }
    .rx-menu-grid {
      display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 16px; margin: 24px 0;
    }
    .rx-menu-card {
      background: #101015; border: 1px solid rgba(255,255,255,0.14);
      padding: 22px; text-decoration: none; color: #f4f4f5;
      display: flex; flex-direction: column; gap: 8px;
      transition: border-color 0.2s, transform 0.2s;
    }
    .rx-menu-card:hover, .rx-menu-card:active {
      border-color: #e11d48; transform: translateY(-2px);
    }

    /* Slide-Over 72H Prototype & Storyboard Commission Drawer */
    #rx-proto-drawer {
      position: fixed; inset: 0; z-index: 10060;
      background: rgba(0,0,0,0.82); backdrop-filter: blur(12px);
      display: none; justify-content: flex-end;
    }
    #rx-proto-drawer.open { display: flex; }
    .rx-drawer-panel {
      width: 100%; max-width: 440px; height: 100%; background: #0c0c10;
      border-left: 1px solid rgba(225,29,72,0.45); padding: 28px 24px;
      display: flex; flex-direction: column; justify-content: space-between; overflow-y: auto;
      color: #f4f4f5; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    }
    .rx-input {
      width: 100%; padding: 12px 14px; background: #14141a;
      border: 1px solid rgba(255,255,255,0.18); color: #fff;
      font-size: 13px; margin-top: 6px; margin-bottom: 14px;
    }
    .rx-submit {
      width: 100%; padding: 14px; background: #e11d48; border: none;
      color: #fff; font-weight: 800; font-size: 12px; letter-spacing: 0.14em;
      text-transform: uppercase; cursor: pointer;
    }
  `;
  document.head.appendChild(css);

  function ensureOverlays() {
    // 1. Curtain Menu Overlay
    if (!document.getElementById('rx-curtain-menu')) {
      const menu = document.createElement('div');
      menu.id = 'rx-curtain-menu';
      menu.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(255,255,255,0.12);padding-bottom:16px;">
          <span style="font-family:monospace;font-size:12px;letter-spacing:0.16em;color:#e11d48;font-weight:800;">RAWx // ATELIER DIRECTORY</span>
          <button type="button" id="rx-close-menu" style="background:#16161d;border:1px solid rgba(255,255,255,0.25);color:#fff;padding:8px 14px;font-family:monospace;font-size:11px;">CLOSE ✕</button>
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
            <span style="font-size:12px;color:#9ca3af;">Kinetic video reels &amp; character consistency lab</span>
          </a>
          <a href="/jacket-main/" class="rx-menu-card">
            <span style="font-family:monospace;font-size:10px;color:#e6c79c;">04 // BESPOKE OUTERWEAR</span>
            <strong style="font-size:18px;">FULL-GRAIN JACKETS</strong>
            <span style="font-size:12px;color:#9ca3af;">Custom pattern leather &amp; 316L steel hardware</span>
          </a>
          <a href="/leather-main/" class="rx-menu-card">
            <span style="font-family:monospace;font-size:10px;color:#e6c79c;">05 // HIDE &amp; GOODS</span>
            <strong style="font-size:18px;">LEATHER &amp; HARNESS</strong>
            <span style="font-size:12px;color:#9ca3af;">Buffalo/cowhide bags, harnesses &amp; bracelets</span>
          </a>
          <a href="https://storyboard.handsandhead.com" target="_blank" class="rx-menu-card" style="border-color:rgba(225,29,72,0.5);">
            <span style="font-family:monospace;font-size:10px;color:#e11d48;">06 // COMMERCIAL AI STACK</span>
            <strong style="font-size:18px;">STORYBOARD ENGINE ↗</strong>
            <span style="font-size:12px;color:#9ca3af;">License codebase &amp; AI cinema pipelines</span>
          </a>
        </div>
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;border-top:1px solid rgba(255,255,255,0.12);padding-top:16px;font-family:monospace;font-size:10px;color:#9ca3af;">
          <span>ARCHITECTED BY RAKIB HIMON // HANDS &amp; HEAD (DHAKA)</span>
          <a href="/me-main/" style="color:#e6c79c;">ARCHITECT DOSSIER →</a>
        </div>
      `;
      document.body.appendChild(menu);
      document.getElementById('rx-close-menu').addEventListener('click', () => menu.classList.remove('open'));
    }

    // 2. 72H Prototype & Enterprise Commission Drawer
    if (!document.getElementById('rx-proto-drawer')) {
      const drawer = document.createElement('div');
      drawer.id = 'rx-proto-drawer';
      drawer.innerHTML = `
        <div class="rx-drawer-panel">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(255,255,255,0.12);padding-bottom:14px;margin-bottom:18px;">
              <span style="font-family:monospace;font-size:11px;color:#e11d48;letter-spacing:0.14em;">72H PROTOTYPE // BRIEF</span>
              <button type="button" id="rx-close-drawer" style="background:none;border:1px solid rgba(255,255,255,0.2);color:#fff;padding:6px 12px;font-family:monospace;font-size:10px;">CLOSE ✕</button>
            </div>
            <h3 style="font-size:22px;font-weight:900;margin:0 0 8px;">COMMISSION ATELIER OR TECH STACK</h3>
            <p style="font-size:12px;color:#9ca3af;line-height:1.5;margin-bottom:18px;">72-hour physical sample dispatch from Dhaka (MOQ 120 pcs) or white-label Storyboard.handsandhead.com licensing.</p>
            <label style="font-family:monospace;font-size:10px;color:#e6c79c;">TRACK</label>
            <select id="rx-track" class="rx-input">
              <option value="72H Physical Prototype (Apparel / Lingerie / Leather)">72H Physical Prototype (Apparel / Lingerie / Leather)</option>
              <option value="Storyboard.handsandhead.com Codebase License">Storyboard.handsandhead.com Codebase License</option>
              <option value="Bespoke AI & Zero-Server Architecture">Bespoke AI &amp; Zero-Server Architecture</option>
            </select>
            <label style="font-family:monospace;font-size:10px;color:#e6c79c;">BRAND / COMPANY NAME</label>
            <input id="rx-brand" class="rx-input" placeholder="e.g. Studio / Brand Name" />
            <label style="font-family:monospace;font-size:10px;color:#e6c79c;">SPECIFICATIONS / TARGET QTY</label>
            <textarea id="rx-notes" class="rx-input" rows="3" placeholder="Fabric GSM, hardware finish, or stack requirements..."></textarea>
          </div>
          <button type="button" id="rx-send-brief" class="rx-submit">DISPATCH DIRECT BRIEF →</button>
        </div>
      `;
      document.body.appendChild(drawer);
      drawer.addEventListener('click', (e) => { if (e.target === drawer) drawer.classList.remove('open'); });
      document.getElementById('rx-close-drawer').addEventListener('click', () => drawer.classList.remove('open'));
      document.getElementById('rx-send-brief').addEventListener('click', () => {
        const track = document.getElementById('rx-track').value;
        const brand = document.getElementById('rx-brand').value || 'Direct Client';
        const notes = document.getElementById('rx-notes').value || '72H Prototype Inquiry';
        const msg = encodeURIComponent(`RAWx Brief [${track}]\nBrand: ${brand}\nDetails: ${notes}`);
        window.open(`https://wa.me/8801711000000?text=${msg}`, '_blank');
      });
    }
  }

  // Global delegated click/tap interceptor so top bar buttons ALWAYS respond on mobile & desktop
  document.addEventListener('click', function(e) {
    const target = e.target.closest('button, a');
    if (!target) return;
    const label = (target.innerText || target.textContent || '').trim().toUpperCase();

    if (label === 'MENU' || label.includes('MENU')) {
      e.preventDefault();
      e.stopPropagation();
      ensureOverlays();
      document.getElementById('rx-curtain-menu').classList.toggle('open');
      return;
    }

    if (label.includes('72H PROTOTYPE') || label.includes('COMMISSION')) {
      e.preventDefault();
      e.stopPropagation();
      ensureOverlays();
      document.getElementById('rx-proto-drawer').classList.add('open');
      return;
    }

    if (label === 'RAWX' || target.closest('.brand')) {
      if (window.location.pathname !== '/') {
        window.location.href = '/';
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  }, true);

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ensureOverlays);
  else ensureOverlays();
})();
