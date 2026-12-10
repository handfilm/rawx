(function() {
  'use strict';

  // Clean UTF-8 mojibake across visible text using ASCII-safe Unicode escapes
  function cleanUTF8(root) {
    if (!root) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
    var node;
    while ((node = walker.nextNode())) {
      if (node.nodeValue && (node.nodeValue.indexOf('\u00C2') !== -1 || node.nodeValue.indexOf('\u00E2') !== -1)) {
        node.nodeValue = node.nodeValue
          .replace(/\u00C2\u00B1/g, '\u00B1')
          .replace(/\u00C2\u00B7/g, '\u00B7')
          .replace(/\u00C2\u00B0/g, '\u00B0')
          .replace(/\u00E2\u20AC\u201D/g, '\u2014')
          .replace(/\u00E2\u20AC\u201C/g, '\u2013')
          .replace(/\u00E2\u2020\u2019/g, '\u2192')
          .replace(/\u00E2\u2013\u00BC/g, '\u25BC')
          .replace(/\u00E2\u2013\u00B6/g, '\u25B6')
          .replace(/\u00C2/g, '');
      }
    }
  }

  function resolveRoute(label, href) {
    var t = (label || '').toUpperCase().trim();
    var h = (href || '').toLowerCase();
    if (h && h.charAt(0) !== '#') return null;
    if (t.indexOf('STORYBOARD') !== -1 || h.indexOf('storyboard') !== -1) return { url: 'https://storyboard.handsandhead.com', ext: true };
    if (t.indexOf('NEXOS') !== -1 || t.indexOf('ADMIN') !== -1) return { url: 'https://admin.handsandhead.com', ext: true };
    if (t.indexOf('B2B DESK') !== -1 || t.indexOf('RMG BULK') !== -1) return { url: '/hub-main/index-b2b.html', ext: false };
    if (t.indexOf('ATELIER HUB') !== -1 || t === 'HUB') return { url: '/hub-main/', ext: false };
    if (t.indexOf('LINGERIE') !== -1) return { url: '/rawx-lingerie-main/', ext: false };
    if (t.indexOf('MOTION LAB') !== -1 || t.indexOf('HANDFILM') !== -1) return { url: '/rawx-motion-lab/', ext: false };
    if (t.indexOf('JACKET') !== -1) return { url: '/jacket-main/', ext: false };
    if (t.indexOf('HARNESS') !== -1) return { url: '/harness-main/', ext: false };
    if (t.indexOf('LEATHER') !== -1 || t.indexOf('BRACELET') !== -1) return { url: '/leather-main/', ext: false };
    if (t.indexOf('RAKIB') !== -1 || t.indexOf('ARCHITECT') !== -1 || t.indexOf('JOURNAL') !== -1) return { url: '/me-main/', ext: false };
    return null;
  }

  function hasNativeOrDedicatedHeader() {
    return Boolean(
      document.querySelector('.rawx-header [data-rawx-dropdown]') ||
      document.getElementById('lg-master-bar') ||
      document.getElementById('rx-sb-topbar') ||
      document.getElementById('lx-flagship-root')
    );
  }

  function injectFallbackStyles() {
    if (document.getElementById('rx-smart-header-styles')) return;
    var style = document.createElement('style');
    style.id = 'rx-smart-header-styles';
    style.textContent = [
      'body > header:not(#rx-smart-header), .site-header:not(#rx-smart-header) { display: none !important; }',
      '#rx-smart-header {',
      '  position: fixed; top: 0; left: 0; right: 0; height: 56px; z-index: 600;',
      '  display: flex; align-items: center; justify-content: space-between; gap: 12px;',
      '  padding: 0 24px; background: rgba(10, 10, 10, 0.94);',
      '  backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);',
      '  border-bottom: 1px solid #242424;',
      '  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;',
      '}',
      '.rx-sh-left, .rx-sh-center, .rx-sh-right { display: flex; align-items: center; gap: 10px; }',
      '.rx-sh-brand { display: inline-flex; align-items: center; gap: 8px; font-weight: 900; font-size: 17px; letter-spacing: 0.18em; color: #f4f4f5; text-decoration: none; margin-left: 4px; }',
      '.rx-sh-brand span { color: #e11d48; }',
      '.rx-drop { position: relative; }',
      '.rx-sh-btn {',
      '  height: 34px; padding: 0 14px; display: inline-flex; align-items: center; gap: 8px;',
      '  background: #111316; border: 1px solid rgba(255, 255, 255, 0.16); color: #f4f4f5;',
      '  font-family: inherit; font-size: 10px; font-weight: 700; letter-spacing: 0.14em;',
      '  text-transform: uppercase; white-space: nowrap; cursor: pointer;',
      '  transition: border-color 0.2s, background 0.2s, color 0.2s;',
      '}',
      '.rx-sh-btn:hover, .rx-drop.open .rx-sh-btn { border-color: #eab308; background: #1a1a22; color: #fff; }',
      '.rx-sh-btn .pulse { width: 6px; height: 6px; border-radius: 50%; background: #e11d48; }',
      '.rx-sh-btn.crimson { border-color: #e11d48; background: rgba(225, 29, 72, 0.16); color: #fff; }',
      '.rx-sh-btn.crimson:hover { background: #e11d48; }',
      '.rx-drop-panel {',
      '  position: absolute; top: calc(100% + 10px); left: 0; min-width: 290px; max-height: 76vh;',
      '  overflow-y: auto; background: rgba(10, 10, 14, 0.98); backdrop-filter: blur(24px);',
      '  border: 1px solid rgba(234, 179, 8, 0.34); box-shadow: 0 24px 52px rgba(0, 0, 0, 0.92);',
      '  padding: 6px; display: none; flex-direction: column; gap: 2px; z-index: 650;',
      '}',
      '.rx-drop.open .rx-drop-panel { display: flex; }',
      '.rx-drop-item {',
      '  display: flex; justify-content: space-between; align-items: center; gap: 14px;',
      '  padding: 10px 12px; color: #d1d5db; text-decoration: none; font-size: 10.5px;',
      '  letter-spacing: 0.11em; text-transform: uppercase; transition: background 0.15s, color 0.15s;',
      '}',
      '.rx-drop-item:hover { background: rgba(225, 29, 72, 0.18); color: #fff; }',
      '.rx-drop-item span.tag { font-size: 9px; color: #eab308; opacity: 0.85; }',
      '@media (max-width: 960px) {',
      '  #rx-smart-header { height: auto; min-height: 56px; flex-wrap: wrap; padding: 8px 12px; gap: 8px; }',
      '  .rx-sh-left { order: 1; }',
      '  .rx-sh-right { order: 2; }',
      '  .rx-sh-center { order: 3; width: 100%; display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; padding-top: 6px; border-top: 1px solid #242424; }',
      '  .rx-sh-btn { height: 32px; padding: 0 9px; font-size: 9px; letter-spacing: 0.08em; gap: 5px; }',
      '}',
      '@media (max-width: 640px) {',
      '  .rx-drop-panel { position: fixed; left: 12px; right: 12px; top: 106px; min-width: 0; max-height: 70vh; }',
      '}'
    ].join('\n');
    document.head.appendChild(style);
  }

  function buildSmartHeader() {
    if (hasNativeOrDedicatedHeader() || document.getElementById('rx-smart-header')) return;
    injectFallbackStyles();

    var hdr = document.createElement('header');
    hdr.id = 'rx-smart-header';
    hdr.innerHTML = [
      '<div class="rx-sh-left">',
      '  <button type="button" id="rx-smart-menu-trigger" class="rx-sh-btn">&#9776; MENU</button>',
      '  <a href="/" class="rx-sh-brand">RAW<span>x</span></a>',
      '</div>',
      '<nav class="rx-sh-center" aria-label="Primary RAWx Navigation">',
      '  <div class="rx-drop" id="rx-drop-wings">',
      '    <button type="button" class="rx-sh-btn" aria-expanded="false" aria-haspopup="true"><span class="pulse"></span> ATELIER WINGS &#9662;</button>',
      '    <div class="rx-drop-panel">',
      '      <a href="/rawx-lingerie-main/" class="rx-drop-item"><span>01 // SHAPEWEAR &amp; LINGERIE</span><span class="tag">1,778</span></a>',
      '      <a href="/hub-main/" class="rx-drop-item"><span>02 // D2C STOREFRONT HUB</span><span class="tag">LIVE</span></a>',
      '      <a href="/hub-main/index-b2b.html" class="rx-drop-item"><span>03 // B2B SPEC ENGINE</span><span class="tag">766</span></a>',
      '      <a href="/hub-main/rawx-catalogue-dual-mode.html" class="rx-drop-item"><span>04 // DUAL MODE (SERIOUS/CANDY)</span><span class="tag">DROP</span></a>',
      '      <a href="/rawx-motion-lab/" class="rx-drop-item"><span>05 // RAWx MOTION LAB</span><span class="tag">VIDEO</span></a>',
      '      <a href="/jacket-main/" class="rx-drop-item"><span>06 // FULL-GRAIN JACKETS</span><span class="tag">HIDE</span></a>',
      '      <a href="/leather-main/" class="rx-drop-item"><span>07 // LEATHER &amp; BRACELETS</span><span class="tag">316L</span></a>',
      '      <a href="/harness-main/" class="rx-drop-item"><span>08 // HARNESS SYSTEMS</span><span class="tag">STEEL</span></a>',
      '    </div>',
      '  </div>',
      '  <div class="rx-drop" id="rx-drop-apps">',
      '    <button type="button" class="rx-sh-btn" aria-expanded="false" aria-haspopup="true">ECOSYSTEM APPS &#9662;</button>',
      '    <div class="rx-drop-panel">',
      '      <a href="https://storyboard.handsandhead.com" target="_blank" rel="noopener noreferrer" class="rx-drop-item"><span>STORYBOARD ENGINE &#8599;</span><span class="tag">AI CINEMA</span></a>',
      '      <a href="https://admin.handsandhead.com" target="_blank" rel="noopener noreferrer" class="rx-drop-item"><span>NEXOS COMMAND COCKPIT &#8599;</span><span class="tag">OS</span></a>',
      '      <a href="https://b2b.handsandhead.com" target="_blank" rel="noopener noreferrer" class="rx-drop-item"><span>B2B EXPORT PORTAL &#8599;</span><span class="tag">2,400+</span></a>',
      '      <a href="https://gapcut.handsandhead.com" target="_blank" rel="noopener noreferrer" class="rx-drop-item"><span>GAPCUT BRUTALIST NLE &#8599;</span><span class="tag">EDIT</span></a>',
      '      <a href="https://gapshot.handsandhead.com" target="_blank" rel="noopener noreferrer" class="rx-drop-item"><span>GAPSHOT MEDIA VAULT &#8599;</span><span class="tag">R2</span></a>',
      '      <a href="https://hr.handsandhead.com" target="_blank" rel="noopener noreferrer" class="rx-drop-item"><span>HUMAN RESOURCE EXPORT &#8599;</span><span class="tag">JP/BD</span></a>',
      '    </div>',
      '  </div>',
      '  <div class="rx-drop" id="rx-drop-arch">',
      '    <button type="button" class="rx-sh-btn" aria-expanded="false" aria-haspopup="true">ARCHITECT &#9662;</button>',
      '    <div class="rx-drop-panel">',
      '      <a href="/me-main/" class="rx-drop-item"><span>RAKIB HIMON MONOGRAPH</span><span class="tag">FOUNDER</span></a>',
      '      <a href="/hub-main/index-about.html" class="rx-drop-item"><span>HANDS &amp; HEAD (EST. 2006)</span><span class="tag">DHAKA</span></a>',
      '      <a href="/hub-main/index-about.html#protocol" class="rx-drop-item"><span>72H PROTOTYPE PROTOCOL</span><span class="tag">MOQ 120</span></a>',
      '      <a href="/articles-main/" class="rx-drop-item"><span>JOURNAL &amp; MANIFESTO</span><span class="tag">EDITORIAL</span></a>',
      '    </div>',
      '  </div>',
      '</nav>',
      '<div class="rx-sh-right">',
      '  <button type="button" id="rx-smart-proto-trigger" class="rx-sh-btn crimson">72H PROTOTYPE</button>',
      '</div>'
    ].join('');
    document.body.insertBefore(hdr, document.body.firstChild);

    function closeAll() {
      hdr.querySelectorAll('.rx-drop').forEach(function(d) {
        d.classList.remove('open');
        var b = d.querySelector('.rx-sh-btn');
        if (b) b.setAttribute('aria-expanded', 'false');
      });
    }

    hdr.querySelectorAll('.rx-drop').forEach(function(drop) {
      var btn = drop.querySelector('.rx-sh-btn');
      if (!btn) return;
      btn.addEventListener('click', function(e) {
        e.stopPropagation();
        var isOpen = drop.classList.contains('open');
        closeAll();
        if (!isOpen) {
          drop.classList.add('open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });

    document.addEventListener('click', closeAll);
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') closeAll();
    });

    var menuBtn = document.getElementById('rx-smart-menu-trigger');
    if (menuBtn) {
      menuBtn.addEventListener('click', function() {
        var nativeMenuBtn = Array.from(document.querySelectorAll('button')).find(function(b) {
          return !b.closest('#rx-smart-header') && (b.innerText || '').toUpperCase().indexOf('MENU') !== -1;
        });
        if (nativeMenuBtn) nativeMenuBtn.click();
      });
    }

    var protoBtn = document.getElementById('rx-smart-proto-trigger');
    if (protoBtn) {
      protoBtn.addEventListener('click', function() {
        var nativeProtoBtn = Array.from(document.querySelectorAll('button, a')).find(function(b) {
          return !b.closest('#rx-smart-header') && (b.innerText || '').toUpperCase().indexOf('72H PROTOTYPE') !== -1;
        });
        if (nativeProtoBtn) nativeProtoBtn.click();
        else {
          var a = document.createElement('a');
          a.href = 'https://wa.me/8801711000000?text=RAWx%2072H%20Prototype%20Commission';
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
          a.click();
        }
      });
    }
  }

  function repairLinks() {
    document.querySelectorAll('a').forEach(function(a) {
      var href = a.getAttribute('href') || '';
      var label = a.innerText || a.textContent || '';
      var resolved = resolveRoute(label, href);
      if (resolved) {
        a.setAttribute('href', resolved.url);
        if (resolved.ext) {
          a.setAttribute('target', '_blank');
          a.setAttribute('rel', 'noopener noreferrer');
        }
      }
    });
  }

  function boot() {
    cleanUTF8(document.body);
    buildSmartHeader();
    repairLinks();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
