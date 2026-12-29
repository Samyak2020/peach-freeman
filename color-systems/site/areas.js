/* Areas: the map of the whole valley, and the five area pages where a dot crosses the map as you read. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement, mv = root.classList.contains('mv'), el = $('.valley'), ways = $$('.vl-a,.vl-f,.vl-g', el);
  const lenis = window.lenis = mv && window.Lenis ? new Lenis({ lerp: .085, wheelMultiplier: .95 }) : null;
  let every = () => {}; if (mv) { const loop = (t) => { lenis?.raf(t); every(); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }

  const spell = (n) => { const w = n.split(' ').map((x) => `<span class="w">${x}</span>`), z = w.pop(); return [...w, `<span class="nb">${z}<span class="w ud"><svg viewBox="0 0 14 20" aria-hidden="true"><path d="M7 1l5.6 7H1.4zM7 19l5.6-7H1.4z"/></svg></span></span>`].join(' '); };
  const hold = (a) => { try { sessionStorage.setItem('pf-area', a); } catch (e) {} document.body.classList.add('leaving'); };      // tells the next page that its name and map are already in place
  const ahead = (href) => { const p = document.createElement('link'); p.rel = 'prefetch'; p.href = href; document.head.append(p); };
  let undo = null; addEventListener('pageshow', (e) => { if (e.persisted && undo) { document.body.classList.remove('leaving'); undo(); undo = null; } });      // Back finds the page as it was before it left

  if ($('.hu')) {                                      // point at a name or a shape and both answer
    const V = Valley(el), hu = $('.hu'); ways.forEach((p, i) => p.style.setProperty('--n', i)); el.classList.add('drawn');
    const links = $$('.hu-a a'), tags = $$('.vt', el), set = (a) => { links.forEach((l) => l.classList.toggle('on', l.dataset.a === a)); tags.forEach((t) => t.classList.toggle('on', t.dataset.n === a)); hu.classList.toggle('some', !!a); ways.forEach((p) => p.classList.toggle('on', p.dataset.a === a)); };
    links.forEach((l) => { l.addEventListener('pointerenter', () => set(l.dataset.a)); l.addEventListener('focus', () => set(l.dataset.a)); l.addEventListener('blur', () => set('')); }); $('.hu-a').addEventListener('pointerleave', () => set(''));
    [...ways, ...tags, $('.vl-v', el)].forEach((p) => { const k = p.dataset.a || p.dataset.n; p.addEventListener('pointerenter', () => set(k)); p.addEventListener('pointerleave', () => set('')); p.addEventListener('click', () => links.find((l) => l.dataset.a === k).click()); });
    // the word you press grows into the title of its page while the map closes in; only then does the page change
    let pass = false;
    links.forEach((l) => {
      if (l.dataset.a === 'all') return;                // every home in the valley: an ordinary link to the search page
      l.addEventListener('pointerenter', () => { ahead(l.href); new Image().src = `${mapDir}${l.dataset.a}.webp`; }, { once: true });
      l.addEventListener('click', (e) => {
        if (!mv || pass || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return; e.preventDefault(); if (hu.classList.contains('leaving')) return;
        const b = $('b', l), tx = b.firstChild, big = innerWidth > 820, from = [...tx.data.matchAll(/\S+/g)].map((m) => { const r = document.createRange(); r.setStart(tx, m.index); r.setEnd(tx, m.index + m[0].length); return r.getBoundingClientRect(); });
        const t = document.createElement('div'); t.className = 'nm fly'; t.setAttribute('aria-hidden', 'true'); t.innerHTML = `<button type="button" tabindex="-1">${spell(tx.data)}</button>`; hu.append(t); b.style.visibility = 'hidden';
        $$('.w:not(.ud)', t).forEach((w, i) => { const a = from[i], z = w.getBoundingClientRect(), k = parseFloat(getComputedStyle(b).fontSize) / parseFloat(getComputedStyle(t).fontSize); w.animate([{ transform: `translate(${a.left - z.left}px,${a.top + a.height / 2 - z.top - z.height * k / 2}px) scale(${a.width / z.width},${k})` }, { transform: 'none' }], { duration: 920, delay: 30, easing: 'cubic-bezier(.6,0,.14,1)', fill: 'backwards' }); });
        hu.classList.add('leaving'); set(''); ways.forEach((p) => p.classList.toggle('me', p.dataset.a === l.dataset.a));
        if (big) { V.keep(0, 0); V.fit(l.dataset.box.split(' ').map(Number), 1000); }
        scrollY > 2 && lenis && Ride(lenis, 0, { duration: .95 });
        undo = () => { pass = false; hu.classList.remove('leaving'); t.remove(); b.style.visibility = ''; ways.forEach((p) => p.classList.remove('me')); V.size(); V.fit(null, 0); };
        setTimeout(() => { if (big) hold(l.dataset.a); pass = true; l.click(); }, 1010);
      });
    });
    return;
  }

  /* the name: it shrinks as you scroll and stays under the logo, on one line, with the other areas inside it */
  const nav = $('.ar-n'), main = $('main'), veil = $('.ar-v'), pop = $('.ar-p'); let h = $('.nm', nav), W, to, tall, k0 = -1;
  const shape = () => {
    const S = $$('.w', h), fs = parseFloat(getComputedStyle(h).fontSize), small = innerWidth > 820 ? Math.min(50, Math.max(34, innerWidth * .028)) : Math.min(32, innerWidth * .077), u = S.pop(); let x = 0;
    W = S.map((el) => { const w = { el, x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight, to: x }; x += (w.w + .2 * fs) * small / fs; return w; });
    to = { u, x: u.offsetLeft, y: u.offsetTop, fs, r: small / fs, two: W[W.length - 1].y > 4 };
    tall = h.offsetHeight; nav.style.setProperty('--nh', tall + 'px'); k0 = -1; shrink();
  };
  const soft = (v) => { v = Math.min(1, Math.max(0, v)); return v * v * (3 - 2 * v); };
  const shrink = () => {
    const s = Math.max(0, scrollY), k = mv ? Math.min(1, s / (to.two ? 320 : 230)) : +(s > 40);
    if (k !== k0) {
      // two lines: they shrink, the second slides across below, then rises beside the first, so the words never cross
      k0 = k; const { two, r, fs } = to, small = soft(two ? k / .7 : k), q = 1 + (r - 1) * small, over = soft((k - .3) / .4), up = soft((k - .66) / .34); let b = 0, z;
      W.forEach((w) => {
        const low = two && w.y > 4, x = low ? w.x * q + (w.to - w.x * q) * over : w.x + (w.to - w.x) * small, y = w.y * q * (low ? 1 - up : 1);
        w.el.style.transform = k ? `translate(${(x - w.x).toFixed(2)}px,${(y - w.y).toFixed(2)}px) scale(${q.toFixed(4)})` : ''; b = Math.max(b, y + w.h * q); z = { x: x + w.w * q, y, w };
      });
      to.u.style.transform = k ? `translate(${(z.x + .17 * fs * q - to.x).toFixed(2)}px,${(z.y + (to.y - z.w.y) * q - .06 * fs * q * k - to.y).toFixed(2)}px) scale(${(q * (1 + .25 * k)).toFixed(4)})` : '';
      nav.style.setProperty('--b', b.toFixed(1) + 'px'); veil.style.height = b + 34 + parseFloat(getComputedStyle(nav).marginTop) + 'px';
    }
    veil.style.opacity = Math.min(1, s / 26); veil.style.background = `linear-gradient(rgb(var(--b-f7e8c8)),rgb(var(--b-fbf0d8)) 30%,rgb(var(--b-fcf3df)) 65%,rgb(var(--b-f7e9ca))) 0 ${main.getBoundingClientRect().top - veil.getBoundingClientRect().top}px/100% ${main.offsetHeight}px no-repeat`;
  };
  shape(); addEventListener('resize', shape); document.fonts?.ready.then(shape); addEventListener('scroll', shrink, { passive: true });
  const open = (on, focus) => { const b = $('button', h); pop.hidden = !on; b.setAttribute('aria-expanded', on); if (on) $$('a', pop).forEach((a) => a.matches('[aria-current]') || a._ahead || (a._ahead = 1, ahead(a.href))); if (focus) (on ? $('[aria-current]', pop) : b).focus({ preventScroll: true }); };
  nav.addEventListener('click', (e) => { if (e.target.closest('.nm button')) open(pop.hidden, e.detail === 0); });
  document.addEventListener('pointerdown', (e) => { if (!pop.hidden && !nav.contains(e.target)) open(false); });
  nav.addEventListener('keydown', (e) => {
    if (pop.hidden) return; if (e.key === 'Escape') return open(false, true); const d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault();
    const L = $$('a', pop); L[(L.indexOf(document.activeElement) + d + L.length) % L.length].focus();
  });
  nav.addEventListener('focusout', (e) => { if (e.relatedTarget && !nav.contains(e.relatedTarget)) open(false); });

  const box = $('.ar-m').dataset.box.split(' ').map(Number), stops = $$('.ar-s'), marks = $$('.vs', el), dot = $('.vw', el);
  const spots = stops.map((_, i) => { const m = marks.find((k) => +k.dataset.s === i); return [+m.dataset.x, +m.dataset.y]; });
  marks.forEach((m, i) => m.style.setProperty('--k', i));
  let here = spots[0], C = [], seen = -1, now = -1; const nx = $('.nx');
  const V = Valley(el, (v) => put(v)); function put(v) { const [x, y] = v.at(...here); dot.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`; }
  if (!mv) { V.fit(box, 0); nx?.remove(); return; }
  // the small control on the map: it walks the page to the next place, and from the last one back to the first
  nx && $('button', nx).addEventListener('click', () => { const i = now >= stops.length - 1 ? 0 : now + 1, y = C[i] - innerHeight * (innerWidth > 820 ? .52 : .72) + Math.min(90, ((C[i + 1] || C[i] + 400) - C[i]) * .2); Ride(lenis, y, { duration: 1.1 }); });
  const measure = () => { C = stops.map((s) => s.getBoundingClientRect().top + scrollY); seen = -1; }; measure(); addEventListener('resize', measure); addEventListener('load', measure); new ResizeObserver(measure).observe($('.ar-t')); new ResizeObserver(measure).observe($('main'));
  every = () => {
    const at = scrollY + innerHeight * (innerWidth > 820 ? .52 : .72); if (at === seen) return; seen = at;
    let i = 0; while (i < C.length - 2 && at >= C[i + 1]) i++;
    const q = Math.min(1, Math.max(0, (at - C[i]) / (C[i + 1] - C[i]))), t = Math.min(1, Math.max(0, (q - .3) / .7)), e = t * t * (3 - 2 * t);      // it rests at each place first, then moves on
    here = [0, 1].map((k) => spots[i][k] + (spots[i + 1][k] - spots[i][k]) * e); put(V);
    const n = i + (e > .6 ? 1 : 0), k = at < C[0] - 40 ? -1 : n; if (k === now) return; now = k;
    if (nx) { const s = stops[Math.max(0, k)]; $('b', nx).textContent = $('h2', s).textContent; $('span', nx).textContent = `${Math.max(0, k) + 1} of ${stops.length}`; $('button', nx).classList.toggle('last', k === stops.length - 1); $('button', nx).setAttribute('aria-label', k === stops.length - 1 ? 'Back to the first place' : 'Next place'); }
    stops.forEach((s, j) => s.classList.toggle('on', j === k)); marks.forEach((m) => m.classList.toggle('on', +m.dataset.s === k));
  };
  /* another area: its name takes the place of this one and grows back, while the map flies across */
  let pass = false;
  pop.addEventListener('click', (e) => {
    const a = e.target.closest('a'); if (!a || pass || e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); open(false); if (a.hasAttribute('aria-current') || root.classList.contains('away')) return;
    root.classList.add('away'); $('.ar-m').classList.remove('there'); const old = h, n = old.cloneNode(true); $('button', n).innerHTML = spell(a.textContent); Object.assign(n.style, { position: 'absolute', left: 0, right: 0, top: 0 });
    old.style.pointerEvents = 'none'; old.animate([{ opacity: 1 }, { opacity: 0, transform: 'translateY(-14px)' }], { duration: 200, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' }); nav.append(n); h = n; shape(); n.animate([{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'none' }], { duration: 520, delay: 110, easing: 'cubic-bezier(.22,.8,.2,1)', fill: 'backwards' });
    ways.forEach((p) => p.classList.toggle('me', p.dataset.a === a.dataset.a)); V.fit(a.dataset.box.split(' ').map(Number), 1150); Ride(lenis, 0, { duration: 1, force: true });
    undo = () => { pass = false; root.classList.remove('away'); n.remove(); old.getAnimations().forEach((x) => x.cancel()); old.style.pointerEvents = ''; h = old; shape(); const me = $('a[aria-current]', pop)?.dataset.a; ways.forEach((p) => p.classList.toggle('me', p.dataset.a === me)); V.fit(box, 0); $('.ar-m').classList.add('there'); };
    setTimeout(() => { hold(a.dataset.a); pass = true; a.click(); }, 1170);
  });
  // coming from the map of areas, the map is already here
  if (root.classList.contains('fresh')) { V.fit(box, 0); requestAnimationFrame(() => el.parentNode.classList.add('there')); return; }
  // otherwise you arrive over the whole valley and glide down to this part of it
  V.fit(null, 0); setTimeout(() => V.fit(box, 1400, () => el.parentNode.classList.add('there')), 260);
})();
