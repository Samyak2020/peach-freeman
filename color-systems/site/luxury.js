/* Luxury homes: the valley map, and pointing at a name lights its place on it. */
(() => {
  const $$ = (s) => [...document.querySelectorAll(s)], el = document.querySelector('.k-map .valley'), pins = $$('.k-pin'), names = $$('.k-lux li');
  const map = Valley(el); map.fit(el.dataset.box.split(' ').map(Number), 0);
  names.forEach((n, i) => { const on = (yes) => [n, pins[i]].forEach((e) => e.classList.toggle('on', yes)); n.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') on(true); }); n.addEventListener('pointerleave', () => on(false)); });
  if (!document.documentElement.classList.contains('mv')) return;
  const lenis = window.lenis = window.Lenis ? new Lenis({ lerp: .085, wheelMultiplier: .95, anchors: { duration: 1.2, easing: (t) => 1 - (1 - t * t * (3 - 2 * t)) ** 1.7 } }) : null;
  const loop = (t) => { lenis?.raf(t); requestAnimationFrame(loop); }; requestAnimationFrame(loop);
})();
