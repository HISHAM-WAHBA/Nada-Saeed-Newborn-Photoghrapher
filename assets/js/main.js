/* ==========================================================================
   Nada Saeed · main.js
   Shared header/footer, language switching (AR/EN), gallery, booking → WhatsApp
   ========================================================================== */

/* ---------- Site config ---------- */
const SITE = {
  /* TODO: replace with Nada's real number (international format, no + or 00) */
  whatsappNumber: '201000000000',
  instagram: 'https://instagram.com/',
  facebook: 'https://facebook.com/',
  tiktok: 'https://tiktok.com/',
  email: 'hello@nadasaeed.com',
};

const WA_ICON = `<svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.4 15.17L2 22l4.95-1.6A9.9 9.9 0 1 0 12.04 2Zm0 18.06a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.06.99 1-2.98-.2-.31a8.13 8.13 0 1 1 6.7 3.61Zm4.46-6.08c-.24-.12-1.44-.71-1.66-.79-.22-.08-.39-.12-.55.12-.16.24-.63.79-.77.95-.14.16-.28.18-.53.06-.24-.12-1.03-.38-1.96-1.21-.72-.65-1.21-1.44-1.35-1.69-.14-.24-.02-.37.1-.5.11-.11.25-.28.37-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.55-1.32-.75-1.81-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.42.06-.65.3-.22.24-.85.83-.85 2.02s.87 2.35.99 2.51c.12.16 1.71 2.61 4.15 3.66.58.25 1.03.4 1.38.51.58.19 1.11.16 1.53.1.47-.07 1.44-.59 1.64-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28Z"/></svg>`;

/* ---------- Shared header / footer ---------- */
const NAV_LINKS = [
  ['index.html', 'nav.home', 'Home'],
  ['gallery.html', 'nav.gallery', 'Gallery'],
  ['about.html', 'nav.about', 'About'],
  ['reviews.html', 'nav.reviews', 'Reviews'],
  ['pricing.html', 'nav.pricing', 'Pricing'],
  ['booking.html', 'nav.booking', 'Booking'],
  ['faq.html', 'nav.faq', 'FAQ'],
  ['contact.html', 'nav.contact', 'Contact'],
];

function currentPage() {
  const file = location.pathname.split('/').pop();
  return file === '' ? 'index.html' : file;
}

function buildHeader() {
  const page = currentPage();
  const links = NAV_LINKS.map(([href, key, en]) => {
    const active = href === page ? ' active' : '';
    const aria = href === page ? ' aria-current="page"' : '';
    return `<a href="${href}" class="nav-link${active}"${aria} data-i18n="${key}">${en}</a>`;
  }).join('');

  return `
  <a class="skip-link" href="#main" data-i18n="common.skip">Skip to content</a>
  <header class="site-header">
    <div class="header-inner container">
      <a href="index.html" class="brand" aria-label="Nada Saeed Photography">
        <img src="assets/img/logo-peach.png" alt="Nada Saeed Photography logo">
      </a>
      <nav id="mainNav" class="main-nav" aria-label="Main navigation">${links}</nav>
      <div class="header-actions">
        <button id="langToggle" class="lang-toggle" type="button" aria-label="Switch language">EN</button>
      </div>
    </div>
  </header>`;
}

