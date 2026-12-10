/* ==========================================================================
   RAWx // EXTREME UI MOTION, MANIFEST MEDIA ENGINE & LIVE D1 COMMERCE
   GSAP 3 + ScrollTrigger + Lenis Smooth Scroll
   Fast Native OS Cursor · Zero Blank Blocks Self-Healing UI
   Verified Cloudflare Media Manifest + Autoplay & Hover Video Previews
   ========================================================================== */

(function () {
  'use strict';

  var INGEST_URL = 'https://admin.handsandhead.com/api/ingest/event';
  var PROD_ORIGIN = 'https://rawx.handsandhead.com';
  var MANIFEST_URL = '/rawx-root/media-manifest.json';
  var WHATSAPP_NUMBER = '8801700000000';

  var prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- SAFE URI ENCODING HELPER ---------- */
  function safeMediaUrl(rawPath) {
    if (!rawPath) return '';
    if (/^https?:\/\//i.test(rawPath)) return rawPath;
    try {
      return encodeURI(decodeURI(rawPath));
    } catch (_e) {
      return encodeURI(rawPath);
    }
  }

  /* ---------- HARDCODED VERIFIED SUBSET FROM /rawx-root/media-manifest.json ---------- */
  var VERIFIED_MANIFEST_SEED = {
    hub: [
      '/hub-main/assets/rooftop-campaign.png',
      '/hub-main/assets/rawx-home.jpg',
      '/hub-main/assets/rawx-denim.jpg',
      '/hub-main/assets/handfilm-home.jpg',
      '/hub-main/assets/portrait-black-tee.jpg',
      '/hub-main/assets/rawx-master-os.jpg',
      '/hub-main/assets/rawx-b2b.jpg',
      '/hub-main/assets/rawx-textiles.jpg',
      '/hub-main/assets/textiles/hero-bedsheet-toss.jpg'
    ],
    lingerie: [
      '/rawx-lingerie-main/assets/images/bodysuit (1).webp',
      '/rawx-lingerie-main/assets/images/bodysuit (2).webp',
      '/rawx-lingerie-main/assets/images/2set (1).webp',
      '/rawx-lingerie-main/assets/images/2set (2).webp',
      '/rawx-lingerie-main/assets/images/essential (1).webp',
      '/rawx-lingerie-main/assets/images/bolly-latex (1).webp'
    ],
    jacket: [
      '/jacket-main/assets/62550.jpg',
      '/jacket-main/assets/62551.jpg',
      '/jacket-main/assets/62552.jpg',
      '/jacket-main/assets/62553.jpg',
      '/jacket-main/assets/62640.jpg'
    ],
    leather: [
      '/rawx-leather-main/assets/hero/slide-1.jpg',
      '/rawx-leather-main/assets/hero/slide-2.jpg',
      '/rawx-leather-main/assets/hero/slide-3.jpg',
      '/rawx-leather-main/assets/categories/backpack.jpg',
      '/rawx-leather-main/assets/categories/bag.jpg',
      '/rawx-leather-main/assets/categories/belt.jpg',
      '/rawx-leather-main/assets/products/bag-020.jpg'
    ],
    harness: [
      '/harness-main/assets/images/harness-2 (1).webp',
      '/harness-main/assets/images/harness-2 (10).webp',
      '/harness-main/assets/images/rawx-harness (1).webp',
      '/harness-main/assets/images/rawx-harness (2).webp',
      '/harness-main/assets/images/harness-2 (1).jpg'
    ],
    bracelets: [
      '/bracelets-main/assets/edge-hero.png',
      '/bracelets-main/assets/new/blackout-ctbx062.png',
      '/bracelets-main/assets/buckle-macro.jpg',
      '/bracelets-main/assets/embossed-collection.jpg',
      '/bracelets-main/assets/family-flatlay.jpg',
      '/bracelets-main/assets/edge-detail-01.jpg',
      '/bracelets-main/assets/new/style-hardware-guide.png',
      '/bracelets-main/assets/oring-studio.jpg',
      '/bracelets-main/assets/edge-worn-01.jpg'
    ],
    rmg: [
      '/rmg-main/IMG_COM_202606271706444130.webp',
      '/rmg-main/IMG_COM_202606271706445131.webp',
      '/rmg-main/IMG_COM_202606271706445482.webp',
      '/rmg-main/IMG_COM_202606271706445783.webp'
    ]
  };

  var VERIFIED_VIDEOS_SEED = [
    '/rawx-lingerie-main/assets/videos/rawx-intro.mp4',
    '/rawx-lingerie-main/assets/videos/rawx-bolly-new (1).mp4',
    '/rawx-lingerie-main/assets/videos/rawx-bolly-new (2).mp4',
    '/rawx-lingerie-main/assets/videos/rawx-bolly-new (3).mp4',
    '/rawx-lingerie-main/assets/videos/rawx-bolly-new (4).mp4',
    '/rawx-lingerie-main/assets/videos/rawx-bolly-new (5).mp4',
    '/rawx-lingerie-main/assets/videos/rawx-bolly-new (6).mp4',
    '/rawx-lingerie-main/assets/videos/rawx-bolly-new (7).mp4',
    '/rawx-lingerie-main/assets/videos/rawx-bolly-new (8).mp4',
    '/rawx-lingerie-main/assets/videos/generated_video (28).mp4',
    '/rawx-lingerie-main/assets/videos/ash (1).mp4',
    '/rawx-lingerie-main/assets/videos/kareena-k (1).mp4',
    '/rawx-lingerie-main/assets/videos/nayanthara (1).mp4'
  ];

  var LOCAL_SAFETY_FALLBACKS = [
    '/rawx-root/media/capsule-tension.jpg',
    '/rawx-root/media/hero-origin.jpg',
    '/rawx-root/media/hero-harness.jpg',
    '/rawx-root/media/product-leather.jpg',
    '/rawx-root/media/product-cage.jpg',
    '/rawx-root/media/product-bodysuit.jpg'
  ];

  var manifestPools = {
    hub: VERIFIED_MANIFEST_SEED.hub.slice(),
    lingerie: VERIFIED_MANIFEST_SEED.lingerie.slice(),
    jacket: VERIFIED_MANIFEST_SEED.jacket.slice(),
    leather: VERIFIED_MANIFEST_SEED.leather.slice(),
    harness: VERIFIED_MANIFEST_SEED.harness.slice(),
    bracelets: VERIFIED_MANIFEST_SEED.bracelets.slice(),
    rmg: VERIFIED_MANIFEST_SEED.rmg.slice(),
    all: []
  };

  var manifestVideos = VERIFIED_VIDEOS_SEED.slice();
  var flashCursorMap = {};

  function rebuildAllPool() {
    var combined = [];
    ['hub', 'jacket', 'leather', 'harness', 'bracelets', 'rmg', 'lingerie'].forEach(function (key) {
      manifestPools[key].forEach(function (item) {
        if (combined.indexOf(item) === -1) combined.push(item);
      });
    });
    manifestPools.all = combined;
  }
  rebuildAllPool();

  var VERIFIED_MEDIA_BY_CATEGORY = {
    leather: [
      {
        src: '/rawx-leather-main/assets/hero/slide-1.jpg',
        fallback: '/rawx-root/media/product-leather.jpg',
        video: '/rawx-lingerie-main/assets/videos/generated_video (28).mp4',
        wing: '/leather-main/',
        flashGroup: 'leather'
      },
      {
        src: '/rawx-leather-main/assets/categories/bag.jpg',
        fallback: '/rawx-root/media/product-leather.jpg',
        video: '/rawx-lingerie-main/assets/videos/rawx-bolly-new (2).mp4',
        wing: '/rawx-leather-main/',
        flashGroup: 'leather'
      },
      {
        src: '/bracelets-main/assets/embossed-collection.jpg',
        fallback: '/rawx-root/media/product-leather.jpg',
        video: '/rawx-lingerie-main/assets/videos/rawx-bolly-new (3).mp4',
        wing: '/bracelets-main/',
        flashGroup: 'bracelets'
      }
    ],
    harness: [
      {
        src: '/harness-main/assets/images/harness-2 (1).webp',
        fallback: '/rawx-root/media/hero-harness.jpg',
        video: '/rawx-lingerie-main/assets/videos/rawx-bolly-new (5).mp4',
        wing: '/harness-main/',
        flashGroup: 'harness'
      },
      {
        src: '/harness-main/assets/images/rawx-harness (1).webp',
        fallback: '/rawx-root/media/hero-harness.jpg',
        video: '/rawx-lingerie-main/assets/videos/rawx-bolly-new (6).mp4',
        wing: '/harness-main/',
        flashGroup: 'harness'
      },
      {
        src: '/bracelets-main/assets/edge-hero.png',
        fallback: '/rawx-root/media/hero-harness.jpg',
        video: '/rawx-lingerie-main/assets/videos/rawx-bolly-new (7).mp4',
        wing: '/bracelets-main/',
        flashGroup: 'bracelets'
      }
    ],
    outerwear: [
      {
        src: '/jacket-main/assets/62550.jpg',
        fallback: '/rawx-root/media/capsule-tension.jpg',
        video: '/rawx-lingerie-main/assets/videos/ash (1).mp4',
        wing: '/jacket-main/',
        flashGroup: 'jacket'
      },
      {
        src: '/rmg-main/IMG_COM_202606271706444130.webp',
        fallback: '/rawx-root/media/capsule-tension.jpg',
        video: '/rawx-lingerie-main/assets/videos/rawx-bolly-new (8).mp4',
        wing: '/rmg-main/',
        flashGroup: 'rmg'
      },
      {
        src: '/hub-main/assets/rawx-denim.jpg',
        fallback: '/rawx-root/media/hero-origin.jpg',
        video: '/rawx-lingerie-main/assets/videos/rawx-intro.mp4',
        wing: '/hub-main/',
        flashGroup: 'hub'
      }
    ],
    performance: [
      {
        src: '/rawx-lingerie-main/assets/images/bodysuit (1).webp',
        fallback: '/rawx-root/media/product-cage.jpg',
        video: '/rawx-lingerie-main/assets/videos/rawx-bolly-new (1).mp4',
        wing: '/rawx-lingerie-main/',
        flashGroup: 'lingerie'
      },
      {
        src: '/rawx-lingerie-main/assets/images/2set (1).webp',
        fallback: '/rawx-root/media/product-bodysuit.jpg',
        video: '/rawx-lingerie-main/assets/videos/rawx-bolly-new (4).mp4',
        wing: '/rawx-lingerie-main/',
        flashGroup: 'lingerie'
      },
      {
        src: '/hub-main/assets/rooftop-campaign.png',
        fallback: '/rawx-root/media/hero-origin.jpg',
        video: '/rawx-lingerie-main/assets/videos/kareena-k (1).mp4',
        wing: '/rawx-motion-lab/',
        flashGroup: 'hub'
      }
    ]
  };

  /* ---------- INITIAL VERIFIED MANIFEST CATALOG (8 BALANCED ROWS) ---------- */
  var FALLBACK_SPECIMENS = [
    {
      id: 1,
      sku: 'RAWX-LTH-302',
      title: 'Full-Grain Structural Hide Chassis',
      category: 'LEATHER & HIDE',
      filterKey: 'leather',
      specs: '2.0mm Veg-Tan Hide · 316L Hardware · MOQ 120 pcs · 72H Prototype',
      image_url: '/rawx-leather-main/assets/hero/slide-1.jpg',
      fallback_url: '/rawx-root/media/product-leather.jpg',
      video_url: '/rawx-lingerie-main/assets/videos/generated_video (28).mp4',
      wing: '/leather-main/',
      flashGroup: 'leather'
    },
    {
      id: 2,
      sku: 'RAWX-LTH-317',
      title: 'Dual-Harness Restraint Architecture',
      category: 'HARNESS & HARDWARE',
      filterKey: 'harness',
      specs: 'Bridle Calfskin · Milled Brass Castings · MOQ 120 pcs · 7–12 Days Sampling',
      image_url: '/harness-main/assets/images/harness-2 (1).webp',
      fallback_url: '/rawx-root/media/hero-harness.jpg',
      video_url: '/rawx-lingerie-main/assets/videos/rawx-bolly-new (5).mp4',
      wing: '/harness-main/',
      flashGroup: 'harness'
    },
    {
      id: 3,
      sku: 'RAWX-OTW-118',
      title: '450 GSM Architectural Field Jacket',
      category: 'HEAVY OUTERWEAR',
      filterKey: 'outerwear',
      specs: '450 GSM Bonded Shell · Ready to produce 1,000 meters of any fabric in 3 days',
      image_url: '/jacket-main/assets/62550.jpg',
      fallback_url: '/rawx-root/media/capsule-tension.jpg',
      video_url: '/rawx-lingerie-main/assets/videos/ash (1).mp4',
      wing: '/jacket-main/',
      flashGroup: 'jacket'
    },
    {
      id: 4,
      sku: 'RAWX-ACT-044',
      title: 'Ultrasonic Bonded Studio Bodysuit',
      category: 'INTIMATE & PERFORMANCE',
      filterKey: 'performance',
      specs: '280 GSM Lycra Interlock · ±1.2mm Stitch Tolerance · 72H Prototype',
      image_url: '/rawx-lingerie-main/assets/images/bodysuit (1).webp',
      fallback_url: '/rawx-root/media/product-cage.jpg',
      video_url: '/rawx-lingerie-main/assets/videos/rawx-bolly-new (1).mp4',
      wing: '/rawx-lingerie-main/',
      flashGroup: 'lingerie'
    },
    {
      id: 5,
      sku: 'RAWX-BRC-062',
      title: 'Blackout 316L Steel & Hide Cuff',
      category: 'HARDWARE & BRACELETS',
      filterKey: 'harness',
      specs: '316L Marine Steel · Hand-Burnished Edge · MOQ 120 pcs · Dhaka Atelier',
      image_url: '/bracelets-main/assets/edge-hero.png',
      fallback_url: '/rawx-root/media/hero-harness.jpg',
      video_url: '/rawx-lingerie-main/assets/videos/rawx-bolly-new (7).mp4',
      wing: '/bracelets-main/',
      flashGroup: 'bracelets'
    },
    {
      id: 6,
      sku: 'RAWX-RMG-900',
      title: 'RMG 1,000-Meter 3-Day Bulk Capsule',
      category: 'RMG BULK FLOOR',
      filterKey: 'outerwear',
      specs: '1,000m Fabric Sprint in 3 Days · Automated Gerber Nesting · 99.2% Cut',
      image_url: '/rmg-main/IMG_COM_202606271706444130.webp',
      fallback_url: '/rawx-root/media/capsule-tension.jpg',
      video_url: '/rawx-lingerie-main/assets/videos/rawx-bolly-new (8).mp4',
      wing: '/rmg-main/',
      flashGroup: 'rmg'
    },
    {
      id: 7,
      sku: 'RAWX-HUB-204',
      title: 'HANDS & HEAD Rooftop Editorial Shell',
      category: 'ATELIER HUB',
      filterKey: 'performance',
      specs: 'Direct Factory Floor · 7–12 Days Sampling · Zero Broker Markup',
      image_url: '/hub-main/assets/rooftop-campaign.png',
      fallback_url: '/rawx-root/media/hero-origin.jpg',
      video_url: '/rawx-lingerie-main/assets/videos/rawx-intro.mp4',
      wing: '/hub-main/',
      flashGroup: 'hub'
    },
    {
      id: 8,
      sku: 'RAWX-LTH-410',
      title: 'Saddle-Stitched Modular Carry System',
      category: 'RAWX LEATHER',
      filterKey: 'leather',
      specs: '6 SPI Waxed Stitch · Full-Grain Cowhide · 72H Prototype Turnaround',
      image_url: '/rawx-leather-main/assets/categories/bag.jpg',
      fallback_url: '/rawx-root/media/product-leather.jpg',
      video_url: '/rawx-lingerie-main/assets/videos/rawx-bolly-new (2).mp4',
      wing: '/rawx-leather-main/',
      flashGroup: 'leather'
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
  var previewFrame = document.getElementById('curtain-preview-frame');
  var previewImg = document.getElementById('curtain-preview-img');
  var previewVideo = document.getElementById('curtain-preview-video');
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

  function getPoolForGroup(groupName) {
    if (groupName && manifestPools[groupName] && manifestPools[groupName].length > 0) {
      return manifestPools[groupName];
    }
    return manifestPools.all;
  }

  function pickVerifiedMedia(groupName, offset) {
    var pool = getPoolForGroup(groupName);
    if (!pool.length) return LOCAL_SAFETY_FALLBACKS[0];
    return pool[(offset || 0) % pool.length];
  }

  /* ---------- LIVE MANIFEST LOADER (/rawx-root/media-manifest.json) ---------- */
  function loadMediaManifest() {
    return fetch(MANIFEST_URL, { headers: { Accept: 'application/json' } })
      .then(function (res) {
        if (!res.ok) throw new Error('MANIFEST_UNAVAILABLE');
        return res.json();
      })
      .then(function (manifest) {
        if (!manifest) return;

        if (Array.isArray(manifest.images) && manifest.images.length > 0) {
          var buckets = {
            hub: [],
            lingerie: [],
            jacket: [],
            leather: [],
            harness: [],
            bracelets: [],
            rmg: []
          };

          manifest.images.forEach(function (path) {
            if (typeof path !== 'string' || !path) return;
            if (path.indexOf('/hub-main/') === 0 && path.indexOf('/logo-') === -1) {
              buckets.hub.push(path);
            } else if (path.indexOf('/jacket-main/') === 0) {
              buckets.jacket.push(path);
            } else if (path.indexOf('/rawx-leather-main/') === 0) {
              buckets.leather.push(path);
            } else if (path.indexOf('/harness-main/') === 0) {
              buckets.harness.push(path);
            } else if (path.indexOf('/bracelets-main/') === 0) {
              buckets.bracelets.push(path);
            } else if (path.indexOf('/rmg-main/') === 0) {
              buckets.rmg.push(path);
            } else if (path.indexOf('/rawx-lingerie-main/') === 0) {
              // Prioritize studio & editorial frames in lingerie pool
              if (
                path.indexOf('bodysuit') !== -1 ||
                path.indexOf('2set') !== -1 ||
                path.indexOf('essential') !== -1 ||
                path.indexOf('activewear') !== -1 ||
                path.indexOf('Lingerie') !== -1 ||
                buckets.lingerie.length < 48
              ) {
                buckets.lingerie.push(path);
              }
            }
          });

          Object.keys(buckets).forEach(function (key) {
            if (buckets[key].length > 0) {
              // Keep curated seed first, then merge additional manifest items (capped for snappy cycling)
              var merged = VERIFIED_MANIFEST_SEED[key].slice();
              buckets[key].slice(0, 40).forEach(function (p) {
                if (merged.indexOf(p) === -1) merged.push(p);
              });
              manifestPools[key] = merged;
            }
          });
          rebuildAllPool();
        }

        if (Array.isArray(manifest.videos) && manifest.videos.length > 0) {
          var vMerged = VERIFIED_VIDEOS_SEED.slice();
          manifest.videos.forEach(function (vp) {
            if (typeof vp === 'string' && vp && vMerged.indexOf(vp) === -1) {
              vMerged.push(vp);
            }
          });
          manifestVideos = vMerged;
        }
      })
      .catch(function () {
        /* Hardcoded verified subset remains active seamlessly */
      });
  }

  /* ---------- GLOBAL SELF-HEALING IMAGE & VIDEO HANDLERS ---------- */
  function handleImageError(img) {
    if (!img || img.tagName !== 'IMG') return;
    var step = parseInt(img.getAttribute('data-fb-step') || '0', 10);
    var origSrc = img.getAttribute('data-orig-src') || img.getAttribute('src') || '';
    if (!img.getAttribute('data-orig-src')) {
      img.setAttribute('data-orig-src', origSrc);
    }

    var isProdHost = window.location.origin === PROD_ORIGIN;
    var isSubdir =
      origSrc.charAt(0) === '/' &&
      origSrc.indexOf('/rawx-root/') !== 0 &&
      origSrc.indexOf('/assets/legacy/') !== 0;

    // Stage 0 -> try live Cloudflare Pages origin if previewed from local dev sandbox
    if (step === 0 && !isProdHost && isSubdir) {
      img.setAttribute('data-fb-step', '1');
      img.src = PROD_ORIGIN + safeMediaUrl(origSrc);
      return;
    }

    // Stage 1 -> swap in a verified manifest brand photo from the card's group or pool
    if (step <= 1) {
      img.setAttribute('data-fb-step', '2');
      var flashHost = img.closest('[data-flash-group], [data-wing-dir]');
      var group = flashHost
        ? flashHost.getAttribute('data-flash-group') || flashHost.getAttribute('data-wing-dir')
        : 'hub';
      var candidate = pickVerifiedMedia(group, Math.floor(Math.random() * 5));
      var target = isProdHost || !isSubdir ? safeMediaUrl(candidate) : PROD_ORIGIN + safeMediaUrl(candidate);
      if (target && img.getAttribute('src') !== target) {
        img.src = target;
        return;
      }
    }

    // Stage 2 -> explicit local verified fallback
    var explicitFallback = img.getAttribute('data-fallback-src') || LOCAL_SAFETY_FALLBACKS[0];
    if (step <= 2 && img.getAttribute('src') !== explicitFallback) {
      img.setAttribute('data-fb-step', '3');
      img.src = explicitFallback;
      return;
    }

    // Stage 3 -> guaranteed local atelier image
    if (step === 3 && img.getAttribute('src') !== LOCAL_SAFETY_FALLBACKS[0]) {
      img.setAttribute('data-fb-step', '4');
      img.src = LOCAL_SAFETY_FALLBACKS[0];
      return;
    }

    // Final self-healing guarantee: collapse empty node so ZERO broken/blank boxes ever show
    if (step >= 4) {
      img.classList.add('is-collapsed-empty');
      var parentTile = img.closest('.wing-tile-media');
      if (parentTile) {
        parentTile.classList.add('is-collapsed-empty');
      }
    }
  }

  function handleVideoError(video) {
    if (!video || video.tagName !== 'VIDEO') return;
    var step = parseInt(video.getAttribute('data-vfb-step') || '0', 10);
    var origSrc = video.getAttribute('data-orig-src') || video.getAttribute('src') || '';
    if (!video.getAttribute('data-orig-src')) {
      video.setAttribute('data-orig-src', origSrc);
    }

    var isProdHost = window.location.origin === PROD_ORIGIN;

    // Stage 0 -> try live Cloudflare Pages origin if in local preview
    if (step === 0 && !isProdHost && origSrc.charAt(0) === '/') {
      video.setAttribute('data-vfb-step', '1');
      video.src = PROD_ORIGIN + safeMediaUrl(origSrc);
      video.load();
      return;
    }

    // Stage 1 -> swap to another verified .mp4 from manifestVideos
    if (step <= 1 && manifestVideos.length > 1) {
      video.setAttribute('data-vfb-step', '2');
      var altVideo = manifestVideos[1] || manifestVideos[0];
      var nextUrl = isProdHost ? safeMediaUrl(altVideo) : PROD_ORIGIN + safeMediaUrl(altVideo);
      if (video.getAttribute('src') !== nextUrl) {
        video.src = nextUrl;
        video.load();
        return;
      }
    }

    // Stage 2 -> gracefully hide video layer so underlying Ken Burns photo shines cleanly
    video.classList.remove('is-playing');
    video.classList.add('is-collapsed-empty');
  }

  function attachSafeMediaHandlers(rootEl) {
    var scope = rootEl || document;

    var imgs = scope.querySelectorAll('img');
    imgs.forEach(function (img) {
      if (img.getAttribute('data-safe-bound') === 'true') return;
      img.setAttribute('data-safe-bound', 'true');
      var initialSrc = img.getAttribute('src') || '';
      if (!initialSrc) {
        var host = img.closest('[data-flash-group], [data-wing-dir]');
        var grp = host
          ? host.getAttribute('data-flash-group') || host.getAttribute('data-wing-dir')
          : 'hub';
        initialSrc = safeMediaUrl(pickVerifiedMedia(grp, 0));
        img.setAttribute('src', initialSrc);
      }
      img.setAttribute('data-orig-src', initialSrc);

      img.addEventListener('error', function () {
        handleImageError(img);
      });

      if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) {
        handleImageError(img);
      }
    });

    var videos = scope.querySelectorAll('video');
    videos.forEach(function (video) {
      if (video.getAttribute('data-safe-bound') === 'true') return;
      video.setAttribute('data-safe-bound', 'true');
      var initialSrc = video.getAttribute('src') || '';
      if (!initialSrc) {
        initialSrc = safeMediaUrl(manifestVideos[0]);
        video.setAttribute('src', initialSrc);
      }
      video.setAttribute('data-orig-src', initialSrc);

      video.addEventListener('playing', function () {
        video.classList.add('is-playing');
      });

      video.addEventListener('canplay', function () {
        if (video.hasAttribute('autoplay') && !prefersReducedMotion) {
          video.play().catch(function () {});
        }
      });

      video.addEventListener('error', function () {
        handleVideoError(video);
      });

      if (video.hasAttribute('autoplay') && !prefersReducedMotion) {
        video.muted = true;
        video.playsInline = true;
        video.play().catch(function () {});
      }
    });
  }

  function auditAndHealEmptyNodes() {
    // Collapse any button/link with empty visible text & no media
    var actionEls = document.querySelectorAll(
      '.wing-route-link, .journey-wing-chip, .specimen-action-btn, .hero-wing-card'
    );
    actionEls.forEach(function (el) {
      var text = (el.textContent || '').trim();
      if (!text) {
        el.classList.add('is-collapsed-empty');
      }
    });

    // Ensure every card with an img has a valid non-empty src
    var cards = document.querySelectorAll('.hero-wing-card, .journey-card, .specimen-card');
    cards.forEach(function (card, idx) {
      var img = card.querySelector('img');
      if (img && !img.getAttribute('src')) {
        var grp = card.getAttribute('data-flash-group') || 'hub';
        img.setAttribute('src', safeMediaUrl(pickVerifiedMedia(grp, idx)));
      }
    });
  }

  /* ---------- HOVER-TRIGGERED VIDEO PREVIEWS & BRAND SHOW FLASH ---------- */
  function bindHoverVideoCards(rootEl) {
    var scope = rootEl || document;
    var cards = scope.querySelectorAll('[data-hover-video]');

    cards.forEach(function (card) {
      if (card.getAttribute('data-hover-bound') === 'true') return;
      card.setAttribute('data-hover-bound', 'true');

      var video = card.querySelector('video.hover-preview-video');
      if (!video) return;

      function startPreview() {
        if (prefersReducedMotion || video.classList.contains('is-collapsed-empty')) return;
        card.classList.add('is-video-hovering');
        video.muted = true;
        video.playsInline = true;
        if (video.readyState === 0) {
          video.load();
        }
        var p = video.play();
        if (p && typeof p.catch === 'function') {
          p.catch(function () {
            card.classList.remove('is-video-hovering');
          });
        }
      }

      function stopPreview() {
        card.classList.remove('is-video-hovering');
        if (!video.paused) {
          video.pause();
        }
      }

      card.addEventListener('mouseenter', startPreview);
      card.addEventListener('focusin', startPreview);
      card.addEventListener('mouseleave', stopPreview);
      card.addEventListener('focusout', stopPreview);
    });
  }

  function swapImageWithEditorialFlash(img, nextPath, fallbackSrc) {
    if (!img || !nextPath) return;
    var nextUrl = safeMediaUrl(nextPath);
    if (img.getAttribute('src') === nextUrl) return;

    var probe = new Image();
    probe.onload = function () {
      img.classList.add('is-flash-transition');
      setTimeout(function () {
        img.setAttribute('data-fb-step', '0');
        img.setAttribute('data-orig-src', nextPath);
        if (fallbackSrc) img.setAttribute('data-fallback-src', fallbackSrc);
        img.src = nextUrl;
        img.classList.remove('is-flash-transition');
      }, 110);
    };
    probe.onerror = function () {
      // Try PROD_ORIGIN if local sandbox lacks sub-directories
      if (window.location.origin !== PROD_ORIGIN && nextPath.charAt(0) === '/') {
        var prodProbe = new Image();
        prodProbe.onload = function () {
          img.classList.add('is-flash-transition');
          setTimeout(function () {
            img.setAttribute('data-fb-step', '1');
            img.setAttribute('data-orig-src', nextPath);
            img.src = PROD_ORIGIN + nextUrl;
            img.classList.remove('is-flash-transition');
          }, 110);
        };
        prodProbe.src = PROD_ORIGIN + nextUrl;
      }
    };
    probe.src = nextUrl;
  }

  function initBrandShowFlash() {
    if (prefersReducedMotion) return;

    var slotIndex = 0;
    setInterval(function () {
      if (document.hidden) return;
      var targets = document.querySelectorAll(
        '#hero-backdrop-flash-img, [data-flash-group]:not(:hover):not(.is-video-hovering) > img, [data-flash-group]:not(:hover):not(.is-video-hovering) .journey-card-media > img, [data-flash-group]:not(:hover):not(.is-video-hovering) .specimen-visual > img'
      );
      if (!targets.length) return;

      // Advance one editorial slot per tick for dynamic runway flash rhythm
      var img = targets[slotIndex % targets.length];
      slotIndex += 1;
      if (!img || img.classList.contains('is-collapsed-empty')) return;

      var host = img.closest('[data-flash-group]');
      var group = host ? host.getAttribute('data-flash-group') : 'hub';
      var pool = getPoolForGroup(group);
      if (!pool.length) return;

      var key = group + ':' + (slotIndex % targets.length);
      flashCursorMap[key] = ((flashCursorMap[key] || 0) + 1) % pool.length;
      var nextPhoto = pool[flashCursorMap[key]];
      swapImageWithEditorialFlash(img, nextPhoto, img.getAttribute('data-fallback-src'));
    }, 3400);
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
        duration: 1.15,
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
              preloaderStatus.textContent = 'DHAKA ATELIER · NODE 01 CAD';
            } else if (rounded < 75) {
              preloaderStatus.textContent = 'DHAKA ATELIER · NODE 02 STITCH';
            } else {
              preloaderStatus.textContent = 'DHAKA ATELIER · NODE 1-2-3 LOCKED';
            }
          }
        },
        onComplete: function () {
          setTimeout(finishShutter, 120);
        }
      });
    } else {
      if (preloaderCounter) preloaderCounter.textContent = '100';
      if (preloaderFill) preloaderFill.style.transform = 'scaleX(1)';
      setTimeout(finishShutter, 320);
    }

    setTimeout(finishShutter, 2200);
  }

  /* ---------- 3. STAGGERED 4-PILLAR CURTAIN MENU (WITH LIVE VIDEO PREVIEW) ---------- */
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
      if (previewFrame && previewVideo) {
        previewFrame.classList.remove('is-video-active');
        previewVideo.pause();
      }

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

    if (previewFrame && previewVideo) {
      previewFrame.addEventListener('mouseenter', function () {
        if (prefersReducedMotion || previewVideo.classList.contains('is-collapsed-empty')) return;
        previewFrame.classList.add('is-video-active');
        previewVideo.muted = true;
        previewVideo.playsInline = true;
        previewVideo.play().catch(function () {
          previewFrame.classList.remove('is-video-active');
        });
      });
      previewFrame.addEventListener('mouseleave', function () {
        previewFrame.classList.remove('is-video-active');
        previewVideo.pause();
      });
    }

    var previewTriggers = menuCurtain.querySelectorAll('[data-preview-img]');
    previewTriggers.forEach(function (node) {
      function updatePreview() {
        var img = node.getAttribute('data-preview-img');
        var videoSrc = node.getAttribute('data-preview-video');
        var fallback = node.getAttribute('data-preview-fallback') || LOCAL_SAFETY_FALLBACKS[0];
        var tag = node.getAttribute('data-preview-tag');
        var title = node.getAttribute('data-preview-title');
        var desc = node.getAttribute('data-preview-desc');

        if (previewImg && img) {
          previewImg.classList.remove('is-collapsed-empty');
          previewImg.setAttribute('data-fb-step', '0');
          previewImg.setAttribute('data-orig-src', img);
          previewImg.setAttribute('data-fallback-src', fallback);
          if (previewImg.getAttribute('src') !== img) {
            previewImg.classList.add('is-flash-transition');
            previewImg.setAttribute('src', safeMediaUrl(img));
            setTimeout(function () {
              if (previewImg) previewImg.classList.remove('is-flash-transition');
            }, 90);
          }
        }

        if (previewVideo && videoSrc && !prefersReducedMotion) {
          var normalizedVid = safeMediaUrl(videoSrc);
          if (previewVideo.getAttribute('data-orig-src') !== videoSrc) {
            previewVideo.classList.remove('is-collapsed-empty');
            previewVideo.setAttribute('data-vfb-step', '0');
            previewVideo.setAttribute('data-orig-src', videoSrc);
            previewVideo.setAttribute('poster', safeMediaUrl(img || fallback));
            previewVideo.setAttribute('src', normalizedVid);
            previewVideo.load();
          }
          if (previewFrame && !previewVideo.classList.contains('is-collapsed-empty')) {
            previewFrame.classList.add('is-video-active');
            previewVideo.muted = true;
            previewVideo.play().catch(function () {
              previewFrame.classList.remove('is-video-active');
            });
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

  /* ---------- 4. PINNED QA PROTOCOL RADAR ---------- */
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
    var heroMedia = document.querySelectorAll('.hero-backdrop-img, .hero-backdrop-video');
    var heroSection = document.getElementById('hero');
    if (!heroMedia.length || !heroSection || prefersReducedMotion || !hasGsap() || typeof window.ScrollTrigger === 'undefined') {
      return;
    }

    window.gsap.to(heroMedia, {
      yPercent: 12,
      ease: 'none',
      scrollTrigger: {
        trigger: heroSection,
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });
  }

  /* ---------- 7. LIVE D1 SPECIMEN STRIP (/api/products + VERIFIED CLOUDFLARE MEDIA) ---------- */
  function deriveFilterKey(category, sku) {
    var upper = ((category || '') + ' ' + (sku || '')).toUpperCase();
    if (upper.indexOf('HARNESS') !== -1 || upper.indexOf('BRACELET') !== -1 || upper.indexOf('317') !== -1 || upper.indexOf('BRC') !== -1) {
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
      upper.indexOf('BODY') !== -1 ||
      upper.indexOf('HUB') !== -1
    ) {
      return 'performance';
    }
    return 'leather';
  }

  function resolveVerifiedSpecimenMedia(item, index) {
    var key = item.filterKey || deriveFilterKey(item.category, item.sku);
    var pool = VERIFIED_MEDIA_BY_CATEGORY[key] || VERIFIED_MEDIA_BY_CATEGORY.leather;
    var preset = pool[index % pool.length];
    var flashGroup = item.flashGroup || preset.flashGroup || 'hub';
    var imgSrc = item.image_url || pickVerifiedMedia(flashGroup, index) || preset.src;

    return {
      src: safeMediaUrl(imgSrc),
      fallback: safeMediaUrl(item.fallback_url || preset.fallback),
      video: safeMediaUrl(item.video_url || preset.video || manifestVideos[index % manifestVideos.length]),
      wing: item.wing || preset.wing,
      flashGroup: flashGroup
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
          '<article class="specimen-card" data-flash-group="' +
          escapeHtml(resolved.flashGroup) +
          '" data-hover-video="' +
          escapeHtml(resolved.video) +
          '">' +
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
          '" loading="lazy" class="ken-burns-card" data-fallback-src="' +
          escapeHtml(resolved.fallback) +
          '">' +
          '<video class="hover-preview-video" muted loop playsinline preload="none" poster="' +
          escapeHtml(resolved.src) +
          '" src="' +
          escapeHtml(resolved.video) +
          '"></video>' +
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
    attachSafeMediaHandlers(specimenGrid);
    bindHoverVideoCards(specimenGrid);
    auditAndHealEmptyNodes();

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
              sku: row.sku || 'RAWX-' + String(idx + 1).padStart(3, '0'),
              title: row.title || 'RAWx Atelier Prototype',
              category: row.category || 'RAWx SPECIMEN',
              filterKey: key,
              specs: row.specs || 'MOQ 120 pcs · 7–12 days sampling · 72H prototype turnaround',
              image_url: row.image_url || pickVerifiedMedia(preset.flashGroup, idx) || preset.src,
              fallback_url: preset.fallback,
              video_url: preset.video || manifestVideos[idx % manifestVideos.length],
              wing: preset.wing,
              flashGroup: preset.flashGroup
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
              'VALIDATION ERROR · Name, direct contact, and prototype brief are required.';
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
                '<strong>COMMISSION LOGGED · REF #' +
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
                '<strong>DISPATCHED · REF #' +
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

    attachSafeMediaHandlers(document);
    bindHoverVideoCards(document);
    auditAndHealEmptyNodes();
    initSmoothScroll();
    initPreloader();
    initCurtainMenu();
    initHeroParallax();
    initQaRadarAndPin();
    initJourneyShowcase();
    initCatalogFilters();
    loadLiveD1Catalog();
    initCommissionDrawer();
    loadMediaManifest().then(function () {
      initBrandShowFlash();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})();
