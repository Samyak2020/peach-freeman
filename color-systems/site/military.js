/* Military and VA: the month marks, and the page scrolls smoothly. */
(() => {
  /* time served: one mark a month */
  document.querySelectorAll('.rl[data-m]').forEach((r) => r.style.setProperty('--n', r.dataset.m));
  if (!document.documentElement.classList.contains('mv')) return;
  const lenis = window.lenis = window.Lenis ? new Lenis({ lerp: .085, wheelMultiplier: .95, anchors: { duration: 1.2, easing: (t) => 1 - (1 - t * t * (3 - 2 * t)) ** 1.7 } }) : null;
  const loop = (t) => { lenis?.raf(t); requestAnimationFrame(loop); }; requestAnimationFrame(loop);
})();
