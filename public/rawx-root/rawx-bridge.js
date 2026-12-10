/* ==========================================================================
   RAWx // MASTER BRIDGE PILL FOR SUB-DIRECTORY WINGS
   Drop-in script for /hub-main/, /rawx-motion-lab/, /me-main/, /articles-main/,
   and all atelier product divisions under rawx.handsandhead.com.
   Self-contained Shadow DOM encapsulation prevents CSS leakage.
   ========================================================================== */

(function () {
  'use strict';

  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  var pathname = window.location.pathname || '/';
  var normalizedPath = pathname.replace(/\/index\.html$/i, '/');

  // Do not inject the return pill on the master root page itself
  if (normalizedPath === '/' || normalizedPath === '') {
    return;
  }

  // Prevent duplicate injection if loaded twice
  if (document.getElementById('rawx-master-bridge-host')) {
    return;
  }

  var QUICK_WINGS = [
    { label: '01 // Bespoke Atelier Hub', href: '/hub-main/' },
    { label: '02 // Motion Lab · HANDFILM', href: '/rawx-motion-lab/' },
    { label: '03 // The Architect · Rakib Himon', href: '/me-main/' },
    { label: '04 // Journal & Manifesto', href: '/articles-main/' },
    { label: 'B2B Trade Desk', href: '/b2b-desk-main/' }
  ];

  function mountBridge() {
    var host = document.createElement('div');
    host.id = 'rawx-master-bridge-host';
    host.setAttribute('data-rawx-bridge', 'active');
    document.body.appendChild(host);

    var root = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;

    var styles = [
      ':host { all: initial; }',
      '.rwx-bridge-wrap {',
      '  position: fixed;',
      '  left: 20px;',
      '  bottom: calc(20px + env(safe-area-inset-bottom, 0px));',
      '  z-index: 2147483000;',
      '  display: flex;',
      '  flex-direction: column;',
      '  align-items: flex-start;',
      '  gap: 8px;',
      '  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;',
      '}',
      '.rwx-bridge-bar {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  background: rgba(10, 10, 10, 0.92);',
      '  backdrop-filter: blur(10px);',
      '  -webkit-backdrop-filter: blur(10px);',
      '  border: 1px solid #242424;',
      '  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.55);',
      '}',
      '.rwx-master-pill {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  gap: 9px;',
      '  padding: 10px 14px;',
      '  color: #f4f3ef;',
      '  text-decoration: none;',
      '  font-size: 11px;',
      '  font-weight: 600;',
      '  letter-spacing: 0.16em;',
      '  text-transform: uppercase;',
      '  transition: color 0.2s ease, background-color 0.2s ease;',
      '}',
      '.rwx-master-pill:hover {',
      '  color: #eab308;',
      '  background: #111316;',
      '}',
      '.rwx-dot {',
      '  width: 6px;',
      '  height: 6px;',
      '  border-radius: 50%;',
      '  background: #e11d48;',
      '  flex-shrink: 0;',
      '}',
      '.rwx-toggle-btn {',
      '  appearance: none;',
      '  border: none;',
      '  border-left: 1px solid #242424;',
      '  background: transparent;',
      '  color: #a1a09a;',
      '  padding: 10px 11px;',
      '  font-family: inherit;',
      '  font-size: 10px;',
      '  letter-spacing: 0.14em;',
      '  text-transform: uppercase;',
      '  cursor: pointer;',
      '  transition: color 0.2s ease, background-color 0.2s ease;',
      '}',
      '.rwx-toggle-btn:hover {',
      '  color: #f4f3ef;',
      '  background: #111316;',
      '}',
      '.rwx-wings-popover {',
      '  display: none;',
      '  min-width: 248px;',
      '  background: #0a0a0a;',
      '  border: 1px solid #242424;',
      '  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.65);',
      '}',
      '.rwx-wings-popover.is-open {',
      '  display: flex;',
      '  flex-direction: column;',
      '}',
      '.rwx-wings-head {',
      '  padding: 9px 12px;',
      '  border-bottom: 1px solid #242424;',
      '  font-size: 10px;',
      '  letter-spacing: 0.18em;',
      '  color: #e11d48;',
      '  text-transform: uppercase;',
      '}',
      '.rwx-wing-item {',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: space-between;',
      '  padding: 9px 12px;',
      '  border-bottom: 1px solid #18191c;',
      '  color: #a1a09a;',
      '  text-decoration: none;',
      '  font-size: 11px;',
      '  letter-spacing: 0.08em;',
      '  transition: color 0.18s ease, background-color 0.18s ease;',
      '}',
      '.rwx-wing-item:hover,',
      '.rwx-wing-item.is-current {',
      '  color: #f4f3ef;',
      '  background: #111316;',
      '}',
      '.rwx-wing-item.is-current {',
      '  color: #eab308;',
      '}',
      '@media (max-width: 520px) {',
      '  .rwx-bridge-wrap { left: 12px; bottom: calc(12px + env(safe-area-inset-bottom, 0px)); }',
      '  .rwx-master-pill { padding: 9px 12px; font-size: 10px; }',
      '}',
      '@media (prefers-reduced-motion: reduce) {',
      '  * { transition: none !important; }',
      '}'
    ].join('\n');

    var styleEl = document.createElement('style');
    styleEl.textContent = styles;
    root.appendChild(styleEl);

    var wrap = document.createElement('div');
    wrap.className = 'rwx-bridge-wrap';

    var popover = document.createElement('nav');
    popover.className = 'rwx-wings-popover';
    popover.setAttribute('aria-label', 'RAWx Atelier Wings');

    var popHead = document.createElement('div');
    popHead.className = 'rwx-wings-head';
    popHead.textContent = 'HANDS & HEAD // WINGS';
    popover.appendChild(popHead);

    QUICK_WINGS.forEach(function (wing) {
      var link = document.createElement('a');
      link.className = 'rwx-wing-item';
      if (normalizedPath.indexOf(wing.href) === 0) {
        link.className += ' is-current';
      }
      link.href = wing.href;
      link.innerHTML = '<span>' + wing.label + '</span><span>&rarr;</span>';
      popover.appendChild(link);
    });

    var bar = document.createElement('div');
    bar.className = 'rwx-bridge-bar';

    var masterPill = document.createElement('a');
    masterPill.className = 'rwx-master-pill';
    masterPill.href = '/';
    masterPill.setAttribute('aria-label', 'Return to RAWx Master Atelier');
    masterPill.innerHTML =
      '<span class="rwx-dot" aria-hidden="true"></span><span>&larr; RAWx MASTER</span>';

    var toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'rwx-toggle-btn';
    toggleBtn.setAttribute('aria-expanded', 'false');
    toggleBtn.textContent = 'WINGS';

    toggleBtn.addEventListener('click', function () {
      var open = !popover.classList.contains('is-open');
      popover.classList.toggle('is-open', open);
      toggleBtn.setAttribute('aria-expanded', String(open));
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && popover.classList.contains('is-open')) {
        popover.classList.remove('is-open');
        toggleBtn.setAttribute('aria-expanded', 'false');
      }
    });

    bar.appendChild(masterPill);
    bar.appendChild(toggleBtn);
    wrap.appendChild(popover);
    wrap.appendChild(bar);
    root.appendChild(wrap);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountBridge);
  } else {
    mountBridge();
  }
})();
