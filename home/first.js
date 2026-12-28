/* First-time buyers: Peach's questions appear on the tour photo once, and the page scrolls smoothly. */
(() => {
  if (!document.documentElement.classList.contains('mv')) return;
  const open = new IntersectionObserver((E) => E.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); open.disconnect(); } }), { threshold: .35 }); open.observe(document.querySelector('.tr-f'));
  const lenis = window.lenis = window.Lenis ? new Lenis({ lerp: .085, wheelMultiplier: .95, anchors: { duration: 1.2, easing: (t) => 1 - (1 - t * t * (3 - 2 * t)) ** 1.7 } }) : null;
  const loop = (t) => { lenis?.raf(t); requestAnimationFrame(loop); }; requestAnimationFrame(loop);
})();
