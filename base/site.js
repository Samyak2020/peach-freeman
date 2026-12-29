/* Shared by every page: the menu, and a short note for links that aren't designed yet. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const toast = $('.toast'), bar = $('.bar'), menu = $('.menu'); let tt;
  const wide = matchMedia('(min-width:1101px)'), mouse = matchMedia('(hover:hover)'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* The menu's lists: the window shows the page you're pointing at. Its two halves lift one after the other. All the lists share the one window. */
  const win = $('.hw-p'), hows = [...document.querySelectorAll('.how')].map((el) => ({ el, btn: $('button', el), box: $('.drop-in', el), links: [...el.querySelectorAll('.hw-l a')] }));
  let open = null, shown = null, z = 1, built = false, bye = 0, hi = 0, dim = 0;
  const build = () => {
    built = true;
    win.innerHTML = '<div class="half a"></div><div class="half b"></div><p></p>';
    hows.forEach((w) => w.links.forEach((a, i) => {
      a.style.setProperty('--n', i);
      const im = (box) => { const m = new Image(); m.alt = ''; m.decoding = 'sync'; m.src = a.dataset.img; m.style.objectPosition = a.dataset.at; box.append(m); return m; };
      a._im = [im(win.children[0]), im(win.children[1])]; const t = document.createElement('img'); t.className = 'th'; t.alt = ''; t.src = a.dataset.img; t.style.objectPosition = a.dataset.at; a.prepend(t);
    }));
  };
  const look = (a, now) => {
    if (a === shown) return; const map = (l) => !!l && l.dataset.img.includes('/map/'), maps = map(a) && map(shown), first = now || !shown; shown = a; z++; win.classList.toggle('mp', map(a));
    hows.forEach((w) => w.links.forEach((l) => l.classList.toggle('at', l === a))); const say = win.children[2]; say.textContent = a.dataset.say;
    a._im.forEach((m, k) => {
      m.style.visibility = 'visible'; m.style.zIndex = z; if (first || still) return;
      if (maps) return m.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'ease-out' });      // the same map: it stays put and only the lit area changes
      m.animate([{ clipPath: 'inset(100% 0 0 0)', transform: 'translateY(14%) scale(1.06)' }, { clipPath: 'inset(0 0 0 0)', transform: 'none' }], { duration: 620, delay: k * 60, easing: 'cubic-bezier(.22,.8,.2,1)', fill: 'backwards' });
      win.children[k].animate([{ transform: 'none' }, { transform: `translateX(${k ? 5 : -5}px)`, offset: .3 }, { transform: 'none' }], { duration: 680, easing: 'ease-in-out' });
    });
    if (!first && !still) say.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 400, delay: 80, easing: 'cubic-bezier(.22,.8,.2,1)', fill: 'backwards' });
  };
  const here = (w) => w.links.find((a) => a.hasAttribute('aria-current')) || w.links[0];
  const drop = (w) => {                                // w: the list to open, or null to close
    clearTimeout(bye); clearTimeout(hi); if (w === open) return; const was = open; open = w;
    if (w) { if (!built) build(); if (win.parentNode !== w.box) w.box.append(win); look(here(w), !was || !wide.matches); }
    // from one list straight to the other: the panel stays where it is, and only the words and the photo change
    const swap = was && w && wide.matches; hows.forEach((x) => { x.el.classList.toggle('swap', !!swap); x.el.classList.toggle('on', x === w); x.btn.setAttribute('aria-expanded', x === w); });
    if (swap) requestAnimationFrame(() => requestAnimationFrame(() => was.el.classList.remove('swap')));
    clearTimeout(dim); if (w) bar.classList.toggle('lit', wide.matches); else dim = setTimeout(() => bar.classList.remove('lit'), 230);
  };
  const closeMenu = () => { bar.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); drop(null); };
  document.addEventListener('click', (e) => {
    if (!bar.contains(e.target)) closeMenu();
    const a = e.target.closest('[data-soon]'); if (!a) return;
    e.preventDefault();
    toast.textContent = `“${(a.dataset.soon || a.textContent).replace('→', '').trim()}” isn’t in this draft yet`;
    toast.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('on'), 2200);
    closeMenu();
  });
  menu.addEventListener('click', () => { const o = bar.classList.toggle('open'); menu.setAttribute('aria-expanded', o); });
  // a mouse that rests on the word opens it, and it stays open anywhere on the bar or the panel, so crossing another link on the way down doesn't close it
  const over = (el, t, f) => el.addEventListener(t, (e) => { if (e.pointerType === 'mouse' && wide.matches) f(); });
  hows.forEach((w) => {
    w.links.forEach((a) => ['pointerenter', 'focus'].forEach((t) => a.addEventListener(t, () => built && look(a))));
    w.btn.addEventListener('click', (e) => drop(e.detail && wide.matches && mouse.matches ? w : open === w ? null : w));   // a mouse has already opened it by hovering
    over(w.btn, 'pointerenter', () => { hi = setTimeout(() => drop(w), open ? 130 : 70); }); over(w.btn, 'pointerleave', () => clearTimeout(hi));
    w.el.addEventListener('focusout', (e) => { if (wide.matches && open === w && e.relatedTarget && !w.el.contains(e.relatedTarget)) drop(null); });
  });
  bar.addEventListener('focusout', (e) => { if (!wide.matches && bar.classList.contains('open') && e.relatedTarget && !bar.contains(e.relatedTarget)) closeMenu(); });
  over(bar, 'pointerleave', () => { bye = setTimeout(() => drop(null), 220); }); over(bar, 'pointerenter', () => clearTimeout(bye));
  // everything the first opening needs is ready beforehand: the bar's real width and the photos
  const fit = () => bar.style.setProperty('--bw', bar.offsetWidth + 2 + 'px'); fit(); new ResizeObserver(fit).observe(bar);
  const ready = () => { if (built || !wide.matches) return; build(); look(here(hows[0]), true); hows.forEach((w) => w.links.forEach((a) => a._im[0].decode().catch(() => {}))); };
  const soon = () => (window.requestIdleCallback || setTimeout)(ready); document.readyState === 'complete' ? soon() : addEventListener('load', soon); wide.addEventListener('change', ready);
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (wide.matches && open) { const w = open; drop(null); w.btn.focus(); }
    else if (bar.classList.contains('open')) { closeMenu(); menu.focus(); }
  });
})();

