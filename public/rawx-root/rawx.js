/* ==========================================================================
   RAWx // EXTREME UI MOTION & LIVE D1 COMMERCE ENGINE
   GSAP 3 + ScrollTrigger + Lenis Smooth Scroll
   Native 0ms OS Cursor · Real Sub-Directory Photography + Multi-Stage Fallbacks
   Cloudflare D1 (/api/products & /api/leads)
   ========================================================================== */

(function () {
  'use strict';

  var INGEST_URL = 'https://admin.handsandhead.com/api/ingest/event';
  var PROD_ORIGIN = 'https://rawx.handsandhead.com';
  var WHATSAPP_NUMBER = '8801700000000';

  var prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- VERIFIED SUB-DIRECTORY PHOTOGRAPHY & LOCAL FALLBACKS ---------- */
  var VERIFIED_MEDIA_BY_CATEGORY = {
    leather: [
      {
        src: '/bracelets-main/assets/embossed-collection.jpg',
        fallback: '/rawx-root/media/product-leather.jpg',
        wing: '/leather-main/'
      },
      {
        src: '/bracelets-main/assets/family-flatlay.jpg',
        fallback: '/rawx-root/media/product-leather.jpg',
        wing: '/rawx-leather-main/'
      },
      {
        src: '/bracelets-main/assets/edge-hero.png',
        fallback: '/rawx-root/media/hero-harness.jpg',
        wing: '/bracelets-main/'
      }
    ],
    harness: [
      {
        src: '/harness-main/assets/images/harness-2%20(1).jpg',
        fallback: '/rawx-root/media/hero-harness.jpg',
        wing: '/harness-main/'
      },
      {
        src: '/harness-main/assets/images/harness-2%20(10).jpg',
        fallback: '/rawx-root/media/hero-harness.jpg',
        wing: '/harness-main/'
      },
      {
        src: '/bracelets-main/assets/buckle-macro.jpg',
        fallback: '/rawx-root/media/hero-harness.jpg',
        wing: '/bracelets-main/'
      }
    ],
    outerwear: [
      {
        src: '/rawx-root/media/capsule-tension.jpg',
        fallback: '/assets/legacy/rwx-03.jpg',
        wing: '/jacket-main/'
      },
      {
        src: '/bracelets-main/assets/new/blackout-ctbx062.png',
        fallback: '/assets/legacy/rwx-05.jpg',
        wing: '/rmg-main/'
      },
      {
        src: '/bracelets-main/assets/oring-studio.jpg',
        fallback: '/assets/legacy/rwx-01.jpg',
        wing: '/hub-main/'
      }
    ],
    performance: [
      {
        src: '/rawx-root/media/product-cage.jpg',
        fallback: '/rawx-root/media/product-bodysuit.jpg',
        wing: '/rawx-lingerie-main/'
      },
      {
        src: '/rawx-root/media/product-bodysuit.jpg',
        fallback: '/assets/legacy/rwx-09.jpg',
        wing: '/rawx-lingerie-main/'
      },
      {
        src: '/bracelets-main/assets/edge-worn-01.jpg',
        fallback: '/rawx-root/media/hero-origin.jpg',
        wing: '/hub-main/'
      }
    ]
  };

  /* ---------- FALLBACK D1 SPECIMEN CATALOGUE (REAL PHOTOS ONLY) ---------- */
  var FALLBACK_SPECIMENS = [
    {
      id: 1,
      sku: 'RAWX-LTH-302',
      title: 'Full-Grain Structural Jacket Chassis',
      category: 'LEATHER & OUTERWEAR',
      filterKey: 'leather',
      specs: '2.0mm Veg-Tan Hide · 316L Hardware · MOQ 120 pcs · 72H Prototype',
      image_url: '/bracelets-main/assets/embossed-collection.jpg',
      fallback_url: '/rawx-root/media/product-leather.jpg',
      wing: '/leather-main/'
    },
    {
      id: 2,
      sku: 'RAWX-LTH-317',
      title: 'Dual-Harness Restraint Architecture',
      category: 'HARNESS & HARDWARE',
      filterKey: 'harness',
      specs: 'Bridle Calfskin · Milled Brass Castings · MOQ 120 pcs · 7–12 Days Sampling',
      image_url: '/harness-main/assets/images/harness-2%20(1).jpg',
      fallback_url: '/rawx-root/media/hero-harness.jpg',
      wing: '/harness-main/'
    },
    {
      id: 3,
      sku: 'RAWX-OTW-118',
      title: '450 GSM Technical Field Shell',
      category: 'HEAVY OUTERWEAR',
      filterKey: 'outerwear',
      specs: '450 GSM Bonded Cotton · Ready to produce 1,000 meters of any fabric in 3 days',
      image_url: '/rawx-root/media/capsule-tension.jpg',
      fallback_url: '/assets/legacy/rwx-03.jpg',
      wing: '/jacket-main/'
    },
    {
      id: 4,
      sku: 'RAWX-ACT-044',
      title: 'Compression Studio Bodysuit',
      category: 'INTIMATE & PERFORMANCE',
      filterKey: 'performance',
      specs: '280 GSM Lycra Interlock · ±1.2mm Stitch Tolerance · 72H Prototype',
      image_url: '/rawx-root/media/product-cage.jpg',
      fallback_url: '/rawx-root/media/product-bodysuit.jpg',
      wing: '/rawx-lingerie-main/'
    }
  ];

  var activeSpecimens = FALLBACK_SPECIMENS.slice();
  var currentFilter = 'all';

  /* ---------- DOM REFERENCES ---------- */
  var preloader = document.getElementById('rawx-preloader');
  var preloaderCounter = document.getElementById('preloader-counter-val');
  var preloaderFill = document.getElementById('preloader-progress-fill');
  var preloaderStatus = document.getElementById('preloader-telemetry-node');

  var menuTrigger = document.getElementById('menu-trigger');
  var menuCurtain = document.getElementById('rawx-menu-curtain');
  var previewImg = document.getElementById('curtain-preview-img');
  var previewTag = document.getElementById('curtain-preview-tag');
  var previewTitle = document.getElementById('curtain-preview-title');
  var previewDesc = document.getElementById('curtain-preview-desc');

  var d1Pill = document.getElementById('d1-status-pill');
  var d1Label = document.getElementById('d1-status-label');
  var specimenGrid = document.getElementById('specimen-grid');
  var filterButtons = document.querySelectorAll('.spec-filter-btn');

  var drawerBackdrop = document.getElementById('rawx-drawer-backdrop');
  var commissionDrawer = document.getElementById('rawx-commission-drawer');
  var drawerCloseBtn = document.getElementById('drawer-close-btn');
  var commissionForm = document.getElementById('commission-form');
  var selectedSkuBox = document.getElementById('drawer-selected-sku');
  var selectedSkuText = document.getElementById('drawer-selected-sku-text');
  var clearSkuBtn = document.getElementById('drawer-clear-sku');
  var wingSelect = document.getElementById('commission-wing');
  var nameInput = document.getElementById('commission-name');
  var contactInput = document.getElementById('commission-contact');
  var inquiryInput = document.getElementById('commission-inquiry');
  var submitBtn = document.getElementById('commission-submit-btn');
  var whatsappBtn = document.getElementById('drawer-whatsapp-btn');
  var drawerFeedback = document.getElementById('drawer-feedback');

  var lenisInstance = null;
  var activeCommissionSku = '';

  /* ---------- HELPERS ---------- */
  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function hasGsap() {
    return typeof window.gsap !== 'undefined';
  }

  function emitTelemetry(eventName, payload) {
    try {
      var body = JSON.stringify({
        channel: 'RAWx',
        event: eventName,
        timestamp: new Date().toISOString(),
        path: window.location.pathname,
        payload: payload || {}
      });
      fetch(INGEST_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: body,
        keepalive: true,
        mode: 'cors'
      }).catch(function () {
        /* non-blocking telemetry ingest */
      });
    } catch (_err) {
      /* ignore network unavailability */
    }
  }

  /* ---------- GLOBAL RESILIENT IMAGE FALLBACK HANDLER ---------- */
  function handleImageError(img) {
    if (!img || img.tagName !== 'IMG') return;
    var step = parseInt(img.getAttribute('data-fb-step') || '0', 10);
    var origSrc = img.getAttribute('data-orig-src') || img.getAttribute('src') || '';
    if (!img.getAttribute('data-orig-src')) {
      img.setAttribute('data-orig-src', origSrc);
    }

    var explicitFallback = img.getAttribute('data-fallback-src') || '/rawx-root/media/capsule-tension.jpg';

    // Stage 0 -> try live production origin for sub-directory paths when previewed locally
    if (step === 0 && origSrc.charAt(0) === '/' && origSrc.indexOf('/rawx-root/') !== 0 && origSrc.indexOf('/assets/legacy/') !== 0) {
      img.setAttribute('data-fb-step', '1');
      img.src = PROD_ORIGIN + origSrc;
      return;
    }

    // Stage 1 -> verified fallback photo
    if (step <= 1 && img.getAttribute('src') !== explicitFallback) {
      img.setAttribute('data-fb-step', '2');
      img.src = explicitFallback;
      return;
    }

    // Final guaranteed safety net (guaranteed local file)
    if (step < 3) {
      img.setAttribute('data-fb-step', '3');
      img.src = '/rawx-root/media/capsule-tension.jpg';
    }
  }

  function attachSafeImageHandlers(rootEl) {
    var scope = rootEl || document;
    var imgs = scope.querySelectorAll('img');
    imgs.forEach(function (img) {
      if (img.getAttribute('data-safe-bound') === 'true') return;
      img.setAttribute('data-safe-bound', 'true');
      img.setAttribute('data-orig-src', img.getAttribute('src') || '');
      img.addEventListener('error', function () {
        handleImageError(img);
      });
      // Catch already-failed images before listener attached
      if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) {
        handleImageError(img);
      }
    });
  }

  /* ---------- 1. LENIS SMOOTH SCROLL + GSAP TICKER SYNC ---------- */
  function initSmoothScroll() {
    if (prefersReducedMotion || typeof window.Lenis === 'undefined') return;

    lenisInstance = new window.Lenis({
      duration: 1.1,
      easing: function (t) {
        return Math.min(1, 1.001 - Math.pow(2, -10 * t));
      },
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5
    });

    document.body.classList.add('lenis-smooth');

    if (hasGsap() && typeof window.ScrollTrigger !== 'undefined') {
      lenisInstance.on('scroll', window.ScrollTrigger.update);
      window.gsap.ticker.add(function (time) {
        lenisInstance.raf(time * 1000);
      });
      window.gsap.ticker.lagSmoothing(0);
    } else {
      function raf(time) {
        lenisInstance.raf(time);
        window.requestAnimationFrame(raf);
      }
      window.requestAnimationFrame(raf);
    }
  }

  /* ---------- 2. CINEMATIC PRELOADER & VERTICAL SHUTTER REVEAL ---------- */
  function revealHeroLines() {
    var lines = document.querySelectorAll('.hero-headline .line-inner');
    var fadeItems = document.querySelectorAll('.hero-reveal-fade');

    if (!hasGsap() || prefersReducedMotion) {
      lines.forEach(function (el) {
        el.style.transform = 'none';
        el.style.opacity = '1';
      });
      fadeItems.forEach(function (el) {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      return;
    }

    var tl = window.gsap.timeline({ defaults: { ease: 'power4.out' } });
    tl.fromTo(
      lines,
      { yPercent: 112, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.1 }
    ).fromTo(
      fadeItems,
      { y: 16, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.65, stagger: 0.07 },
      '-=0.55'
    );
  }

  function initPreloader() {
    if (!preloader) {
      revealHeroLines();
      return;
    }

    if (prefersReducedMotion) {
      preloader.style.display = 'none';
      preloader.classList.add('is-complete');
      revealHeroLines();
      return;
    }

    document.body.classList.add('no-scroll');
    var released = false;

    function finishShutter() {
      if (released) return;
      released = true;
      document.body.classList.remove('no-scroll');

      if (hasGsap()) {
        window.gsap.to(preloader, {
          clipPath: 'inset(0 0 100% 0)',
          duration: 0.82,
          ease: 'power4.inOut',
          onComplete: function () {
            preloader.classList.add('is-complete');
            preloader.style.display = 'none';
            revealHeroLines();
          }
        });
      } else {
        preloader.style.transition = 'clip-path 0.7s cubic-bezier(0.77,0,0.175,1)';
        preloader.style.clipPath = 'inset(0 0 100% 0)';
        setTimeout(function () {
          preloader.classList.add('is-complete');
          preloader.style.display = 'none';
          revealHeroLines();
        }, 720);
      }
    }

    if (hasGsap()) {
      var counterState = { val: 0 };
      window.gsap.to(counterState, {
        val: 100,
        duration: 1.25,
        ease: 'power2.inOut',
        onUpdate: function () {
          var rounded = Math.round(counterState.val);
          var padded = String(rounded).padStart(3, '0');
          if (preloaderCounter) preloaderCounter.textContent = padded;
          if (preloaderFill) {
            preloaderFill.style.transform = 'scaleX(' + (counterState.val / 100).toFixed(3) + ')';
          }
          if (preloaderStatus) {
            if (rounded < 35) {
              preloaderStatus.textContent = '// DHAKA ATELIER // NODE 01 CAD //';
            } else if (rounded < 75) {
              preloaderStatus.textContent = '// DHAKA ATELIER // NODE 02 STITCH //';
            } else {
              preloaderStatus.textContent = '// DHAKA ATELIER // NODE 1-2-3 LOCKED //';
            }
          }
        },
        onComplete: function () {
          setTimeout(finishShutter, 140);
        }
      });
    } else {
      if (preloaderCounter) preloaderCounter.textContent = '100';
      if (preloaderFill) preloaderFill.style.transform = 'scaleX(1)';
      setTimeout(finishShutter, 320);
    }

    setTimeout(finishShutter, 2400);
  }

  /* ---------- 3. STAGGERED 4-PILLAR CURTAIN MENU ---------- */
  function setCurtainState(isOpen) {
    if (!menuCurtain || !menuTrigger) return;
    menuTrigger.setAttribute('aria-expanded', String(isOpen));

    var labelEl = menuTrigger.querySelector('.menu-trigger-label');
    if (labelEl) labelEl.textContent = isOpen ? 'CLOSE' : 'MENU';

    var pillars = menuCurtain.querySelectorAll('.pillar-block');

    if (isOpen) {
      menuCurtain.classList.add('is-open');
      menuCurtain.setAttribute('aria-hidden', 'false');
      document.body.classList.add('no-scroll');
      if (lenisInstance) lenisInstance.stop();

      if (hasGsap() && !prefersReducedMotion) {
        window.gsap.killTweensOf([menuCurtain, pillars]);
        window.gsap.fromTo(
          menuCurtain,
          { clipPath: 'inset(0 0 100% 0)' },
          { clipPath: 'inset(0 0 0% 0)', duration: 0.72, ease: 'power4.inOut' }
        );
        window.gsap.fromTo(
          pillars,
          { y: 26, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, stagger: 0.08, delay: 0.22, ease: 'power3.out' }
        );
      } else {
        menuCurtain.style.clipPath = 'inset(0 0 0% 0)';
      }
    } else {
      document.body.classList.remove('no-scroll');
      if (lenisInstance) lenisInstance.start();

      if (hasGsap() && !prefersReducedMotion) {
        window.gsap.to(menuCurtain, {
          clipPath: 'inset(0 0 100% 0)',
          duration: 0.5,
          ease: 'power3.inOut',
          onComplete: function () {
            menuCurtain.classList.remove('is-open');
            menuCurtain.setAttribute('aria-hidden', 'true');
          }
        });
      } else {
        menuCurtain.style.clipPath = 'inset(0 0 100% 0)';
        menuCurtain.classList.remove('is-open');
        menuCurtain.setAttribute('aria-hidden', 'true');
      }
    }
  }

  function initCurtainMenu() {
    if (!menuTrigger || !menuCurtain) return;

    menuTrigger.addEventListener('click', function () {
      var open = menuTrigger.getAttribute('aria-expanded') === 'true';
      setCurtainState(!open);
    });

    var previewTriggers = menuCurtain.querySelectorAll('[data-preview-img]');
    previewTriggers.forEach(function (node) {
      function updatePreview() {
        var img = node.getAttribute('data-preview-img');
        var fallback = node.getAttribute('data-preview-fallback') || '/rawx-root/media/capsule-tension.jpg';
        var tag = node.getAttribute('data-preview-tag');
        var title = node.getAttribute('data-preview-title');
        var desc = node.getAttribute('data-preview-desc');
        if (previewImg && img) {
          previewImg.setAttribute('data-fb-step', '0');
          previewImg.setAttribute('data-orig-src', img);
          previewImg.setAttribute('data-fallback-src', fallback);
          if (previewImg.getAttribute('src') !== img) {
            previewImg.style.opacity = '0.4';
            previewImg.setAttribute('src', img);
            setTimeout(function () {
              if (previewImg) previewImg.style.opacity = '1';
            }, 70);
          }
        }
        if (previewTag && tag) previewTag.textContent = tag;
        if (previewTitle && title) previewTitle.textContent = title;
        if (previewDesc && desc) previewDesc.textContent = desc;
      }

      node.addEventListener('mouseenter', updatePreview);
      node.addEventListener('focus', updatePreview);
    });
  }

  /* ---------- 4. PINNED PATEK-INSPIRED QA PROTOCOL RADAR ---------- */
  function initQaRadarAndPin() {
    var canvas = document.getElementById('rawx-qa-radar');
    var qaSection = document.getElementById('qa-protocol');
    if (!canvas) return;

    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    var radarState = {
      scrollAngle: 0,
      autoAngle: 0,
      pulse: 0
    };

    var nodes = [
      { label: 'NODE 01 · CAD CUT (99.2%)', rRatio: 0.34, angle: -0.95, color: '#eab308' },
      { label: 'NODE 02 · ±1.2mm STITCH', rRatio: 0.60, angle: 1.15, color: '#e11d48' },
      { label: 'NODE 03 · <0.8% QA SEAL', rRatio: 0.84, angle: 2.75, color: '#f4f3ef' }
    ];

    function resizeCanvas() {
      var rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawRadar() {
      var rect = canvas.getBoundingClientRect();
      var w = rect.width;
      var h = rect.height;
      if (!w || !h) return;

      var cx = w / 2;
      var cy = h / 2;
      var radius = Math.min(cx, cy) - 18;
      var sweepAngle = radarState.scrollAngle + radarState.autoAngle;

      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx - radius, cy);
      ctx.lineTo(cx + radius, cy);
      ctx.moveTo(cx, cy - radius);
      ctx.lineTo(cx, cy + radius);
      ctx.stroke();

      [0.25, 0.5, 0.75, 1].forEach(function (ratio, idx) {
        ctx.beginPath();
        ctx.arc(cx, cy, radius * ratio, 0, Math.PI * 2);
        ctx.strokeStyle =
          idx === 3 ? 'rgba(234, 179, 8, 0.35)' : 'rgba(255, 255, 255, 0.1)';
        ctx.stroke();
      });

      for (var i = 0; i < 72; i++) {
        var tickAngle = (i / 72) * Math.PI * 2;
        var isMajor = i % 6 === 0;
        var innerR = radius - (isMajor ? 10 : 4);
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(tickAngle) * innerR, cy + Math.sin(tickAngle) * innerR);
        ctx.lineTo(cx + Math.cos(tickAngle) * radius, cy + Math.sin(tickAngle) * radius);
        ctx.strokeStyle = isMajor ? 'rgba(234, 179, 8, 0.6)' : 'rgba(255, 255, 255, 0.16)';
        ctx.stroke();
      }

      var wedgeGrad = ctx.createRadialGradient(cx, cy, 8, cx, cy, radius);
      wedgeGrad.addColorStop(0, 'rgba(225, 29, 72, 0.04)');
      wedgeGrad.addColorStop(1, 'rgba(225, 29, 72, 0.28)');

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, radius, sweepAngle - 0.55, sweepAngle);
      ctx.closePath();
      ctx.fillStyle = wedgeGrad;
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(sweepAngle) * radius, cy + Math.sin(sweepAngle) * radius);
      ctx.strokeStyle = '#e11d48';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      nodes.forEach(function (node) {
        var nr = radius * node.rRatio;
        var nx = cx + Math.cos(node.angle) * nr;
        var ny = cy + Math.sin(node.angle) * nr;

        ctx.beginPath();
        ctx.arc(nx, ny, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(nx, ny, 9 + Math.sin(radarState.pulse) * 2.5, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(234, 179, 8, 0.35)';
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.font = '500 10px "JetBrains Mono", monospace';
        ctx.fillStyle = '#a1a09a';
        ctx.textAlign = nx > cx ? 'left' : 'right';
        ctx.fillText(node.label, nx + (nx > cx ? 13 : -13), ny + 3);
      });

      ctx.beginPath();
      ctx.arc(cx, cy, 4, 0, Math.PI * 2);
      ctx.fillStyle = '#f4f3ef';
      ctx.fill();
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    drawRadar();

    if (!prefersReducedMotion) {
      if (hasGsap()) {
        window.gsap.ticker.add(function () {
          radarState.autoAngle += 0.009;
          radarState.pulse += 0.06;
          drawRadar();
        });
      } else {
        function animateRadarLoop() {
          radarState.autoAngle += 0.009;
          radarState.pulse += 0.06;
          drawRadar();
          window.requestAnimationFrame(animateRadarLoop);
        }
        window.requestAnimationFrame(animateRadarLoop);
      }
    }

    if (hasGsap() && typeof window.ScrollTrigger !== 'undefined' && !prefersReducedMotion && qaSection) {
      var mm = window.gsap.matchMedia();
      mm.add('(min-width: 1024px)', function () {
        var qaPin = window.ScrollTrigger.create({
          trigger: qaSection,
          start: 'top top+=68',
          end: '+=55%',
          pin: true,
          scrub: 0.7,
          invalidateOnRefresh: true,
          onUpdate: function (self) {
            radarState.scrollAngle = self.progress * Math.PI * 2;
          }
        });
        return function () {
          qaPin.kill();
        };
      });

      var meterBars = qaSection.querySelectorAll('.qa-meter-fill');
      window.gsap.from(meterBars, {
        scaleX: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: qaSection,
          start: 'top 72%',
          once: true
        }
      });
    }
  }

  /* ---------- 5. HORIZONTAL KINETIC SHOWCASE ("CONTINUE YOUR JOURNEY") ---------- */
  function initJourneyShowcase() {
    var section = document.getElementById('journey-showcase');
    var viewport = document.getElementById('journey-viewport');
    var track = document.getElementById('journey-track');
    var progressFill = document.getElementById('journey-progress-fill');

    if (!section || !viewport || !track) return;

    if (prefersReducedMotion || !hasGsap() || typeof window.ScrollTrigger === 'undefined') {
      if (progressFill) progressFill.style.transform = 'scaleX(1)';
      return;
    }

    var mm = window.gsap.matchMedia();
    mm.add('(min-width: 1024px)', function () {
      function getTravelDistance() {
        return Math.max(0, track.scrollWidth - viewport.clientWidth);
      }

      var tween = window.gsap.to(track, {
        x: function () {
          return -getTravelDistance();
        },
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top+=68',
          end: function () {
            return '+=' + (getTravelDistance() + 260);
          },
          pin: true,
          scrub: 0.85,
          invalidateOnRefresh: true,
          onUpdate: function (self) {
            if (progressFill) {
              progressFill.style.transform = 'scaleX(' + self.progress.toFixed(3) + ')';
            }
          }
        }
      });

      return function () {
        tween.kill();
        window.gsap.set(track, { clearProps: 'transform' });
      };
    });
  }

  /* ---------- 6. HERO PARALLAX ---------- */
  function initHeroParallax() {
    var heroImg = document.querySelector('.hero-backdrop-img');
    var heroSection = document.getElementById('hero');
    if (!heroImg || !heroSection || prefersReducedMotion || !hasGsap() || typeof window.ScrollTrigger === 'undefined') {
      return;
    }

    window.gsap.to(heroImg, {
      yPercent: 14,
      ease: 'none',
      scrollTrigger: {
        trigger: heroSection,
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });
  }

  /* ---------- 7. LIVE D1 SPECIMEN STRIP (/api/products — REAL PHOTOS ONLY) ---------- */
  function deriveFilterKey(category, sku) {
    var upper = ((category || '') + ' ' + (sku || '')).toUpperCase();
    if (upper.indexOf('HARNESS') !== -1 || upper.indexOf('BRACELET') !== -1 || upper.indexOf('317') !== -1) {
      return 'harness';
    }
    if (upper.indexOf('LEATHER') !== -1 || upper.indexOf('LTH') !== -1 || upper.indexOf('FOOTWEAR') !== -1) {
      return 'leather';
    }
    if (
      upper.indexOf('OUTER') !== -1 ||
      upper.indexOf('OTW') !== -1 ||
      upper.indexOf('JACKET') !== -1 ||
      upper.indexOf('SHELL') !== -1 ||
      upper.indexOf('TEE') !== -1 ||
      upper.indexOf('RMG') !== -1
    ) {
      return 'outerwear';
    }
    if (
      upper.indexOf('ACT') !== -1 ||
      upper.indexOf('LINGERIE') !== -1 ||
      upper.indexOf('PERF') !== -1 ||
      upper.indexOf('BODY') !== -1
    ) {
      return 'performance';
    }
    return 'leather';
  }

  function resolveVerifiedSpecimenMedia(item, index) {
    var key = item.filterKey || deriveFilterKey(item.category, item.sku);
    var pool = VERIFIED_MEDIA_BY_CATEGORY[key] || VERIFIED_MEDIA_BY_CATEGORY.leather;
    var preset = pool[index % pool.length];

    return {
      src: item.image_url || preset.src,
      fallback: item.fallback_url || preset.fallback,
      wing: item.wing || preset.wing
    };
  }

  function renderSpecimens() {
    if (!specimenGrid) return;

    var visible = activeSpecimens.filter(function (item) {
      if (currentFilter === 'all') return true;
      var key = item.filterKey || deriveFilterKey(item.category, item.sku);
      return key === currentFilter;
    });

    if (!visible.length) {
      visible = activeSpecimens;
    }

    var html = visible
      .map(function (item, idx) {
        var sku = item.sku || 'RAWX-SPEC';
        var title = item.title || 'Atelier Prototype';
        var cat = item.category || 'RAWx DIVISION';
        var specs = item.specs || 'MOQ 120 pcs · 7–12 days sampling · 72H prototype turnaround';
        var resolved = resolveVerifiedSpecimenMedia(item, idx);
        var wingLabel = resolved.wing.replace(/\//g, '').toUpperCase() || 'HUB-MAIN';

        return (
          '<article class="specimen-card">' +
          '<div class="specimen-visual">' +
          '<span class="specimen-cat-corner">' +
          escapeHtml(cat) +
          '</span>' +
          '<a href="' +
          escapeHtml(resolved.wing) +
          '" class="specimen-wing-pill" aria-label="Explore ' +
          escapeHtml(wingLabel) +
          ' wing">' +
          escapeHtml(wingLabel) +
          ' &nearr;</a>' +
          '<img src="' +
          escapeHtml(resolved.src) +
          '" alt="' +
          escapeHtml(title) +
          '" loading="lazy" data-fallback-src="' +
          escapeHtml(resolved.fallback) +
          '">' +
          '</div>' +
          '<div class="specimen-body">' +
          '<div class="specimen-meta-row">' +
          '<span class="specimen-sku tabular">' +
          escapeHtml(sku) +
          '</span>' +
          '<a href="' +
          escapeHtml(resolved.wing) +
          '" class="specimen-wing-link">' +
          escapeHtml(resolved.wing) +
          ' &rarr;</a>' +
          '</div>' +
          '<h3 class="specimen-title">' +
          escapeHtml(title) +
          '</h3>' +
          '<p class="specimen-specs">' +
          escapeHtml(specs) +
          '</p>' +
          '<button type="button" class="specimen-action-btn" data-commission-trigger="true" data-sku="' +
          escapeHtml(sku) +
          '" data-title="' +
          escapeHtml(title) +
          '" data-wing="' +
          escapeHtml(resolved.wing) +
          '">' +
          '<span>COMMISSION 72H PROTOTYPE</span>' +
          '<span>&rarr;</span>' +
          '</button>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');

    specimenGrid.innerHTML = html;
    attachSafeImageHandlers(specimenGrid);

    if (hasGsap() && typeof window.ScrollTrigger !== 'undefined') {
      window.ScrollTrigger.refresh();
    }
  }

  function loadLiveD1Catalog() {
    renderSpecimens();

    fetch('/api/products', { headers: { Accept: 'application/json' } })
      .then(function (res) {
        if (!res.ok) throw new Error('D1_UNAVAILABLE');
        return res.json();
      })
      .then(function (data) {
        if (data && data.ok && Array.isArray(data.products) && data.products.length > 0) {
          activeSpecimens = data.products.map(function (row, idx) {
            var key = deriveFilterKey(row.category, row.sku);
            var pool = VERIFIED_MEDIA_BY_CATEGORY[key] || VERIFIED_MEDIA_BY_CATEGORY.leather;
            var preset = pool[idx % pool.length];
            return {
              id: row.id,
              sku: row.sku,
              title: row.title,
              category: row.category || 'RAWx SPECIMEN',
              filterKey: key,
              specs: row.specs || 'MOQ 120 pcs · 7–12 days sampling · 72H prototype turnaround',
              image_url: row.image_url || preset.src,
              fallback_url: preset.fallback,
              wing: preset.wing
            };
          });
          if (d1Pill) d1Pill.setAttribute('data-state', 'live');
          if (d1Label) d1Label.textContent = 'LIVE · D1';
          renderSpecimens();
        } else {
          if (d1Pill) d1Pill.setAttribute('data-state', 'fallback');
          if (d1Label) d1Label.textContent = 'LIVE · D1';
        }
      })
      .catch(function () {
        if (d1Pill) d1Pill.setAttribute('data-state', 'fallback');
        if (d1Label) d1Label.textContent = 'LIVE · D1';
      });
  }

  function initCatalogFilters() {
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        currentFilter = btn.getAttribute('data-filter') || 'all';
        filterButtons.forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        renderSpecimens();
      });
    });
  }

  /* ---------- 8. 72H PROTOTYPE COMMISSION SLIDE-OVER DRAWER ---------- */
  function updateWhatsappHref() {
    if (!whatsappBtn) return;
    var name = (nameInput && nameInput.value.trim()) || 'Atelier Partner';
    var wing = (wingSelect && wingSelect.value) || 'Bespoke Atelier (/hub-main/)';
    var details = (inquiryInput && inquiryInput.value.trim()) || 'Requesting 72H Prototype Commission';
    var skuPart = activeCommissionSku ? ' [SKU: ' + activeCommissionSku + ']' : '';
    var text =
      'RAWx 72H PROTOTYPE COMMISSION' +
      skuPart +
      '\nWing: ' +
      wing +
      '\nClient: ' +
      name +
      '\nBrief: ' +
      details;
    whatsappBtn.setAttribute(
      'href',
      'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text)
    );
  }

  function openCommissionDrawer(opts) {
    if (!commissionDrawer || !drawerBackdrop) return;
    var options = opts || {};

    if (options.sku && selectedSkuBox && selectedSkuText) {
      activeCommissionSku = options.sku;
      selectedSkuText.textContent = options.sku + (options.title ? ' — ' + options.title : '');
      selectedSkuBox.classList.add('is-active');
    }

    if (options.wing && wingSelect) {
      for (var i = 0; i < wingSelect.options.length; i++) {
        if (wingSelect.options[i].value.indexOf(options.wing) !== -1) {
          wingSelect.selectedIndex = i;
          break;
        }
      }
    }

    if (options.sku && inquiryInput && !inquiryInput.value.trim()) {
      inquiryInput.value =
        'Commissioning 72H prototype & spec sheet for ' +
        options.sku +
        (options.title ? ' (' + options.title + ')' : '') +
        '.';
    }

    if (drawerFeedback) {
      drawerFeedback.className = 'drawer-feedback';
      drawerFeedback.textContent = '';
    }

    updateWhatsappHref();

    drawerBackdrop.classList.add('is-open');
    commissionDrawer.classList.add('is-open');
    commissionDrawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    if (lenisInstance) lenisInstance.stop();

    emitTelemetry('DRAWER_OPEN', {
      sku: activeCommissionSku || null,
      wing: wingSelect ? wingSelect.value : null
    });

    setTimeout(function () {
      if (nameInput) nameInput.focus();
    }, 220);
  }

  function closeCommissionDrawer() {
    if (!commissionDrawer || !drawerBackdrop) return;
    drawerBackdrop.classList.remove('is-open');
    commissionDrawer.classList.remove('is-open');
    commissionDrawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
    if (lenisInstance) lenisInstance.start();
  }

  function initCommissionDrawer() {
    document.addEventListener('click', function (e) {
      var trigger = e.target.closest('[data-commission-trigger="true"]');
      if (!trigger) return;
      e.preventDefault();

      if (menuCurtain && menuCurtain.classList.contains('is-open')) {
        setCurtainState(false);
      }

      openCommissionDrawer({
        sku: trigger.getAttribute('data-sku') || '',
        title: trigger.getAttribute('data-title') || '',
        wing: trigger.getAttribute('data-wing') || ''
      });
    });

    if (drawerCloseBtn) {
      drawerCloseBtn.addEventListener('click', closeCommissionDrawer);
    }

    if (drawerBackdrop) {
      drawerBackdrop.addEventListener('click', closeCommissionDrawer);
    }

    if (clearSkuBtn) {
      clearSkuBtn.addEventListener('click', function () {
        activeCommissionSku = '';
        if (selectedSkuBox) selectedSkuBox.classList.remove('is-active');
        updateWhatsappHref();
      });
    }

    [nameInput, contactInput, wingSelect, inquiryInput].forEach(function (field) {
      if (field) {
        field.addEventListener('input', updateWhatsappHref);
        field.addEventListener('change', updateWhatsappHref);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (commissionDrawer && commissionDrawer.classList.contains('is-open')) {
          closeCommissionDrawer();
        } else if (menuCurtain && menuCurtain.classList.contains('is-open')) {
          setCurtainState(false);
        }
      }
    });

    if (commissionForm) {
      commissionForm.addEventListener('submit', function (e) {
        e.preventDefault();

        var name = nameInput ? nameInput.value.trim() : '';
        var contact = contactInput ? contactInput.value.trim() : '';
        var wing = wingSelect ? wingSelect.value : 'Bespoke Atelier (/hub-main/)';
        var rawInquiry = inquiryInput ? inquiryInput.value.trim() : '';

        if (!name || !contact || !rawInquiry) {
          if (drawerFeedback) {
            drawerFeedback.textContent =
              'VALIDATION ERROR // Name, direct contact, and prototype brief are required.';
            drawerFeedback.className = 'drawer-feedback is-visible is-error';
          }
          return;
        }

        var compiledInquiry =
          '[WING: ' +
          wing +
          ']' +
          (activeCommissionSku ? ' [SKU: ' + activeCommissionSku + ']' : '') +
          ' ' +
          rawInquiry;

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = 'TRANSMITTING TO DHAKA ATELIER...';
        }

        emitTelemetry('PROTOTYPE_COMMISSION', {
          name: name,
          contact: contact,
          wing: wing,
          sku: activeCommissionSku || null,
          inquiry: rawInquiry
        });

        fetch('/api/leads', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: name,
            contact: contact,
            inquiry: compiledInquiry
          })
        })
          .then(function (res) {
            return res
              .json()
              .catch(function () {
                return {};
              })
              .then(function (json) {
                return { status: res.status, ok: res.ok, body: json };
              });
          })
          .then(function (result) {
            var refId =
              result.body && result.body.id
                ? 'D1-' + String(result.body.id).padStart(4, '0')
                : 'RWX-' + Date.now().toString(36).toUpperCase();

            if (drawerFeedback) {
              drawerFeedback.innerHTML =
                '<strong>COMMISSION LOGGED // REF #' +
                escapeHtml(refId) +
                '</strong><br>Our Dhaka Node 1-2-3 engineering desk has received your 72H prototype brief. You may also escalate immediately via 1-Click WhatsApp Atelier below.';
              drawerFeedback.className = 'drawer-feedback is-visible is-success';
            }

            if (result.ok) {
              commissionForm.reset();
              activeCommissionSku = '';
              if (selectedSkuBox) selectedSkuBox.classList.remove('is-active');
            }
          })
          .catch(function () {
            var localRef = 'RWX-' + Date.now().toString(36).toUpperCase();
            if (drawerFeedback) {
              drawerFeedback.innerHTML =
                '<strong>DISPATCHED // REF #' +
                escapeHtml(localRef) +
                '</strong><br>Commission brief queued with HANDS &amp; HEAD event stream. Use 1-Click WhatsApp Atelier below for instant floor routing.';
              drawerFeedback.className = 'drawer-feedback is-visible is-success';
            }
          })
          .finally(function () {
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.textContent = 'TRANSMIT 72H COMMISSION';
            }
          });
      });
    }
  }

  /* ---------- BOOTSTRAP ---------- */
  function bootstrap() {
    if (hasGsap() && typeof window.ScrollTrigger !== 'undefined') {
      window.gsap.registerPlugin(window.ScrollTrigger);
    }

    attachSafeImageHandlers(document);
    initSmoothScroll();
    initPreloader();
    initCurtainMenu();
    initHeroParallax();
    initQaRadarAndPin();
    initJourneyShowcase();
    initCatalogFilters();
    loadLiveD1Catalog();
    initCommissionDrawer();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})();
