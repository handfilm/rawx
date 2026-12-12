(function () {
  if (window.__RAWX_CLASSIC_MODE_DOCK__) return;
  window.__RAWX_CLASSIC_MODE_DOCK__ = true;

  // Unregister any stale Service Worker & clear old caches so live updates appear immediately
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.getRegistrations().then((regs) => {
      regs.forEach((r) => r.unregister());
    }).catch(() => {});
  }
  if ("caches" in window) {
    caches.keys().then((keys) => {
      keys.forEach((k) => caches.delete(k));
    }).catch(() => {});
  }

  const MODE_KEY = "rawx_os_mode_v1";

  function applyMode(mode) {
    const m = mode || "classic";
    document.documentElement.setAttribute("data-rawx-mode", m);
    try { localStorage.setItem(MODE_KEY, m); } catch (e) {}
    document.querySelectorAll("[data-set-mode]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-set-mode") === m);
    });
  }

  function mountModeDock() {
    if (!document.body || document.getElementById("rawx-mode-dock")) return;
    let saved = "classic";
    try { saved = localStorage.getItem(MODE_KEY) || "classic"; } catch (e) {}

    const dock = document.createElement("nav");
    dock.id = "rawx-mode-dock";
    dock.className = "rawx-mode-dock";
    dock.setAttribute("aria-label", "Modes");
    dock.innerHTML = `
      <button type="button" class="rawx-mode-ico" data-set-mode="classic" title="Classic Mode" aria-label="Classic Mode">▣</button>
      <a href="/single-story.html" class="rawx-mode-ico" title="Single Story" aria-label="Single Story">▶</a>
      <a href="/stories-hub.html" class="rawx-mode-ico" title="All Stories" aria-label="All Stories">◈</a>
      <a href="/slider-cinema.html" class="rawx-mode-ico" title="Slider Cinema" aria-label="Slider Cinema">✦</a>
      <a href="/store-builder.html" class="rawx-mode-ico" title="Builder" aria-label="Builder">⚡</a>
    `;
    document.body.appendChild(dock);

    dock.querySelectorAll("[data-set-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyMode("classic");
        if (window.location.pathname !== "/" && window.location.pathname !== "/index.html") {
          window.location.href = "/";
        }
      });
    });

    applyMode(saved);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountModeDock, { once: true });
  } else {
    mountModeDock();
  }
})();
