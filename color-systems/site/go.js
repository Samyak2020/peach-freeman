/* Moving between pages. The next page comes up like a sheet of paper while the last one eases away beneath it;
   Back slides the sheet down again. The menu stays where it is, and Peach's name travels to its place on the next page.
   Photos and titles that already grow into the next page (site.js, areas.js, listing.js) are left alone: those pages just meet. */
/* every ride down or up a page is the same: it gathers speed, then takes its time to arrive, and longer trips get a little longer */
window.Ride = (l, to, o) => {
  if (!l) { const y = typeof to === 'number' ? to : document.querySelector(to).getBoundingClientRect().top + scrollY; return scrollTo(0, y); }
  const far = Math.abs(typeof to === 'number' ? to - scrollY : document.querySelector(to)?.getBoundingClientRect().top || 0);
  l.scrollTo(to, { duration: Math.min(1.7, .65 + far / 5000), easing: (t) => 1 - (1 - t * t * (3 - 2 * t)) ** 1.7, ...o });
};

/* photos further down are fetched and unpacked about two screens before you reach them, so none is unpacked while it slides into view */
addEventListener('DOMContentLoaded', () => {
  if (!window.IntersectionObserver) return;
  const near = new IntersectionObserver((L) => L.forEach((e) => { if (!e.isIntersecting) return; const m = e.target; near.unobserve(m); m.decoding = 'async'; m.loading = 'eager'; m.decode().catch(() => {}); }), { rootMargin: '220% 0px' });
  document.querySelectorAll('main img[loading=lazy]').forEach((m) => near.observe(m));
});

(() => {
  const root = document.documentElement, calm = matchMedia('(prefers-reduced-motion: reduce)').matches || location.search === '?still';
  const keep = (k, v) => { try { if (v) return sessionStorage.setItem(k, v); const was = sessionStorage.getItem(k); sessionStorage.removeItem(k); return was; } catch (e) {} };
  const held = () => document.querySelector('.grow,.leaving'), way = (a) => a && a.from && a.navigationType === 'traverse' && a.entry.index < a.from.index ? 'back' : 'on';
  const hush = (t) => ['ready', 'updateCallbackDone', 'finished'].forEach((k) => t[k]?.catch(() => {}));      // skipped (a hidden tab, a slow page): the page simply changes
  // on the homepage and the About cover her name is either huge or already in the menu. That is settled before the pages move, since nothing named may change while they do
  const two = /\b(live|cover)\b/.test(root.className), name = (small) => { if (two && root.dataset.go !== 'meet') root.dataset.name = small ? 'small' : 'big'; };
  addEventListener('pageswap', (e) => {
    if (!e.viewTransition) return; hush(e.viewTransition); if (calm) return e.viewTransition.skipTransition();
    root.dataset.go = held() ? 'meet' : way(e.activation); keep('pf-go', root.dataset.go + (document.querySelector('.how.on,.bar.open') ? ' open' : '')); name(root.classList.contains('past')); if (root.dataset.name) keep('pf-name', root.dataset.name);
  });
  addEventListener('pagereveal', (e) => {
    const [go, open] = (keep('pf-go') || '').split(' '); delete root.dataset.go; delete root.dataset.name; if (!e.viewTransition) return; hush(e.viewTransition); if (calm) return e.viewTransition.skipTransition();
    root.dataset.go = go || way(window.navigation?.activation); if (root.dataset.go !== 'meet') root.classList.add('turned'); if (open) root.dataset.from = 'menu'; if (two) { const was = keep('pf-name'), again = window.navigation?.activation?.navigationType === 'traverse'; name(again ? was === 'small' : location.hash.length > 1); } const done = () => { delete root.dataset.go; delete root.dataset.from; delete root.dataset.name; };
    e.viewTransition.finished.then(done, done);
  });
  if (calm) return;
  if (window.navigation?.activation?.from) document.head.append(Object.assign(document.createElement('link'), { rel: 'expect', href: '#page-end', blocking: 'render' }));      // arrive drawn, never half built

  // the next page is fetched as soon as you point at its link, so it is there when you press
  const page = (a) => a && !a.target && a.origin === location.origin && /\.html$/.test(a.pathname) && a.pathname !== location.pathname && !('soon' in a.dataset) && a, seen = new Set();
  const ahead = (e) => { const a = page(e.target.closest?.('a[href]')); if (!a || seen.has(a.pathname) || a.dataset.talk || a.dataset.home) return; seen.add(a.pathname); const l = document.createElement('link'); l.rel = 'prefetch'; l.href = a.pathname; document.head.append(l); };
  ['pointerover', 'touchstart', 'focusin'].forEach((t) => document.addEventListener(t, ahead, { passive: true }));

  // browsers that can't carry one page into the next get the same sheet, drawn by hand
  if ('PageRevealEvent' in window && window.origin !== 'null') return;
  let gone = false; const came = keep('pf-sheet'); if (came) root.classList.add('came');
  addEventListener('pageshow', (e) => { if (e.persisted) { gone = false; document.querySelectorAll('.sheet').forEach((x) => x.remove()); } });
  addEventListener('click', (e) => {
    const a = page(e.target.closest?.('a[href]')); if (!a || e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey || e.button || held() || !root.animate) return;
    e.preventDefault(); if (gone) return; gone = true; keep('pf-sheet', '1');
    const s = document.createElement('div'); s.className = 'sheet'; document.body.append(s);
    const go = () => { location.href = a.href; }; s.animate([{ transform: 'translateY(100%)', borderRadius: '44px 44px 0 0' }, { transform: 'none', borderRadius: '0px' }], { duration: 620, easing: 'cubic-bezier(.6,0,.14,1)', fill: 'both' }).finished.then(go, go);
  });
})();
