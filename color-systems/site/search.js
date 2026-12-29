/* Browse: the search bar filters the sample homes and the map follows. Live listings replace the samples once a listing feed is connected. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement, mv = root.classList.contains('mv');
  const lenis = window.lenis = mv && window.Lenis ? new Lenis({ lerp: .085, wheelMultiplier: .95 }) : null;
  if (lenis) { const loop = (t) => { lenis.raf(t); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
  const find = $('.find'), flds = $$('.fld', find), wrap = $('.br'), grid = $('.br-grid'), homes = $$('.home', grid), say = $('.br-say'), status = $('.br-bar p'), lux = $('.br-lux'), none = $('.br-none'), all = $('.br-all'), wipe = $('.br-x'), note = $('.br-note'), toggle = $('.br-map-b');
  const pins = $$('.vh'), ways = $$('.vl-a,.vl-g'), more = $('.br-more-b'), FIRST = 12, S = { area: '', slug: '', lo: 0, hi: 0 };
  const phone = matchMedia('(max-width:820px)');
  const vEl = $('.valley'), V = Valley(vEl, (v) => vEl.classList.toggle('sm', v.s < .64)), tags = $$('.vt', vEl), side = $('.br-map');
  const sharp = (k) => $$('.vi[data-a]', vEl).forEach((p) => { const on = p.dataset.a === k; if (on && !p.src) { p.onload = () => p.classList.add('here'); p.src = p.dataset.src; } p.classList.toggle('on', on); });

  const lay = () => {                                  // one wide photo among pairs, so the page has a rhythm without leaving a gap
    const on = homes.filter((h) => !h.hidden), two = !wrap.classList.contains('wide'), full = !say.hidden;
    homes.forEach((h) => h.classList.remove('w')); if (!two) return; if (full) on[2]?.classList.add('w'); else if (on.length % 2) on[0].classList.add('w');
  };
  const change = (f) => {                              // whatever moves, glides to its new place
    const was = new Map(homes.filter((h) => !h.hidden).map((h) => [h, h.getBoundingClientRect()])); f(); lay(); if (!mv) return;
    homes.forEach((h) => { if (h.hidden) return; const a = was.get(h), b = h.getBoundingClientRect();
      if (!a) return h.animate([{ opacity: 0, transform: 'scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.22,.8,.2,1)' });
      const x = a.left - b.left, y = a.top - b.top; if (x || y || a.width !== b.width) h.animate([{ transformOrigin: '0 0', transform: `translate(${x}px,${y}px) scale(${a.width / b.width})` }, { transformOrigin: '0 0', transform: 'none' }], { duration: 600, easing: 'cubic-bezier(.6,0,.14,1)' }); });
  };
  const point = (a) => { ways.forEach((w) => w.classList.toggle('on', w.dataset.a === (S.slug || a))); tags.forEach((t) => t.classList.toggle('on', t.dataset.n === (S.slug || a))); };      // a shape and its name answer together
  const apply = (keep) => {
    if (keep !== true) S.more = false;                 // a long list starts with twelve; any change of filter starts it again
    const on = (h) => { const d = h.dataset, has = d.has.split(', '); return (!S.slug || d.slug === S.slug) && +d.beds >= S.beds && +d.baths >= S.baths && (!S.type.length || S.type.includes(d.type)) && (S.year !== 'new' || has.includes('New build')) && (S.hoa !== '0' || has.includes('No HOA')) && S.has.every((k) => has.includes(k)); };
    const wait = [(S.lo || S.hi) && 'price', +S.size && 'inside space', +S.year && 'year built', +S.hoa && 'HOA cost'].filter(Boolean), list = wait.join(', ').replace(/, ([^,]*)$/, ' and $1');      // the samples have no real figures for these yet
    change(() => { note.hidden = !list; if (list) note.textContent = `${list[0].toUpperCase() + list.slice(1)} will narrow these once real listings are connected.`; homes.forEach((h) => { h.hidden = !on(h); }); const L = homes.filter((h) => !h.hidden), n = L.length; if (!S.more) L.slice(FIRST).forEach((h) => { h.hidden = true; }); more.hidden = S.more || n <= FIRST; apply.n = n; say.hidden = n < homes.length; none.hidden = n > 0; lux.hidden = !S.has.includes('Luxury'); });
    const n = apply.n;
    status.innerHTML = `<b>${n || 'No'} sample home${n === 1 ? '' : 's'}</b> <span>${S.area ? 'in ' + S.area : 'across the valley'}</span>`;
    $$('.p-go .btn', find).forEach((b) => { b.textContent = n ? `Show ${n} home${n === 1 ? '' : 's'}` : 'No homes match'; });
    wipe.hidden = !(S.slug || wait.length || +S.beds || +S.baths || S.type.length || S.year !== '0' || S.hoa || S.has.length);
    pins.forEach((p) => p.classList.toggle('off', homes[p.dataset.i].hidden || (!S.slug && p.dataset.i >= FIRST))); point(''); side.classList.toggle('at', !!S.slug);
    if (S.slug !== apply.at) { apply.at = S.slug; sharp(S.slug); const w = S.slug && ways.find((k) => k.dataset.a === S.slug).getBBox(), m = w && Math.max(Math.max(w.width, w.height) * .12, 120 - w.width / 2); V.keep(0, 0); V.fit(w ? [w.x - m, w.y - m, w.width + 2 * m, w.height + 2 * m] : null, 1300); all.hidden = !S.slug; }
  }; apply.at = '';

  // the map always ends at the bottom of the screen: shorter at first, full height once the list is moving
  const tall = () => { if (phone.matches) return side.style.removeProperty('--mh'); side.style.setProperty('--mh', innerHeight - 16 - Math.max(92, Math.min(innerHeight * .5, wrap.getBoundingClientRect().top + parseFloat(getComputedStyle(wrap).paddingTop))) + 'px'); };
  tall(); addEventListener('scroll', tall, { passive: true }); addEventListener('resize', tall);

  /* ---------- the search bar ---------- */
  const shut = () => flds.forEach((f) => $('button', f).setAttribute('aria-expanded', 'false')), show = (f, t) => { $('b', f).textContent = t; };
  flds.forEach((f) => $('button', f).addEventListener('click', (e) => { const b = e.currentTarget, on = b.getAttribute('aria-expanded') !== 'true'; shut(); b.setAttribute('aria-expanded', on); }));
  document.addEventListener('click', (e) => { if (!e.target.closest('.fld')) shut(); });
  find.addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; const b = $('[aria-expanded=true]', find); if (b) { shut(); b.focus(); } });
  find.addEventListener('focusout', (e) => { const f = e.target.closest('.fld'); if (f && e.relatedTarget && !f.contains(e.relatedTarget)) $('button', f).setAttribute('aria-expanded', 'false'); });
  find.addEventListener('submit', (e) => { e.preventDefault(); shut(); const y = wrap.getBoundingClientRect().top + scrollY - 84; Ride(lenis, y); });
  const areas = $$('.p-areas button'), slug = (n) => n.toLowerCase().replace(' and ', ' ').replace(/ /g, '-');
  const pick = (name) => { S.area = name; S.slug = name ? slug(name) : ''; areas.forEach((x) => x.setAttribute('aria-pressed', x.dataset.area === name)); show(flds[0], name || 'All areas'); apply(); };
  areas.forEach((b) => b.addEventListener('click', () => { pick(b.dataset.area); shut(); $('button', flds[0]).focus({ preventScroll: true }); }));
  // price: two handles on one line, or type it. "450" means $450,000 and "1.2" means $1.2 million
  const PR = [0, 150, 200, 250, 300, 350, 400, 450, 500, 550, 600, 650, 700, 800, 900, 1000, 1250, 1500, 2000, 3000, 0].map((k) => k * 1000), END = PR.length - 1, rng = $('.rng'), lo = $('#f-min'), hi = $('#f-max'), from$ = $('#f-from'), to$ = $('#f-to');
  const money = (n) => n >= 1e6 ? `$${+(n / 1e6).toFixed(2)}M` : `$${Math.round(n / 1e3)}K`, full = (n) => n ? '$' + n.toLocaleString('en-US') : '';
  const near = (n) => PR.reduce((b, v, i) => i && i < END && Math.abs(v - n) < Math.abs(PR[b] - n) ? i : b, 1);
  const read = (t) => { const m = /([\d.,]+)\s*([km])?/i.exec(t); if (!m) return 0; const n = parseFloat(m[1].replace(/,/g, '')) || 0; return Math.round(n * (m[2] ? (/k/i.test(m[2]) ? 1e3 : 1e6) : n < 20 ? 1e6 : n < 20000 ? 1e3 : 1)); };
  const price = (drag) => {
    const a = S.lo ? near(S.lo) : 0, b = S.hi ? near(S.hi) : END; if (drag !== lo) lo.value = a; if (drag !== hi) hi.value = b; rng.style.setProperty('--a', a / END); rng.style.setProperty('--z', b / END); lo.style.zIndex = a > END / 2 ? 2 : 1;
    from$.value = full(S.lo); to$.value = full(S.hi); lo.setAttribute('aria-valuetext', full(S.lo) || 'No minimum'); hi.setAttribute('aria-valuetext', full(S.hi) || 'No maximum');
    show(flds[1], S.lo && S.hi ? `${money(S.lo)} to ${money(S.hi)}` : S.lo ? 'From ' + money(S.lo) : S.hi ? 'Up to ' + money(S.hi) : 'Any price');
  };
  const slide = (el) => { if (el === lo) { lo.value = Math.min(+lo.value, (S.hi ? near(S.hi) : END) - 1); S.lo = PR[lo.value]; } else { hi.value = Math.max(+hi.value, (S.lo ? near(S.lo) : 0) + 1); S.hi = PR[hi.value]; } price(el); };
  [lo, hi].forEach((el) => { el.addEventListener('input', () => slide(el)); el.addEventListener('change', apply); });
  rng.addEventListener('pointerdown', (e) => { if (e.target !== rng) return; const b = rng.getBoundingClientRect(), i = Math.round(Math.max(0, Math.min(1, (e.clientX - b.left - 14) / (b.width - 28))) * END), el = Math.abs(i - lo.value) < Math.abs(i - hi.value) ? lo : hi; el.value = i; slide(el); apply(); });      // press anywhere on the line and the nearer handle comes to you
  [from$, to$].forEach((el) => { el.addEventListener('focus', () => el.select()); el.addEventListener('change', () => { S[el === from$ ? 'lo' : 'hi'] = read(el.value); if (S.lo && S.hi && S.lo > S.hi) [S.lo, S.hi] = [S.hi, S.lo]; price(); apply(); }); });
  // everything else is a row of choices
  const G = Object.fromEntries($$('.p-pills', find).map((g) => [g.dataset.k, g])), NONE = { beds: '0', baths: '0', type: [], size: '0', year: '0', hoa: '', has: [] };
  const set = (k, v) => { S[k] = v; $$('button', G[k]).forEach((b) => { const x = b.dataset.v; b.setAttribute('aria-pressed', Array.isArray(v) ? (x ? v.includes(x) : !v.length) : x === v); }); };
  const names = () => {
    show(flds[2], [+S.beds && S.beds + '+ beds', +S.baths && S.baths + '+ baths'].filter(Boolean).join(', ') || 'Any'); show(flds[3], S.type.length > 1 ? S.type.length + ' types' : S.type[0] || 'Any');
    const m = [+S.size && $('[aria-pressed=true]', G.size).textContent + ' sq ft', S.year !== '0' && (S.year === 'new' ? 'New build' : `Built ${S.year}+`), S.hoa && (S.hoa === '0' ? 'No HOA' : `HOA up to $${S.hoa}`), ...S.has].filter(Boolean); show(flds[4], m.length > 1 ? m.length + ' filters' : m[0] || 'Any');
  };
  const reset = (...ks) => { ks.forEach((k) => set(k, Array.isArray(NONE[k]) ? [] : NONE[k])); names(); }; reset(...Object.keys(NONE));
  Object.entries(G).forEach(([k, g]) => g.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; const v = b.dataset.v; set(k, 'many' in g.dataset ? (v ? (S[k].includes(v) ? S[k].filter((x) => x !== v) : [...S[k], v]) : []) : v); names(); apply(); }));
  const free = () => { S.lo = S.hi = 0; price(); };
  const OF = { area: () => pick(''), price: free, rooms: () => reset('beds', 'baths'), type: () => reset('type'), more: () => reset('size', 'year', 'hoa', 'has') };
  $$('.p-clr', find).forEach((b) => b.addEventListener('click', () => { OF[b.dataset.of](); apply(); }));
  $$('.br-clear').forEach((b) => b.addEventListener('click', () => { free(); reset(...Object.keys(NONE)); pick(''); }));
  all.addEventListener('click', () => pick(''));

  /* ---------- the map ---------- */
  [...ways, ...tags, $('.vl-v')].forEach((w) => { const k = w.dataset.a || w.dataset.n; w.addEventListener('pointerenter', () => point(k)); w.addEventListener('pointerleave', () => point('')); w.addEventListener('click', () => pick(S.slug === k || k === 'all' ? '' : areas.find((b) => b.dataset.area && slug(b.dataset.area) === k).dataset.area)); });
  const lit = (i) => pins.forEach((p) => p.classList.toggle('on', +p.dataset.i === i));
  homes.forEach((h, i) => { h.addEventListener('pointerenter', () => lit(i)); h.addEventListener('pointerleave', () => lit(-1)); });
  pins.forEach((p) => { const k = homes[p.dataset.i].dataset.slug; p.addEventListener('pointerenter', () => point(k)); p.addEventListener('pointerleave', () => point('')); });
  pins.forEach((p) => p.addEventListener('click', () => {
    const h = homes[p.dataset.i], y = h.getBoundingClientRect().top + scrollY - Math.max(96, (innerHeight - h.offsetHeight) / 2); Ride(lenis, y);
    if (mv) h.animate([{ transform: 'none' }, { transform: 'scale(1.025)' }, { transform: 'none' }], { duration: 700, delay: 500, easing: 'ease-in-out' }); $('a', h).focus({ preventScroll: true });
  }));
  $('button', more).addEventListener('click', () => { const next = homes.filter((h) => !h.hidden).length; S.more = true; apply(true); homes.filter((h) => !h.hidden)[next]?.querySelector('a').focus({ preventScroll: true }); });
  const map = (on) => { change(() => { wrap.classList.toggle('wide', !on); toggle.setAttribute('aria-pressed', on); }); if (on) V.size(); };
  toggle.addEventListener('click', () => map(wrap.classList.contains('wide')));

  if (phone.matches) { wrap.classList.add('wide'); toggle.setAttribute('aria-pressed', 'false'); }
  apply();
  const from = () => { const k = location.hash.slice(1), b = areas.find((x) => x.dataset.area && slug(x.dataset.area) === k); if (b) pick(b.dataset.area); if (k === 'luxury') { set('has', ['Luxury']); names(); apply(); } };
  // coming back from a home: the same filters and the same place in the list
  addEventListener('pagehide', () => { try { sessionStorage.setItem('pf-browse', JSON.stringify({ y: scrollY, S, wide: wrap.classList.contains('wide') })); } catch (e) {} });
  const was = (() => { try { const k = sessionStorage.getItem('pf-back'), t = performance.getEntriesByType('navigation')[0]?.type; sessionStorage.removeItem('pf-back'); return (k || t === 'back_forward') && JSON.parse(sessionStorage.getItem('pf-browse')); } catch (e) {} })();
  addEventListener('hashchange', from);
  if (was?.S) {
    history.scrollRestoration = 'manual'; S.lo = was.S.lo; S.hi = was.S.hi; price(); Object.keys(NONE).forEach((k) => set(k, was.S[k])); names(); if (was.wide !== wrap.classList.contains('wide')) map(!was.wide);
    pick(was.S.area); if (was.S.more) { S.more = true; apply(true); } homes.forEach((x) => x.getAnimations().forEach((a) => a.finish()));
    const back = () => { scrollTo(0, was.y); lenis?.scrollTo(was.y, { immediate: true, force: true }); }; back(); requestAnimationFrame(back); return;
  }
  from(); if (location.hash) requestAnimationFrame(() => { scrollTo(0, 0); lenis?.scrollTo(0, { immediate: true }); });
})();
