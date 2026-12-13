(function () {
  if (window.__RAWX_LINGERIE_DYNAMIC_ENGINE__) return;
  window.__RAWX_LINGERIE_DYNAMIC_ENGINE__ = true;

  const SEEN_KEY = "rawx_lingerie_seen_pool_v1";
  const SESSION_SEED_KEY = "rawx_lingerie_session_seed_v1";

  function getSessionSeed() {
    try {
      let s = Number(sessionStorage.getItem(SESSION_SEED_KEY) || "0");
      s = (s + 1) % 999999;
      sessionStorage.setItem(SESSION_SEED_KEY, String(s));
      return s;
    } catch (e) {
      return Math.floor(Math.random() * 10000);
    }
  }

  function loadSeenSet() {
    try {
      const arr = JSON.parse(sessionStorage.getItem(SEEN_KEY) || "[]");
      return new Set(Array.isArray(arr) ? arr.slice(-240) : []);
    } catch (e) {
      return new Set();
    }
  }

  function saveSeenSet(setObj) {
    try {
      sessionStorage.setItem(SEEN_KEY, JSON.stringify(Array.from(setObj).slice(-240)));
    } catch (e) {}
  }

  function rankLingerieAndHubFirst(items, seed) {
    if (!Array.isArray(items) || items.length === 0) return [];
    const primary = [];
    const secondary = [];

    items.forEach((item) => {
      const str = typeof item === "string" ? item : JSON.stringify(item);
      const low = str.toLowerCase();
      if (low.includes("lingerie") || low.includes("hub") || low.includes("rawx")) {
        primary.push(item);
      } else {
        secondary.push(item);
      }
    });

    const pool = primary.length > 0 ? primary.concat(secondary) : items.slice();
    const n = pool.length;
    const step = (seed * 37 + Math.floor(Math.random() * n)) % n;
    const rotated = [];

    for (let i = 0; i < n; i++) {
      const idx = (i * 7 + step) % n;
      rotated.push(pool[idx]);
    }
    return rotated;
  }

  function pickNextMedia(orderedList, seenSet) {
    if (!orderedList.length) return null;
    for (let i = 0; i < orderedList.length; i++) {
      const candidate = orderedList[i];
      const key = typeof candidate === "string" ? candidate : (candidate.url || candidate.src || JSON.stringify(candidate));
      if (!seenSet.has(key)) {
        seenSet.add(key);
        return { item: candidate, url: key };
      }
    }
    // Reset seen pool if all real items were used in this session
    seenSet.clear();
    const fallback = orderedList[0];
    const fUrl = typeof fallback === "string" ? fallback : (fallback.url || fallback.src || "");
    if (fUrl) seenSet.add(fUrl);
    return { item: fallback, url: fUrl };
  }

  function applyDynamicFlow(manifest) {
    const seed = getSessionSeed();
    const seenSet = loadSeenSet();

    const videos = Array.isArray(manifest && manifest.videos) ? manifest.videos : [];
    const images = Array.isArray(manifest && manifest.images) ? manifest.images : [];

    const orderedVideos = rankLingerieAndHubFirst(videos, seed);
    const orderedImages = rankLingerieAndHubFirst(images, seed + 13);

    // Prioritize RAWx Lingerie branding across main brand slots without adding mock text
    document.querySelectorAll("title").forEach((t) => {
      if (/rawx/i.test(t.textContent || "") && !/lingerie/i.test(t.textContent || "")) {
        t.textContent = "RAWx LINGERIE — " + (t.textContent || "").trim();
      }
    });

    const videoEls = Array.from(document.querySelectorAll("video"));
    const imgEls = Array.from(document.querySelectorAll("img"));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target;
          if (!entry.isIntersecting) return;

          if (el.tagName === "VIDEO" && orderedVideos.length > 0) {
            const picked = pickNextMedia(orderedVideos, seenSet);
            if (picked && picked.url && el.getAttribute("src") !== picked.url) {
              el.preload = "metadata";
              el.muted = true;
              el.loop = true;
              el.playsInline = true;
              el.src = picked.url;
              el.classList.add("rawx-dyn-media-active");
              el.play().catch(() => {});
            }
          } else if (el.tagName === "IMG" && orderedImages.length > 0) {
            const picked = pickNextMedia(orderedImages, seenSet);
            if (picked && picked.url && !el.dataset.rawxLockedAvatar) {
              el.loading = "lazy";
              el.decoding = "async";
              el.src = picked.url;
              el.classList.add("rawx-dyn-media-active");
            }
          }

          observer.unobserve(el);
        });
      },
      { rootMargin: "180px 0px" }
    );

    videoEls.forEach((v) => observer.observe(v));
    imgEls.forEach((im) => observer.observe(im));

    // Also immediately refresh above-the-fold media in first viewport
    videoEls.slice(0, 6).forEach((v) => {
      if (orderedVideos.length > 0) {
        const picked = pickNextMedia(orderedVideos, seenSet);
        if (picked && picked.url) {
          v.preload = "metadata";
          v.muted = true;
          v.loop = true;
          v.playsInline = true;
          v.src = picked.url;
          v.classList.add("rawx-dyn-media-active");
          v.play().catch(() => {});
        }
      }
    });

    imgEls.slice(0, 8).forEach((im) => {
      if (orderedImages.length > 0 && !im.dataset.rawxLockedAvatar) {
        const picked = pickNextMedia(orderedImages, seenSet);
        if (picked && picked.url) {
          im.decoding = "async";
          im.src = picked.url;
          im.classList.add("rawx-dyn-media-active");
        }
      }
    });

    saveSeenSet(seenSet);
  }

  function boot() {
    fetch("/rawx-root/media-manifest.json?v=" + Date.now(), { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) applyDynamicFlow(data);
      })
      .catch(() => {});
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
