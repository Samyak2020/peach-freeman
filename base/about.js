/* About Peach: her name stands large on the cover and settles into the menu as you scroll, as it does on the homepage. */
(() => {
  const root = document.documentElement, $ = (s) => document.querySelector(s), mv = root.classList.contains('mv'), big = [$('#c1'), $('#c2')], small = [...document.querySelectorAll('.brand .ln')], h = $('.nm h1'), brand = $('.brand'), pic = $('.nm-s figure'), img = $('.nm-s img');
  const clamp = (v) => Math.min(1, Math.max(0, v)), mix = (a, b, t) => a + (b - a) * t;
  let G = [], F, last = -1;
  const measure = () => {
    const y = scrollY, b = h.getBoundingClientRect(), f = pic.getBoundingClientRect(); F = { y: f.top + y, h: f.height };
    G = big.map((e, i) => { const s = small[i], r = s.getBoundingClientRect(), pad = parseFloat(getComputedStyle(s).paddingTop); return { x: b.left + e.offsetLeft, y: b.top + y + e.offsetTop, tx: r.left, ty: r.top + pad, kx: r.width / e.offsetWidth, ky: (r.height - pad) / e.offsetHeight }; }); last = -1; draw();
  };
  const draw = () => {
    const y = scrollY; if (y === last) return; last = y;
    const from = G[0].y, u = clamp(y / (from - G[0].ty)), t = u * u * (3 - 2 * u);      // it rides up with the page and only grows smaller, so it never runs ahead of the words
    root.classList.toggle('past', u >= 1); brand.style.setProperty('--ring', clamp((1 - u) * 6 - .5).toFixed(3)); if (!mv) return;
    if (u < 1) big.forEach((e, i) => { const g = G[i]; e.style.transform = u ? `translate(${(g.tx - g.x) * t}px,${(g.ty - G[0].ty) * t}px) scale(${mix(1, g.kx, t)},${mix(1, g.ky, t)})` : ''; });
    const vh = innerHeight, d = clamp((F.y + F.h - y) / (vh + F.h)); if (d > 0 && d < 1) img.style.transform = `translateY(${(-3 - 6 * (1 - d)).toFixed(3)}%)`;      // the waterfall moves a little slower than its frame
  };
  measure(); addEventListener('resize', measure); addEventListener('load', measure); document.fonts?.ready.then(measure); addEventListener('scroll', draw, { passive: true });
  addEventListener('pagereveal', () => { if (root.dataset.name === 'small') root.classList.add('past'); });      // coming Back to further down the page
  if (!mv) return;
  const lenis = window.lenis = window.Lenis ? new Lenis({ lerp: .085, wheelMultiplier: .95, anchors: { duration: 1.2, easing: (t) => 1 - (1 - t * t * (3 - 2 * t)) ** 1.7 } }) : null;
  const loop = (t) => { lenis?.raf(t); draw(); requestAnimationFrame(loop); }; requestAnimationFrame(loop);
})();
