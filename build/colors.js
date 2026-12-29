// which palette is on: from the link, else the last one chosen in this tab
(() => { const D = /*DATA*/{}, root = document.documentElement, here = document.currentScript.src.replace(/colors\.js.*$/, ''); let c = new URLSearchParams(location.search).get('c'); try { c = c || sessionStorage.getItem('pf-colors'); } catch (e) {} if (!D[c]) c = '/*DEFAULT*/';
  window.PF = D; window.groundOf = (h, el) => { const P = D[root.dataset.colors], room = el && Object.keys(P.r).find((k) => el.classList.contains(k)); return room ? P.r[room] : P.g[h] || h; };
  window.setColors = (v) => { root.dataset.colors = v; window.inkNow = D[v].ink; window.mapDir = here + 'assets/map' + (v === '/*DEFAULT*/' ? '' : '-' + v) + '/'; try { sessionStorage.setItem('pf-colors', v); } catch (e) {} };
  // every map is drawn once for each palette; swap a picture the moment it arrives on the page
  const KEYS = ['src', 'srcset', 'data-src'], one = (m) => { for (const k of KEYS) { const v = m.getAttribute(k); if (v && v.includes('assets/map')) { const w = v.replace(/[^\s,]*assets\/map(-\w+)?\//g, mapDir); if (w !== v) m.setAttribute(k, w); } } };
  window.setMaps = () => document.querySelectorAll('img').forEach(one);
  setColors(c); new MutationObserver((r) => r.forEach((x) => x.addedNodes.forEach((n) => { if (n.nodeType === 1) { if (n.tagName === 'IMG') one(n); else n.querySelectorAll?.('img').forEach(one); } }))).observe(root, { childList: true, subtree: true });
  // some browsers keep no memory between pages opened from a file or a private window: then the link carries the choice
  let kept = false; try { kept = sessionStorage.getItem('pf-colors') === c; } catch (e) {}
  if (!kept) addEventListener('click', (e) => { const a = e.target.closest && e.target.closest('a[href]'); if (a && a.origin === location.origin && /\.html$/.test(a.pathname) && !a.search) a.search = '?c=' + root.dataset.colors; }, true); })();
