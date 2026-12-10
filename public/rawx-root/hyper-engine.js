(function() {
  if (window.__RAWX_HYPER_ACTIVE__) return;
  window.__RAWX_HYPER_ACTIVE__ = true;

  // 1. Register Edge Service Worker immediately
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {});
  }

  // 2. Inject Speculation Rules API for 0ms instant wing transitions
  if (HTMLScriptElement.supports && HTMLScriptElement.supports('speculationrules')) {
    const spec = document.createElement('script');
    spec.type = 'speculationrules';
    spec.textContent = JSON.stringify({
      prerender: [{
        source: 'list',
        urls: [
          '/rawx-lingerie-main/',
          '/hub-main/',
          '/hub-main/index-b2b.html',
          '/hub-main/rawx-catalogue-dual-mode.html',
          '/rawx-motion-lab/',
          '/jacket-main/',
          '/leather-main/'
        ],
        eagerness: 'moderate'
      }],
      prefetch: [{
        source: 'document',
        where: { href_matches: '/*/' },
        eagerness: 'eager'
      }]
    });
    document.head.appendChild(spec);
  }

  // 3. Hardware-Accelerated Rendering & Paint Containment CSS
  const perfCss = document.createElement('style');
  perfCss.textContent = `
    section:not(:first-of-type), footer {
      content-visibility: auto;
      contain-intrinsic-size: auto 700px;
    }
    video, img {
      transform: translateZ(0);
      backface-visibility: hidden;
    }
  `;
  document.head.appendChild(perfCss);

  // 4. Global Hardware Video Decoder Guard (Caps concurrent playing videos to 4)
  const playingRegistry = new Set();
  const visObserver = new IntersectionObserver((entries) => {
    if (window.__RAWX_VIDEO_POOL_ACTIVE__) return;
    for (const entry of entries) {
      const v = entry.target;
      if (v.hasAttribute('data-pooled-src') || v.closest('[aria-hidden="true"]')) continue;
      if (!entry.isIntersecting) {
        if (!v.paused) v.pause();
        playingRegistry.delete(v);
      } else if (v.hasAttribute('autoplay')) {
        if (playingRegistry.size >= 4) {
          const oldest = playingRegistry.values().next().value;
          if (oldest && oldest !== v) {
            oldest.pause();
            playingRegistry.delete(oldest);
          }
        }
        playingRegistry.add(v);
        v.play().catch(() => {});
      }
    }
  }, { rootMargin: '150px' });

  function bindVideos(root) {
    if (window.__RAWX_VIDEO_POOL_ACTIVE__) return;
    (root || document).querySelectorAll('video').forEach((v) => {
      if (v.closest('[aria-hidden="true"]')) return;
      if (!v.dataset.hyperBound) {
        v.dataset.hyperBound = '1';
        v.playsInline = true;
        v.muted = true;
        visObserver.observe(v);
        v.addEventListener('play', () => {
          if (window.__RAWX_VIDEO_POOL_ACTIVE__) return;
          if (playingRegistry.size >= 4 && !playingRegistry.has(v)) {
            const oldest = playingRegistry.values().next().value;
            if (oldest) { oldest.pause(); playingRegistry.delete(oldest); }
          }
          playingRegistry.add(v);
        });
      }
    });
  }

  // Watch dynamically injected infinite-scroll videos automatically
  const mutObs = new MutationObserver((mutations) => {
    for (const m of mutations) {
      for (const node of m.addedNodes) {
        if (node.nodeType === 1) {
          if (node.tagName === 'VIDEO') bindVideos(node.parentElement);
          else if (node.querySelectorAll) bindVideos(node);
        }
      }
    }
  });

  function bootPerf() {
    bindVideos(document);
    mutObs.observe(document.body, { childList: true, subtree: true });

    // Pre-warm manifest in browser cache during CPU idle time
    const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 1200));
    idle(() => {
      fetch('/rawx-root/lingerie-manifest.json', { priority: 'low' }).catch(() => {});
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootPerf);
  else bootPerf();
})();
