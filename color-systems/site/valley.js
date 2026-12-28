/* The valley map: five outlines, the drawn streets under them and any pins. fit() glides to a part of it; pins stay the same size at every zoom.
   data-tilt leans the whole map back; it stands up straight as fit() closes in on one area, unless data-hold keeps the angle. */
window.Valley = (el, moved) => {
  const gs = [...el.querySelectorAll('.vl')], pics = [...el.querySelectorAll('.vi')].map((p) => { const b = p.dataset.b.split(' ').map(Number); p.style.width = b[2] + 'px'; p.style.height = b[3] + 'px'; return { p, b }; }), pins = [...el.querySelectorAll('[data-x]')].map((p) => ({ p, x: +p.dataset.x, y: +p.dataset.y, tag: p.classList.contains('vt') }));
  const mv = document.documentElement.classList.contains('mv'), ALL = [0, 0, 1000, 1318];
  const T0 = +el.dataset.tilt || 0, hold = 'hold' in el.dataset; let B = ALL, T = T0, F = 1500, w = 0, h = 0, pad = [0, 0, 0, 0], raf = 0;
  const tall = (H) => T ? H / Math.cos(T * Math.PI / 180) : H;      // leaning back shortens the map, so more of it fits
  const V = { s: 1, x: 0, y: 0, at: (x, y) => {
    x = x * V.s + V.x; y = y * V.s + V.y; if (!T) return [x, y]; const t = T * Math.PI / 180, X = x - w / 2, Y = y - h / 2, k = F / (F - Y * Math.sin(t)); return [w / 2 + X * k, h / 2 + Y * Math.cos(t) * k];
  } };
  const place = () => {
    const W = w - pad[1] - pad[3], H = h - pad[0] - pad[2]; if (W < 20 || H < 20) return;
    V.s = Math.min(W / B[2], tall(H) / B[3]); V.x = pad[3] + (W - B[2] * V.s) / 2 - B[0] * V.s; V.y = pad[0] + (H - B[3] * V.s) / 2 - B[1] * V.s;
    gs.forEach((g) => { g.setAttribute('transform', `translate(${V.x.toFixed(2)} ${V.y.toFixed(2)}) scale(${V.s.toFixed(4)})`); g.style.setProperty('--w', (1 / V.s).toFixed(4)); });
    pics.forEach(({ p, b }) => { p.style.transform = `translate(${(b[0] * V.s + V.x).toFixed(2)}px,${(b[1] * V.s + V.y).toFixed(2)}px) scale(${V.s.toFixed(4)})`; });
    if (T0) { el.style.setProperty('--t', T.toFixed(2) + 'deg'); el.style.setProperty('--f', F + 'px'); }
    pins.forEach((k) => { k.p.style.transform = `translate3d(${V.at(k.x, k.y).map((v) => v.toFixed(k.tag ? 0 : 1) + 'px').join()},0)`; });
    moved && moved(V);
  };
  const size = () => { const c = getComputedStyle(el); w = el.clientWidth; h = el.clientHeight; F = Math.round(Math.max(w * 1.3, h * 1.3, 1150)); pad = ['Top', 'Right', 'Bottom', 'Left'].map((k) => parseFloat(c['padding' + k])); place(); };
  V.fit = (to, ms = 1500, done) => {
    cancelAnimationFrame(raf); const T1 = T, T2 = to && !hold ? 0 : T0; to = to || ALL; const from = B, t0 = performance.now();
    if (!mv || !ms) { B = to; T = T2; place(); done && done(); return; }
    const end = (b, t) => { T = t; const W = w - pad[1] - pad[3], H = tall(h - pad[0] - pad[2]), k = Math.max(b[2] / W, b[3] / H); return [b[0] + b[2] / 2, b[1] + b[3] / 2, k]; }, a = end(from, T1), b = end(to, T2), W = w - pad[1] - pad[3], H = h - pad[0] - pad[2];
    const step = (t) => {
      const q = Math.min(1, Math.max(0, (t - t0) / ms)), e = q < .5 ? 4 * q ** 3 : 1 - (2 - 2 * q) ** 3 / 2, k = a[2] * (b[2] / a[2]) ** e;
      const c = Math.abs(a[2] - b[2]) < a[2] * .02 ? e : (a[2] - k) / (a[2] - b[2]);      // the center moves with the zoom, so it reads as one glide
      T = T1 + (T2 - T1) * e; const L = tall(H);
      B = [a[0] + (b[0] - a[0]) * c - k * W / 2, a[1] + (b[1] - a[1]) * c - k * L / 2, k * W, k * L]; if (q >= 1) { B = to; T = T2; } place();
      if (q < 1) raf = requestAnimationFrame(step); else done && done();
    };
    raf = requestAnimationFrame(step);
  };
  V.keep = (dx, dy) => {                                // the frame changed shape: hold the drawing where it was on screen
    const c = getComputedStyle(el), X = V.x + dx, Y = V.y + dy; w = el.clientWidth; h = el.clientHeight; pad = ['Top', 'Right', 'Bottom', 'Left'].map((k) => parseFloat(c['padding' + k]));
    const H = h - pad[0] - pad[2], L = tall(H) / V.s;
    B = [(pad[3] - X) / V.s, (pad[0] + H / 2 - Y) / V.s - L / 2, (w - pad[1] - pad[3]) / V.s, L]; place();
  };
  V.size = size; size(); new ResizeObserver(size).observe(el);
  return V;
};