/* Press a home and its photo grows until it fills the screen. That home's page then opens with the photo already in place. */
window.Grow = (() => {
  const moving = () => !matchMedia('(prefers-reduced-motion: reduce)').matches && location.search !== '?still';
  const at = (s) => (s.match(/-?[\d.]+%/g) || ['50%', '50%']).map((v) => parseFloat(v) / 100), box = (el) => { const r = el.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; };
  const cover = (r, ar, p) => { const w = Math.max(r.w, r.h * ar), h = w / ar; return { x: r.x + (r.w - w) * p[0], y: r.y + (r.h - h) * p[1], w, h }; };
  // an image laid out at b, moved and trimmed so it fills r the way object-fit: cover would
  const pose = (b, r, ar, p, rad) => { const d = cover(r, ar, p), s = d.w / b.w, u = (v) => (Math.max(0, v) / s).toFixed(2) + 'px'; return { transform: `translate(${(d.x - b.x).toFixed(2)}px,${(d.y - b.y).toFixed(2)}px) scale(${s.toFixed(5)})`, clipPath: `inset(${u(r.y - d.y)} ${u(d.x + d.w - r.x - r.w)} ${u(d.y + d.h - r.y - r.h)} ${u(r.x - d.x)} round ${u(rad)})` }; };
  const fly = (src, from, to, o) => {                  // from, to: { r, p, rad }
    const m = new Image(), b = cover(to.r, o.ar, to.p); m.src = src; m.alt = ''; m.className = 'grow'; m.style.cssText = `left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px`; (o.into || document.body).append(m);
    return { m, end: m.animate([pose(b, from.r, o.ar, from.p, from.rad), pose(b, to.r, o.ar, to.p, to.rad)], { duration: o.ms || 850, easing: o.ease || 'cubic-bezier(.6,0,.14,1)', fill: 'both' }).finished };
  };
  const big = (src) => src.replace('-1000.webp', '.webp'), full = () => ({ x: 0, y: 0, w: document.documentElement.clientWidth, h: innerHeight });
  const put = (k, v) => { try { sessionStorage.setItem(k, v); } catch (e) {} };
  const large = (a) => a._big || (a._big = new Image());
  let busy = false;
  document.addEventListener('pointerover', (e) => {    // the page and the large photo are fetched as soon as you point at a home
    const a = e.target.closest?.('a[data-home]'); if (!a || a._ahead) return; a._ahead = 1;
    const l = document.createElement('link'); l.rel = 'prefetch'; l.href = a.href; document.head.append(l); large(a).src = big(a.querySelector('img').getAttribute('src'));
  });
  document.addEventListener('click', async (e) => {
    const a = e.target.closest('a[data-home]'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.button || !moving()) return;
    e.preventDefault(); if (busy) return; busy = true;
    const img = a.querySelector('img'), inn = a.querySelector('.inn'), n = a.getAttribute('href').match(/\d+/)[0], m = large(a), frame = img.closest('.zoom') || img.closest('.ph'), spot = box(frame), rad = parseFloat(getComputedStyle(frame).borderRadius) || 0, p = at(img.style.objectPosition);
    if (!m.src) m.src = big(img.getAttribute('src'));
    await Promise.race([m.decode().catch(() => {}), new Promise((r) => setTimeout(r, 350))]);
    const to = { r: full(), p: at(a.dataset.home), rad: 0 };
    window.lenis?.stop(); const jobs = [fly(m.complete && m.naturalWidth ? m.src : img.currentSrc, { r: spot, p, rad }, to, { ar: img.naturalWidth / img.naturalHeight })];
    if (inn && parseFloat((getComputedStyle(inn).clipPath.match(/inset\(([\d.]+)/) || [0, 100])[1]) < 50) {      // the room was showing: it gives way as the house grows
      const ip = at(inn.style.objectPosition), q = fly(inn.currentSrc || inn.src, { r: spot, p: ip, rad }, { r: full(), p: ip, rad: 0 }, { ar: inn.naturalWidth / inn.naturalHeight });
      q.m.animate([{ opacity: 1 }, { opacity: 1, offset: .1 }, { opacity: 0, offset: .6 }, { opacity: 0 }], { duration: 850, fill: 'both' }); jobs.push(q);
    }
    put('pf-grow', n); put('pf-from', JSON.stringify({ n, r: spot, rad, p, w: innerWidth, h: innerHeight, page: location.pathname.split('/').pop() || 'index.html' }));
    await Promise.race([Promise.all(jobs.map((j) => j.end)), new Promise((r) => setTimeout(r, 1300))]); location.href = a.href;
  });
  addEventListener('pageshow', (e) => { if (!e.persisted) return; busy = false; document.querySelectorAll('.grow').forEach((x) => x.remove()); window.lenis?.start(); });
  return { at, box, cover, pose, fly, big, full, put, moving };
})();
