(function () {
  if (window.__RAWX_SIMPLE_MOUSE_FAST_ENGINE__) return;
  window.__RAWX_SIMPLE_MOUSE_FAST_ENGINE__ = true;

  if (!document.querySelector('link[href*="hover-motion-fast.css"]')) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "/rawx-root/hover-motion-fast.css";
    document.head.appendChild(link);
  }

  // Boost video buffering & smooth playback without any fancy pointer tracking
  function tuneFastSmoothPlayback() {
    const vids = document.querySelectorAll("video");
    vids.forEach((v, i) => {
      v.muted = v.muted !== false;
      v.playsInline = true;
      if (i < 4) {
        v.preload = "auto";
      } else if (!v.getAttribute("preload")) {
        v.setAttribute("preload", "metadata");
      }
      if (v.paused && v.closest(".rawx-cine-band, .rawx-vault-1770")) {
        v.play().catch(() => {});
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => requestAnimationFrame(tuneFastSmoothPlayback), { once: true });
  } else {
    requestAnimationFrame(tuneFastSmoothPlayback);
  }

  setTimeout(tuneFastSmoothPlayback, 300);
  setTimeout(tuneFastSmoothPlayback, 1200);
})();
