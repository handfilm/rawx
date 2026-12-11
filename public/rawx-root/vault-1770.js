(function () {
  if (window.__RAWX_VAULT_1770_PANEL__) return;
  window.__RAWX_VAULT_1770_PANEL__ = true;

  if (!document.querySelector('link[href*="vault-1770.css"]')) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "/rawx-root/vault-1770.css";
    document.head.appendChild(link);
  }

  let pool = { videos: [], images: [] };

  function buildVaultList() {
    const allVids = Array.isArray(pool.videos) && pool.videos.length > 0
      ? pool.videos
      : ["/rawx-lingerie-main/assets/videos/rawx-intro.mp4"];

    const priorityKeys = ["1770", "vault", "lingerie", "thong", "garter", "harness", "rawskin", "skin", "curve"];
    const prioritized = allVids.filter((v) =>
      priorityKeys.some((k) => v.toLowerCase().includes(k))
    );

    // Combine priority reels first, then fill up to 1770 slots deterministically from available vault reels
    const base = prioritized.length > 0 ? prioritized : allVids;
    const list = [];
    for (let i = 0; i < 1770; i++) {
      list.push(base[i % base.length]);
    }
    return list;
  }

  function createVaultPanel(vaultReels) {
    let idx = 0;
    let abStart = null;
    let abEnd = null;
    const speeds = [0.5, 0.75, 1.0, 1.5, 2.0];
    let speedIdx = 2;

    const panel = document.createElement("section");
    panel.id = "rawx-vault-1770-panel";
    panel.className = "rawx-vault-1770";
    panel.setAttribute("data-mood", "crimson");
    panel.setAttribute("tabindex", "0");

    panel.innerHTML = `
      <div class="rawx-vault-stage">
        <video class="rawx-vault-vid" autoplay muted loop playsinline preload="metadata" src="${vaultReels[0]}"></video>
        <video class="rawx-vault-vid-b" autoplay muted loop playsinline preload="none" src="${vaultReels[1 % vaultReels.length]}"></video>
      </div>
      <div class="rawx-vault-glow" aria-hidden="true"></div>

      <div class="rawx-vault-top">
        <div>
          <span class="rawx-vault-badge">1770 VAULT // MASTER CINEMA</span>
          <span class="rawx-vault-arch">RAWx · ARCH // RAKIB HIMON</span>
        </div>
        <div class="rawx-vault-moods">
          <button type="button" class="rawx-vault-chip-btn is-on" data-mood="crimson">CRIMSON</button>
          <button type="button" class="rawx-vault-chip-btn" data-mood="gold">GOLD</button>
          <button type="button" class="rawx-vault-chip-btn" data-mood="cyber">CYBER</button>
          <button type="button" class="rawx-vault-chip-btn" data-split>SPLIT</button>
          <button type="button" class="rawx-vault-chip-btn" data-theater>THEATER ⛶</button>
        </div>
      </div>

      <div class="rawx-vault-head">
        <h2 class="rawx-vault-title">1770 VAULT // <em>RAWSKIN</em></h2>
        <div class="rawx-vault-meta-hover" data-vault-source>REEL #0001 / 1770 · MAXIMUM PLAYBACK ENGINE · RAWx x RAKIB HIMON</div>
      </div>

      <div class="rawx-vault-deck">
        <div class="rawx-vault-timeline" data-timeline>
          <div class="rawx-vault-timeline-fill" data-timeline-fill></div>
        </div>
        <div class="rawx-vault-row">
          <div class="rawx-vault-group">
            <button type="button" class="rawx-vault-btn rawx-vault-btn--play" data-play>PAUSE</button>
            <button type="button" class="rawx-vault-btn" data-prev>← PREV</button>
            <button type="button" class="rawx-vault-btn" data-next>NEXT →</button>
            <button type="button" class="rawx-vault-btn" data-back>-2S</button>
            <button type="button" class="rawx-vault-btn" data-fwd>+2S</button>
            <button type="button" class="rawx-vault-btn" data-speed>1.0X</button>
            <button type="button" class="rawx-vault-btn" data-ab>A-B LOOP</button>
            <button type="button" class="rawx-vault-btn" data-mute>UNMUTE</button>
            <button type="button" class="rawx-vault-btn" data-shuffle>SHUFFLE ↻</button>
          </div>
          <div class="rawx-vault-readout">
            SLOT <strong data-slot>0001</strong>/1770 · <strong data-time>00:00 / 00:00</strong>
          </div>
        </div>
      </div>
    `;

    const vid = panel.querySelector(".rawx-vault-vid");
    const vidB = panel.querySelector(".rawx-vault-vid-b");
    const playBtn = panel.querySelector("[data-play]");
    const speedBtn = panel.querySelector("[data-speed]");
    const abBtn = panel.querySelector("[data-ab]");
    const muteBtn = panel.querySelector("[data-mute]");
    const splitBtn = panel.querySelector("[data-split]");
    const theaterBtn = panel.querySelector("[data-theater]");
    const timeline = panel.querySelector("[data-timeline]");
    const fill = panel.querySelector("[data-timeline-fill]");
    const slotEl = panel.querySelector("[data-slot]");
    const timeEl = panel.querySelector("[data-time]");
    const srcMetaEl = panel.querySelector("[data-vault-source]");

    function fmt(sec) {
      const s = Math.max(0, Math.floor(sec || 0));
      return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
    }

    function loadSlot(newIdx) {
      idx = (newIdx + vaultReels.length) % vaultReels.length;
      abStart = null;
      abEnd = null;
      if (abBtn) {
        abBtn.classList.remove("is-on");
        abBtn.textContent = "A-B LOOP";
      }
      const url = vaultReels[idx];
      if (vid) {
        vid.src = url;
        vid.playbackRate = speeds[speedIdx];
        vid.play().catch(() => {});
      }
      if (vidB && panel.classList.contains("is-split")) {
        vidB.preload = "metadata";
        vidB.src = vaultReels[(idx + 1) % vaultReels.length];
        vidB.playbackRate = speeds[speedIdx];
        vidB.play().catch(() => {});
      }
      if (slotEl) slotEl.textContent = String(idx + 1).padStart(4, "0");
      if (srcMetaEl) {
        const fileName = decodeURIComponent(url.split("/").pop() || "VAULT-REEL");
        srcMetaEl.textContent = `REEL #${String(idx + 1).padStart(4, "0")} / 1770 · ${fileName} · RAWx x RAKIB HIMON`;
      }
    }

    // Auto-heal if video fails
    if (vid) {
      vid.addEventListener("error", () => {
        const nextValid = vaultReels[(idx + 1) % vaultReels.length];
        if (nextValid && vid.src !== nextValid) loadSlot(idx + 1);
      });

      vid.addEventListener("timeupdate", () => {
        const cur = vid.currentTime || 0;
        const dur = vid.duration || 1;
        if (abStart !== null && abEnd !== null && abEnd > abStart && cur >= abEnd) {
          vid.currentTime = abStart;
        }
        if (fill && dur > 0) fill.style.width = ((cur / dur) * 100).toFixed(1) + "%";
        if (timeEl) timeEl.textContent = `${fmt(cur)} / ${fmt(dur)}`;
      }, { passive: true });
    }

    if (timeline && vid) {
      timeline.addEventListener("click", (e) => {
        const r = timeline.getBoundingClientRect();
        if (vid.duration) {
          vid.currentTime = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) * vid.duration;
        }
      });
    }

    if (playBtn && vid) {
      playBtn.addEventListener("click", () => {
        if (vid.paused) {
          vid.play().catch(() => {});
          playBtn.textContent = "PAUSE";
        } else {
          vid.pause();
          playBtn.textContent = "PLAY";
        }
      });
    }

    panel.querySelector("[data-prev]").addEventListener("click", () => loadSlot(idx - 1));
    panel.querySelector("[data-next]").addEventListener("click", () => loadSlot(idx + 1));
    panel.querySelector("[data-back]").addEventListener("click", () => {
      if (vid) vid.currentTime = Math.max(0, (vid.currentTime || 0) - 2);
    });
    panel.querySelector("[data-fwd]").addEventListener("click", () => {
      if (vid && vid.duration) vid.currentTime = Math.min(vid.duration, (vid.currentTime || 0) + 2);
    });

    if (speedBtn && vid) {
      speedBtn.addEventListener("click", () => {
        speedIdx = (speedIdx + 1) % speeds.length;
        vid.playbackRate = speeds[speedIdx];
        if (vidB) vidB.playbackRate = speeds[speedIdx];
        speedBtn.textContent = speeds[speedIdx].toFixed(1) + "X";
      });
    }

    if (abBtn && vid) {
      abBtn.addEventListener("click", () => {
        if (abStart === null) {
          abStart = vid.currentTime || 0;
          abBtn.classList.add("is-on");
          abBtn.textContent = `A:${fmt(abStart)} → SET B`;
        } else if (abEnd === null) {
          const mark = vid.currentTime || 0;
          abEnd = mark > abStart ? mark : abStart + 4;
          abBtn.textContent = `LOOP ${fmt(abStart)}-${fmt(abEnd)}`;
        } else {
          abStart = null;
          abEnd = null;
          abBtn.classList.remove("is-on");
          abBtn.textContent = "A-B LOOP";
        }
      });
    }

    if (muteBtn && vid) {
      muteBtn.addEventListener("click", () => {
        vid.muted = !vid.muted;
        if (vidB) vidB.muted = vid.muted;
        muteBtn.textContent = vid.muted ? "UNMUTE" : "MUTE";
        muteBtn.classList.toggle("is-on", !vid.muted);
      });
    }

    panel.querySelector("[data-shuffle]").addEventListener("click", () => {
      const randSlot = Math.floor(Math.random() * vaultReels.length);
      loadSlot(randSlot);
    });

    panel.querySelectorAll("[data-mood]").forEach((btn) => {
      btn.addEventListener("click", () => {
        panel.setAttribute("data-mood", btn.getAttribute("data-mood"));
        panel.querySelectorAll("[data-mood]").forEach((x) => x.classList.toggle("is-on", x === btn));
      });
    });

    if (splitBtn) {
      splitBtn.addEventListener("click", () => {
        const on = panel.classList.toggle("is-split");
        splitBtn.classList.toggle("is-on", on);
        if (on && vidB) {
          vidB.preload = "metadata";
          vidB.src = vaultReels[(idx + 1) % vaultReels.length];
          vidB.muted = vid ? vid.muted : true;
          vidB.play().catch(() => {});
        }
      });
    }

    if (theaterBtn) {
      theaterBtn.addEventListener("click", () => {
        const on = panel.classList.toggle("is-theater");
        theaterBtn.classList.toggle("is-on", on);
        theaterBtn.textContent = on ? "EXIT ✕" : "THEATER ⛶";
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && panel.classList.contains("is-theater")) {
        panel.classList.remove("is-theater");
        if (theaterBtn) {
          theaterBtn.classList.remove("is-on");
          theaterBtn.textContent = "THEATER ⛶";
        }
      }
    });

    return panel;
  }

  function mountVault(reels) {
    if (document.getElementById("rawx-vault-1770-panel")) return;
    const footer = document.querySelector("footer");
    const panel = createVaultPanel(reels);
    if (footer && footer.parentNode) {
      footer.parentNode.insertBefore(panel, footer);
    } else if (document.body) {
      document.body.appendChild(panel);
    }
  }

  fetch("/rawx-root/media-manifest.json?v=" + Date.now())
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (data) pool = data;
    })
    .catch(() => {})
    .finally(() => {
      const reels = buildVaultList();
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => mountVault(reels), { once: true });
      } else {
        mountVault(reels);
      }
    });
})();
