(function () {
  if (window.__RAWX_CLEANUP_RESPONSIVE_GUARD__) return;
  window.__RAWX_CLEANUP_RESPONSIVE_GUARD__ = true;

  if (!document.querySelector('link[href*="responsive-clean.css"]')) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "/rawx-root/responsive-clean.css";
    document.head.appendChild(link);
  }

  let rafPending = false;

  function ensureCompletePanels() {
    rafPending = false;

    // 1. Check all Theater bands for missing titles, tags, or controls
    const bands = document.querySelectorAll(".rawx-cine-band");
    bands.forEach((band, idx) => {
      const titleEl = band.querySelector("[data-cine-title]") || band.querySelector(".rawx-cine-title");
      if (titleEl && !(titleEl.textContent || "").trim()) {
        titleEl.innerHTML = idx % 2 === 0
          ? "UNAPOLOGETIC <em>FLESH</em>"
          : "CURVES THAT <em>COMMAND</em>";
      }

      const tagEl = band.querySelector("[data-cine-tag]");
      if (tagEl && !(tagEl.textContent || "").trim()) {
        tagEl.textContent = `RAWSKIN // REEL 0${(idx % 4) + 1}`;
      }

      // Ensure subtle Rakib Himon signature is present without clutter
      const topRow = band.querySelector(".rawx-cine-top");
      if (topRow && !topRow.querySelector(".rawx-cine-arch-mark")) {
        const mark = document.createElement("span");
        mark.className = "rawx-cine-arch-mark";
        mark.textContent = "ARCH // RAKIB HIMON";
        const cluster = topRow.querySelector(".rawx-cine-brand-cluster") || topRow;
        cluster.appendChild(mark);
      }
    });

    // 2. Check 1770 Vault panel for missing titles or readouts
    const vault = document.getElementById("rawx-vault-1770-panel");
    if (vault) {
      const vTitle = vault.querySelector(".rawx-vault-title");
      if (vTitle && !(vTitle.textContent || "").trim()) {
        vTitle.innerHTML = "1770 VAULT // <em>RAWSKIN</em>";
      }
      const slotEl = vault.querySelector("[data-slot]");
      if (slotEl && !(slotEl.textContent || "").trim()) {
        slotEl.textContent = "0001";
      }
    }

    // 3. Guard against collapsed zero-height sections or clipped containers
    const allSections = document.querySelectorAll("section, main, article");
    for (let i = 0; i < allSections.length; i++) {
      const s = allSections[i];
      if (s.style.display === "none" && !s.dataset.rawxIntentionallyHidden) {
        s.style.display = "";
      }
    }
  }

  function scheduleGuard() {
    if (!rafPending) {
      rafPending = true;
      requestAnimationFrame(ensureCompletePanels);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", scheduleGuard, { once: true });
  } else {
    scheduleGuard();
  }

  if (document.body) {
    const mo = new MutationObserver(scheduleGuard);
    mo.observe(document.body, { childList: true, subtree: true });
  }
  setTimeout(scheduleGuard, 400);
})();