function buildFooter() {
  const year = new Date().getFullYear();
  return `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <img src="assets/img/logo-peach.png" alt="Nada Saeed Photography logo">
          <p data-i18n="footer.tagline">Kids &amp; family photography in Cairo - soft light, big giggles, memories that stay.</p>
          <div class="socials">
            <a href="${SITE.instagram}" target="_blank" rel="noopener" aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none"/></svg>
            </a>
            <a href="${SITE.facebook}" target="_blank" rel="noopener" aria-label="Facebook">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.2 0-1-.1-1.9-.1-1.9 0-3.2 1.2-3.2 3.3V11H9v3h2.3v7h2.2Z"/></svg>
            </a>
            <a href="${SITE.tiktok}" target="_blank" rel="noopener" aria-label="TikTok">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.6 3c.4 2 1.7 3.4 3.9 3.6v2.7c-1.5 0-2.8-.5-3.9-1.3v6.2c0 3.5-2.5 5.8-5.6 5.8A5.5 5.5 0 0 1 5.5 14.5c0-3.3 2.8-5.8 6.2-5.5v2.8c-.4-.1-.7-.2-1.1-.2a2.7 2.7 0 1 0 3 2.7V3h3Z"/></svg>
            </a>
            <a data-wa href="#" target="_blank" rel="noopener" aria-label="WhatsApp">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.4 15.17L2 22l4.95-1.6A9.9 9.9 0 1 0 12.04 2Zm0 18.06a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.06.99 1-2.98-.2-.31a8.13 8.13 0 1 1 6.7 3.61Z"/></svg>
            </a>
          </div>
        </div>
        <div class="footer-col">
          <h4 data-i18n="footer.quickLinks">Quick links</h4>
          <ul>
            ${NAV_LINKS.slice(0, 5).map(([href, key, en]) => `<li><a href="${href}" data-i18n="${key}">${en}</a></li>`).join('')}
          </ul>
        </div>
        <div class="footer-col">
          <h4 data-i18n="footer.contact">Contact</h4>
          <ul class="footer-contact">
            <li>${WA_ICON}<a data-wa href="#" target="_blank" rel="noopener" data-i18n="footer.whatsapp">WhatsApp</a></li>
            <li>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>
              <a href="mailto:${SITE.email}">${SITE.email}</a>
            </li>
            <li>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11Z"/><circle cx="12" cy="10" r="2.6"/></svg>
              <span data-i18n="footer.location">Cairo, Egypt</span>
            </li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© ${year} Nada Saeed Photography</span>
        <span data-i18n="footer.rights">All rights reserved.</span>
      </div>
    </div>
  </footer>
  <a class="wa-float" data-wa href="#" target="_blank" rel="noopener" aria-label="WhatsApp">${WA_ICON}</a>`;
}

/* ---------- Language ---------- */
const LANG_KEY = 'nada-lang';
let currentLang = 'ar';
const originalText = new WeakMap();

function detectLang() {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'ar' || saved === 'en') return saved;
  } catch (e) { /* ignore */ }
  const nav = (navigator.language || 'ar').toLowerCase();
  return nav.startsWith('ar') ? 'ar' : 'en';
}

function applyLang(lang) {
  currentLang = lang;
  const dict = (window.I18N && window.I18N[lang]) || {};

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    if (!originalText.has(el)) originalText.set(el, el.textContent);
    const key = el.dataset.i18n;
    const translated = dict[key];
    el.textContent = (lang !== 'en' && translated != null) ? translated : originalText.get(el);
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (!el.dataset.originalPlaceholder) el.dataset.originalPlaceholder = el.getAttribute('placeholder') || '';
    const translated = dict[key];
    el.setAttribute('placeholder', translated != null ? translated : el.dataset.originalPlaceholder);
  });

  const toggle = document.getElementById('langToggle');
  if (toggle) toggle.textContent = lang === 'ar' ? 'EN' : 'عربي';

  try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* ignore */ }

  buildWaLinks();
}

