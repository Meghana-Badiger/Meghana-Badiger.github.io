/**
 * Motion engine — one place for every animation helper on the site.
 *
 * Rules:
 *  - only transform + opacity are animated
 *  - micro-interactions 150–250ms, scroll reveals 400–600ms
 *  - one easing curve everywhere: cubic-bezier(0.22, 1, 0.36, 1) → 'craft'
 *  - prefers-reduced-motion → finished layout, nothing moves
 *
 * Markup hooks:
 *  [data-reveal]              fade-up when entering the viewport (batched, staggered)
 *  [data-parallax="0.15"]     subtle parallax; value = strength (−/+)
 *  [data-magnetic="0.3"]      element leans toward the cursor (desktop)
 *  [data-tilt="6"]            3D tilt toward the cursor, max degrees (desktop)
 *  [data-cursor="View"]       shows the floating cursor pill with that label (desktop)
 *  [data-progress]            scaleX scroll-progress bar
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { CustomEase } from 'gsap/CustomEase';
import { Flip } from 'gsap/Flip';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase, Flip);
CustomEase.create('craft', '0.22,1,0.36,1');
ScrollTrigger.config({ ignoreMobileResize: true });

export const EASE = { craft: 'craft', flow: 'none' } as const;
export const DUR = { micro: 0.2, reveal: 0.55 } as const;

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const isTouch = () => window.matchMedia('(hover: none), (pointer: coarse)').matches;
export const canHover = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/* Intro gate: resolves when the opening sequence is done (or skipped) */
let resolveIntro!: () => void;
export const introDone = new Promise<void>((r) => (resolveIntro = r));

/* ---------- Smooth scroll ---------- */
let lenis: Lenis | null = null;
export const getLenis = () => lenis;

function initSmoothScroll() {
  if (prefersReducedMotion() || isTouch()) return;
  lenis = new Lenis({
    lerp: 0.1,             // continuous glide; no snapping, no section stops
    wheelMultiplier: 1,
    smoothWheel: true,
    autoRaf: false,
    anchors: true,
  });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

/* ---------- Scroll progress bar ---------- */
function initProgress() {
  const bar = document.querySelector<HTMLElement>('[data-progress]');
  if (!bar) return;
  gsap.fromTo(bar, { scaleX: 0 }, {
    scaleX: 1,
    ease: 'none',
    scrollTrigger: { start: 0, end: 'max', scrub: 0.2, refreshPriority: -2 },
  });
}

/* ---------- Fade-up reveals ---------- */
function initReveals() {
  const items = gsap.utils.toArray<HTMLElement>('[data-reveal]');
  if (!items.length) return;
  gsap.set(items, { autoAlpha: 0, y: 28 });
  ScrollTrigger.batch(items, {
    start: 'top 90%',
    once: true,
    refreshPriority: -1,
    onEnter: (batch) =>
      gsap.to(batch, { autoAlpha: 1, y: 0, duration: DUR.reveal, ease: EASE.craft, stagger: 0.07, overwrite: true }),
  });
}

/* ---------- Parallax ---------- */
function initParallax() {
  gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
    const strength = parseFloat(el.dataset.parallax || '0.1');
    const inFirstScreen = el.getBoundingClientRect().top < window.innerHeight;
    gsap.fromTo(el, { y: 0 }, {
      y: () => -strength * window.innerHeight,
      ease: 'none',
      scrollTrigger: {
        trigger: el,
        start: inFirstScreen ? 0 : 'top bottom',
        end: 'bottom top',
        scrub: true,
        invalidateOnRefresh: true,
        refreshPriority: -1,
      },
    });
  });
}

/* ---------- Magnetic elements ---------- */
export function magnetize(root: ParentNode = document) {
  if (!canHover() || prefersReducedMotion()) return;
  root.querySelectorAll<HTMLElement>('[data-magnetic]:not([data-magnetized])').forEach((el) => {
    el.dataset.magnetized = '';
    const k = parseFloat(el.dataset.magnetic || '0.3');
    const xTo = gsap.quickTo(el, 'x', { duration: 0.25, ease: EASE.craft });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.25, ease: EASE.craft });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * k);
      yTo((e.clientY - (r.top + r.height / 2)) * k);
    });
    el.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
  });
}

