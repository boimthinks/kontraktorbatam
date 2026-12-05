import Lenis from 'lenis';

const reduceMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

let lenis: Lenis | null = null;
let revealObserver: IntersectionObserver | null = null;
let scrollFrame = 0;

function initLenis() {
  // Lenis dijalankan hanya untuk pointer presisi (desktop). Di layar sentuh
  // scroll native lebih ringan dan lebih halus.
  if (reduceMotion || !finePointer || lenis) return;
  lenis = new Lenis({
    duration: 1.05,
    smoothWheel: true,
    wheelMultiplier: 0.92,
    touchMultiplier: 1.4,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  });

  const raf = (time: number) => {
    lenis?.raf(time);
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);
}

function updateScrollState() {
  const header = document.querySelector<HTMLElement>('[data-header]');
  if (header) {
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  }

  const bar = document.querySelector<HTMLElement>('[data-scroll-progress]');
  if (bar) {
    // scrollHeight dibaca dari cache; membaca ulang setiap event scroll
    // memaksa layout reflow.
    const max = cachedScrollHeight - window.innerHeight;
    const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
    bar.style.transform = `scaleX(${progress})`;
  }
}

function scheduleScrollState() {
  if (scrollFrame) return;
  scrollFrame = requestAnimationFrame(() => {
    scrollFrame = 0;
    updateScrollState();
  });
}

let cachedScrollHeight = 0;
let pageObserver: ResizeObserver | null = null;

function measurePage() {
  cachedScrollHeight = document.documentElement.scrollHeight;
}

// Tinggi halaman berubah saat gambar/font selesai dimuat. Tanpa ini, bilah
// progres memakai tinggi lama dan tampak tidak akurat.
function observePageHeight() {
  if (!('ResizeObserver' in window)) return;
  pageObserver?.disconnect();
  pageObserver = new ResizeObserver(() => measurePage());
  pageObserver.observe(document.body);
}

function initReveal() {
  revealObserver?.disconnect();
  const items = Array.from(
    document.querySelectorAll<HTMLElement>('[data-reveal]')
  );

  if (reduceMotion || !('IntersectionObserver' in window)) {
    items.forEach((item) => item.classList.add('is-revealed'));
    return;
  }

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-revealed');
        revealObserver?.unobserve(entry.target);
      });
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.06 }
  );

  // Dua tahap: baca semua posisi dulu, baru tulis class. Pola satu per satu
  // (baca lalu tulis bergantian) memaksa reflow untuk setiap item.
  const threshold = window.innerHeight * 0.92;
  const inView: HTMLElement[] = [];
  const belowFold: HTMLElement[] = [];

  items.forEach((item) => {
    if (item.getBoundingClientRect().top < threshold) {
      inView.push(item);
    } else {
      belowFold.push(item);
    }
  });

  inView.forEach((item) => item.classList.add('is-revealed'));
  belowFold.forEach((item) => revealObserver?.observe(item));
}

function closeNav() {
  const nav = document.querySelector<HTMLElement>('[data-nav-panel]');
  const toggle = document.querySelector<HTMLElement>('[data-nav-toggle]');
  if (!nav || !toggle) return;
  nav.classList.remove('is-open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Buka menu navigasi');
  document.body.classList.remove('nav-open');
  document
    .querySelectorAll<HTMLElement>('.has-dropdown.is-open')
    .forEach((item) => {
      item.classList.remove('is-open');
      item
        .querySelector<HTMLElement>('[data-dropdown-toggle]')
        ?.setAttribute('aria-expanded', 'false');
    });
}

function bindNavigation() {
  document.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;

    const navToggle = target.closest<HTMLElement>('[data-nav-toggle]');
    if (navToggle) {
      const nav = document.querySelector<HTMLElement>('[data-nav-panel]');
      const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!isOpen));
      navToggle.setAttribute(
        'aria-label',
        isOpen ? 'Buka menu navigasi' : 'Tutup menu navigasi'
      );
      nav?.classList.toggle('is-open', !isOpen);
      document.body.classList.toggle('nav-open', !isOpen);
      return;
    }

    const dropdownToggle =
      target.closest<HTMLElement>('[data-dropdown-toggle]');
    if (dropdownToggle) {
      const parent = dropdownToggle.closest<HTMLElement>('.has-dropdown');
      if (!parent) return;
      const isOpen = parent.classList.toggle('is-open');
      dropdownToggle.setAttribute('aria-expanded', String(isOpen));
      return;
    }

    if (target.closest('#primary-nav a')) {
      closeNav();
      return;
    }

    if (!target.closest('.has-dropdown')) {
      document
        .querySelectorAll<HTMLElement>('.has-dropdown.is-open')
        .forEach((item) => {
          item.classList.remove('is-open');
          item
            .querySelector<HTMLElement>('[data-dropdown-toggle]')
            ?.setAttribute('aria-expanded', 'false');
        });
    }

    const anchor = target.closest<HTMLAnchorElement>('a[href^="#"]');
    if (anchor) {
      const href = anchor.getAttribute('href');
      if (!href || href.length < 2) return;
      const el = document.querySelector<HTMLElement>(href);
      if (!el) return;
      event.preventDefault();
      closeNav();
      if (lenis) {
        lenis.scrollTo(el, { offset: -84 });
      } else {
        el.scrollIntoView({
          behavior: reduceMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeNav();
  });

  window.addEventListener('scroll', scheduleScrollState, { passive: true });
  window.addEventListener('resize', () => {
    measurePage();
    scheduleScrollState();
    lenis?.resize();
  });
}

function initPage() {
  initReveal();
  measurePage();
  observePageHeight();
  updateScrollState();
  closeNav();
  lenis?.resize();
}

initLenis();
bindNavigation();
initPage();

document.addEventListener('astro:page-load', initPage);
document.addEventListener('astro:after-swap', () => {
  window.scrollTo(0, 0);
  initPage();
});
