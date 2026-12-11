(function () {
  if (window.__RAWX_STORY_NAV_NEXT__) return;
  window.__RAWX_STORY_NAV_NEXT__ = true;

  function wireStoryControls() {
    const acts = Array.from(document.querySelectorAll(".rawx-story-act"));
    if (!acts.length) return;

    const topWrap = document.querySelector(".rawx-story-top-blink-wrap");
    if (topWrap && !topWrap.querySelector(".rawx-story-quick-pills")) {
      const pills = document.createElement("div");
      pills.className = "rawx-story-quick-pills";

      const shuffleAllBtn = document.createElement("button");
      shuffleAllBtn.type = "button";
      shuffleAllBtn.className = "rawx-story-jump-pill";
      shuffleAllBtn.textContent = "SHUFFLE ALL ↻";
      shuffleAllBtn.addEventListener("click", () => {
        fetch("/rawx-root/media-manifest.json?v=" + Date.now())
          .then((r) => (r.ok ? r.json() : null))
          .then((data) => {
            const vids = data && Array.isArray(data.videos) ? data.videos : [];
            if (!vids.length) return;
            acts.forEach((sec) => {
              const v = sec.querySelector("video");
              if (v) {
                v.src = vids[Math.floor(Math.random() * vids.length)];
                v.play().catch(() => {});
              }
            });
          })
          .catch(() => {});
      });

      const topBtn = document.createElement("button");
      topBtn.type = "button";
      topBtn.className = "rawx-story-jump-pill";
      topBtn.textContent = "↑ TOP";
      topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

      pills.appendChild(shuffleAllBtn);
      pills.appendChild(topBtn);

      const rightLabel = topWrap.querySelector(".rawx-story-brand-right");
      if (rightLabel) topWrap.insertBefore(pills, rightLabel);
      else topWrap.appendChild(pills);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(wireStoryControls, 350), { once: true });
  } else {
    setTimeout(wireStoryControls, 350);
  }
  setTimeout(wireStoryControls, 1000);
})();
