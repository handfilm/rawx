(function () {
  if (window.__RAWX_CINEMA_HUB_V12__) return;
  window.__RAWX_CINEMA_HUB_V12__ = true;

  let audioCtx = null;
  let droneGain = null;
  let audioPlaying = false;
  let toastTimer = null;

  function showToast(msg) {
    let toast = document.getElementById("rawx-cine-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "rawx-cine-toast";
      document.body.appendChild(toast);
    }
    toast.textContent = "RAWx // " + msg;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2200);
  }

  function toggleAmbientSynth() {
    try {
      if (!audioCtx) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        audioCtx = new AudioContext();
        const osc1 = audioCtx.createOscillator();
        const osc2 = audioCtx.createOscillator();
        const filter = audioCtx.createBiquadFilter();
        droneGain = audioCtx.createGain();

        osc1.type = "sawtooth";
        osc1.frequency.value = 55;
        osc2.type = "triangle";
        osc2.frequency.value = 82.41;

        filter.type = "lowpass";
        filter.frequency.value = 180;

        droneGain.gain.value = 0.0001;

        osc1.connect(filter);
        osc2.connect(filter);
        filter.connect(droneGain);
        droneGain.connect(audioCtx.destination);

        osc1.start();
        osc2.start();
      }
      if (audioCtx.state === "suspended") audioCtx.resume();
      audioPlaying = !audioPlaying;
      droneGain.gain.setTargetAtTime(audioPlaying ? 0.045 : 0.0001, audioCtx.currentTime, 0.4);
      document.querySelectorAll("[data-synth-toggle]").forEach((b) => {
        b.classList.toggle("is-on", audioPlaying);
        b.textContent = audioPlaying ? "SYNTH ON ▮▮" : "SYNTH AUDIO";
      });
      showToast(audioPlaying ? "AMBIENT SYNTH ENGAGED" : "AMBIENT SYNTH MUTED");
    } catch (e) {}
  }

  function ensureSpecDrawer() {
    let drawer = document.getElementById("rawx-cine-drawer");
    if (drawer) return drawer;

    drawer = document.createElement("aside");
    drawer.id = "rawx-cine-drawer";
    drawer.setAttribute("aria-label", "Channel Production Specification");
    drawer.innerHTML = `
      <div>
        <div class="rawx-cine-drawer-head">
          <span style="font-family:'JetBrains Mono',monospace;font-size:0.75rem;letter-spacing:0.15em;color:#eab308;">RAWx // SPEC TELEMETRY</span>
          <button type="button" class="rawx-cine-hud-btn" id="rawx-cine-drawer-close">CLOSE ✕</button>
        </div>
        <h3 id="rawx-drawer-title" style="margin:1.25rem 0 0.5rem;font-family:'Syne',sans-serif;font-size:1.5rem;text-transform:uppercase;">CHANNEL SPEC</h3>
        <p id="rawx-drawer-sub" style="font-size:0.9rem;color:#a1a1aa;line-height:1.5;margin:0 0 1.25rem;"></p>
        <div class="rawx-cine-spec-row"><span style="color:#71717a;">MINIMUM ORDER</span><strong>MOQ 120 PCS</strong></div>
        <div class="rawx-cine-spec-row"><span style="color:#71717a;">PROTOTYPE SLA</span><strong style="color:#eab308;">72H TURNAROUND</strong></div>
        <div class="rawx-cine-spec-row"><span style="color:#71717a;">SAMPLING WINDOW</span><strong>7–12 DAYS</strong></div>
        <div class="rawx-cine-spec-row"><span style="color:#71717a;">FABRIC MILLING</span><strong style="color:#e11d48;">1,000M IN 3 DAYS</strong></div>
        <div class="rawx-cine-spec-row"><span style="color:#71717a;">TOLERANCE</span><strong>±1.2MM CALIBRATED</strong></div>
      </div>
      <div style="display:flex;flex-direction:column;gap:0.65rem;">
        <button type="button" id="rawx-drawer-copy" class="rawx-cine-btn" style="text-align:center;padding:0.7rem;">COPY SPEC &amp; LINK</button>
        <a id="rawx-drawer-go" href="/hub-main/index-b2b.html" class="rawx-cine-btn rawx-cine-btn--accent" style="text-align:center;padding:0.8rem;">LAUNCH DOMAIN PORTAL →</a>
      </div>
    `;
    document.body.appendChild(drawer);
    drawer.querySelector("#rawx-cine-drawer-close").addEventListener("click", () => drawer.classList.remove("is-open"));
    drawer.querySelector("#rawx-drawer-copy").addEventListener("click", (e) => {
      const t = drawer.querySelector("#rawx-drawer-title").textContent.trim();
      const u = window.location.origin + drawer.querySelector("#rawx-drawer-go").getAttribute("href");
      const text = `${t} | MOQ 120 pcs | 72H Prototype | 1,000m/3d | ${u}`;
      if (navigator.clipboard) navigator.clipboard.writeText(text).catch(() => {});
      e.target.textContent = "COPIED ✓";
      showToast("SPEC & PORTAL LINK COPIED");
      setTimeout(() => { e.target.textContent = "COPY SPEC & LINK"; }, 1800);
    });
    return drawer;
  }

  const CHANNEL_LIBRARY = {
    lingerie: [
      { short: "ULTRASONIC BONDING", tag: "LINGERIE CHANNEL 01 // BONDED STRETCH", title: "SHADOW & TENSION // <em>1,778 Live Specs</em>", sub: "280 GSM micro-modal interlock and zero-seam ultrasonic edge bonding calibrated at ±1.2mm tolerance.", video: "/rawx-lingerie-main/assets/videos/rawx-bolly-new%20(1).mp4", link: "/rawx-lingerie-main/index-b2b.html", cta: "OPEN B2B REGISTRY →" },
      { short: "RUNWAY MOTION ARCHIVE", tag: "LINGERIE CHANNEL 02 // MOTION ARCHIVE", title: "KINETIC CONTOUR // <em>Atelier Motion</em>", sub: "High-recovery stretch architecture tested on live Dhaka atelier floors. MOQ 120 pcs · 72H prototype.", video: "/rawx-lingerie-main/assets/videos/rawx-bolly-new%20(4).mp4", link: "/rawx-motion-lab/", cta: "ENTER MOTION LAB →" },
      { short: "DUAL MODE CATALOGUE", tag: "LINGERIE CHANNEL 03 // SERIOUS × CANDY", title: "DUAL-MODE ENGINE // <em>Instant Switch</em>", sub: "Switch seamlessly between editorial luxury and vibrant capsule lookbooks.", video: "/rawx-lingerie-main/assets/videos/ash%20(1).mp4", link: "/hub-main/rawx-catalogue-dual-mode.html", cta: "LAUNCH DUAL MODE →" },
      { short: "72H SAMPLE PROTOCOL", tag: "LINGERIE CHANNEL 04 // RAPID SAMPLING", title: "72H PROTOTYPE // <em>Dhaka Direct</em>", sub: "Direct pattern grading and custom hardware integration without middleman markup.", video: "/rawx-lingerie-main/assets/videos/kareena-k%20(1).mp4", link: "/hub-main/", cta: "COMMISSION SAMPLE →" }
    ],
    harness: [
      { short: "8MM BRIDLE HIDE", tag: "HARNESS CHANNEL 01 // STRUCTURAL LEATHER", title: "BRIDLE TENSION // <em>8mm Full-Grain</em>", sub: "Vegetable-tanned bridle cowhide hand-creased and load-tested for architectural restraint geometry.", video: "/rawx-lingerie-main/assets/videos/rawx-bolly-new%20(5).mp4", link: "/harness-main/gallery.html", cta: "VIEW HARNESS ARCHIVE →" },
      { short: "316L SURGICAL STEEL", tag: "HARNESS CHANNEL 02 // MILLED HARDWARE", title: "316L & BRASS // <em>Zero-Corrosion</em>", sub: "Custom CNC-milled 316L stainless shackles and solid brass D-rings built for permanent durability.", video: "/rawx-lingerie-main/assets/videos/generated_video%20(28).mp4", link: "/bracelets-main/", cta: "INSPECT 316L HARDWARE →" },
      { short: "ATELIER RUNWAY CUT", tag: "HARNESS CHANNEL 03 // HANDFILM REEL", title: "STEEL & SILHOUETTE // <em>Live Lookbook</em>", sub: "Directed visual campaign pairing structural leather harnesses with heavyweight knitwear.", video: "/rawx-lingerie-main/assets/videos/nayanthara%20(1).mp4", link: "/rawx-motion-lab/", cta: "WATCH FULL REEL →" },
      { short: "OEM HARDWARE DESK", tag: "HARNESS CHANNEL 04 // CUSTOM TOOLING", title: "CUSTOM ENGRAVING // <em>MOQ 120 Pcs</em>", sub: "Bespoke logo stamping, custom buckle molds, and 72H prototype dispatch.", video: "/rawx-lingerie-main/assets/videos/rawx-intro.mp4", link: "/b2b-desk-main/", cta: "OPEN OEM DESK →" }
    ],
    jacket: [
      { short: "STEALTH BOMBER SHELL", tag: "OUTERWEAR CHANNEL 01 // ARCHITECTURAL SHELL", title: "STEALTH MATTE // <em>Full-Grain & Technical</em>", sub: "Precision-cut bomber and stormproof shell geometry engineered at 99.2% Gerber laser accuracy.", video: "/rawx-lingerie-main/assets/videos/ileana%20(1).mp4", link: "/jacket-main/catalog.html", cta: "BROWSE JACKET CATALOG →" },
      { short: "SELVEDGE & HEAVYWEIGHT", tag: "OUTERWEAR CHANNEL 02 // CHORE & DENIM", title: "14.5 OZ RAW DENIM // <em>Shuttle-Loom</em>", sub: "Heavy structural outerwear built to outlast seasonal cycles with zero seam deviation.", video: "/rawx-lingerie-main/assets/videos/rawx-bolly-new%20(3).mp4", link: "/hub-main/index-denim.html", cta: "INSPECT DENIM ARCHIVE →" },
      { short: "CUSTOM MASTER PATTERN", tag: "OUTERWEAR CHANNEL 03 // BESPOKE GRADING", title: "BESPOKE FIT // <em>72H Master Block</em>", sub: "Custom measurement grading, YKK anti-brass hardware, and 7–12 day sample turnaround.", video: "/rawx-lingerie-main/assets/videos/rawx-bolly-new%20(6).mp4", link: "/jacket-main/custom-orders.html", cta: "START CUSTOM ORDER →" },
      { short: "HANDFILM LOOKBOOK", tag: "OUTERWEAR CHANNEL 04 // MOTION CAMPAIGN", title: "RUNWAY TELEMETRY // <em>4K Motion Lab</em>", sub: "Editorial campaign films directed by HANDFILM on Storyboard.handsandhead.com.", video: "/rawx-lingerie-main/assets/videos/rawx-intro.mp4", link: "/rawx-motion-lab/", cta: "ENTER MOTION LAB →" }
    ],
    leather: [
      { short: "FULL-GRAIN VEG-TAN", tag: "TANNERY CHANNEL 01 // SAVAR CRUST & HIDE", title: "FULL-GRAIN HIDE // <em>Zero PU Synthetics</em>", sub: "2.0mm vegetable-tanned bovine leather hand-skived and stitched at 6 SPI with waxed thread.", video: "/rawx-lingerie-main/assets/videos/kareena-k%20(1).mp4", link: "/rawx-leather-main/shop.html", cta: "EXPLORE LEATHER STUDIO →" },
      { short: "ARUTEMIKA EXPORT", tag: "TANNERY CHANNEL 02 // JAPAN & EU ATELIER", title: "ARUTEMIKA // <em>Independent Export</em>", sub: "Origami bovine calfskin totes and Goodyear welted footwear crafted for Tokyo & European houses.", video: "/rawx-lingerie-main/assets/videos/generated_video%20(28).mp4", link: "/arutemika-eu-main/", cta: "OPEN ARUTEMIKA PORTAL →" },
      { short: "316L STEEL CUFFS", tag: "TANNERY CHANNEL 03 // HIDE & STEEL", title: "BRAIDED CUFFS // <em>316L Magnetic Clasp</em>", sub: "15 architectural leather bracelet styles engineered from upcycled full-grain offcuts.", video: "/rawx-lingerie-main/assets/videos/parineeti-c%20(1).mp4", link: "/bracelets-main/", cta: "VIEW 15 CUFF STYLES →" },
      { short: "B2B HIDE REGISTRY", tag: "TANNERY CHANNEL 04 // WHOLESALE OEM", title: "OEM LEATHER // <em>MOQ 120 Pcs</em>", sub: "Private-label bags, belts, wallets, and footwear with 72H prototype sampling.", video: "/rawx-lingerie-main/assets/videos/rawx-bolly-new%20(5).mp4", link: "/leather-main/products.html", cta: "INSPECT SPEC SHEET →" }
    ],
    rmg: [
      { short: "1,000M IN 3 DAYS", tag: "RMG FLOOR 01 // RAPID MILL VELOCITY", title: "1,000 METERS // <em>Produced in 3 Days</em>", sub: "Vertical Dhaka knit and woven mill capacity ready to deliver 1,000m of custom fabric in 72 hours.", video: "/rawx-lingerie-main/assets/videos/rawx-bolly-new%20(8).mp4", link: "/hub-main/handsandhead-rmg.html", cta: "ENTER RMG FLOOR →" },
      { short: "450 GSM HEAVY JERSEY", tag: "RMG FLOOR 02 // ZERO-TORQUE KNIT", title: "450 GSM COTTON // <em>Architectural Box-Tee</em>", sub: "Combed ring-spun heavyweight blanks calibrated for zero shrinkage and crisp screen-print finish.", video: "/rawx-lingerie-main/assets/videos/nayanthara%20(1).mp4", link: "/tee-main/", cta: "INSPECT 450 GSM TEE →" },
      { short: "300+ VERIFIED FACTORIES", tag: "RMG FLOOR 03 // EXPORT NETWORK", title: "DHAKA EXPORT // <em>25+ Years Mastery</em>", sub: "Direct compliance-verified Bangladeshi garment manufacturing connected to global buyers.", video: "/rawx-lingerie-main/assets/videos/rawx-bolly-new%20(4).mp4", link: "/b2b-main/", cta: "OPEN B2B PORTAL →" },
      { short: "NEXOS SLA TELEMETRY", tag: "RMG FLOOR 04 // AUTONOMOUS COCKPIT", title: "ZERO DEVIATION // <em>Live Floor Tracking</em>", sub: "Real-time PO, tech-pack, and SLA tracking powered by HANDS & HEAD systems architecture.", video: "/rawx-lingerie-main/assets/videos/rawx-bolly-new%20(10).mp4", link: "/NexOS-main/", cta: "LAUNCH NEXOS OS →" }
    ],
    systems: [
      { short: "NEXOS COMMAND OS", tag: "SYSTEMS CHANNEL 01 // AUTONOMOUS COCKPIT", title: "NEXOS COCKPIT // <em>Zero-Server Edge</em>", sub: "Unified B2B/D2C commerce, factory SLA tracking, and automated RFQ engine built by HANDS & HEAD.", video: "/rawx-lingerie-main/assets/videos/rawx-bolly-new%20(10).mp4", link: "/NexOS-main/", cta: "ENTER NEXOS COCKPIT →" },
      { short: "HANDFILM CINEMA LAB", tag: "SYSTEMS CHANNEL 02 // AI CINEMA ENGINE", title: "HANDFILM × STORYBOARD // <em>Synthetic Runway</em>", sub: "AI-directed commercial lookbooks, gapcut NLE workflows, and 4K visual production pipelines.", video: "/rawx-lingerie-main/assets/videos/rawx-bolly-new%20(11).mp4", link: "/rawx-motion-lab/", cta: "OPEN MOTION LAB →" },
      { short: "B2B EXPORT ENGINE", tag: "SYSTEMS CHANNEL 03 // 2,400+ SKUS", title: "FEDERATED TRADE // <em>Direct Factory API</em>", sub: "Instant tech-pack generation, FOB calculation, and rapid sample commissioning.", video: "/rawx-lingerie-main/assets/videos/rawx-bolly-new%20(12).mp4", link: "/b2b-main/", cta: "LAUNCH B2B ENGINE →" },
      { short: "THE ARCHITECT DOSSIER", tag: "SYSTEMS CHANNEL 04 // RAKIB HIMON", title: "RAKIB HIMON // <em>Systems & Apparel</em>", sub: "25+ years of manufacturing mastery merged with autonomous cloud software architecture.", video: "/rawx-lingerie-main/assets/videos/rawx-bolly-new%20(13).mp4", link: "/me-main/", cta: "READ MONOGRAPH →" }
    ],
    default: [
      { short: "HANDFILM CINEMA", tag: "REEL 01 // HANDFILM ATELIER MOTION", title: "KINETIC SILHOUETTES // <em>Zero-Deviation</em>", sub: "Direct-from-floor garment motion telemetry calibrated at ±1.2mm tolerance. MOQ 120 pcs · 72H prototype dispatch.", video: "/rawx-lingerie-main/assets/videos/rawx-intro.mp4", link: "/rawx-motion-lab/", cta: "OPEN MOTION LAB →" },
      { short: "1,778 INTIMATES", tag: "REEL 02 // ULTRASONIC INTIMATES", title: "SHADOW & TENSION // <em>1,778 Live Specs</em>", sub: "280 GSM micro-modal interlock and seamless ultrasonic edge bonding engineered inside HANDS & HEAD Dhaka.", video: "/rawx-lingerie-main/assets/videos/rawx-bolly-new%20(1).mp4", link: "/rawx-lingerie-main/", cta: "EXPLORE LINGERIE WING →" },
      { short: "316L STEEL & HIDE", tag: "REEL 03 // HARDWARE ARCHITECTURE", title: "HIDE & STEEL // <em>Milled & Burnished</em>", sub: "Full-grain vegetable-tanned cowhide fused with surgical 316L stainless steel shackles and solid brass.", video: "/rawx-lingerie-main/assets/videos/generated_video%20(28).mp4", link: "/harness-main/", cta: "INSPECT HARNESS & STEEL →" },
      { short: "1,000M / 3 DAYS", tag: "REEL 04 // RAPID MILL & EXPORT", title: "1,000 METERS IN 3 DAYS // <em>Direct OEM Floor</em>", sub: "High-velocity fabric milling, 7–12 day sampling, and zero-markup global export infrastructure.", video: "/rawx-lingerie-main/assets/videos/rawx-bolly-new%20(4).mp4", link: "/hub-main/index-b2b.html", cta: "LAUNCH B2B TERMINAL →" }
    ]
  };

  function detectChannel() {
    const p = (window.location.pathname + " " + window.location.hostname).toLowerCase();
    if (p.includes("lingerie") || p.includes("apparel")) return CHANNEL_LIBRARY.lingerie;
    if (p.includes("harness")) return CHANNEL_LIBRARY.harness;
    if (p.includes("jacket") || p.includes("hat") || p.includes("clothes")) return CHANNEL_LIBRARY.jacket;
    if (p.includes("leather") || p.includes("bracelet") || p.includes("footwear") || p.includes("arutemika")) return CHANNEL_LIBRARY.leather;
    if (p.includes("rmg") || p.includes("tee")) return CHANNEL_LIBRARY.rmg;
    if (p.includes("nexos") || p.includes("motion") || p.includes("b2b") || p.includes("home") || p.includes("admin")) return CHANNEL_LIBRARY.systems;
    return CHANNEL_LIBRARY.default;
  }

  const bandControllers = [];
  const pinKey = "rawx_pinned_reel_" + window.location.pathname;

  function getInitialReelIndex(total, fallback) {
    try {
      const params = new URLSearchParams(window.location.search);
      const qReel = parseInt(params.get("reel") || "", 10);
      if (Number.isInteger(qReel) && qReel >= 1 && qReel <= total) return qReel - 1;
    } catch (e) {}
    const savedPin = parseInt(localStorage.getItem(pinKey) || "", 10);
    if (Number.isInteger(savedPin) && savedPin >= 0 && savedPin < total) return savedPin;
    return fallback % total;
  }

  function createCinemaBand(id, startIndex, compact) {
    const REELS = detectChannel();
    let idx = getInitialReelIndex(REELS.length, startIndex);
    const nextPeer = REELS[(idx + 1) % REELS.length];
    let autoRotate = true;
    let currentRate = 1.0;
    let loopStart = null;
    let loopEnd = null;

    const section = document.createElement("section");
    section.id = id;
    section.className = "rawx-cine-band" + (compact ? " rawx-cine-band--compact" : "");
    section.setAttribute("data-light", "crimson");
    section.setAttribute("data-grade", "noir");
    section.setAttribute("tabindex", "0");
    section.setAttribute("aria-label", "RAWx Cinema Video Hub Section");

    section.innerHTML = `
      <div class="rawx-cine-video-wrap">
        <video class="rawx-cine-video" autoplay muted loop playsinline preload="metadata" crossorigin="anonymous" src="${REELS[idx].video}"></video>
        <video class="rawx-cine-video-dual" autoplay muted loop playsinline preload="metadata" src="${nextPeer.video}"></video>
      </div>
      <div class="rawx-cine-spotlight" aria-hidden="true"></div>
      <div class="rawx-cine-lights" aria-hidden="true"></div>
      <div class="rawx-cine-beam" aria-hidden="true"></div>
      <div class="rawx-cine-grid-overlay" aria-hidden="true"></div>

      <div class="rawx-cine-top">
        <span class="rawx-cine-pill">
          <span class="rawx-cine-dot"></span>
          <span data-cine-tag>${REELS[idx].tag}</span>
          <span class="rawx-cine-vu" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span></span>
          <span class="rawx-cine-timecode" data-cine-idx-label>[0${idx + 1}/0${REELS.length}]</span>
          <span class="rawx-cine-timecode" data-cine-time>00:00</span>
        </span>
        <div class="rawx-cine-hud" role="group" aria-label="Lighting, Grade, Speed, Audio and Theater Controls">
          <button type="button" class="rawx-cine-hud-btn is-on" data-light-mode="crimson">CRIMSON</button>
          <button type="button" class="rawx-cine-hud-btn" data-light-mode="gold">GOLD</button>
          <button type="button" class="rawx-cine-hud-btn" data-light-mode="cyber">CYBER</button>
          <button type="button" class="rawx-cine-hud-btn" data-grade-toggle>GRADE: NOIR</button>
          <button type="button" class="rawx-cine-hud-btn" data-lux-cycle>LUX 100%</button>
          <button type="button" class="rawx-cine-hud-btn" data-clear-toggle>CLEAR</button>
          <button type="button" class="rawx-cine-hud-btn" data-split-toggle>SPLIT ◫</button>
          <button type="button" class="rawx-cine-hud-btn" data-speed-cycle>1.0X</button>
          <button type="button" class="rawx-cine-hud-btn is-on" data-auto-toggle>AUTO</button>
          <button type="button" class="rawx-cine-hud-btn" data-synth-toggle>SYNTH AUDIO</button>
          <button type="button" class="rawx-cine-hud-btn" data-pip-toggle>PIP ⧉</button>
          <button type="button" class="rawx-cine-hud-btn" data-theater-toggle>THEATER ⛶</button>
        </div>
      </div>

      <div class="rawx-cine-center">
        <h2 class="rawx-cine-title" data-cine-title>${REELS[idx].title}</h2>
        <p class="rawx-cine-sub" data-cine-sub>${REELS[idx].sub}</p>
      </div>

      <div>
        <div class="rawx-cine-timeline-wrap">
          <div class="rawx-cine-scrubber" title="Click or drag to scrub video timeline" data-cine-scrubber>
            <div class="rawx-cine-scrubber-fill" data-cine-scrub-fill></div>
          </div>
          <div class="rawx-cine-chapters">
            <button type="button" class="rawx-cine-chap-btn" data-seek-ratio="0.02">MARK 01 // INTRO</button>
            <button type="button" class="rawx-cine-chap-btn" data-seek-ratio="0.42">MARK 02 // MOTION CUT</button>
            <button type="button" class="rawx-cine-chap-btn" data-seek-ratio="0.78">MARK 03 // SPEC CLOSER</button>
          </div>
        </div>

        <div class="rawx-cine-deck">
          ${REELS.map((r, i) => `
            <button type="button" class="rawx-cine-tab ${i === idx ? "is-active" : ""}" data-cine-tab="${i}">
              <video class="rawx-cine-thumb" muted loop playsinline preload="metadata" src="${r.video}"></video>
              <div class="rawx-cine-tab-meta">
                <span class="rawx-cine-tab-num">CHANNEL 0${i + 1}</span>
                <span class="rawx-cine-tab-name">${r.short}</span>
              </div>
            </button>
          `).join("")}
        </div>

        <div class="rawx-cine-bottom">
          <div class="rawx-cine-controls">
            <button type="button" class="rawx-cine-btn" data-cine-prev>← PREV</button>
            <button type="button" class="rawx-cine-btn" data-cine-next>NEXT →</button>
            <button type="button" class="rawx-cine-btn" data-cine-shuffle>SHUFFLE ↻</button>
            <button type="button" class="rawx-cine-btn" data-cine-ab>LOOP A-B</button>
            <button type="button" class="rawx-cine-btn" data-cine-pin>PIN REEL ☆</button>
            <button type="button" class="rawx-cine-btn" data-cine-snap>SNAP PNG</button>
            <button type="button" class="rawx-cine-btn" data-cine-share>SHARE URL</button>
            <button type="button" class="rawx-cine-btn" data-cine-sync>SYNC ALL</button>
            <button type="button" class="rawx-cine-btn" data-cine-spec>SPEC SHEET</button>
            <a href="${REELS[idx].link}" class="rawx-cine-btn rawx-cine-btn--accent" data-cine-cta>${REELS[idx].cta}</a>
          </div>
          <div class="rawx-cine-progress" data-cine-dots>
            ${REELS.map((_, i) => `<span class="rawx-cine-bar ${i === idx ? "is-active" : ""}" data-cine-dot="${i}"></span>`).join("")}
          </div>
        </div>
      </div>
    `;

    const videoEl = section.querySelector(".rawx-cine-video");
    const dualVideoEl = section.querySelector(".rawx-cine-video-dual");
    const timeEl = section.querySelector("[data-cine-time]");
    const idxLabelEl = section.querySelector("[data-cine-idx-label]");
    const scrubBar = section.querySelector("[data-cine-scrubber]");
    const scrubFill = section.querySelector("[data-cine-scrub-fill]");
    const tagEl = section.querySelector("[data-cine-tag]");
    const titleEl = section.querySelector("[data-cine-title]");
    const subEl = section.querySelector("[data-cine-sub]");
    const ctaEl = section.querySelector("[data-cine-cta]");
    const pinBtn = section.querySelector("[data-cine-pin]");
    const abBtn = section.querySelector("[data-cine-ab]");
    const dots = section.querySelectorAll("[data-cine-dot]");
    const tabs = section.querySelectorAll("[data-cine-tab]");

    if (videoEl) {
      videoEl.addEventListener("timeupdate", () => {
        const cur = videoEl.currentTime || 0;
        if (loopStart !== null && loopEnd !== null && cur >= loopEnd) {
          videoEl.currentTime = loopStart;
        }
        const dur = videoEl.duration || 1;
        if (timeEl) {
          const sec = Math.floor(cur);
          const m = String(Math.floor(sec / 60)).padStart(2, "0");
          const s = String(sec % 60).padStart(2, "0");
          timeEl.textContent = `${m}:${s}`;
        }
        if (scrubFill && dur > 0) {
          scrubFill.style.width = Math.min(100, Math.max(0, (cur / dur) * 100)).toFixed(1) + "%";
        }
      });
    }

    section.querySelectorAll("[data-seek-ratio]").forEach((chap) => {
      chap.addEventListener("click", () => {
        const ratio = parseFloat(chap.getAttribute("data-seek-ratio") || "0");
        if (videoEl && videoEl.duration) {
          videoEl.currentTime = ratio * videoEl.duration;
          showToast(`JAMPED TO ${chap.textContent.trim()}`);
        }
      });
    });

    if (abBtn && videoEl) {
      abBtn.addEventListener("click", () => {
        if (loopStart === null) {
          loopStart = videoEl.currentTime || 0;
          abBtn.textContent = `SET B (${loopStart.toFixed(1)}s)`;
          abBtn.classList.add("is-on");
          showToast(`LOOP POINT A SET AT ${loopStart.toFixed(1)}s`);
        } else if (loopEnd === null) {
          loopEnd = Math.max(loopStart + 0.8, videoEl.currentTime || (loopStart + 3));
          abBtn.textContent = `LOOP A-B ON ↺`;
          showToast(`A-B SEGMENT LOOP ACTIVE (${loopStart.toFixed(1)}s - ${loopEnd.toFixed(1)}s)`);
        } else {
          loopStart = null;
          loopEnd = null;
          abBtn.textContent = "LOOP A-B";
          abBtn.classList.remove("is-on");
          showToast("A-B LOOP CLEARED");
        }
      });
    }

    if (scrubBar && videoEl) {
      scrubBar.addEventListener("click", (e) => {
        const rect = scrubBar.getBoundingClientRect();
        const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
        if (videoEl.duration) {
          videoEl.currentTime = ratio * videoEl.duration;
        }
      });
    }

    function applyRate() {
      if (videoEl) videoEl.playbackRate = currentRate;
      if (dualVideoEl) dualVideoEl.playbackRate = currentRate;
    }

    section.addEventListener("mousemove", (e) => {
      const rect = section.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      section.style.setProperty("--mx", x.toFixed(1) + "%");
      section.style.setProperty("--my", y.toFixed(1) + "%");
    });

    function syncPinState() {
      const saved = parseInt(localStorage.getItem(pinKey) || "", 10);
      const isPinned = saved === idx;
      if (pinBtn) {
        pinBtn.classList.toggle("is-on", isPinned);
        pinBtn.textContent = isPinned ? "PINNED ★" : "PIN REEL ☆";
      }
    }

    function render(newIdx, silent) {
      idx = (newIdx + REELS.length) % REELS.length;
      loopStart = null;
      loopEnd = null;
      if (abBtn) {
        abBtn.textContent = "LOOP A-B";
        abBtn.classList.remove("is-on");
      }
      const item = REELS[idx];
      const peer = REELS[(idx + 1) % REELS.length];
      if (videoEl && videoEl.getAttribute("src") !== item.video) {
        videoEl.classList.add("is-switching");
        setTimeout(() => {
          videoEl.setAttribute("src", item.video);
          videoEl.play().then(applyRate).catch(() => {});
          videoEl.classList.remove("is-switching");
        }, 180);
      } else {
        applyRate();
      }
      if (dualVideoEl && dualVideoEl.getAttribute("src") !== peer.video) {
        dualVideoEl.setAttribute("src", peer.video);
        dualVideoEl.play().catch(() => {});
      }
      if (idxLabelEl) idxLabelEl.textContent = `[0${idx + 1}/0${REELS.length}]`;
      if (tagEl) tagEl.textContent = item.tag;
      if (titleEl) titleEl.innerHTML = item.title;
      if (subEl) subEl.textContent = item.sub;
      if (ctaEl) {
        ctaEl.setAttribute("href", item.link);
        ctaEl.textContent = item.cta;
      }
      dots.forEach((d, i) => d.classList.toggle("is-active", i === idx));
      tabs.forEach((t, i) => t.classList.toggle("is-active", i === idx));
      syncPinState();
      if (!silent) showToast(`CHANNEL 0${idx + 1} // ${item.short}`);
    }

    const ctrl = { render, getIndex: () => idx };
    bandControllers.push(ctrl);

    section.querySelector("[data-cine-prev]").addEventListener("click", () => render(idx - 1));
    section.querySelector("[data-cine-next]").addEventListener("click", () => render(idx + 1));
    section.querySelector("[data-cine-shuffle]").addEventListener("click", () => {
      if (REELS.length > 1) {
        let pick = idx;
        while (pick === idx) pick = Math.floor(Math.random() * REELS.length);
        render(pick);
      }
    });

    if (pinBtn) {
      pinBtn.addEventListener("click", () => {
        const saved = parseInt(localStorage.getItem(pinKey) || "", 10);
        if (saved === idx) {
          localStorage.removeItem(pinKey);
          showToast("REEL UNPINNED");
        } else {
          localStorage.setItem(pinKey, String(idx));
          showToast(`PINNED CHANNEL 0${idx + 1}`);
        }
        bandControllers.forEach((c) => c.render(c.getIndex(), true));
      });
    }

    const snapBtn = section.querySelector("[data-cine-snap]");
    if (snapBtn && videoEl) {
      snapBtn.addEventListener("click", () => {
        try {
          const canvas = document.createElement("canvas");
          canvas.width = videoEl.videoWidth || 1280;
          canvas.height = videoEl.videoHeight || 720;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(videoEl, 0, 0, canvas.width, canvas.height);
          const a = document.createElement("a");
          a.download = `rawx-ch0${idx + 1}-frame.png`;
          a.href = canvas.toDataURL("image/png");
          a.click();
          snapBtn.textContent = "SAVED ✓";
          showToast(`FRAME SNAPSHOT SAVED: rawx-ch0${idx + 1}-frame.png`);
          setTimeout(() => { snapBtn.textContent = "SNAP PNG"; }, 1600);
        } catch (err) {
          snapBtn.textContent = "LOCKED";
          setTimeout(() => { snapBtn.textContent = "SNAP PNG"; }, 1600);
        }
      });
    }

    // Shareable Reel Deep-Link
    const shareBtn = section.querySelector("[data-cine-share]");
    if (shareBtn) {
      shareBtn.addEventListener("click", () => {
        const u = new URL(window.location.href);
        u.searchParams.set("reel", String(idx + 1));
        if (navigator.clipboard) navigator.clipboard.writeText(u.toString()).catch(() => {});
        shareBtn.textContent = "URL COPIED ✓";
        showToast(`SHARED REEL LINK: ?reel=${idx + 1}`);
        setTimeout(() => { shareBtn.textContent = "SHARE URL"; }, 1800);
      });
    }

    // Color Grade Toggle (NOIR / VIVID)
    const gradeBtn = section.querySelector("[data-grade-toggle]");
    if (gradeBtn) {
      gradeBtn.addEventListener("click", () => {
        const nextGrade = section.getAttribute("data-grade") === "vivid" ? "noir" : "vivid";
        section.setAttribute("data-grade", nextGrade);
        gradeBtn.classList.toggle("is-on", nextGrade === "vivid");
        gradeBtn.textContent = `GRADE: ${nextGrade.toUpperCase()}`;
        showToast(`COLOR GRADE: ${nextGrade.toUpperCase()}`);
      });
    }

    const splitBtn = section.querySelector("[data-split-toggle]");
    if (splitBtn) {
      splitBtn.addEventListener("click", () => {
        const isSplit = section.classList.toggle("is-split");
        splitBtn.classList.toggle("is-on", isSplit);
        if (isSplit && dualVideoEl) dualVideoEl.play().catch(() => {});
        showToast(isSplit ? "DUAL-REEL SPLIT VIEW ON" : "DUAL-REEL SPLIT VIEW OFF");
      });
    }

    const luxBtn = section.querySelector("[data-lux-cycle]");
    const luxSteps = [
      { val: "1", label: "LUX 100%" },
      { val: "1.35", label: "LUX 135%" },
      { val: "0.5", label: "LUX 50%" }
    ];
    let lIdx = 0;
    if (luxBtn) {
      luxBtn.addEventListener("click", () => {
        lIdx = (lIdx + 1) % luxSteps.length;
        section.style.setProperty("--lux", luxSteps[lIdx].val);
        luxBtn.textContent = luxSteps[lIdx].label;
        luxBtn.classList.toggle("is-on", lIdx !== 0);
        showToast(`LIGHT OUTPUT: ${luxSteps[lIdx].label}`);
      });
    }

    section.querySelector("[data-cine-sync]").addEventListener("click", () => {
      bandControllers.forEach((c) => c.render(idx, true));
      showToast(`ALL BANDS SYNCED TO CHANNEL 0${idx + 1}`);
    });

    section.querySelector("[data-cine-spec]").addEventListener("click", () => {
      const drawer = ensureSpecDrawer();
      const item = REELS[idx];
      drawer.querySelector("#rawx-drawer-title").innerHTML = item.title;
      drawer.querySelector("#rawx-drawer-sub").textContent = item.sub;
      drawer.querySelector("#rawx-drawer-go").setAttribute("href", item.link);
      drawer.classList.add("is-open");
    });

    dots.forEach((d, i) => d.addEventListener("click", () => render(i)));
    tabs.forEach((t, i) => {
      t.addEventListener("click", () => render(i));
      const thumbVid = t.querySelector("video");
      t.addEventListener("mouseenter", () => thumbVid && thumbVid.play().catch(() => {}));
      t.addEventListener("mouseleave", () => thumbVid && thumbVid.pause());
    });

    section.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") render(idx - 1);
      if (e.key === "ArrowRight") render(idx + 1);
      const num = parseInt(e.key, 10);
      if (num >= 1 && num <= REELS.length) render(num - 1);
    });

    const speedBtn = section.querySelector("[data-speed-cycle]");
    const rates = [1.0, 1.5, 0.75];
    let rIdx = 0;
    if (speedBtn) {
      speedBtn.addEventListener("click", () => {
        rIdx = (rIdx + 1) % rates.length;
        currentRate = rates[rIdx];
        applyRate();
        const label = currentRate.toFixed(2).replace(/\.00$/, ".0") + "X";
        speedBtn.textContent = label;
        speedBtn.classList.toggle("is-on", currentRate !== 1.0);
        showToast(`PLAYBACK RATE: ${label}`);
      });
    }

    const autoBtn = section.querySelector("[data-auto-toggle]");
    if (autoBtn) {
      autoBtn.addEventListener("click", () => {
        autoRotate = !autoRotate;
        autoBtn.classList.toggle("is-on", autoRotate);
        autoBtn.textContent = autoRotate ? "AUTO" : "PAUSED";
        showToast(autoRotate ? "AUTO-ROTATION RESUMED" : "AUTO-ROTATION PAUSED");
      });
    }

    const lightBtns = section.querySelectorAll("[data-light-mode]");
    lightBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.getAttribute("data-light-mode");
        section.setAttribute("data-light", mode);
        section.classList.remove("is-clear-mode");
        lightBtns.forEach((b) => b.classList.toggle("is-on", b === btn));
        const clearBtn = section.querySelector("[data-clear-toggle]");
        if (clearBtn) clearBtn.classList.remove("is-on");
        showToast(`VOLUMETRIC LIGHTING: ${mode.toUpperCase()}`);
      });
    });

    const clearBtn = section.querySelector("[data-clear-toggle]");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        const isClear = section.classList.toggle("is-clear-mode");
        clearBtn.classList.toggle("is-on", isClear);
        showToast(isClear ? "CINEMA CLEAR (88% VIDEO)" : "LIGHTING OVERLAY RESTORED");
      });
    }

    const synthBtn = section.querySelector("[data-synth-toggle]");
    if (synthBtn) {
      synthBtn.addEventListener("click", () => toggleAmbientSynth());
    }

    const pipBtn = section.querySelector("[data-pip-toggle]");
    if (pipBtn && videoEl) {
      pipBtn.addEventListener("click", async () => {
        try {
          if (document.pictureInPictureElement) {
            await document.exitPictureInPicture();
            pipBtn.classList.remove("is-on");
            showToast("PIP WINDOW CLOSED");
          } else if (videoEl.requestPictureInPicture) {
            await videoEl.requestPictureInPicture();
            pipBtn.classList.add("is-on");
            showToast("FLOATING PIP PLAYER ACTIVE");
          } else {
            showToast("PIP NOT SUPPORTED IN BROWSER");
          }
        } catch (err) {
          showToast("PIP UNAVAILABLE ON CURRENT FRAME");
        }
      });
    }

    const theaterBtn = section.querySelector("[data-theater-toggle]");
    if (theaterBtn) {
      theaterBtn.addEventListener("click", () => {
        const isTheater = section.classList.toggle("is-theater");
        theaterBtn.classList.toggle("is-on", isTheater);
        theaterBtn.textContent = isTheater ? "EXIT THEATER ✕" : "THEATER ⛶";
        showToast(isTheater ? "FULLSCREEN THEATER MODE (ESC TO EXIT)" : "THEATER MODE EXITED");
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        section.classList.remove("is-theater");
        if (theaterBtn) {
          theaterBtn.classList.remove("is-on");
          theaterBtn.textContent = "THEATER ⛶";
        }
        const drawer = document.getElementById("rawx-cine-drawer");
        if (drawer) drawer.classList.remove("is-open");
      }
    });

    setInterval(() => {
      if (!document.hidden && autoRotate && loopStart === null) render(idx + 1, true);
    }, 9500);

    return section;
  }

  function mountCinemaSections() {
    const body = document.body;
    if (!body) return;

    if (!document.getElementById("rawx-cine-band-top")) {
      const topAnchor =
        document.querySelector("#rawx-wing-live-app") ||
        document.querySelector("main") ||
        document.querySelector(".rawx-header");
      const topBand = createCinemaBand("rawx-cine-band-top", 0, true);
      if (topAnchor && topAnchor.parentNode) {
        if (topAnchor.id === "rawx-wing-live-app") {
          topAnchor.parentNode.insertBefore(topBand, topAnchor);
        } else if (topAnchor.classList.contains("rawx-header")) {
          topAnchor.insertAdjacentElement("afterend", topBand);
        } else {
          topAnchor.insertAdjacentElement("beforebegin", topBand);
        }
      }
    }

    if (!document.getElementById("rawx-cine-band-mid")) {
      const liveContainer = document.querySelector("#rawx-wing-live-app") || document.querySelector("main") || body;
      const children = Array.from(liveContainer.children).filter(
        (el) => !["SCRIPT", "STYLE", "HEADER", "FOOTER"].includes(el.tagName) && el.offsetHeight > 120
      );
      if (children.length >= 2) {
        const midTarget = children[Math.floor(children.length / 2)];
        const midBand = createCinemaBand("rawx-cine-band-mid", 1, false);
        midTarget.insertAdjacentElement("afterend", midBand);
      }
    }

    if (!document.getElementById("rawx-cine-band-bottom")) {
      const footer = document.querySelector("footer");
      const bottomBand = createCinemaBand("rawx-cine-band-bottom", 2, true);
      if (footer && footer.parentNode) {
        footer.parentNode.insertBefore(bottomBand, footer);
      } else {
        body.appendChild(bottomBand);
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(mountCinemaSections, 250));
  } else {
    setTimeout(mountCinemaSections, 250);
  }
})();
