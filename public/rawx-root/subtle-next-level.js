(function () {
  if (window.__RAWX_SUBTLE_NEXT_LEVEL__) return;
  window.__RAWX_SUBTLE_NEXT_LEVEL__ = true;

  function shortenTopNav() {
    const replacements = [
      ["ATELIER WINGS", "Wings"],
      ["ECOSYSTEM PORTALS", "Ecosystem"],
      ["ARCHITECT & JOURNAL", "Architect"],
      ["72H PROTOTYPE", "72H"]
    ];

    const nodes = document.querySelectorAll("header a, header button, nav a, nav button");
    nodes.forEach((el) => {
      if (el.children.length > 2) return;
      const raw = (el.textContent || "").trim();
      for (const [from, to] of replacements) {
        if (raw.toUpperCase() === from) {
          const badge = el.querySelector("span, svg");
          if (badge && el.childNodes.length > 1) {
            for (const child of el.childNodes) {
              if (child.nodeType === Node.TEXT_NODE && child.textContent.trim()) {
                child.textContent = " " + to + " ";
              }
            }
          } else {
            el.textContent = to;
          }
          el.setAttribute("title", to);
          break;
        }
      }
    });
  }

  function applyIconDockAndSubtleCards() {
    // Convert dock to icon-only pills with hover tooltips
    let dock = document.getElementById("rawx-story-dock-bar");
    if (!dock) {
      dock = document.createElement("div");
      dock.id = "rawx-story-dock-bar";
      (document.body || document.documentElement).appendChild(dock);
    }

    dock.innerHTML = `
      <a href="/story.html" title="Story 01" aria-label="Story 01" style="background:#e11d48;color:#fff;border:1px solid #facc15;">01</a>
      <a href="/story-two.html" title="Story 02" aria-label="Story 02" style="background:#14141c;color:#facc15;border:1px solid rgba(255,255,255,0.2);">02</a>
      <a href="/story-three.html" title="Obsession" aria-label="Obsession" style="background:#14141c;color:#fda4af;border:1px solid rgba(255,255,255,0.2);">03</a>
      <a href="/story-quiet.html" title="Quiet" aria-label="Quiet" style="background:#14141c;color:#e4e4e7;border:1px solid rgba(255,255,255,0.2);">Q</a>
      <button type="button" id="rawx-icon-shuffle-btn" title="Shuffle" aria-label="Shuffle" style="background:#14141c;color:#facc15;border:1px solid rgba(255,255,255,0.2);">↻</button>
      <button type="button" id="rawx-icon-top-btn" title="Top" aria-label="Top" style="background:#14141c;color:#ffffff;border:1px solid rgba(255,255,255,0.2);">↑</button>
    `;

    const shufBtn = document.getElementById("rawx-icon-shuffle-btn");
    if (shufBtn) {
      shufBtn.addEventListener("click", () => {
        const trigger = document.querySelector("[data-shuffle-act], [data-shuffle2-act], [data-shuffle3-act], [data-shuffle-quiet], .rawx-story-blink-btn");
        if (trigger) trigger.click();
      });
    }

    const topBtn = document.getElementById("rawx-icon-top-btn");
    if (topBtn) {
      topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    }

    // Icon-only hover indicator on Atelier Runway & text-heavy blocks
    document.querySelectorAll("section, article, .card, div").forEach((el) => {
      const txt = (el.textContent || "").trim();
      if (/atelier runway/i.test(txt) && txt.length < 180) {
        el.setAttribute("data-rawx-icon-hover", "1");
        el.setAttribute("title", "Atelier Runway");
      }
      if (el.querySelector("img") && txt.length > 140 && el.offsetHeight < 750) {
        el.setAttribute("data-rawx-subtle-photo", "1");
      }
    });
  }

  function run() {
    shortenTopNav();
    applyIconDockAndSubtleCards();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(run, 180), { once: true });
  } else {
    setTimeout(run, 180);
  }
  setTimeout(run, 900);
})();
