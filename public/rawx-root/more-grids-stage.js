(function () {
  if (window.__RAWX_MORE_GRIDS_STAGE__) return;
  window.__RAWX_MORE_GRIDS_STAGE__ = true;

  const STEPS = [1, 200, 30, 137, 89, 241, 57, 311];
  const ICONS = ["↻", "◈", "⚡", "▶", "✦", "◎"];

  function mountExtraGrids(manifest) {
    if (!document.body || document.getElementById("rawx-dyn-grid-1")) return;
    const videos = (manifest && Array.isArray(manifest.videos)) ? manifest.videos : [];
    const images = (manifest && Array.isArray(manifest.images)) ? manifest.images : [];
    const pool = videos.length ? videos : images;
    if (!pool.length) return;

    const isVid = videos.length > 0;
    const footer = document.querySelector("footer");

    const wrap = document.createElement("section");
    wrap.id = "rawx-dyn-grid-1";
    wrap.className = "rawx-dyn-grid-wrap";

    const topRow = document.createElement("div");
    topRow.style.cssText = "display:flex;align-items:center;justify-content:space-between;margin-bottom:0.7rem;";
    topRow.innerHTML = `
      <span style="font-family:'Syne','Plus Jakarta Sans',sans-serif;font-weight:900;font-size:1.15rem;background:linear-gradient(95deg,#fff,#fda4af,#facc15);-webkit-background-clip:text;background-clip:text;color:transparent;">RAWx</span>
      <span class="rawx-dyn-tag">ARCH // RAKIB HIMON</span>
    `;

    const grid = document.createElement("div");
    grid.className = "rawx-dyn-grid";

    const items = [];
    for (let i = 0; i < 6; i++) {
      const st = STEPS[i % STEPS.length];
      const idx = (i * st + 200) % pool.length;
      const src = pool[idx];
      const ic = ICONS[i % ICONS.length];
      const media = isVid
        ? `<video muted loop playsinline preload="metadata" src="${src}"></video>`
        : `<img loading="lazy" decoding="async" src="${src}" alt="RAWx" />`;
      items.push(`
        <div class="rawx-dyn-card" data-dyn-step="${st}" title="RAWx">
          ${media}
          <span class="rawx-dyn-hover-icon">${ic}</span>
        </div>
      `);
    }

    grid.innerHTML = items.join("");
    grid.querySelectorAll(".rawx-dyn-card").forEach((card) => {
      card.addEventListener("mouseenter", () => {
        const v = card.querySelector("video");
        const st = Number(card.getAttribute("data-dyn-step") || 30);
        if (v && isVid && pool.length > 1) {
          const next = (Math.floor(Math.random() * pool.length) + st) % pool.length;
          v.src = pool[next];
          v.play().catch(() => {});
        }
      });
    });

    wrap.appendChild(topRow);
    wrap.appendChild(grid);

    if (footer && footer.parentNode) {
      footer.parentNode.insertBefore(wrap, footer);
    } else {
      document.body.appendChild(wrap);
    }
  }

  fetch("/rawx-root/media-manifest.json?v=" + Date.now())
    .then((r) => (r.ok ? r.json() : null))
    .then((d) => {
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => setTimeout(() => mountExtraGrids(d), 180), { once: true });
      } else {
        setTimeout(() => mountExtraGrids(d), 180);
      }
    })
    .catch(() => mountExtraGrids(null));
})();