/* ---------- WhatsApp links ---------- */
function waURL(message) {
  const base = `https://wa.me/${SITE.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

function buildWaLinks() {
  const dict = (window.I18N && window.I18N[currentLang]) || {};
  document.querySelectorAll('a[data-wa]').forEach((a) => {
    const key = a.dataset.waMsg || 'wa.default';
    a.href = waURL(dict[key] || '');
  });
}

/* ---------- Booking form → WhatsApp ---------- */
function initBookingForm() {
  const form = document.getElementById('bookingForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const dict = (window.I18N && window.I18N[currentLang]) || {};
    const get = (id) => (document.getElementById(id).value || '').trim();

    const name = get('bkName');
    const phone = get('bkPhone');
    const type = document.getElementById('bkType');
    const typeLabel = type.options[type.selectedIndex]?.text || '';
    const date = get('bkDate');
    const notes = get('bkNotes');

    let msg;
    if (currentLang === 'ar') {
      msg = `أهلاً ندا! أنا ${name || '...'}. عايزة أحجز جلسة ${typeLabel}${date ? ` يوم ${date}` : ''}.${notes ? `\nملاحظات: ${notes}` : ''}${phone ? `\nرقم تليفوني: ${phone}` : ''}`;
    } else {
      msg = `Hi Nada! I'm ${name || '...'}. I'd like to book a ${typeLabel} session${date ? ` on ${date}` : ''}.${notes ? `\nNotes: ${notes}` : ''}${phone ? `\nMy phone: ${phone}` : ''}`;
    }
    window.open(waURL(msg), '_blank', 'noopener');
  });
}

/* ---------- Gallery ---------- */
function initGallery() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const items = document.querySelectorAll('.g-item');
  if (!filterBtns.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      const cat = btn.dataset.filter;
      items.forEach((item) => {
        item.hidden = cat !== 'all' && item.dataset.cat !== cat;
      });
    });
  });
}

/* ---------- Lightbox (with prev/next, counter, swipe) ---------- */
function initLightbox() {
  const items = [...document.querySelectorAll('.g-item')];
  if (!items.length) return;

  const lb = document.createElement('div');
  lb.id = 'lightbox';
  lb.className = 'lightbox';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.setAttribute('aria-label', 'Photo viewer');
  lb.innerHTML = `
    <button class="lb-close" type="button" aria-label="Close">✕</button>
    <button class="lb-prev" type="button" aria-label="Previous photo">‹</button>
    <img src="" alt="">
    <button class="lb-next" type="button" aria-label="Next photo">›</button>
    <div class="lb-counter" aria-hidden="true"></div>
    <div class="lb-caption"></div>`;
  document.body.appendChild(lb);

  const lbImg = lb.querySelector('img');
  const counter = lb.querySelector('.lb-counter');
  const caption = lb.querySelector('.lb-caption');
  const closeBtn = lb.querySelector('.lb-close');
  let list = [];
  let current = 0;
  let lastFocus = null;

  const visible = () => items.filter((it) => !it.hidden && it.querySelector('img'));

  function preload(i) {
    if (!list.length) return;
    const it = list[(i + list.length) % list.length];
    const im = it && it.querySelector('img');
    if (im) { const p = new Image(); p.src = im.src; }
  }

  function show(i) {
    if (!list.length) return;
    current = (i + list.length) % list.length;
    const item = list[current];
    const img = item.querySelector('img');
    const cap = item.querySelector('figcaption');
    lbImg.style.opacity = '0';
    lbImg.onload = () => { lbImg.style.opacity = '1'; };
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    if (lbImg.complete) lbImg.style.opacity = '1';
    counter.textContent = `${current + 1} / ${list.length}`;
    caption.textContent = cap ? cap.textContent : '';
    preload(current + 1);
    preload(current - 1);
  }

  function open(item) {
    list = visible();
    const idx = list.indexOf(item);
    if (idx === -1) return;
    lastFocus = item;
    show(idx);
    lb.classList.add('open');
    if (window.__lenis) window.__lenis.stop(); else document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function close() {
    lb.classList.remove('open');
    lbImg.src = '';
    if (window.__lenis) window.__lenis.start(); else document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }

  items.forEach((item) => {
    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'button');
    item.addEventListener('click', () => open(item));
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(item); }
    });
  });

  lb.querySelector('.lb-prev').addEventListener('click', () => show(current - 1));
  lb.querySelector('.lb-next').addEventListener('click', () => show(current + 1));
  closeBtn.addEventListener('click', close);
  lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
  document.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowRight') show(current + 1);
    else if (e.key === 'ArrowLeft') show(current - 1);
  });

  /* swipe on touch screens */
  let startX = null;
  lb.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', (e) => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) show(dx < 0 ? current + 1 : current - 1);
    startX = null;
  }, { passive: true });
}

/* ---------- Hero polaroids: click to bring one to the front ---------- */
function initPolaroids() {
  document.querySelectorAll('.hero-art .polaroid').forEach((card) => {
    card.addEventListener('click', () => {
      card.closest('.hero-art').querySelectorAll('.polaroid').forEach((c) => c.classList.remove('is-front'));
      card.classList.add('is-front');
    });
  });
}

/* ---------- PWA ---------- */
function initPWA() {
  if (!('serviceWorker' in navigator) || !location.protocol.startsWith('http')) return;
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}

/* ---------- Reveal on scroll ---------- */
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach((el) => io.observe(el));
}

/* ---------- Mobile app navigation ---------- */
const MNAV_ICONS = {
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V21h13V9.5"/><path d="M9.5 21v-6h5v6"/></svg>',
  gallery: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9.5" r="1.6"/><path d="m4 17 5-4.5 4 3.5 3-2.5 4 3.5"/></svg>',
  pricing: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12.6 2.9H21v8.4l-9.7 9.7a2 2 0 0 1-2.8 0l-6-6a2 2 0 0 1 0-2.8Z"/><circle cx="17" cy="7" r="1.4"/></svg>',
  more: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></svg>',
};
const WA_FILL_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.4 15.17L2 22l4.95-1.6A9.9 9.9 0 1 0 12.04 2Zm0 18.06a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.06.99 1-2.98-.2-.31a8.13 8.13 0 1 1 6.7 3.61Z"/></svg>';

function buildMobileNav() {
  const page = currentPage();
  const tab = (href, key, en, icon) => `
    <a class="mnav-item${href === page ? ' active' : ''}" href="${href}">
      <span class="mnav-pill">${icon}</span>
      <span data-i18n="${key}">${en}</span>
    </a>`;
  const morePages = ['about.html', 'reviews.html', 'booking.html', 'faq.html', 'contact.html'];
  const moreActive = morePages.includes(page) ? ' active' : '';

  return `
  <nav class="mobile-nav" aria-label="Mobile navigation">
    ${tab('index.html', 'mnav.home', 'Home', MNAV_ICONS.home)}
    ${tab('gallery.html', 'mnav.gallery', 'Gallery', MNAV_ICONS.gallery)}
    <a class="mnav-wa" data-wa href="#" target="_blank" rel="noopener" aria-label="WhatsApp">${WA_FILL_ICON}</a>
    ${tab('pricing.html', 'mnav.pricing', 'Pricing', MNAV_ICONS.pricing)}
    <button class="mnav-item${moreActive}" id="moreToggle" type="button" aria-expanded="false" aria-controls="moreSheet">
      <span class="mnav-pill">${MNAV_ICONS.more}</span>
      <span data-i18n="mnav.more">More</span>
    </button>
  </nav>
  <div class="sheet-backdrop" id="sheetBackdrop"></div>
  <div class="sheet" id="moreSheet" role="dialog" aria-modal="true" aria-label="More pages">
    <h4 data-i18n="sheet.title">All pages</h4>
    <div class="sheet-grid">
      <a class="sheet-link" href="about.html"><span data-i18n="nav.about">About</span> →</a>
      <a class="sheet-link" href="reviews.html"><span data-i18n="nav.reviews">Reviews</span> →</a>
      <a class="sheet-link" href="booking.html"><span data-i18n="nav.booking">Booking</span> →</a>
      <a class="sheet-link" href="faq.html"><span data-i18n="nav.faq">FAQ</span> →</a>
      <a class="sheet-link" href="contact.html"><span data-i18n="nav.contact">Contact</span> →</a>
      <a class="sheet-link" href="pricing.html"><span data-i18n="nav.pricing">Pricing</span> →</a>
    </div>
  </div>`;
}

function initMobileNav() {
  const more = document.getElementById('moreToggle');
  const backdrop = document.getElementById('sheetBackdrop');
  const sheet = document.getElementById('moreSheet');
  if (!more || !backdrop || !sheet) return;

  const setOpen = (open) => {
    document.body.classList.toggle('sheet-open', open);
    more.setAttribute('aria-expanded', String(open));
  };
  more.addEventListener('click', () => setOpen(!document.body.classList.contains('sheet-open')));
  backdrop.addEventListener('click', () => setOpen(false));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
  sheet.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
}

/* ---------- Marquee: keep each group at least as wide as the viewport ----------
   Both halves of the track must be wider than the screen, otherwise the
   animation's end state would show an empty strip. */
function initMarquee() {
  const marquee = document.querySelector('.marquee');
  if (!marquee) return;
  const groups = marquee.querySelectorAll('.marquee-group');
  const available = marquee.clientWidth;
  if (!available) return;

  groups.forEach((group) => {
    const base = [...group.children];
    if (!base.length) return;
    let guard = 0;
    while (group.scrollWidth < available * 1.2 && guard < 12) {
      base.forEach((child) => group.appendChild(child.cloneNode(true)));
      guard++;
    }
  });
}

/* ---------- Smooth scroll (Lenis) ---------- */
function initSmoothScroll() {
  if (!window.Lenis) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const lenis = new Lenis({
    duration: 1.25,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.6,
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);
  window.__lenis = lenis;

  /* in-page anchor links (skip link, #main ...) go through Lenis too */
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    lenis.scrollTo(target, { offset: -90 });
  });
}

/* ---------- Boot ---------- */
document.addEventListener('DOMContentLoaded', () => {
  const headerMount = document.getElementById('site-header');
  if (headerMount) headerMount.outerHTML = buildHeader();

  const footerMount = document.getElementById('site-footer');
  if (footerMount) footerMount.outerHTML = buildFooter();

  const mobileMount = document.createElement('div');
  mobileMount.innerHTML = buildMobileNav();
  document.body.appendChild(mobileMount);

  initMarquee();

  applyLang(detectLang());

  const langToggle = document.getElementById('langToggle');
  if (langToggle) {
    langToggle.addEventListener('click', () => applyLang(currentLang === 'ar' ? 'en' : 'ar'));
  }

  /* initPWA(); - PWA disabled temporarily, re-enable when wanted */
  initPolaroids();
  initMobileNav();
  initGallery();
  initLightbox();
  initBookingForm();
  initReveal();
  initSmoothScroll();
});
