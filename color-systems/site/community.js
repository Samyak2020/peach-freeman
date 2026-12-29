/* Healthy Homes and Community: on Healthy Homes one word breathes when you reach it; the page scrolls smoothly. */
(() => {
  if (!document.documentElement.classList.contains('mv')) return;
  const n = document.querySelector('.hh-n'); if (n) { const seen = new IntersectionObserver((E) => { if (E.some((e) => e.isIntersecting)) { n.classList.add('in'); seen.disconnect(); } }, { rootMargin: '0px 0px -25% 0px' }); seen.observe(n.querySelector('dt i')); }
  const lenis = window.lenis = window.Lenis ? new Lenis({ lerp: .085, wheelMultiplier: .95, anchors: { duration: 1.2, easing: (t) => 1 - (1 - t * t * (3 - 2 * t)) ** 1.7 } }) : null;
  const loop = (t) => { lenis?.raf(t); requestAnimationFrame(loop); }; requestAnimationFrame(loop);
})();
