/* ============================================================
   1 OF 1 — Shared Interactions & Scroll Animations
============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  initCursor();
  initMobileMenu();
  initScrollAnimations();
});

/* ---- CUSTOM CURSOR ---- */
function initCursor() {
  const cursor = document.getElementById('cursor');
  const ring   = document.getElementById('cursorRing');
  if (!cursor || !ring) return;

  if (!window.matchMedia('(hover: hover)').matches) {
    cursor.style.display = 'none';
    ring.style.display   = 'none';
    return;
  }

  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top  = my + 'px';
  });

  (function animRing() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(animRing);
  })();

  document.querySelectorAll('a, button, input, select, textarea, [tabindex]').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('hovered');
      ring.classList.add('hovered');
    });
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('hovered');
      ring.classList.remove('hovered');
    });
  });
}

/* ---- MOBILE MENU ---- */
function initMobileMenu() {
  const mobileNav = document.getElementById('mobileNav');
  const openBtn   = document.getElementById('openMenu');
  const closeBtn  = document.getElementById('closeMenu');
  if (!mobileNav || !openBtn || !closeBtn) return;

  function openMenu() {
    mobileNav.classList.add('open');
    openBtn.classList.add('open');
    openBtn.setAttribute('aria-expanded', 'true');
    mobileNav.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeMenu() {
    mobileNav.classList.remove('open');
    openBtn.classList.remove('open');
    openBtn.setAttribute('aria-expanded', 'false');
    mobileNav.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  openBtn.addEventListener('click', openMenu);
  closeBtn.addEventListener('click', closeMenu);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
}

/* ---- SCROLL ANIMATIONS ---- */
function initScrollAnimations() {

  /* [data-fade] and [data-fade="left/right/scale"] — individual element */
  const fadeEls = document.querySelectorAll('[data-fade]');
  if (fadeEls.length) {
    const fadeIO = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const delay = parseFloat(entry.target.dataset.delay || 0) * 1000;
        setTimeout(() => entry.target.classList.add('visible'), delay);
        fadeIO.unobserve(entry.target);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -55px 0px' });
    fadeEls.forEach(el => fadeIO.observe(el));
  }

  /* [data-stagger="<ms>"] — container whose direct children cascade in */
  const staggerEls = document.querySelectorAll('[data-stagger]');
  if (staggerEls.length) {
    const staggerIO = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const interval = parseInt(entry.target.dataset.stagger) || 80;
        Array.from(entry.target.children).forEach((child, i) => {
          setTimeout(() => child.classList.add('visible'), i * interval);
        });
        staggerIO.unobserve(entry.target);
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -40px 0px' });
    staggerEls.forEach(el => staggerIO.observe(el));
  }
}
