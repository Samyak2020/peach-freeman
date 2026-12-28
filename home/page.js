/* The plain pages: a drawing plays once when you reach it, and the page scrolls smoothly. */
(() => {
  const $$ = (s) => [...document.querySelectorAll(s)];
  if (!document.documentElement.classList.contains('mv')) return;
  const seen = new IntersectionObserver((E) => E.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } }), { threshold: .3 }); $$('.k-play').forEach((e) => seen.observe(e));
  const lenis = window.lenis = window.Lenis ? new Lenis({ lerp: .085, wheelMultiplier: .95, anchors: { duration: 1.2, easing: (t) => 1 - (1 - t * t * (3 - 2 * t)) ** 1.7 } }) : null;
  const loop = (t) => { lenis?.raf(t); requestAnimationFrame(loop); }; requestAnimationFrame(loop);
})();
