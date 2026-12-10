/* ==========================================================================
   RAWx // RAWxLocalBrain + MASTER BRIDGE PILL
   Self-Healing Runtime Guardian for Root (/) & All Sub-Directory Wings:
   1. Zero White/Unstyled Screen Guarantee (#0a0a0a Obsidian + #f4f4f5 Text)
   2. DOM Mutation & Layout Sanitizer (Fixes raw injected UL/A/split-panes
      & hides broken/duplicate legacy RAWx_ARCHIVE blocks)
   3. Instant 0ms LocalStorage + IndexedDB Manifest Cache (/rawx-root/media-manifest.json)
   4. Global Video & Image error + stalled Auto-Recovery
   5. Self-contained Shadow DOM Master Bridge Pill on sub-directory wings
   ========================================================================== */

(function () {
  'use strict';

  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  var PROD_ORIGIN = 'https://rawx.handsandhead.com';
  var MANIFEST_URL = '/rawx-root/media-manifest.json';
  var LS_CACHE_KEY = 'rawx_manifest_cache_v1';
  var IDB_NAME = 'rawx_media_db';
  var IDB_STORE = 'manifests';

  var SEED_IMAGES = [
    '/hub-main/assets/rooftop-campaign.png',
    '/hub-main/assets/rawx-home.jpg',
    '/hub-main/assets/handfilm-home.jpg',
    '/rawx-lingerie-main/assets/images/bodysuit (1).webp',
    '/harness-main/assets/images/harness-2 (1).webp',
    '/jacket-main/assets/62550.jpg',
    '/rawx-leather-main/assets/hero/slide-1.jpg',
    '/bracelets-main/assets/edge-hero.png',
    '/rmg-main/IMG_COM_202606271706444130.webp',
    '/assets/legacy/rwx-01.jpg',
    '/assets/legacy/rwx-02.jpg',
    '/assets/legacy/rwx-03.jpg',
    '/assets/legacy/rwx-04.jpg',
    '/assets/legacy/rwx-05.jpg',
    '/assets/legacy/rwx-06.jpg',
    '/assets/legacy/rwx-07.jpg',
    '/assets/legacy/rwx-08.jpg',
    '/assets/legacy/rwx-09.jpg'
  ];

  var SEED_VIDEOS = [
    '/rawx-lingerie-main/assets/videos/rawx-intro.mp4',
    '/rawx-lingerie-main/assets/videos/rawx-bolly-new (1).mp4',
    '/rawx-lingerie-main/assets/videos/rawx-bolly-new (2).mp4',
    '/rawx-lingerie-main/assets/videos/rawx-bolly-new (3).mp4',
    '/rawx-lingerie-main/assets/videos/rawx-bolly-new (4).mp4',
    '/rawx-lingerie-main/assets/videos/rawx-bolly-new (5).mp4',
    '/rawx-lingerie-main/assets/videos/rawx-bolly-new (6).mp4',
    '/rawx-lingerie-main/assets/videos/rawx-bolly-new (7).mp4',
    '/rawx-lingerie-main/assets/videos/rawx-bolly-new (8).mp4',
    '/rawx-lingerie-main/assets/videos/rawx-bolly-new (9).mp4',
    '/rawx-lingerie-main/assets/videos/rawx-bolly-new (10).mp4',
    '/rawx-lingerie-main/assets/videos/rawx-bolly-new (11).mp4',
    '/rawx-lingerie-main/assets/videos/rawx-bolly-new (12).mp4',
    '/rawx-lingerie-main/assets/videos/rawx-bolly-new (13).mp4',
    '/rawx-lingerie-main/assets/videos/rawx-bolly-new (14).mp4',
    '/rawx-lingerie-main/assets/videos/generated_video (28).mp4',
    '/rawx-lingerie-main/assets/videos/ash (1).mp4',
    '/rawx-lingerie-main/assets/videos/ileana (1).mp4',
    '/rawx-lingerie-main/assets/videos/kareena-k (1).mp4',
    '/rawx-lingerie-main/assets/videos/nayanthara (1).mp4',
    '/rawx-lingerie-main/assets/videos/parineeti-c (1).mp4'
  ];

  function safeUrl(raw) {
    if (!raw) return '';
    if (/^https?:\/\//i.test(raw)) return raw;
    try {
      return encodeURI(decodeURI(raw));
    } catch (_e) {
      return encodeURI(raw);
    }
  }

  function isLightColor(cssColor) {
    if (!cssColor || cssColor === 'transparent' || cssColor === 'rgba(0, 0, 0, 0)') {
      return false;
    }
    var m = cssColor.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
    if (!m) return false;
    var r = parseInt(m[1], 10);
    var g = parseInt(m[2], 10);
    var b = parseInt(m[3], 10);
    // Relative luminance threshold
    return (0.299 * r + 0.587 * g + 0.114 * b) > 125;
  }

  function initLocalBrain() {
    if (window.RAWxLocalBrain && window.RAWxLocalBrain.__initialized) {
      return window.RAWxLocalBrain;
    }

    var state = {
      __initialized: true,
      images: SEED_IMAGES.slice(),
      videos: SEED_VIDEOS.slice(),
      manifestLoaded: false
    };

    /* 1. CRITICAL OBSIDIAN STYLE GUARD (ZERO WHITE/UNSTYLED SCREEN) */
    function ensureObsidianRoot() {
      var head = document.head || document.documentElement;
      if (head && !document.getElementById('rawx-brain-obsidian-guard')) {
        var guardStyle = document.createElement('style');
        guardStyle.id = 'rawx-brain-obsidian-guard';
        guardStyle.textContent = [
          'html, body { background-color: #0a0a0a !important; color: #f4f4f5 !important; }',
          '.is-collapsed-empty, .is-hidden { display: none !important; }',
          '.frame-facial { object-position: 50% 18% !important; transform: scale(1.08); transform-origin: 50% 18%; }',
          '.frame-hip { object-position: 50% 62% !important; transform: scale(1.1); transform-origin: 50% 62%; }',
          '.rawx-sanitized-dark-panel { background: rgba(17, 19, 22, 0.94) !important; color: #f4f4f5 !important; border: 1px solid #242424 !important; padding: 1.4rem !important; font-family: "Plus Jakarta Sans", system-ui, sans-serif; backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); }',
          '.rawx-sanitized-dark-panel a { color: #eab308 !important; text-decoration: none; font-family: ui-monospace, monospace; letter-spacing: 0.08em; }',
          '.rawx-sanitized-dark-panel ul { list-style: none !important; margin: 0.5rem 0; padding: 0; display: grid; gap: 0.45rem; }'
        ].join('\n');
        head.appendChild(guardStyle);
      }

      if (document.documentElement) {
        document.documentElement.style.backgroundColor = '#0a0a0a';
        document.documentElement.style.color = '#f4f4f5';
      }
      if (document.body) {
        var computed = window.getComputedStyle(document.body).backgroundColor;
        if (!computed || computed === 'rgba(0, 0, 0, 0)' || isLightColor(computed)) {
          document.body.style.backgroundColor = '#0a0a0a';
          document.body.style.color = '#f4f4f5';
        }
      }
    }

    ensureObsidianRoot();

    /* 2. MANIFEST CACHE (LOCALSTORAGE SYNCHRONOUS 0ms + INDEXEDDB + NETWORK) */
    function absorbManifest(manifest) {
      if (!manifest || typeof manifest !== 'object') return;
      if (Array.isArray(manifest.images) && manifest.images.length > 0) {
        var imgSet = {};
        var mergedImgs = [];
        SEED_IMAGES.concat(manifest.images).forEach(function (p) {
          if (typeof p === 'string' && p && !imgSet[p]) {
            imgSet[p] = true;
            mergedImgs.push(p);
          }
        });
        state.images = mergedImgs;
      }
      if (Array.isArray(manifest.videos) && manifest.videos.length > 0) {
        var vidSet = {};
        var mergedVids = [];
        SEED_VIDEOS.concat(manifest.videos).forEach(function (vp) {
          if (typeof vp === 'string' && vp && !vidSet[vp]) {
            vidSet[vp] = true;
            mergedVids.push(vp);
          }
        });
        state.videos = mergedVids;
      }
      state.manifestLoaded = true;
    }

    function readLocalStorageManifest() {
      try {
        var raw = window.localStorage.getItem(LS_CACHE_KEY);
        if (!raw) return null;
        return JSON.parse(raw);
      } catch (_e) {
        return null;
      }
    }

    function writeLocalStorageManifest(manifest) {
      try {
        var compact = {
          ts: Date.now(),
          images: Array.isArray(manifest.images) ? manifest.images.slice(0, 320) : state.images,
          videos: Array.isArray(manifest.videos) ? manifest.videos : state.videos
        };
        window.localStorage.setItem(LS_CACHE_KEY, JSON.stringify(compact));
      } catch (_e) {
        /* ignore storage quota limits */
      }
    }

    function writeIndexedDBManifest(manifest) {
      try {
        if (!window.indexedDB) return;
        var req = window.indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded = function (evt) {
          var db = evt.target.result;
          if (!db.objectStoreNames.contains(IDB_STORE)) {
            db.createObjectStore(IDB_STORE, { keyPath: 'id' });
          }
        };
        req.onsuccess = function (evt) {
          try {
            var db = evt.target.result;
            var tx = db.transaction(IDB_STORE, 'readwrite');
            tx.objectStore(IDB_STORE).put({
              id: 'primary',
              ts: Date.now(),
              images: manifest.images || state.images,
              videos: manifest.videos || state.videos
            });
          } catch (_txErr) {}
        };
      } catch (_idbErr) {}
    }

    function readIndexedDBManifest(cb) {
      try {
        if (!window.indexedDB) return;
        var req = window.indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded = function (evt) {
          var db = evt.target.result;
          if (!db.objectStoreNames.contains(IDB_STORE)) {
            db.createObjectStore(IDB_STORE, { keyPath: 'id' });
          }
        };
        req.onsuccess = function (evt) {
          try {
            var db = evt.target.result;
            var tx = db.transaction(IDB_STORE, 'readonly');
            var getReq = tx.objectStore(IDB_STORE).get('primary');
            getReq.onsuccess = function () {
              if (getReq.result && cb) cb(getReq.result);
            };
          } catch (_e) {}
        };
      } catch (_err) {}
    }

    // Immediate 0ms synchronous hydration
    var lsCached = readLocalStorageManifest();
    if (lsCached) {
      absorbManifest(lsCached);
    } else {
      readIndexedDBManifest(function (idbCached) {
        if (!state.manifestLoaded) absorbManifest(idbCached);
      });
    }

    // Background manifest refresh + dual cache write
    function syncManifestNetwork() {
      return fetch(MANIFEST_URL, { headers: { Accept: 'application/json' } })
        .then(function (res) {
          var ct = (res.headers.get('content-type') || '').toLowerCase();
          if (!res.ok || ct.indexOf('text/html') !== -1) throw new Error('MANIFEST_HTTP_' + res.status);
          return res.text();
        })
        .then(function (rawText) {
          return JSON.parse((rawText || '').replace(/^\uFEFF/, ''));
        })
        .then(function (manifest) {
          absorbManifest(manifest);
          writeLocalStorageManifest(manifest);
          writeIndexedDBManifest(manifest);
          return manifest;
        })
        .catch(function () {
          return null;
        });
    }

    /* 3. INSTANT MEDIA RECOVERY (ERROR + STALLED WATCHERS) */
    function recoverImage(img) {
      if (!img || img.tagName !== 'IMG') return;
      var step = parseInt(img.getAttribute('data-brain-fb') || '0', 10);
      var origSrc = img.getAttribute('data-orig-src') || img.getAttribute('src') || '';
      if (!img.getAttribute('data-orig-src')) img.setAttribute('data-orig-src', origSrc);

      var isProd = window.location.origin === PROD_ORIGIN;
      if (step === 0 && !isProd && origSrc.charAt(0) === '/') {
        img.setAttribute('data-brain-fb', '1');
        img.src = PROD_ORIGIN + safeUrl(origSrc);
        return;
      }

      if (step <= 1 && state.images.length) {
        img.setAttribute('data-brain-fb', '2');
        var nextImg = state.images[(Math.floor(Math.random() * state.images.length)) % state.images.length];
        var nextSrc = isProd ? safeUrl(nextImg) : PROD_ORIGIN + safeUrl(nextImg);
        if (img.getAttribute('src') !== nextSrc) {
          img.src = nextSrc;
          return;
        }
      }

      var explicit = img.getAttribute('data-fallback-src') || '/assets/legacy/rwx-01.jpg';
      if (explicit.indexOf('/rawx-root/media/') === 0) {
        explicit = '/assets/legacy/rwx-01.jpg';
      }
      if (step <= 2 && img.getAttribute('src') !== explicit) {
        img.setAttribute('data-brain-fb', '3');
        img.src = explicit;
        return;
      }

      if (step === 3 && img.getAttribute('src') !== '/assets/legacy/rwx-02.jpg') {
        img.setAttribute('data-brain-fb', '4');
        img.src = '/assets/legacy/rwx-02.jpg';
        return;
      }

      img.classList.add('is-collapsed-empty');
    }

    function recoverVideo(video, reason) {
      if (!video || video.tagName !== 'VIDEO') return;
      var step = parseInt(video.getAttribute('data-brain-vfb') || '0', 10);
      var origSrc = video.getAttribute('data-orig-src') || video.getAttribute('src') || '';
      if (!video.getAttribute('data-orig-src')) video.setAttribute('data-orig-src', origSrc);

      var isProd = window.location.origin === PROD_ORIGIN;

      if (step === 0 && !isProd && origSrc.charAt(0) === '/') {
        video.setAttribute('data-brain-vfb', '1');
        video.src = PROD_ORIGIN + safeUrl(origSrc);
        video.load();
        if (video.hasAttribute('autoplay')) video.play().catch(function () {});
        return;
      }

      if (step <= 2 && state.videos.length > 0) {
        video.setAttribute('data-brain-vfb', String(step + 1));
        var altIdx = (step + Math.floor(Math.random() * Math.min(state.videos.length, 15))) % state.videos.length;
        var altPath = state.videos[altIdx];
        var altUrl = isProd ? safeUrl(altPath) : PROD_ORIGIN + safeUrl(altPath);
        if (video.getAttribute('src') !== altUrl) {
          video.src = altUrl;
          video.load();
          if (video.hasAttribute('autoplay')) video.play().catch(function () {});
          return;
        }
      }

      if (reason === 'error' || step >= 3) {
        video.classList.remove('is-playing');
        video.classList.add('is-collapsed-empty');
      }
    }

    function bindMediaElement(el) {
      if (!el || el.getAttribute('data-brain-bound') === 'true') return;
      el.setAttribute('data-brain-bound', 'true');

      if (el.tagName === 'IMG') {
        if (!el.getAttribute('src')) {
          el.setAttribute('src', safeUrl(state.images[0]));
        }
        el.addEventListener('error', function () {
          recoverImage(el);
        });
        if (el.complete && el.naturalWidth === 0 && el.getAttribute('src')) {
          recoverImage(el);
        }
      } else if (el.tagName === 'VIDEO') {
        if (!el.getAttribute('src') && !el.getAttribute('data-pooled-src')) {
          el.setAttribute('src', safeUrl(state.videos[0]));
        }
        var stallTimer = null;

        el.addEventListener('error', function () {
          if (el.getAttribute('data-pooled-src') && !el.getAttribute('src')) return;
          if (stallTimer) clearTimeout(stallTimer);
          recoverVideo(el, 'error');
        });

        el.addEventListener('stalled', function () {
          if (stallTimer) clearTimeout(stallTimer);
          var snapshotTime = el.currentTime;
          stallTimer = setTimeout(function () {
            if (!el.paused && el.readyState < 3 && Math.abs(el.currentTime - snapshotTime) < 0.01) {
              recoverVideo(el, 'stalled');
            }
          }, 2800);
        });

        el.addEventListener('playing', function () {
          if (stallTimer) clearTimeout(stallTimer);
          el.classList.add('is-playing');
        });
      }
    }

    /* 4. DOM MUTATION & LAYOUT SANITIZER */
    function sanitizeDomScope(scope) {
      var root = scope || document;
      if (!root.querySelectorAll) return;

      // Hide broken/duplicate RAWx_ARCHIVE unstyled blocks or bare legacy lists
      var candidates = root.querySelectorAll('section, div, aside, article, ul');
      candidates.forEach(function (node) {
        if (!node || !node.parentNode) return;
        if (node.id === 'rawx-master-bridge-host' || node.closest('#rawx-master-bridge-host')) return;
        if (node.classList.contains('rawx-sanitized-dark-panel')) return;

        var rawText = node.textContent || '';
        var nodeId = node.id || '';
        if (
          rawText.indexOf('RAWx_ARCHIVE') !== -1 &&
          node.tagName !== 'BODY' &&
          !node.classList.contains('rawx-header') &&
          nodeId.indexOf('rawx-') !== 0
        ) {
          var bg = window.getComputedStyle(node).backgroundColor;
          if (!bg || bg === 'rgba(0, 0, 0, 0)' || isLightColor(bg)) {
            node.classList.add('is-collapsed-empty');
            return;
          }
        }

        // Detect unstyled injected UL or split-pane blocks on light background
        var cls = typeof node.className === 'string' ? node.className : '';
        if (
          (node.tagName === 'UL' || cls.indexOf('split') !== -1) &&
          !node.closest('header, nav, footer, aside, #rawx-menu-curtain, #rawx-commission-drawer, #rawx-inspect-drawer')
        ) {
          var cs = window.getComputedStyle(node);
          if (
            isLightColor(cs.backgroundColor) ||
            (node.tagName === 'UL' && cs.listStyleType === 'disc')
          ) {
            node.classList.add('rawx-sanitized-dark-panel');
          }
        }
      });

      // Bind every image and video cleanly
      root.querySelectorAll('img, video').forEach(bindMediaElement);
    }

    function startMutationObserver() {
      if (!window.MutationObserver || !document.body) return;
      var observer = new window.MutationObserver(function (mutations) {
        mutations.forEach(function (mutation) {
          if (!mutation.addedNodes) return;
          mutation.addedNodes.forEach(function (added) {
            if (added.nodeType !== 1) return;
            if (added.tagName === 'IMG' || added.tagName === 'VIDEO') {
              bindMediaElement(added);
            } else {
              sanitizeDomScope(added);
            }
          });
        });
      });
      observer.observe(document.body, { childList: true, subtree: true });
    }

    function bootSanitizer() {
      ensureObsidianRoot();
      sanitizeDomScope(document);
      startMutationObserver();
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', bootSanitizer);
    } else {
      bootSanitizer();
    }

    function registerEdgeServiceWorker() {
      try {
        if ('serviceWorker' in navigator) {
          navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(function () {});
        }
      } catch (_swErr) {}
    }

    function ensureSpeculationRules() {
      try {
        if (!document.head || document.querySelector('script[type="speculationrules"]')) return;
        var spec = document.createElement('script');
        spec.type = 'speculationrules';
        spec.textContent = JSON.stringify({
          prerender: [
            {
              source: 'list',
              urls: [
                '/rawx-lingerie-main/',
                '/hub-main/',
                '/jacket-main/',
                '/leather-main/',
                '/harness-main/',
                '/bracelets-main/',
                '/rmg-main/',
                '/rawx-motion-lab/',
                '/me-main/',
                '/articles-main/'
              ],
              eagerness: 'moderate'
            }
          ]
        });
        document.head.appendChild(spec);
      } catch (_specErr) {}
    }

    state.syncManifest = syncManifestNetwork;
    state.recoverImage = recoverImage;
    state.recoverVideo = recoverVideo;
    state.sanitize = sanitizeDomScope;
    state.ensureObsidian = ensureObsidianRoot;
    state.registerServiceWorker = registerEdgeServiceWorker;

    window.RAWxLocalBrain = state;
    ensureSpeculationRules();
    registerEdgeServiceWorker();
    syncManifestNetwork();
    return state;
  }

  initLocalBrain();

  /* ---------- SUB-DIRECTORY FLOATING MASTER BRIDGE PILL ---------- */
  var pathname = window.location.pathname || '/';
  var normalizedPath = pathname.replace(/\/index\.html$/i, '/');

  // Keep master root clean of the return-home pill while running RAWxLocalBrain everywhere
  if (normalizedPath === '/' || normalizedPath === '') {
    return;
  }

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
      '  color: #f4f4f5;',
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
      '  color: #f4f4f5;',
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
      '  color: #f4f4f5;',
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
