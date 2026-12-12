(function () {
  if (window.__RAWX_DYNAMIC_REVEAL__) return;
  window.__RAWX_DYNAMIC_REVEAL__ = true;

  const STEPS = [1, 200, 30, 137, 89, 241];
  const GLYPHS = ["◈", "✦", "⚡", "◎", "▶", "◈"];

  function mountRevealBands(manifest) {
    if (!document.body || document.getElementById("rawx-reveal-band-1")) return;
    const videos = (manifest && Array.isArray(manifest.videos)) ? manifest.videos : [];
    const images = (manifest && Array.isArray(manifest.images)) ? manifest.images : [];
    const pool = videos.length ? videos : images;
    if (!pool.length) return;

    const isVideo = videos.length > 0;
    const footer = document.querySelector("footer");

    [1, 2].forEach((bandNum) => {
      const band = document.createElement("section");
      band.id = "rawx-reveal-band-" + bandNum;
      band.className = "rawx-reveal-band";

      const head = document.createElement("div");
      head.className = "rawx-reveal-head";
      head.innerHTML = `
        <span class="rawx-reveal-brand">RAWx</span>
        <span class="rawx-reveal-arch">ARCH // RAKIB HIMON</span>
      `;

      const grid = document.createElement("div");
      grid.className = "rawx-reveal-grid";

      const tiles = [];
      for (let i = 0; i < 4; i++) {
        const step = STEPS[(i + bandNum * 2) % STEPS.length];
        const idx = (i * step + bandNum * 200) % pool.length;
        const src = pool[idx];
        const glyph = GLYPHS[(i + bandNum) % GLYPHS.length];
        const mediaHtml = isVideo
          ? `<video muted loop playsinline preload="metadata" src="${src}"></video>`
          : `<img loading="lazy" decoding="async" src="${src}" alt="RAWx" />`;

        tiles.push(`
          <div class="rawx-reveal-card" data-reveal-step="${step}" title="RAWx">
            ${mediaHtml}
            <span class="rawx-reveal-badge">${glyph}</span>
          </div>
        `);
      }

      grid.innerHTML = tiles.join("");
      grid.querySelectorAll(".rawx-reveal-card").forEach((card) => {
        card.addEventListener("mouseenter", () => {
          const v = card.querySelector("video");
          const st = Number(card.getAttribute("data-reveal-step") || 30);
          if (v && isVideo && pool.length > 1) {
            const nextIdx = (Math.floor(Math.random() * pool.length) + st) % pool.length;
            v.src = pool[nextIdx];
            v.play().catch(() => {});
          }
        });
      });

      band.appendChild(head);
      band.appendChild(grid);

      if (footer && footer.parentNode) {
        footer.parentNode.insertBefore(band, footer);
      } else {
        document.body.appendChild(band);
      }
    });
  }

  function observeReveals() {
    const bands = document.querySelectorAll(".rawx-reveal-band, section, article");
    if (!("IntersectionObserver" in window)) {
      bands.forEach((b) => b.classList.add("is-revealed"));
      return;
    }

    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          entry.target.querySelectorAll("video").forEach((v) => {
            v.muted = true;
            v.play().catch(() => {});
          });
        }
      });
    }, { threshold: 0.14 });

    bands.forEach((b) => obs.observe(b));
  }

  function runReveal(manifest) {
    mountRevealBands(manifest);
    observeReveals();
  }

  fetch("/rawx-root/media-manifest.json?v=" + Date.now())
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => setTimeout(() => runReveal(data), 180), { once: true });
      } else {
        setTimeout(() => runReveal(data), 180);
      }
      setTimeout(() => runReveal(data), 900);
    })
    .catch(() => runReveal(null));
})();
