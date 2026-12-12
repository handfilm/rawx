(function () {
  if (window.__RAWX_DRAMATIC_STORY_SHUFFLER__) return;
  window.__RAWX_DRAMATIC_STORY_SHUFFLER__ = true;

  let videoPool = [];
  let usedQueue = [];

  function collectVideos(manifest) {
    const set = new Set();

    if (manifest && Array.isArray(manifest.videos)) {
      manifest.videos.forEach((v) => {
        if (typeof v === "string" && v.trim()) set.add(v.trim());
      });
    }

    if (manifest && Array.isArray(manifest.items)) {
      manifest.items.forEach((it) => {
        const src = typeof it === "string" ? it : (it && (it.src || it.url || it.video));
        if (typeof src === "string" && /\.(mp4|webm|mov|m4v)(\?|$)/i.test(src)) {
          set.add(src.trim());
        }
      });
    }

    document.querySelectorAll("video, source").forEach((el) => {
      const s = el.getAttribute("src") || el.currentSrc;
      if (typeof s === "string" && s.trim()) set.add(s.trim());
    });

    if (set.size === 0) {
      set.add("/rawx-lingerie-main/assets/videos/rawx-intro.mp4");
    }

    // Dramatic Fisher-Yates shuffle across the full pool
    const arr = Array.from(set);
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function pickDramaticVideo(avoidSrc) {
    if (!videoPool.length) return "/rawx-lingerie-main/assets/videos/rawx-intro.mp4";
    if (videoPool.length === 1) return videoPool[0];

    if (usedQueue.length >= videoPool.length) {
      usedQueue = [];
    }

    const candidates = videoPool.filter((v) => v !== avoidSrc && !usedQueue.includes(v));
    const poolToUse = candidates.length > 0
      ? candidates
      : videoPool.filter((v) => v !== avoidSrc);

    const chosen = poolToUse[Math.floor(Math.random() * poolToUse.length)] || videoPool[0];
    usedQueue.push(chosen);
    return chosen;
  }

  function applyDramaticCut(videoEl, forceNew) {
    if (!videoEl || !videoPool.length) return;
    const current = videoEl.getAttribute("src") || videoEl.currentSrc || "";
    if (!forceNew && current && videoPool.length === 1) return;

    const nextSrc = pickDramaticVideo(current);
    videoEl.style.opacity = "0.22";
    videoEl.style.transform = "scale(1.08)";
    videoEl.muted = true;
    videoEl.loop = true;
    videoEl.playsInline = true;
    videoEl.preload = "auto";
    videoEl.src = nextSrc;

    const onReady = () => {
      videoEl.style.opacity = "";
      videoEl.style.transform = "";
      videoEl.play().catch(() => {});
    };

    videoEl.addEventListener("loadeddata", onReady, { once: true });
    videoEl.addEventListener("error", () => {
      const fallback = pickDramaticVideo(nextSrc);
      if (fallback && fallback !== nextSrc) {
        videoEl.src = fallback;
        videoEl.play().catch(() => {});
      }
    }, { once: true });

    setTimeout(onReady, 220);
  }

  function distributeAcrossStorySections(forceShuffle) {
    const sections = Array.from(document.querySelectorAll(".rawx-story-act, section"));
    if (!sections.length || !videoPool.length) return;

    sections.forEach((sec, idx) => {
      let vid = sec.querySelector("video.rawx-story-vid") || sec.querySelector("video");
      if (!vid && sec.classList.contains("rawx-story-act")) {
        vid = document.createElement("video");
        vid.className = "rawx-story-vid";
        vid.autoplay = true;
        vid.muted = true;
        vid.loop = true;
        vid.playsInline = true;
        sec.insertBefore(vid, sec.firstChild);
      }
      if (vid) {
        setTimeout(() => applyDramaticCut(vid, forceShuffle || !vid.getAttribute("src")), idx * 45);
      }
    });
  }

  function wireDramaticTriggers() {
    document.querySelectorAll("[data-shuffle-act], [data-shuffle2-act], [data-shuffle3-act], [data-shuffle-quiet]").forEach((btn) => {
      if (btn.dataset.dramaticBound) return;
      btn.dataset.dramaticBound = "1";
      btn.addEventListener("click", (ev) => {
        ev.stopImmediatePropagation();
        const sec = btn.closest(".rawx-story-act, section");
        const v = sec ? sec.querySelector("video") : null;
        if (v) applyDramaticCut(v, true);
      }, true);
    });

    const shuffleAll = Array.from(document.querySelectorAll("button")).find((b) =>
      /SHUFFLE ALL/i.test((b.textContent || "").trim())
    );
    if (shuffleAll && !shuffleAll.dataset.dramaticAllBound) {
      shuffleAll.dataset.dramaticAllBound = "1";
      shuffleAll.addEventListener("click", (ev) => {
        ev.stopImmediatePropagation();
        videoPool = collectVideos(window.__RAWX_LAST_MANIFEST__);
        usedQueue = [];
        distributeAcrossStorySections(true);
      }, true);
    }
  }

  function initDramaticShuffler(manifest) {
    window.__RAWX_LAST_MANIFEST__ = manifest || window.__RAWX_LAST_MANIFEST__ || null;
    videoPool = collectVideos(window.__RAWX_LAST_MANIFEST__);
    usedQueue = [];
    distributeAcrossStorySections(true);
    wireDramaticTriggers();
  }

  fetch("/rawx-root/media-manifest.json?v=" + Date.now())
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => setTimeout(() => initDramaticShuffler(data), 180), { once: true });
      } else {
        setTimeout(() => initDramaticShuffler(data), 180);
      }
      setTimeout(() => {
        wireDramaticTriggers();
        distributeAcrossStorySections(false);
      }, 950);
    })
    .catch(() => {
      initDramaticShuffler(null);
    });
})();