/* ---------- 3D tilt ---------- */
export function tilt(root: ParentNode = document) {
  if (!canHover() || prefersReducedMotion()) return;
  root.querySelectorAll<HTMLElement>('[data-tilt]:not([data-tilted])').forEach((el) => {
    el.dataset.tilted = '';
    const max = parseFloat(el.dataset.tilt || '6');
    gsap.set(el, { transformPerspective: 900 });
    const rx = gsap.quickTo(el, 'rotationX', { duration: 0.25, ease: EASE.craft });
    const ry = gsap.quickTo(el, 'rotationY', { duration: 0.25, ease: EASE.craft });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      ry(px * max * 2);
      rx(-py * max * 2);
    });
    el.addEventListener('pointerleave', () => { rx(0); ry(0); });
  });
}

/* ---------- Floating cursor pill ---------- */
function initCursor() {
  if (!canHover() || prefersReducedMotion()) return;
  const pill = document.createElement('div');
  pill.className = 'cursor-pill';
  pill.setAttribute('aria-hidden', 'true');
  document.body.appendChild(pill);
  gsap.set(pill, { xPercent: -50, yPercent: -50, scale: 0.6, autoAlpha: 0 });
  const xTo = gsap.quickTo(pill, 'x', { duration: 0.35, ease: EASE.craft });
  const yTo = gsap.quickTo(pill, 'y', { duration: 0.35, ease: EASE.craft });
  window.addEventListener('pointermove', (e) => { xTo(e.clientX + 18); yTo(e.clientY + 18); }, { passive: true });

  document.addEventListener('pointerover', (e) => {
    const t = (e.target as Element).closest<HTMLElement>('[data-cursor]');
    if (!t) return;
    pill.textContent = t.dataset.cursor || 'View';
    gsap.to(pill, { autoAlpha: 1, scale: 1, duration: DUR.micro, ease: EASE.craft, overwrite: 'auto' });
  });
  document.addEventListener('pointerout', (e) => {
    const from = (e.target as Element).closest('[data-cursor]');
    const to = (e.relatedTarget as Element | null)?.closest?.('[data-cursor]');
    if (from && from !== to) gsap.to(pill, { autoAlpha: 0, scale: 0.6, duration: DUR.micro, ease: EASE.craft, overwrite: 'auto' });
  });
}

/* ---------- Page intro: masked line reveal for [data-hero-line] ---------- */
function runIntro(): Promise<void> {
  const lines = gsap.utils.toArray<HTMLElement>('[data-hero-line]');
  if (!lines.length) return Promise.resolve();
  const tl = gsap.timeline({ defaults: { ease: EASE.craft } });
  lines.forEach((el, i) => {
    if (el.dataset.split === 'lines') {
      const split = SplitText.create(el, { type: 'lines', mask: 'lines', aria: 'none' });
      gsap.set(el, { opacity: 1 });
      tl.from(split.lines, { yPercent: 110, duration: 0.6, stagger: 0.06 }, i * 0.08);
    } else {
      tl.fromTo(el, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.55 }, i * 0.08);
    }
  });
  return new Promise((r) => tl.eventCallback('onComplete', () => r()));
}

/* ---------- Route progress bar (thin amber line while the next page loads) ---------- */
function initRouteBar() {
  const bar = document.createElement('div');
  bar.className = 'route-bar';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);
  document.addEventListener('click', (e) => {
    const a = (e.target as Element).closest?.('a');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || url.pathname === location.pathname) return;
    bar.classList.add('is-loading');
  });
  window.addEventListener('pageshow', () => bar.classList.remove('is-loading'));
}

/* ---------- Boot ---------- */
let started = false;
export function initMotion() {
  if (started) return;
  started = true;
  (window as any).__motionReady = true;

  if (prefersReducedMotion()) {
    document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => (el.style.opacity = '1'));
    resolveIntro();
    return;
  }

  initRouteBar();
  initSmoothScroll();
  initProgress();
  initCursor();
  magnetize();
  tilt();
  document.fonts.ready.then(() => runIntro()).then(resolveIntro);
  introDone.then(() => {
    initReveals();
    initParallax();
    ScrollTrigger.refresh();
  });
}

export { gsap, ScrollTrigger, SplitText, Flip };
