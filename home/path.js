/* The dot that travels down a line of steps and lights each circle it reaches. Returns a function to call on every frame. */
window.ridePath = () => {
  const main = document.querySelector('main'), steps = [...document.querySelectorAll('.path li')], dot = document.createElement('div'); dot.className = 'walker'; main.append(dot);
  let C = [], home = 0, seen = -1; const last = steps.length - 1;
  const measure = () => { const d = parseFloat(getComputedStyle(steps[0], ':before').top); home = main.getBoundingClientRect().top + scrollY; C = steps.map((li) => d + li.getBoundingClientRect().top + scrollY); seen = -1; };
  measure(); addEventListener('resize', measure); addEventListener('load', measure); new ResizeObserver(measure).observe(main);
  return () => {
    const at = scrollY + innerHeight * (innerWidth > 820 ? .42 : .55); if (at === seen) return; seen = at;
    let i = 0; while (i < last - 1 && at >= C[i + 1]) i++;
    const t = Math.min(1, Math.max(0, (at - C[i]) / (C[i + 1] - C[i]))), y = C[i] + (C[i + 1] - C[i]) * t * t * (3 - 2 * t);
    dot.style.transform = `translate3d(0,${y - home}px,0)`;
    steps.forEach((li, n) => { li.classList.toggle('on', y >= C[n] - 10); li.style.setProperty('--f', Math.max(0, y + 9.5 - C[n] - 27) + 'px'); });
  };
};
