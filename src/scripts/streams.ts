/**
 * Background: "data streams". Particles flow along seven curved pipelines into
 * a glowing lake on the right. Dots near the cursor brighten and swell.
 * 2D canvas, DPR capped, pauses when the tab is hidden, one static frame
 * under reduced motion.
 */
export function startStreams(cv: HTMLCanvasElement) {
  const cx = cv.getContext('2d');
  if (!cx) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dpr = Math.min(devicePixelRatio || 1, 1.5);
  const LANES = 7;
  let W = 0, H = 0, raf = 0, t0 = performance.now();
  const m = { x: -999, y: -999 };
  let rgb = '255,164,27', dark = true;

  const P: { lane: number; u: number; v: number; s: number }[] = [];
  for (let i = 0; i < LANES; i++)
    for (let k = 0; k < 24; k++) P.push({ lane: i, u: Math.random(), v: 0.00045 + Math.random() * 0.0008, s: Math.random() * 1.3 + 0.6 });

  function readTheme() {
    const cs = getComputedStyle(document.documentElement);
    rgb = (cs.getPropertyValue('--flow-glow').trim() || '255 164 27').split(/\s+/).join(',');
    dark = document.documentElement.dataset.theme !== 'light';
  }
  function size() {
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    cx!.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function lane(i: number, u: number): [number, number] {
    const mobile = W < 760;
    const y0 = H * (0.1 + 0.8 * i / (LANES - 1));
    const x3 = W * (mobile ? 0.82 : 0.88), y3 = H * (mobile ? 0.2 : 0.52);
    const x0 = -40, x1 = W * 0.35, y1 = y0, x2 = W * 0.58, y2 = y3 + (y0 - y3) * 0.25;
    const a = 1 - u;
    return [
      a * a * a * x0 + 3 * a * a * u * x1 + 3 * a * u * u * x2 + u * u * u * x3,
      a * a * a * y0 + 3 * a * a * u * y1 + 3 * a * u * u * y2 + u * u * u * y3,
    ];
  }
  function frame(now: number) {
    const t = (now - t0) / 1000;
    cx!.clearRect(0, 0, W, H);
    cx!.lineWidth = 1;
    cx!.strokeStyle = dark ? 'rgba(255,255,255,.05)' : 'rgba(180,90,0,.16)';
    for (let i = 0; i < LANES; i++) {
      cx!.beginPath();
      for (let u = 0; u <= 1.001; u += 0.025) { const [x, y] = lane(i, u); u ? cx!.lineTo(x, y) : cx!.moveTo(x, y); }
      cx!.stroke();
    }
    const [lx, ly] = lane(3, 1);
    const g = cx!.createRadialGradient(lx, ly, 0, lx, ly, 150);
    g.addColorStop(0, `rgba(${rgb},${dark ? 0.22 : 0.3})`); g.addColorStop(1, `rgba(${rgb},0)`);
    cx!.fillStyle = g; cx!.beginPath(); cx!.arc(lx, ly, 150, 0, 7); cx!.fill();
    cx!.strokeStyle = `rgba(${rgb},.35)`;
    cx!.beginPath(); cx!.arc(lx, ly, 24 + Math.sin(t * 1.4) * 3, 0, 7); cx!.stroke();
    for (const p of P) {
      if (!reduce) { p.u += p.v; if (p.u > 1) p.u = 0; }
      const [x, y] = lane(p.lane, p.u);
      const d = Math.hypot(x - m.x, y - m.y), near = Math.max(0, 1 - d / 180);
      cx!.fillStyle = dark ? `rgba(${rgb},${0.18 + p.u * 0.55 + near * 0.35})` : `rgba(${rgb},${Math.min(1, 0.45 + p.u * 0.5 + near * 0.3)})`;
      cx!.beginPath(); cx!.arc(x, y, p.s + (dark ? 0 : 0.5) + near * 1.8, 0, 7); cx!.fill();
    }
    if (!reduce) raf = requestAnimationFrame(frame);
  }

  readTheme(); size();
  addEventListener('resize', () => { size(); if (reduce) frame(performance.now()); });
  addEventListener('pointermove', (e) => { m.x = e.clientX; m.y = e.clientY; }, { passive: true });
  new MutationObserver(readTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  document.addEventListener('visibilitychange', () => {
    cancelAnimationFrame(raf);
    if (!document.hidden && !reduce) raf = requestAnimationFrame(frame);
  });
  raf = requestAnimationFrame(frame);
  cv.classList.add('is-live');
}
