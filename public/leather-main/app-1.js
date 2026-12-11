/* RAWx Apparel & Leather — shared behavior across all pages */

(function(){
  // ---- live system clock ----
  function tick(){
    const el = document.getElementById('sysClock');
    if(!el) return;
    const d = new Date();
    const p = n => String(n).padStart(2,'0');
    el.textContent = `${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())} BDT`;
  }
  tick(); setInterval(tick, 1000);

  // ---- mobile nav ----
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if(navToggle && navLinks){
    navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  }

  // ---- active nav link ----
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if(href === path || (path === '' && href === 'index.html')) a.classList.add('active');
  });

  // ---- i18n ----
  const dict = window.RAWX_I18N || {};
  const langToggle = document.getElementById('langToggle');

  function applyLang(lang){
    document.documentElement.classList.toggle('lang-bn', lang === 'bn');
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const entry = dict[key];
      if(entry && entry[lang]) el.textContent = entry[lang];
    });
    document.querySelectorAll('[data-lang-btn]').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-lang-btn') === lang);
    });
    document.documentElement.setAttribute('data-lang', lang);
  }

  let current = 'en'; // in-memory only; resets to EN on page load/navigation
  applyLang(current);

  if(langToggle){
    langToggle.addEventListener('click', () => {
      current = current === 'en' ? 'bn' : 'en';
      applyLang(current);
    });
  }

  // ---- scroll reveal ----
  const revealEls = document.querySelectorAll('.section, .spec-card, .trio-card, .stage-block, .gallery-item, .fig-photo');
  revealEls.forEach(el => el.classList.add('reveal'));
  if('IntersectionObserver' in window){
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => io.observe(el));
    // stagger cards within the same grid
    document.querySelectorAll('.spec-grid, .trio-grid, .gallery-strip').forEach(grid => {
      Array.from(grid.children).forEach((child, i) => {
        child.classList.add('reveal-delay-' + ((i % 4) + 1));
      });
    });
  } else {
    revealEls.forEach(el => el.classList.add('in-view'));
  }

  // ---- lightbox for product photography ----
  let lightbox = document.getElementById('lightbox');
  if(!lightbox){
    lightbox = document.createElement('div');
    lightbox.id = 'lightbox';
    lightbox.className = 'lightbox-overlay';
    lightbox.innerHTML = '<button class="lightbox-close" aria-label="Close">CLOSE ✕</button><img alt=""><span class="lightbox-tag"></span>';
    document.body.appendChild(lightbox);
  }
  const lbImg = lightbox.querySelector('img');
  const lbTag = lightbox.querySelector('.lightbox-tag');
  const lbClose = lightbox.querySelector('.lightbox-close');

  function openLightbox(src, tag){
    lbImg.src = src;
    lbTag.textContent = tag || '';
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox(){
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }
  lbClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => { if(e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (e) => { if(e.key === 'Escape') closeLightbox(); });

  document.querySelectorAll('.spec-photo img, .trio-photo img, .fig-photo img, .gallery-item img').forEach(img => {
    img.addEventListener('click', () => {
      const tag = img.getAttribute('data-tag') || img.alt || '';
      openLightbox(img.getAttribute('src'), tag);
    });
  });
})();
