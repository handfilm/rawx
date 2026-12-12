(function () {
  if (window.__RAWX_MASSIVE_GOVERNOR__) return;
  window.__RAWX_MASSIVE_GOVERNOR__ = true;

  const DISTANT_STEPS = [1, 200, 30, 137, 89, 241, 57, 311];
  const GLYPHS = ["↻", "◈", "⚡", "▶", "✦", "◎"];
  const FALLBACK_SRC = "/rawx-lingerie-main/assets/videos/rawx-intro.mp4";

  let buckets = [];
  let flatPool = [];
  let cursor = 0;
  let stepIndex = 0;
  let activeVideoCount = 0;
  const MAX_CONCURRENT_VIDEOS = 6;

  function buildMoodBuckets(manifest) {
    const raw = new Set();
    if (manifest) {
      if (Array.isArray(manifest.videos)) {
        manifest.videos.forEach((u) => typeof u === "string" && u.trim() && raw.add(u.trim()));
      }
      Object.values(manifest).forEach((val) => {
        if (Array.isArray(val)) {
          val.forEach((item) => {
            const s = typeof item === "string" ? item : (item && (item.src || item.url || item.video));
            if (typeof s === "string" && /\.(mp4|webm|mov|m4v)(\?|$)/i.test(s)) {
              raw.add(s.trim());
            }
          });
        }
      });
    }
    document.querySelectorAll("video source, video").forEach((el) => {
      const s = el.getAttribute("src") || el.currentSrc;
      if (typeof s === "string" && s.trim()) raw.add(s.trim());
    });

    const list = Array.from(raw);
    if (!list.length) list.push(FALLBACK_SRC);

    // Group into 4 distinct mood/name buckets by path hash
    const map = [[], [], [], []];
    list.forEach((url, idx) => {
      let h = idx;
      for (let i = 0; i < url.length; i++) h = ((h << 5) - h + url.charCodeAt(i)) | 0;
      map[Math.abs(h) % 4].push(url);
    });

    buckets = map.filter((b) => b.length > 0);
    flatPool = [];
    let keepGoing = true;
    while (keepGoing) {
      keepGoing = false;
      for (const b of buckets) {
        if (b.length) {
          flatPool.push(b.shift());
          keepGoing = true;
        }
      }
    }
    if (!flatPool.length) flatPool = list;
  }

  function pickDistantReel(avoidUrl, weight) {
    if (!flatPool.length) return FALLBACK_SRC;
    if (flatPool.length === 1) return flatPool[0];
    const step = DISTANT_STEPS[(stepIndex + (weight || 0)) % DISTANT_STEPS.length];
    stepIndex++;
    cursor = (cursor + step + 23) % flatPool.length;
    let candidate = flatPool[cursor];
    if (candidate === avoidUrl) {
      cursor = (cursor + 200) % flatPool.length;
      candidate = flatPool[cursor];
    }
    return candidate || flatPool[0];
  }

  function swapReel(videoEl, weight) {
    if (!videoEl || !flatPool.length) return;
    const current = videoEl.getAttribute("src") || videoEl.currentSrc || "";
    const next = pickDistantReel(current, weight);
    videoEl.muted = true;
    videoEl.loop = true;
    videoEl.playsInline = true;
    videoEl.src = next;
    videoEl.play().catch(() => {});
  }

  function governFrameBudget() {
    const cards = Array.from(document.querySelectorAll("article, .card, .product-card, .rawx-story-act, .rawx-clean-tile, .rawx-reveal-card, .rawx-dyn-card"));
    activeVideoCount = 0;

    cards.forEach((card, idx) => {
      if (!card.hasAttribute("data-rawx-glyph")) {
        card.classList.add("rawx-hover-pill");
        card.setAttribute("data-rawx-glyph", GLYPHS[idx % GLYPHS.length]);
      }

      if (!card.dataset.governorBound) {
        card.dataset.governorBound = "1";
        card.addEventListener("mouseenter", () => {
          card.classList.add("rawx-gov-focused");
          card.classList.remove("rawx-gov-muted");
          const vid = card.querySelector("video");
          if (vid && flatPool.length > 1) {
            swapReel(vid, idx + 1);
          }
        });
        card.addEventListener("mouseleave", () => {
          card.classList.remove("rawx-gov-focused");
        });
      }

      const rect = card.getBoundingClientRect();
      const nearViewport = rect.top < window.innerHeight * 1.35 && rect.bottom > -window.innerHeight * 0.35;
      const vid = card.querySelector("video");

      if (nearViewport) {
        card.classList.add("rawx-gov-active");
        card.classList.remove("rawx-gov-muted");
        if (vid && activeVideoCount < MAX_CONCURRENT_VIDEOS) {
          activeVideoCount++;
          vid.muted = true;
          vid.play().catch(() => {});
        }
      } else {
        card.classList.remove("rawx-gov-active");
        card.classList.add("rawx-gov-muted");
        if (vid && !card.matches(":hover")) {
          vid.pause();
        }
      }
    });
  }

  function bindSilentTheaterKeys() {
    if (window.__RAWX_SILENT_KEYS__) return;
    window.__RAWX_SILENT_KEYS__ = true;
    document.addEventListener("keydown", (e) => {
      if (e.target && ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;
      if (e.key === "j" || e.key === "J") {
        window.scrollBy({ top: Math.round(window.innerHeight * 0.75), behavior: "smooth" });
      } else if (e.key === "k" || e.key === "K") {
        window.scrollBy({ top: -Math.round(window.innerHeight * 0.75), behavior: "smooth" });
      } else if (e.key === "s" || e.key === "S") {
        const vids = Array.from(document.querySelectorAll("video")).slice(0, MAX_CONCURRENT_VIDEOS);
        vids.forEach((v, i) => swapReel(v, i + 2));
      }
    });
  }

  let rafPending = false;
  function scheduleGovernor() {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(() => {
      governFrameBudget();
      rafPending = false;
    });
  }

  function boot(manifest) {
    buildMoodBuckets(manifest);
    bindSilentTheaterKeys();
    scheduleGovernor();
    window.addEventListener("scroll", scheduleGovernor, { passive: true });
    window.addEventListener("resize", scheduleGovernor, { passive: true });
  }

  fetch("/rawx-root/media-manifest.json?v=" + Date.now())
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => setTimeout(() => boot(data), 140), { once: true });
      } else {
        setTimeout(() => boot(data), 140);
      }
      setTimeout(() => boot(data), 900);
    })
    .catch(() => boot(null));
})();
