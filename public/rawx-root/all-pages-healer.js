(function () {
  if (window.__RAWX_ALL_PAGES_HEALER__) return;
  window.__RAWX_ALL_PAGES_HEALER__ = true;

  const FALLBACK_VIDEO = "/rawx-lingerie-main/assets/videos/rawx-intro.mp4";
  const STEPS = [1, 200, 30, 137, 89, 241, 57, 311];
  let pool = [];
  let cursor = 0;

  function pickDistant(step) {
    if (!pool.length) return FALLBACK_VIDEO;
    cursor = (cursor + (step || 30) + 17) % pool.length;
    return pool[cursor];
  }

  function healMediaElements() {
    // Ensure every <video> has a valid src, plays cleanly when visible, and never stays dead on error
    document.querySelectorAll("video").forEach((vid, idx) => {
      vid.muted = true;
      vid.loop = true;
      vid.playsInline = true;
      if (!vid.getAttribute("preload")) vid.setAttribute("preload", "metadata");

      const currentSrc = vid.getAttribute("src") || vid.currentSrc || "";
      if (!currentSrc || currentSrc === "undefined" || currentSrc === "null") {
        vid.src = pickDistant(STEPS[idx % STEPS.length]);
      }

      if (!vid.dataset.healedBound) {
        vid.dataset.healedBound = "1";
        vid.addEventListener("error", () => {
          const next = pickDistant(STEPS[(idx + 3) % STEPS.length]);
          if (vid.getAttribute("src") !== next) {
            vid.src = next;
            vid.play().catch(() => {});
          }
        });
      }

      vid.play().catch(() => {});
    });

    // Prevent broken images from showing broken icon boxes
    document.querySelectorAll("img").forEach((img, idx) => {
      if (!img.dataset.healedImgBound) {
        img.dataset.healedImgBound = "1";
        img.addEventListener("error", () => {
          if (pool.length > 0) {
            img.style.display = "none";
          }
        });
      }
      if (!img.getAttribute("loading")) img.setAttribute("loading", idx < 4 ? "eager" : "lazy");
    });
  }

  function tagHoverCardsAndTriggers() {
    document.querySelectorAll("article, .card, .product-card, .rawx-story-act, .rawx-clean-tile, .rawx-reveal-card").forEach((el, i) => {
      if (!el.hasAttribute("data-rawx-page-card")) {
        el.setAttribute("data-rawx-page-card", "1");
      }
      if (!el.hasAttribute("data-glyph")) {
        el.setAttribute("data-glyph", ["◈", "↻", "⚡", "▶", "✦"][i % 5]);
        el.classList.add("rawx-hover-glyph");
      }
    });
  }

  function bootHealer(manifest) {
    if (manifest && Array.isArray(manifest.videos) && manifest.videos.length) {
      pool = manifest.videos;
    }
    healMediaElements();
    tagHoverCardsAndTriggers();
  }

  fetch("/rawx-root/media-manifest.json?v=" + Date.now())
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => setTimeout(() => bootHealer(data), 140), { once: true });
      } else {
        setTimeout(() => bootHealer(data), 140);
      }
      setTimeout(() => bootHealer(data), 850);
    })
    .catch(() => bootHealer(null));
})();
