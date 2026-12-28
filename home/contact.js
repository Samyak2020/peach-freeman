/* Book a call: the title on the left stays where it is and rolls from "Book a call" to "Or write to me" as the letter arrives. */
(() => {
  const root = document.documentElement, write = document.querySelector('.t-write');
  if (!root.classList.contains('mv')) return;
  const lenis = window.lenis = window.Lenis ? new Lenis({ lerp: .085, wheelMultiplier: .95 }) : null;
  const turn = () => root.classList.toggle('letter-on', write.getBoundingClientRect().top < innerHeight * .52);
  const loop = (t) => { lenis?.raf(t); requestAnimationFrame(loop); };
  requestAnimationFrame(loop); turn(); addEventListener('scroll', turn, { passive: true }); addEventListener('resize', turn);
})();
