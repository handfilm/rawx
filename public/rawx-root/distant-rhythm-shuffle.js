(function () {
  if (window.__RAWX_DISTANT_RHYTHM_SHUFFLER__) return;
  window.__RAWX_DISTANT_RHYTHM_SHUFFLER__ = true;

  const DISTANT_STEPS = [1, 200, 30, 137, 89, 241, 57, 311, 73, 163];
  let pool = [];
  let cursor = 0;
  let stepCursor = 0;

  function extractAllVideos(manifest) {
    const found = new Set();

    if (manifest) {
      if (Array.isArray(manifest.videos)) {
        manifest.videos.forEach((v) => {
          if (typeof v === "string" && v.trim()) found.add(v.trim());
        });
      }
      if (Array.isArray(manifest.items)) {
        manifest.items.forEach((item) => {
          const rawSrc = typeof item === "string" ? item : (item && (item.src || item.url || item.video || item.path));
          if (typeof rawSrc === "string" && /\.(mp4|webm|mov|m4v)(\?|$)/i.test(rawSrc)) {
            found.add(rawSrc.trim());
          }
        });
      }
      Object.values(manifest).forEach((val) => {
        if (Array.isArray(val)) {
          val.forEach((entry) => {
            const s = typeof entry === "string" ? entry : (entry && (entry.src || entry.url || entry.video));
            if (typeof s === "string" && /\.(mp4|webm|mov|m4v)(\?|$)/i.test(s)) {
              found.add(s.trim());
            }
          });
        }
      });
    }

    document.querySelectorAll("video, source").forEach((el) => {
      const s = el.getAttribute("src") || el.currentSrc;
      if (typeof s === "string" && s.trim()) found.add(s.trim());
    });

    if (found.size === 0) {
      found.add("/rawx-lingerie-main/assets/videos/rawx-intro.mp4");
    }

    // Group by name/folder signature first, then interleave so adjacent cards jump across different names & sources
    const rawList = Array.from(found);
    const buckets = new Map();

    rawList.forEach((url) => {
      const clean = url.split("?")[0].toLowerCase();
      const parts = clean.split("/").filter(Boolean);
      const fileName = parts[parts.length - 1] || clean;
      const prefixKey = (parts.length > 1 ? parts[parts.length - 2] : "root") + ":" + fileName.slice(0, 4);
      if (!buckets.has(prefixKey)) buckets.set(prefixKey, []);
      buckets.get(prefixKey).push(url);
    });

    const interleaved = [];
    let added = true;
    while (added) {
      added = false;
      for (const list of buckets.values()) {
        if (list.length > 0) {
          interleaved.push(list.shift());
          added = true;
        }
      }
    }

    return interleaved.length > 0 ? interleaved : rawList;
  }

  function pickDistantVideo(avoidSrc, cardIndex) {
    if (!pool.length) return "/rawx-lingerie-main/assets/videos/rawx-intro.mp4";
    if (pool.length === 1) return pool[0];

    const jump = DISTANT_STEPS[stepCursor % DISTANT_STEPS.length];
    stepCursor++;

    const baseOffset = typeof cardIndex === "number" ? cardIndex * 31 : 0;
    cursor = (cursor + jump + baseOffset + Math.floor(Math.random() * 19)) % pool.length;

    let candidate = pool[cursor];
    if (candidate === avoidSrc) {
      cursor = (cursor + 200) % pool.length;
      candidate = pool[cursor];
    }
    return candidate || pool[0];
  }

  function swapVideoDramatically(videoEl, cardIndex, forceNew) {
    if (!videoEl || !pool.length) return;
    const current = videoEl.getAttribute("src") || videoEl.currentSrc || "";
    if (!forceNew && current && pool.length === 1) return;

    const nextUrl = pickDistantVideo(current, cardIndex);
    videoEl.style.opacity = "0.2";
    videoEl.style.transform = "scale(1.07)";
    videoEl.muted = true;
    videoEl.loop = true;
    videoEl.playsInline = true;
    videoEl.preload = "auto";
    videoEl.src = nextUrl;

    const reveal = () => {
      videoEl.style.opacity = "";
      videoEl.style.transform = "";
      videoEl.play().catch(() => {});
    };

    videoEl.addEventListener("loadeddata", reveal, { once: true });
    videoEl.addEventListener("error", () => {
      const retry = pickDistantVideo(nextUrl, cardIndex + 30);
      if (retry && retry !== nextUrl) {
        videoEl.src = retry;
        videoEl.play().catch(() => {});
      }
    }, { once: true });

    setTimeout(reveal, 200);
  }

  function applyDistantRhythmAcrossPage(forceShuffle) {
    const cards = Array.from(document.querySelectorAll(".rawx-story-act, section, article, .card, .product-card, .rawx-home-mini-card"));
    const targets = cards.filter((el) => !el.closest(".rawx-vault-1770"));
    if (!targets.length || !pool.length) return;

    targets.forEach((el, idx) => {
      const vid = el.querySelector("video");
      if (vid) {
        setTimeout(() => swapVideoDramatically(vid, idx, forceShuffle || !vid.getAttribute("src")), idx * 35);
      }
    });
  }

  function bindDistantButtons() {
    document.querySelectorAll("[data-shuffle-act], [data-shuffle2-act], [data-shuffle3-act], [data-shuffle-quiet], .rawx-story-blink-btn").forEach((btn) => {
      if (btn.dataset.distantBound) return;
      btn.dataset.distantBound = "1";
      btn.addEventListener("click", () => {
        const sec = btn.closest(".rawx-story-act, section");
        if (sec) {
          const v = sec.querySelector("video");
          if (v) swapVideoDramatically(v, Math.floor(Math.random() * 200), true);
        }
        const blinkBtn = document.getElementById("rawx-story-blink-trigger") ||
                         document.getElementById("rawx-story2-blink-trigger") ||
                         document.getElementById("rawx-story3-blink-trigger") ||
                         document.getElementById("rawx-quiet-blink-trigger");
        if (btn === blinkBtn) {
          setTimeout(() => {
            const activeAct = document.querySelector(".rawx-story-act:hover") ||
                              document.querySelector(".rawx-story-act");
            const v = activeAct ? activeAct.querySelector("video") : null;
            if (v) swapVideoDramatically(v, 200, true);
          }, 260);
        }
      }, true);
    });

    const shuffleAll = Array.from(document.querySelectorAll("button")).find((b) =>
      /SHUFFLE ALL/i.test((b.textContent || "").trim())
    );
    if (shuffleAll && !shuffleAll.dataset.distantAllBound) {
      shuffleAll.dataset.distantAllBound = "1";
      shuffleAll.addEventListener("click", () => {
        pool = extractAllVideos(window.__RAWX_MANIFEST_CACHE__);
        applyDistantRhythmAcrossPage(true);
      }, true);
    }
  }

  function initDistantRhythm(manifest) {
    window.__RAWX_MANIFEST_CACHE__ = manifest || window.__RAWX_MANIFEST_CACHE__ || null;
    pool = extractAllVideos(window.__RAWX_MANIFEST_CACHE__);
    applyDistantRhythmAcrossPage(true);
    bindDistantButtons();
  }

  fetch("/rawx-root/media-manifest.json?v=" + Date.now())
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => setTimeout(() => initDistantRhythm(data), 220), { once: true });
      } else {
        setTimeout(() => initDistantRhythm(data), 220);
      }
      setTimeout(() => {
        bindDistantButtons();
        applyDistantRhythmAcrossPage(false);
      }, 900);
    })
    .catch(() => {
      initDistantRhythm(null);
    });
})();
