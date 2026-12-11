(function () {
  if (window.__RAWX_THEATER_ENGINE_V21__) return;
  window.__RAWX_THEATER_ENGINE_V21__ = true;

  let MEDIA_POOL = { images: [], videos: [] };
  let toastTimer = null;

  function clearStuckLoaders() {
    const candidates = Array.from(document.querySelectorAll("div, section, aside"));
    candidates.forEach((el) => {
      if (el.closest(".rawx-cine-band")) return;
      const txt = (el.innerText || "").trim();
      if (
        txt.includes("IF THIS TAKES MORE THAN A FEW SECONDS") ||
        txt.includes("TAP TO RELOAD") ||
        (txt.includes("ONE CORE. MANY WORLDS") && el.offsetHeight > 120)
      ) {
        el.style.display = "none";
      }
    });
  }

  function showToast(msg) {
    let t = document.getElementById("rawx-cine-toast");
    if (!t) {
      t = document.createElement("div");
      t.id = "rawx-cine-toast";
      document.body.appendChild(t);
    }
    t.textContent = "RAWx // " + msg;
    t.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("is-visible"), 1800);
  }

  function getDomainPool(arr) {
    if (!Array.isArray(arr) || arr.length === 0) return [];
    const p = (window.location.pathname + " " + window.location.hostname).toLowerCase();
    const keywords = ["lingerie", "harness", "jacket", "leather", "bracelet", "arutemika", "rmg", "tee", "b2b", "motion", "nexos"];
    const matchedKey = keywords.find((k) => p.includes(k));
    if (!matchedKey) return arr;
    const filtered = arr.filter((item) => item.toLowerCase().includes(matchedKey));
    return filtered.length >= 2 ? filtered : arr;
  }

  function pickRandom(arr, fallback) {
    const pool = getDomainPool(arr);
    if (!Array.isArray(pool) || pool.length === 0) return fallback;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  // Speed optimization: lazy-load offscreen media & heal broken ones cleanly
  function optimizeAndHealMedia() {
    const imgs = Array.from(document.querySelectorAll("img"));
    imgs.forEach((img) => {
      if (img.closest(".rawx-cine-band")) return;
      if (!img.hasAttribute("loading")) img.setAttribute("loading", "lazy");
      img.setAttribute("decoding", "async");
      const isBroken = !img.getAttribute("src") || (img.complete && img.naturalWidth === 0);
      if (isBroken && MEDIA_POOL.images.length > 0) {
        const replacement = pickRandom(MEDIA_POOL.images, "");
        if (replacement && img.getAttribute("src") !== replacement) {
          img.setAttribute("src", replacement);
        }
      }
    });

    const vids = Array.from(document.querySelectorAll("video"));
    vids.forEach((v) => {
      if (!v.closest(".rawx-cine-band")) {
        if (!v.getAttribute("preload")) v.setAttribute("preload", "metadata");
        if (v.networkState === 3 && MEDIA_POOL.videos.length > 0 && !v.dataset.rawxVidHealed) {
          v.dataset.rawxVidHealed = "1";
          v.setAttribute("src", pickRandom(MEDIA_POOL.videos, v.getAttribute("src")));
          v.play().catch(() => {});
        }
      }
    });
  }

  document.addEventListener("error", (e) => {
    const el = e.target;
    if (!el || el.closest(".rawx-cine-band")) return;
    if (el.tagName === "IMG" && MEDIA_POOL.images.length > 0 && !el.dataset.rawxHealed) {
      el.dataset.rawxHealed = "1";
      el.setAttribute("src", pickRandom(MEDIA_POOL.images, el.getAttribute("src")));
    } else if (el.tagName === "VIDEO" && MEDIA_POOL.videos.length > 0 && !el.dataset.rawxVidHealed) {
      el.dataset.rawxVidHealed = "1";
      el.setAttribute("src", pickRandom(MEDIA_POOL.videos, el.getAttribute("src")));
      el.play().catch(() => {});
    }
  }, true);

  const CHANNELS = [
    { tag: "RAWx // REEL 01", title: "SHADOW &amp; <em>TENSION</em>", specs: ["MOQ 120", "72H SAMPLE", "ULTRASONIC"], link: "/rawx-lingerie-main/" },
    { tag: "RAWx // REEL 02", title: "HIDE &amp; <em>316L STEEL</em>", specs: ["FULL-GRAIN", "316L STEEL", "ATELIER"], link: "/harness-main/" },
    { tag: "RAWx // REEL 03", title: "MOTION <em>LAB</em>", specs: ["±1.2MM", "1,000M / 3D", "CINEMA"], link: "/rawx-motion-lab/" },
    { tag: "RAWx // REEL 04", title: "DHAKA <em>DIRECT</em>", specs: ["2,400+ SKUS", "7–12D LAB", "ZERO MARKUP"], link: "/hub-main/index-b2b.html" }
  ];

  function getChannelVideo(index) {
    const pool = getDomainPool(MEDIA_POOL.videos);
    if (pool.length > 0) return pool[index % pool.length];
    return "/rawx-lingerie-main/assets/videos/rawx-intro.mp4";
  }

  const bandObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const band = entry.target;
        const v1 = band.querySelector(".rawx-cine-video");
        const v2 = band.querySelector(".rawx-cine-video-dual");
        if (entry.isIntersecting) {
          if (v1 && v1.paused) v1.play().catch(() => {});
          if (v2 && band.classList.contains("is-split") && v2.paused) v2.play().catch(() => {});
        } else {
          if (v1 && !v1.paused && !band.classList.contains("is-theater")) v1.pause();
          if (v2 && !v2.paused) v2.pause();
        }
      });
    },
    { rootMargin: "160px 0px", threshold: 0.05 }
  );

  function createTheaterBand(id, startIdx, compact) {
    let idx = startIdx % CHANNELS.length;
    let autoRotate = true;
    let autoPool = false;
    let currentRate = 1.0;

    const section = document.createElement("section");
    section.id = id;
    section.className = "rawx-cine-band" + (compact ? " rawx-cine-band--compact" : "");
    section.setAttribute("data-light", "crimson");
    section.setAttribute("tabindex", "0");

    const cur = CHANNELS[idx];
    const vidSrc = getChannelVideo(idx);
    const peerVidSrc = getChannelVideo(idx + 1);
    const imgPool = getDomainPool(MEDIA_POOL.images);

    // Keep photo strip minimal (2 compact frames) so videos lead each section
    const poolThumbs = [0, 1].map((k) => {
      const src = imgPool[(idx * 13 + k * 29) % Math.max(1, imgPool.length)] || "";
      const name = decodeURIComponent(src.split("/").pop() || `FRAME-0${k + 1}`);
      return `<div class="rawx-cine-pool-card" data-pool-img="${src}"><img loading="lazy" decoding="async" src="${src}" alt="${name}"><span class="rawx-cine-pool-cap">${name}</span></div>`;
    }).join("");

    section.innerHTML = `
      <div class="rawx-cine-video-wrap">
        <video class="rawx-cine-video" autoplay muted loop playsinline preload="metadata" src="${vidSrc}"></video>
        <video class="rawx-cine-video-dual" autoplay muted loop playsinline preload="none" src="${peerVidSrc}"></video>
      </div>
      <div class="rawx-cine-spotlight" aria-hidden="true"></div>
      <div class="rawx-cine-lights" aria-hidden="true"></div>
      <div class="rawx-cine-sweep" aria-hidden="true"></div>
      <div class="rawx-cine-frame-corners" aria-hidden="true"></div>
      <svg class="rawx-cine-gfx-ring" viewBox="0 0 200 200" aria-hidden="true">
        <circle cx="100" cy="100" r="92" fill="none" stroke="rgba(225,29,72,0.35)" stroke-width="1" stroke-dasharray="6 6"/>
        <circle cx="100" cy="100" r="72" fill="none" stroke="rgba(234,179,8,0.25)" stroke-width="0.8" stroke-dasharray="2 8"/>
      </svg>

      <div class="rawx-cine-top">
        <div class="rawx-cine-brand-cluster">
          <span class="rawx-cine-pill"><span class="rawx-cine-dot"></span><span data-cine-tag>${cur.tag}</span></span>
          <span class="rawx-cine-arch-mark">ARCH // RAKIB HIMON</span>
        </div>
        <div class="rawx-cine-hud">
          <button type="button" class="rawx-cine-hud-btn is-on" data-light="crimson">CRIMSON</button>
          <button type="button" class="rawx-cine-hud-btn" data-light="gold">GOLD</button>
          <button type="button" class="rawx-cine-hud-btn" data-light="cyber">CYBER</button>
          <button type="button" class="rawx-cine-hud-btn" data-clear>CLEAR</button>
          <button type="button" class="rawx-cine-hud-btn" data-split>SPLIT</button>
          <button type="button" class="rawx-cine-hud-btn" data-speed>1.0X</button>
          <button type="button" class="rawx-cine-hud-btn" data-auto-pool>AUTO-POOL</button>
          <button type="button" class="rawx-cine-hud-btn" data-theater>THEATER ⛶</button>
        </div>
      </div>

      <div class="rawx-cine-center">
        <h2 class="rawx-cine-title" data-cine-title>${cur.title}</h2>
        <div class="rawx-cine-hover-meta" data-cine-specs>
          ${cur.specs.map((s) => `<span class="rawx-cine-spec-chip">${s}</span>`).join("")}
        </div>
      </div>

      <div class="rawx-cine-reveal-zone">
        <div class="rawx-cine-pulse-line" aria-hidden="true"></div>
        ${imgPool.length > 0 ? `<div class="rawx-cine-pool-strip" data-pool-strip>${poolThumbs}</div>` : ""}

        <div class="rawx-cine-scrubber" data-scrubber>
          <div class="rawx-cine-scrubber-fill" data-scrub-fill></div>
        </div>

        <div class="rawx-cine-bottom">
          <div class="rawx-cine-controls">
            <button type="button" class="rawx-cine-btn" data-prev>← PREV</button>
            <button type="button" class="rawx-cine-btn" data-next>NEXT →</button>
            <button type="button" class="rawx-cine-btn" data-shuffle-media>SHUFFLE ↻</button>
            <a href="${cur.link}" class="rawx-cine-btn rawx-cine-btn--accent" data-cta>OPEN →</a>
          </div>
          <div class="rawx-cine-progress">
            ${CHANNELS.map((_, i) => `<span class="rawx-cine-bar ${i === idx ? "is-active" : ""}" data-dot="${i}"></span>`).join("")}
          </div>
        </div>
      </div>
    `;

    const vid = section.querySelector(".rawx-cine-video");
    const dualVid = section.querySelector(".rawx-cine-video-dual");
    const scrub = section.querySelector("[data-scrubber]");
    const scrubFill = section.querySelector("[data-scrub-fill]");
    const titleEl = section.querySelector("[data-cine-title]");
    const specsEl = section.querySelector("[data-cine-specs]");
    const tagEl = section.querySelector("[data-cine-tag]");
    const ctaEl = section.querySelector("[data-cta]");
    const dots = section.querySelectorAll("[data-dot]");

    section.addEventListener("mousemove", (e) => {
      const r = section.getBoundingClientRect();
      section.style.setProperty("--mx", (((e.clientX - r.left) / r.width) * 100).toFixed(1) + "%");
      section.style.setProperty("--my", (((e.clientY - r.top) / r.height) * 100).toFixed(1) + "%");
    }, { passive: true });

    if (vid && scrubFill) {
      vid.addEventListener("timeupdate", () => {
        const c = vid.currentTime || 0;
        const d = vid.duration || 1;
        if (d > 0) scrubFill.style.width = ((c / d) * 100).toFixed(1) + "%";
      }, { passive: true });
    }

    if (scrub && vid) {
      scrub.addEventListener("click", (e) => {
        const r = scrub.getBoundingClientRect();
        if (vid.duration) vid.currentTime = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) * vid.duration;
      });
    }

    function refreshPoolStrip() {
      const strip = section.querySelector("[data-pool-strip]");
      const pool = getDomainPool(MEDIA_POOL.images);
      if (!strip || pool.length === 0) return;
      strip.innerHTML = [0, 1].map(() => {
        const src = pickRandom(pool, "");
        const name = decodeURIComponent(src.split("/").pop() || "FRAME");
        return `<div class="rawx-cine-pool-card" data-pool-img="${src}"><img loading="lazy" decoding="async" src="${src}" alt="${name}"><span class="rawx-cine-pool-cap">${name}</span></div>`;
      }).join("");
      strip.querySelectorAll("[data-pool-img]").forEach((card) => {
        card.addEventListener("click", () => {
          showToast(card.querySelector(".rawx-cine-pool-cap").textContent);
        });
      });
    }

    section.querySelectorAll("[data-pool-img]").forEach((card) => {
      card.addEventListener("click", () => {
        showToast(card.querySelector(".rawx-cine-pool-cap").textContent);
      });
    });

    function render(nextIdx, customVidSrc) {
      idx = (nextIdx + CHANNELS.length) % CHANNELS.length;
      const item = CHANNELS[idx];
      const targetSrc = customVidSrc || getChannelVideo(idx);
      if (vid && vid.getAttribute("src") !== targetSrc) {
        vid.classList.add("is-switching");
        setTimeout(() => {
          vid.setAttribute("src", targetSrc);
          vid.playbackRate = currentRate;
          vid.play().catch(() => {});
          vid.classList.remove("is-switching");
        }, 140);
      }
      if (dualVid && section.classList.contains("is-split")) {
        dualVid.setAttribute("preload", "metadata");
        dualVid.setAttribute("src", getChannelVideo(idx + 1));
        dualVid.play().catch(() => {});
      }
      if (tagEl) tagEl.textContent = item.tag;
      if (titleEl) titleEl.innerHTML = item.title;
      if (specsEl) specsEl.innerHTML = item.specs.map((s) => `<span class="rawx-cine-spec-chip">${s}</span>`).join("");
      if (ctaEl) ctaEl.setAttribute("href", item.link);
      dots.forEach((d, i) => d.classList.toggle("is-active", i === idx));
      if (autoPool) refreshPoolStrip();
    }

    section.querySelector("[data-prev]").addEventListener("click", () => render(idx - 1));
    section.querySelector("[data-next]").addEventListener("click", () => render(idx + 1));

    section.querySelector("[data-shuffle-media]").addEventListener("click", () => {
      const randVid = pickRandom(MEDIA_POOL.videos, getChannelVideo(idx + 1));
      render(idx + 1, randVid);
      refreshPoolStrip();
      optimizeAndHealMedia();
      showToast("VIDEO & POOL SHUFFLED");
    });

    const autoPoolBtn = section.querySelector("[data-auto-pool]");
    if (autoPoolBtn) {
      autoPoolBtn.addEventListener("click", () => {
        autoPool = !autoPool;
        autoPoolBtn.classList.toggle("is-on", autoPool);
      });
    }

    dots.forEach((d, i) => d.addEventListener("click", () => render(i)));

    const lightBtns = section.querySelectorAll("[data-light]");
    lightBtns.forEach((b) => {
      b.addEventListener("click", () => {
        section.setAttribute("data-light", b.getAttribute("data-light"));
        section.classList.remove("is-clear-mode");
        lightBtns.forEach((x) => x.classList.toggle("is-on", x === b));
      });
    });

    const clearBtn = section.querySelector("[data-clear]");
    if (clearBtn) clearBtn.addEventListener("click", () => {
      clearBtn.classList.toggle("is-on", section.classList.toggle("is-clear-mode"));
    });

    const splitBtn = section.querySelector("[data-split]");
    if (splitBtn) splitBtn.addEventListener("click", () => {
      const on = section.classList.toggle("is-split");
      splitBtn.classList.toggle("is-on", on);
      if (on && dualVid) {
        dualVid.setAttribute("preload", "metadata");
        dualVid.setAttribute("src", getChannelVideo(idx + 1));
        dualVid.play().catch(() => {});
      }
    });

    const speedBtn = section.querySelector("[data-speed]");
    const speeds = [1.0, 1.5, 0.75];
    let sIdx = 0;
    if (speedBtn) speedBtn.addEventListener("click", () => {
      sIdx = (sIdx + 1) % speeds.length;
      currentRate = speeds[sIdx];
      if (vid) vid.playbackRate = currentRate;
      speedBtn.textContent = currentRate.toFixed(1) + "X";
    });

    const theaterBtn = section.querySelector("[data-theater]");
    if (theaterBtn) theaterBtn.addEventListener("click", () => {
      const on = section.classList.toggle("is-theater");
      theaterBtn.classList.toggle("is-on", on);
      theaterBtn.textContent = on ? "EXIT ✕" : "THEATER ⛶";
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        section.classList.remove("is-theater");
        if (theaterBtn) { theaterBtn.classList.remove("is-on"); theaterBtn.textContent = "THEATER ⛶"; }
      }
    });

    setInterval(() => {
      if (!document.hidden && autoRotate) render(idx + 1);
    }, 9500);

    bandObserver.observe(section);
    return section;
  }

  function mountAll() {
    const body = document.body;
    if (!body) return;

    if (!document.getElementById("rawx-cine-band-top")) {
      const anchor = document.querySelector("#rawx-wing-live-app") || document.querySelector("main") || document.querySelector(".rawx-header");
      const topBand = createTheaterBand("rawx-cine-band-top", 0, true);
      if (anchor && anchor.parentNode) {
        if (anchor.id === "rawx-wing-live-app") anchor.parentNode.insertBefore(topBand, anchor);
        else anchor.insertAdjacentElement("afterend", topBand);
      }
    }

    if (!document.getElementById("rawx-cine-band-mid")) {
      const container = document.querySelector("#rawx-wing-live-app") || document.querySelector("main") || body;
      const blocks = Array.from(container.children).filter((el) => !["SCRIPT", "STYLE", "HEADER", "FOOTER"].includes(el.tagName) && el.offsetHeight > 120);
      if (blocks.length >= 2) {
        blocks[Math.floor(blocks.length / 2)].insertAdjacentElement("afterend", createTheaterBand("rawx-cine-band-mid", 1, false));
      }
    }

    if (!document.getElementById("rawx-cine-band-bottom")) {
      const footer = document.querySelector("footer");
      const botBand = createTheaterBand("rawx-cine-band-bottom", 2, true);
      if (footer && footer.parentNode) footer.parentNode.insertBefore(botBand, footer);
      else body.appendChild(botBand);
    }

    optimizeAndHealMedia();
    clearStuckLoaders();
  }

  const observer = new MutationObserver(() => {
    optimizeAndHealMedia();
  });

  fetch("/rawx-root/media-manifest.json?v=" + Date.now())
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (data) MEDIA_POOL = data;
    })
    .catch(() => {})
    .finally(() => {
      mountAll();
      if (document.body) {
        observer.observe(document.body, { childList: true, subtree: true });
      }
      setTimeout(mountAll, 200);
      setTimeout(clearStuckLoaders, 1800);
      setInterval(optimizeAndHealMedia, 4000);
    });
})();
