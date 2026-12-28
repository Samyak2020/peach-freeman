/* One home: the photo moves aside as you scroll, photos open full screen, and the monthly cost works itself out as you type. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], G = window.Grow;
  const root = document.documentElement, mv = root.classList.contains('mv'), wide = matchMedia('(min-width:821px)');
  const lenis = window.lenis = mv && window.Lenis ? new Lenis({ lerp: .085, wheelMultiplier: .95 }) : null;
  if (lenis) { const loop = (t) => { lenis.raf(t); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), soft = (t) => t * t * (3 - 2 * t), mix = (a, b, t) => a + (b - a) * t;
  const usd = (n) => '$' + Math.round(n).toLocaleString('en-US'), num = (s) => parseFloat(String(s).replace(/[^\d.]/g, '')) || 0;

  /* ---------- the opening: one photo, two frames, and the title that turns from white to dark at its edge ---------- */
  const op = $('.op'), hold = $('.op-in'), left = $('.op-l'), dark = $('.op-l .op-t'), more = $('.op-x'), pic = $('.op-p'), img = $('.op-p>img'), shade = $('.op-p>i'), white = $('.op-w'), ask = $('.ask'), others = $('.mo'), cutout = $('.mc .d-fig'); let crowd = false;
  const P0 = G.at(img.style.objectPosition), P1 = G.at(pic.dataset.side); let F = null;
  const size = () => {
    const on = mv && wide.matches; [img, pic, shade, white, left].forEach((e) => e.removeAttribute('style')); F = null; const l = $('.de-l'), H = l.offsetHeight; l.style.setProperty('--lt', Math.min(110, innerHeight - H - 40) + 'px');
    if (!on) { img.style.objectPosition = (mv && !wide.matches ? P0 : P1).map((v) => v * 100 + '%').join(' '); return move(); }
    const w = hold.clientWidth, h = hold.clientHeight, c = getComputedStyle(document.body), g = parseFloat(getComputedStyle($('.de-r')).rowGap), e = parseFloat(getComputedStyle($('.de')).paddingRight), x = $('.de-r').getBoundingClientRect().left, ar = img.naturalWidth / img.naturalHeight || 1.5;
    const a = { x: 0, y: 0, w, h }, b = { x, y: g, w: w - e - x, h: h - 2 * g };
    F = { a, b, A: G.cover(a, ar, P0), B: G.cover(b, ar, P1), w, h, down: more.offsetHeight, run: op.offsetHeight - h };
    Object.assign(img.style, { width: F.A.w + 'px', height: F.A.h + 'px', objectFit: 'fill' });
    const t = dark.getBoundingClientRect(), o = hold.getBoundingClientRect(); Object.assign(white.style, { left: t.left - o.left + 'px', top: t.top - o.top + 'px', width: t.width + 'px' }); move();
  };
  const move = () => {
    const y = scrollY, stop = others.getBoundingClientRect().top < innerHeight * .82;      // the next homes have their own buttons
    const m = wide.matches && cutout.isConnected && cutout.getBoundingClientRect(), line = innerHeight - 14 - (ask.offsetHeight - $('.ask-m').offsetHeight || 118), pass = m && m.top < innerHeight - 20 && m.bottom - m.height * .06 > line;      // and the card steps aside while the house comes up past it
    ask.classList.toggle('slim', y > innerHeight * .2); ask.classList.toggle('off', stop || pass || (crowd && innerWidth < 1010)); if (!F) return;
    const k = soft(clamp(y / F.run)), { a, b, A, B, w, h } = F, r = { x: mix(a.x, b.x, k), y: mix(a.y, b.y, k), w: mix(a.w, b.w, k), h: mix(a.h, b.h, k) };
    pic.style.clipPath = `inset(${r.y.toFixed(1)}px ${(w - r.x - r.w).toFixed(1)}px ${(h - r.y - r.h).toFixed(1)}px ${r.x.toFixed(1)}px round ${(22 * Math.min(1, k * 3)).toFixed(1)}px)`;
    img.style.transform = `translate(${mix(A.x, B.x, k).toFixed(1)}px,${mix(A.y, B.y, k).toFixed(1)}px) scale(${mix(1, B.w / A.w, k).toFixed(5)})`;
    const d = `translateY(${((1 - k) * F.down).toFixed(1)}px)`; left.style.transform = d; white.style.transform = d; shade.style.opacity = 1 - k; F.r = r; F.p = P0.map((v, i) => mix(v, P1[i], k));
  };
  const ready = () => { size(); }; ready(); img.complete || img.addEventListener('load', ready); document.fonts?.ready.then(ready); addEventListener('resize', ready); addEventListener('scroll', move, { passive: true });

  /* ---------- back to where you came from: the photo shrinks into its place in the list ---------- */
  const back = $('.op-b'), n = $('main').dataset.n; let from = null; try { from = JSON.parse(sessionStorage.getItem('pf-from')); } catch (e) {}
  if (!from || from.n !== n || !(root.classList.contains('fresh') || performance.getEntriesByType('navigation')[0]?.type === 'reload')) from = null;
  if (from) $('span', back).textContent = from.page === 'search.html' ? 'Back to homes' : 'Back';
  back.addEventListener('click', async (e) => {
    if (!from || e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); G.put('pf-back', '1');
    if (mv && from.w === innerWidth && from.h === innerHeight && scrollY < innerHeight) {
      const veil = document.createElement('div'); veil.className = 'grow'; veil.style.cssText = 'inset:0;background:rgb(var(--b-f8eacc))'; veil.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, fill: 'both' }); document.body.append(veil);
      await Promise.race([G.fly(img.currentSrc, { r: F ? F.r : G.box(pic), p: F ? F.p : P0, rad: 22 }, { r: from.r, p: from.p, rad: from.rad }, { ar: img.naturalWidth / img.naturalHeight, ms: 820 }).end, new Promise((r) => setTimeout(r, 1200))]);
    }
    history.back();
  });

  /* ---------- photos, full screen ---------- */
  const thumbs = [img, ...$$('.sh img')], list = thumbs.map((t) => ({ t, alt: t.alt, src: G.big(t.getAttribute('src')) })); let V = null, i = 0;
  const icon = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const build = () => {
    const d = document.createElement('dialog'); d.className = 'pv'; d.dataset.lenisPrevent = ''; d.setAttribute('aria-label', 'Photos of this home');
    d.innerHTML = `<div class="pv-s"></div><div class="pv-b"><p aria-live="polite"></p><div class="pv-t">${list.map((p, k) => `<button type="button" data-k="${k}" aria-label="Photo ${k + 1}: ${p.alt}"><img src="${p.t.currentSrc || p.t.src}" alt=""></button>`).join('')}</div><div class="pv-g"><button type="button" data-by="-1" aria-label="Previous photo">${icon('M20 12H5M10.500 5.500L4 12l6.500 6.500')}</button><button type="button" data-by="1" aria-label="Next photo">${icon('M4 12h15M13.500 5.500L20 12l-6.500 6.500')}</button><button type="button" data-x aria-label="Close photos">${icon('M6 6l12 12M18 6L6 18')}</button></div></div>`;
    document.body.append(d); V = { d, s: $('.pv-s', d), im: null };
    d.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return e.target === V.im || e.target === V.s ? shut() : 0; if ('x' in b.dataset) shut(); else if (b.dataset.k) show(+b.dataset.k); else show(i + +b.dataset.by); });
    d.addEventListener('cancel', (e) => { e.preventDefault(); shut(); });
    d.addEventListener('keydown', (e) => { const by = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (by) { e.preventDefault(); show(i + by, true); } });
    let x0 = null; V.s.addEventListener('pointerdown', (e) => { x0 = e.clientX; }); V.s.addEventListener('pointerup', (e) => { const dx = e.clientX - x0; if (x0 !== null && Math.abs(dx) > 46) { V.swiped = true; show(i + (dx < 0 ? 1 : -1)); setTimeout(() => { V.swiped = false; }, 60); } x0 = null; });
  };
  const frame = (k) => { const m = new Image(); m.alt = list[k].alt; m.src = list[k].src; m.draggable = false; return m; };
  const show = (k, keys) => {
    const by = k > i ? 1 : -1, was = V.im; i = (k + list.length) % list.length; const m = V.im = frame(i); V.s.append(m);
    $('p', V.d).innerHTML = `${list[i].alt}<small>${i + 1} of ${list.length}</small>`; $$('.pv-t button', V.d).forEach((b, q) => b.toggleAttribute('aria-current', q === i));
    if (!was) return m; if (!mv) return was.remove();
    if (keys === true) { m.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 140 }).finished.then(() => was.remove()); return; }      // arrow keys are for flicking through: no travel, no wait
    was.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: `translateX(${-36 * by}px)` }], { duration: 200, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'both' }).finished.then(() => was.remove());
    m.animate([{ opacity: 0, transform: `translateX(${48 * by}px)` }, { opacity: 1, transform: 'none' }], { duration: 440, delay: 40, easing: 'cubic-bezier(.22,.8,.2,1)', fill: 'backwards' });
  };
  // from its place on the page to its place in the viewer, and home again
  const path = (m, k) => { const t = thumbs[k], el = t === img ? pic : t.closest('.sh'), b = G.box(m), ar = b.w / b.h, r = t === img && F ? { ...F.r, y: F.r.y + G.box(hold).y } : G.box(el), p = t === img ? (F ? F.p : P0) : G.at(t.style.objectPosition); return r.y > innerHeight || r.y + r.h < 0 ? null : [G.pose(b, r, ar, p, 22), { transform: 'none', clipPath: 'inset(0px 0px 0px 0px round 16px)' }]; };
  const open = async (k) => {
    if (!V) build(); V.s.textContent = ''; V.im = null; i = k; const m = show(k); await Promise.race([m.decode().catch(() => {}), new Promise((r) => setTimeout(r, 400))]); V.d.showModal(); lenis?.stop(); $('[data-by="1"]', V.d).focus({ preventScroll: true });
    const w = mv && path(m, k); if (w) m.animate(w, { duration: 560, easing: 'cubic-bezier(.22,.8,.2,1)' });
  };
  const shut = () => {
    if (V.swiped || V.d.classList.contains('bye')) return; const done = () => { V.d.classList.remove('bye'); V.d.close(); lenis?.start(); }; if (!mv) return done();
    const w = path(V.im, i); V.d.classList.add('bye'); if (w) V.im.animate(w.reverse(), { duration: 380, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' }); setTimeout(done, 390);
  };
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-view]'); if (b) open(+b.dataset.view); }); pic.addEventListener('click', () => open(0));

  /* ---------- share ---------- */
  $('[data-share]').addEventListener('click', async () => {
    const toast = $('.toast'), say = (t) => { toast.textContent = t; toast.classList.add('on'); setTimeout(() => toast.classList.remove('on'), 2200); };
    try { if (navigator.share && !matchMedia('(hover:hover)').matches) return await navigator.share({ title: document.title, url: location.href }); await navigator.clipboard.writeText(location.href); say('Link copied'); } catch (e) { if (e.name !== 'AbortError') say('Copy the link from the address bar'); }
  });

  /* ---------- what it could cost a month ---------- */
  const down = $('#m-down'), price = $('#m-price'), rate = $('#m-rate'), cost = $('#m-cost'), term = $('#m-term'), out = $('.mc output');
  const fig = $('.mc .d-fig'), tags = $$('.d-t', fig); let part = 20, now = 20, house = null;
  const count = () => {                                // the figures ride with the slice and count as it moves
    const f = +now.toFixed(1), p = num(price.value), put = (t, pc, v) => { $('b', t).textContent = pc + '%'; $('i', t).textContent = usd(v); };
    put(tags[0], +(100 - f).toFixed(1), p * (100 - now) / 100); put(tags[1], f, p * now / 100); tags[0].classList.toggle('off', now > 99.5); tags[1].classList.toggle('off', now < .5);
  };
  if (location.hash !== '#sold') {
    HL.inject(document);
    house = window.HOUSE.mount({
      stage: fig, svg: $('svg', fig), read: document.createElement('span'), whole: true,
      on: (v, at) => { now = Math.abs(v - part) < .05 ? part : v; tags.forEach((t, i) => { t.style.left = at[i][0] / 4 + '%'; t.style.top = at[i][1] / 3.2 + '%'; }); count(); },
      onPick: (k) => { fig.dataset.on = k; }
    }, 20);
  }
  const work = () => { const d = clamp(num(down.value), 0, 100); if (d !== part) { part = d; house?.set(d); } count(); const loan = num(price.value) * (1 - d / 100), r = clamp(num(rate.value), 0, 25) / 1200, m = +term.value * 12; out.textContent = usd((r ? loan * r / (1 - (1 + r) ** -m) : loan / m) + num(cost.value)); $('.mc-i').hidden = d >= 20; };
  const keep = (t, tidy, step) => {
    let was = t.value; t.addEventListener('focus', () => { was = t.value; requestAnimationFrame(() => t.select()); });
    t.addEventListener('blur', () => { t.value = /\d/.test(t.value) ? tidy(num(t.value)) : was; work(); });
    t.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); t.blur(); } const by = { ArrowUp: 1, ArrowDown: -1 }[e.key]; if (!by) return; e.preventDefault(); t.value = tidy(Math.max(0, num(t.value) + by * step)); work(); });
  };
  const money = (t) => t.addEventListener('input', () => { const n = t.value.slice(0, t.selectionStart).replace(/\D/g, '').length, d = t.value.split('.')[0].replace(/\D/g, '').slice(0, 8); t.value = d ? usd(+d) : '$'; let q = 1; for (let k = 0; k < n && q < t.value.length; q++) if (/\d/.test(t.value[q])) k++; t.setSelectionRange(q, q); });
  money(price); money(cost); keep(price, usd, 5000); keep(cost, usd, 10); keep(down, (v) => +clamp(v, 0, 100).toFixed(1) + '%', 1); keep(rate, (v) => +clamp(v, 0, 25).toFixed(3) + '%', .125);
  $('.mc form').addEventListener('input', work); $('.mc form').addEventListener('submit', (e) => e.preventDefault());

  /* ---------- my price range, opened right under its button ---------- */
  const pr = $('.pr'), prB = $('.u', pr), prC = $('.pr-c', pr), [pay, save] = $$('.pr-f', pr).map((f) => ({ t: $('[type=text]', f), r: $('[type=range]', f) })), [low, high] = $$('.pr-b b', pr);
  const range = () => {                                // works back from the payment, with the loan in the sentence above
    const r = clamp(num(rate.value), 0, 25) / 1200, m = +term.value * 12, d = num(save.t.value), loan = (p) => Math.max(0, p - num(cost.value)) * (r ? (1 - (1 + r) ** -m) / r : m), five = (v) => Math.floor(v / 5000) * 5000;
    const top = loan(num(pay.t.value)), hi = five(top + d), lo = five(loan(num(pay.t.value) * .9) + d), p = num(price.value);
    low.textContent = usd(lo); high.textContent = usd(hi); $('.pr-l', pr).textContent = top ? 'Your price range' : `A loan needs a payment above ${usd(num(cost.value))}`;
    $('.pr-s', pr).textContent = `This home at ${usd(p)} is ${p > hi ? 'above it' : p < lo ? 'below it' : 'in it'}.`;
    [pay, save].forEach(({ r }) => r.style.setProperty('--p', (r.value - r.min) / (r.max - r.min) * 100 + '%'));
  };
  [[pay, 50], [save, 1000]].forEach(([f, step]) => { money(f.t); keep(f.t, usd, step); f.r.addEventListener('input', () => { f.t.value = usd(f.r.value); }); ['input', 'blur', 'keydown'].forEach((k) => f.t.addEventListener(k, () => { f.r.value = num(f.t.value); range(); })); });
  $('.mc form').addEventListener('input', range); range();
  const pull = (yes) => {
    if (yes === !prC.hidden && !prC._shut) return; prB.setAttribute('aria-expanded', yes); crowd = yes; prC._shut?.cancel(); prC._shut = null;
    if (yes) {
      prC.hidden = false; const b = prC.getBoundingClientRect(), over = b.bottom + 18 - innerHeight, w = prB.offsetWidth, flow = getComputedStyle(prC).position === 'static';
      if (mv && flow) prC.animate([{ height: '0px', opacity: 0 }, { height: b.height + 'px', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.22,.8,.2,1)' });
      else if (mv) { prC.animate([{ clipPath: `inset(-2px ${b.width - w}px ${b.height - 18}px 0px round 16px)`, transform: 'translateY(-14px)', opacity: 0 }, { opacity: 1, offset: .3 }, { clipPath: 'inset(-40px -40px -70px -40px round 40px)', transform: 'none', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.22,.8,.2,1)' }); [...prC.children].forEach((c, i) => c.animate([{ opacity: 0, transform: 'translateY(-8px)' }, { opacity: 1, transform: 'none' }], { duration: 340, delay: 50 + i * 40, easing: 'cubic-bezier(.22,.8,.2,1)', fill: 'backwards' })); }
      if (over > 0) Ride(lenis, scrollY + Math.min(over, b.top - 170));
      return;
    }
    const done = () => { prC.hidden = true; prC._shut = null; }; if (!mv) return done();
    const flow = getComputedStyle(prC).position === 'static', h = prC.offsetHeight + 'px';
    const a = prC._shut = prC.animate(flow ? [{ height: h, opacity: 1 }, { height: '0px', opacity: 0 }] : [{ transform: 'none', opacity: 1 }, { transform: 'translateY(-8px) scale(.975)', opacity: 0 }], { duration: flow ? 340 : 200, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' }); a.finished.then(() => { done(); a.cancel(); }).catch(() => {});
  };
  prB.addEventListener('click', () => pull(prC.hidden || !!prC._shut));
  pr.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !prC.hidden) { pull(false); prB.focus(); } });
  document.addEventListener('pointerdown', (e) => { if (!prC.hidden && !e.target.closest('.mc,.panel,dialog,.ask,.bar')) pull(false); });

  /* ---------- the map ---------- */
  const map = $('.wh-m'), M = Valley($('.valley', map)), to = map.dataset.box.split(' ').map(Number);
  if (mv) new IntersectionObserver(([e], o) => { if (e.isIntersecting) { M.fit(to, 1400); o.disconnect(); } }, { threshold: .3 }).observe(map); else M.fit(to);

  // links inside the page glide; a home that has already sold says so
  $$('.ask-q a').forEach((a) => a.addEventListener('click', (e) => { if (!lenis) return; e.preventDefault(); Ride(lenis, a.getAttribute('href')); }));
  if (location.hash === '#sold') {
    $$('.op-t p').forEach((p) => { p.textContent = p.textContent.replace('For sale', 'Sold'); }); $('.mc').remove(); $('.ask-q a[href="#month"]').remove();
    const b = $('.ask-g .solid'); b.textContent = 'Find me one like this'; ready();
  }
})();
