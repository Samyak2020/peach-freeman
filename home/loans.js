/* Home loans: the list beside the loans fills one line at a time as you read, and the page scrolls smoothly. */
(() => {
  const $$ = (s) => [...document.querySelectorAll(s)], box = document.querySelector('.fit-n'), ways = $$('.ways a'), loans = $$('.loan'), bars = ways.map((a) => a.firstElementChild), was = [];
  let from = [], to = [];
  // a line starts when its loan reaches the reading line and is full when the next one does; the last is full just before the list lets go
  const measure = () => {
    if (innerWidth <= 820) { from = []; return; }
    const at = innerHeight * .34, top = (e) => e.getBoundingClientRect().top + scrollY, end = box.parentElement.getBoundingClientRect().bottom + scrollY - parseFloat(getComputedStyle(box).top) - box.offsetHeight;
    from = loans.map((l) => top(l) - at); to = from.slice(1); to.push(Math.max(from.at(-1) + 120, end)); was.length = 0; read();
  };
  const read = () => from.forEach((f, i) => {
    const p = Math.min(1, Math.max(0, (scrollY - f) / (to[i] - f))); if (p === was[i]) return; was[i] = p;
    bars[i].style.setProperty('--read', p.toFixed(4)); ways[i].classList.toggle('on', p > 0); if (p > 0 && p < 1) ways[i].setAttribute('aria-current', 'true'); else ways[i].removeAttribute('aria-current');
  });
  addEventListener('scroll', read, { passive: true }); addEventListener('resize', measure); addEventListener('load', measure); new ResizeObserver(measure).observe(document.querySelector('main')); measure();

  if (!document.documentElement.classList.contains('mv')) return;
  const lenis = window.lenis = window.Lenis ? new Lenis({ lerp: .085, wheelMultiplier: .95, anchors: { duration: 1.2, easing: (t) => 1 - (1 - t * t * (3 - 2 * t)) ** 1.7 } }) : null;
  const loop = (t) => { lenis?.raf(t); requestAnimationFrame(loop); }; requestAnimationFrame(loop);
})();
