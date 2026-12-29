/* Two window panes. Each .slot in the HTML marks where a pane should sit, and between slots the panes glide from one to the next.
   They do it twice: the opening film becomes Peach's window, and the house in Home and Loan parts into the Two Doors.
   Everywhere else photos scroll with the page. The map section is still: it arrives like any other part of the page and holds while the places change. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement, live = root.classList.contains('live');
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const mix = (a, b, t) => a + (b - a) * t;
  const smooth = (v, a = 0, b = 1) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };

  /* ---------- small things that work in both versions ---------- */
  const areas = $$('.areas a'), map = $('.map'), marks = $$('[data-a]', map);
  const showArea = (i) => { areas.forEach((a, k) => a.classList.toggle('on', k === i)); marks.forEach((m) => m.classList.toggle('on', +m.dataset.a === i)); $$('.dot.open').forEach((d) => d.classList.remove('open')); };
  showArea(0);
  /* every outline is drawn as large as the screen allows without its line touching the words */
  const shapes = $$('g', map).map((g) => {
    const p = $('path', g), L = p.getTotalLength(), P = Array.from({ length: 140 }, (_, k) => { const q = p.getPointAtLength(L * k / 140); return [q.x, q.y]; });
    const X = P.map((q) => q[0]), Y = P.map((q) => q[1]), x = Math.min(...X), y = Math.min(...Y);
    return { g, dots: $$('.pins[data-a="' + g.dataset.a + '"] .dot', map).map((d) => ({ d, x: parseFloat(d.style.left) / 100, y: parseFloat(d.style.top) / 100 })), P, x, y, w: Math.max(...X) - x, h: Math.max(...Y) - y };
  });
  const fitMap = () => {
    const B = map.getBoundingClientRect(), W = B.width, H = B.height, phone = innerWidth <= 820, up = B.top - map.parentElement.getBoundingClientRect().top;
    if (!W || !H) return;
    const lines = (el) => { const r = document.createRange(); r.selectNodeContents(el); return [...r.getClientRects()]; };
    const gap = 26, rects = phone ? [] : [...$$('.x-head > *').flatMap(lines), ...areas.map((a) => a.getBoundingClientRect())]
      .map((r) => [r.left - B.left - gap, r.top - B.top - gap, r.right - B.left + gap, r.bottom - B.top + gap]);
    const m = phone ? 4 : Math.max(28, W * .028), top = phone ? 4 : 104, foot = phone ? 4 : 32;
    const cx = W * (phone ? .5 : .53), cy = H * (phone ? .5 : .54), step = Math.max(12, W / 70);
    const clear = (S, s, tx, ty) => {
      const x0 = tx + S.x * s, y0 = ty + S.y * s, x1 = x0 + S.w * s, y1 = y0 + S.h * s;
      return rects.every((r) => {
        if (r[0] > x1 || r[2] < x0 || r[1] > y1 || r[3] < y0) return true;
        const mx = ((r[0] + r[2]) / 2 - tx) / s, my = ((r[1] + r[3]) / 2 - ty) / s; let inside = false;
        for (let i = 0, j = S.P.length - 1; i < S.P.length; j = i++) {
          const [ax, ay] = S.P[i], [bx, by] = S.P[j], px = tx + ax * s, py = ty + ay * s;
          if (px > r[0] && px < r[2] && py > r[1] && py < r[3]) return false;
          if (ay > my !== by > my && mx < (bx - ax) * (my - ay) / (by - ay) + ax) inside = !inside;
        }
        return !inside;
      });
    };
    shapes.forEach((S) => {
      const sMax = Math.min((W - 2 * m) * (phone ? 1 : .6) / S.w, (H - top - foot) / S.h); let best = null;
      for (let f = 1; f > .3 && (!best || f > best.v); f -= .03) {
        const s = sMax * f, w = S.w * s, h = S.h * s, nx = Math.ceil(W / step), ny = Math.ceil(H / step);
        for (let i = -nx; i <= nx; i++) for (let j = -ny; j <= ny; j++) {
          const x = cx - w / 2 + i * step, y = cy - h / 2 + j * step;
          if (x < m || y < top || x + w > W - m || y + h > H - foot) continue;
          const v = f - .5 * Math.hypot(i, j) * step / W; if (best && v <= best.v) continue;
          const tx = x - S.x * s, ty = y - S.y * s; if (clear(S, s, tx, ty)) best = { v, s, tx, ty };
        }
      }
      if (!best) { const s = sMax * .4; best = { s, tx: cx - (S.x + S.w / 2) * s, ty: cy - (S.y + S.h / 2) * s }; }
      const { s, tx, ty } = best, size = 440 * s;
      S.g.setAttribute('transform', 'translate(' + tx.toFixed(1) + ' ' + ty.toFixed(1) + ') scale(' + s.toFixed(4) + ')'); S.g.style.setProperty('--w', (1 / s).toFixed(4));
      S.dots.forEach(({ d, x: px, y: py }) => {
        const x = tx + px * size, y = ty + up + py * size; d.style.left = x + 'px'; d.style.top = y - up + 'px';
        d.classList.toggle('tl', x < 120); d.classList.toggle('tr', x > W - 120); d.classList.toggle('dn', y < 225);      // labels open toward the middle of the screen
      });
    });
  };
  document.addEventListener('click', (e) => { const d = e.target.closest('.dot'); $$('.dot.open').forEach((o) => o !== d && o.classList.remove('open')); if (d) d.classList.toggle('open'); });
  $$('.q button').forEach((b) => b.addEventListener('click', () => { const me = b.closest('.q'); $$('.q').forEach((o) => { const on = o === me && !o.classList.contains('open'); o.classList.toggle('open', on); $('button', o).setAttribute('aria-expanded', on); }); }));
  if (!live) {
    const set = () => root.classList.toggle('past', scrollY > innerHeight * .8);
    addEventListener('scroll', set, { passive: true }); set();
    fitMap(); addEventListener('resize', fitMap); document.fonts?.ready.then(fitMap);
    map.classList.add('go'); areas.forEach((a, i) => ['pointerenter', 'focus'].forEach((t) => a.addEventListener(t, () => showArea(i)))); return;
  }

  /* ---------- words that light up as you read ---------- */
  const says = $$('.say').map((el) => {
    const words = el.textContent.trim().split(/\s+/);
    el.textContent = '';
    const w = words.map((t, i) => { const s = document.createElement('i'); s.textContent = t; el.append(s, i < words.length - 1 ? ' ' : ''); return s; });
    return { el, w, last: -1 };
  });

  /* ---------- panes ---------- */
  const k0 = (p) => p.k === 'a';
  const stage = $('.stage');
  const make = (cls, parent) => { const d = document.createElement('div'); d.className = cls; parent.append(d); return d; };
  const slots = $$('.slot').map((el) => {
    const d = el.dataset, sticky = getComputedStyle(el).position === 'sticky';
    return { el, run: +d.run, joined: d.p === 'ab', p: d.p, full: el.classList.contains('full'), sticky, glue: 'glue' in d, clips: (d.clips || '').split(' ').filter(Boolean).map((c) => matchMedia('(max-width:820px)').matches ? c.replace('.mp4', '-m.mp4') : c),      // phones get lighter copies
     
      fx: +(d.fx || .5), fy: +(d.fy || .5), z: +(d.z || 0), leaf: d.leaf && d.leaf.split(' ').map(Number), room: d.room,
      imgs: $$('img', el) };
  });
  /* clips play over a still photo, silently, one dissolving into the next, and rest whenever they can't be seen */
  const film = (ly, list) => {
    const V = list.map((src, i) => { const v = document.createElement('video'); v.className = 'clip-v'; v.muted = v.playsInline = v.disablePictureInPicture = true; v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.preload = i ? 'none' : 'auto'; v.loop = list.length === 1; v.src = src; v.tabIndex = -1; ly.append(v); return v; });
    let on = 0, going = false, z = 1;
    const show = (i) => { const v = V[i]; on = i; v.style.zIndex = ++z; v.currentTime = 0; if (v.currentTime > .2) v.load(); if (going) v.play().catch(() => {}); };
    V.forEach((v, i) => {
      const n = (i + 1) % V.length;
      v.addEventListener('playing', () => { if (i !== on) return; v.classList.add('in'); ly.classList.add('lit'); V[n].preload = 'auto'; setTimeout(() => { if (i === on) V.forEach((w) => { if (w !== v) { w.classList.remove('in'); w.pause(); } }); }, 1250); });      // the last one stays until this one is really moving
      if (V.length > 1) { v.addEventListener('timeupdate', () => { if (i === on && v.duration - v.currentTime < 1.3 && V[n].readyState > 2) show(n); }); v.addEventListener('ended', () => { if (i === on) show(n); }); }
    });
    if (V.length > 1) V[1].preload = 'metadata';
    return { held: false, now: () => V[on], run: (yes) => { if (yes === going) return; going = yes; if (yes) V[on].play().catch(() => {}); else V.forEach((v) => v.pause()); } };
  };
  const films = [], sparing = navigator.connection?.saveData;
  /* anything that keeps moving by itself can be stopped */
  const stopper = (f) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'hold'; $('.hero .acts').append(b); b.innerHTML = '<svg viewBox="0 0 16 16" aria-hidden="true"><path class="h1" d="M5.5 3.5v9M10.5 3.5v9"/><path class="h2" d="M5.4 3.6v8.8L12.6 8z"/></svg>';
    const say = () => { b.setAttribute('aria-label', f.held ? 'Play the background video' : 'Pause the background video'); b.classList.toggle('held', f.held); };
    b.addEventListener('click', () => { f.held = !f.held; say(); }); say();
  };
  const runs = [1, 2].map((n) => {
    const mk = (k) => ({ k, el: make('pane', stage), track: slots.filter((s) => s.run === n && s.p.includes(k)), layers: [], r: { x: 0, y: 0, w: 0, h: 0 } });
    const run = { panes: [mk('a'), mk('b')] };
    run.panes.forEach((p) => {
      p.clips = p.track.map(() => { const c = make('clip', p.el); c.sh = make('shade', c); return c; });
      p.track.forEach((s, i) => s.imgs.forEach((img, sub) => {
        const ly = make('ly', p.clips[i]), im = new Image(); im.alt = ''; ly.append(im);
        const L = { el: ly, s, i, sub, op: sub ? 0 : 1, W: 1600, H: 1067, leaf: null };
        L.load = () => { L.load = null; im.sizes = img.sizes; im.srcset = img.srcset; im.src = img.src; if (L.rm) L.rm.src = s.room; };
        im.decoding = 'async'; im.addEventListener('load', () => im.decode().catch(() => {}));      // unpacked before it is needed, so nothing stalls mid-scroll
        const size = () => { if (im.naturalWidth) { L.H = 1600 * im.naturalHeight / im.naturalWidth; if (L.leaf) L.leaf.style.backgroundImage = `url("${im.currentSrc}")`; } ly.style.width = L.W + 'px'; ly.style.height = L.H + 'px'; };
        size(); im.addEventListener('load', size);
        if (s.leaf) {
          const [x, y, w, h] = s.leaf, way = make('way', ly);
          way.style.cssText = `left:${x * 100}%;top:${y * 100}%;width:${w * 100}%;height:${h * 100}%`;
          L.rm = new Image(); L.rm.alt = ''; way.append(L.rm);
          L.leaf = make('leaf', way);
          L.leaf.style.backgroundPosition = `${x / (1 - w) * 100}% ${y / (1 - h) * 100}%`; L.leaf.style.backgroundSize = `${100 / w}% ${100 / h}%`;
          s.turn = 0; s.want = 0;
        }
        if (s.clips.length && !sub && !sparing) {      // the left pane plays; the right one copies its picture for the moment the two part
          if (k0(p)) { L.film = s.film = film(ly, s.clips); films.push([L, p]); if (s.full) { ly.classList.add('deep'); stopper(L.film); } } else if (s.glue) { L.copy = document.createElement('canvas'); L.copy.className = 'clip-v in'; ly.append(L.copy); }
        }
        if (s.glue && k0(p)) s.el.pic = () => ly.getBoundingClientRect();
        p.layers.push(L);
      }));
    });
    return run;
  });

  /* ---------- measuring ---------- */
    const isDark = (c) => c[0] * .3 + c[1] * .59 + c[2] * .11 < 124;
  let vw = 0, vh = 0, lh = 0, docEnd = 0, shotTop = 0, shotH = 1, nameBox = null, grounds = [];
  /* ---------- the sky: a scheme can ask for one long sunset behind the page in place of a color for each section. It is a tall strip with the light at its foot; scrolling lets it sink, so the light goes down and the dark comes from above ---------- */
  const skyStops = () => [["hello",-0.75,"#fff0c0"],["hello",0.1,"#ffe6b0"],["hello",0.75,"#fecd88"],["notable",0.35,"#fbab52"],["notable",1.15,"#f88f22"],["ease",-0.3,"#f5801b"],["both",-0.35,"#ee6b15"],["both",0.1,"#ea6113"],["doors",-0.72,"#dc5510"],["doors",-0.44,"#98390f"],["doors",-0.18,"#44200f"],["doors",0.02,"#1c110a"],["doors",0.12,"#140c07"]], FALL = 1.7, skyEl = document.createElement('canvas'), sky = { on: false, at: -1, tones: [] };      // FALL: how fast the strip sinks. Slower shows more of the sunset on one screen
  skyEl.className = 'sky'; skyEl.hidden = true; skyEl.setAttribute('aria-hidden', 'true'); document.body.prepend(skyEl);
  const lin = (v) => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4, unlin = (v) => 255 * clamp(v <= .0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - .055);
  const toLab = (h) => { const [r, g, b] = [1, 3, 5].map((k) => lin(parseInt(h.slice(k, k + 2), 16))), l = Math.cbrt(.4122214708 * r + .5363325363 * g + .0514459929 * b), m = Math.cbrt(.2119034982 * r + .6806995451 * g + .1073969566 * b), s = Math.cbrt(.0883024619 * r + .2817188376 * g + .6299787005 * b);
    return [.2104542553 * l + .793617785 * m - .0040720468 * s, 1.9779984951 * l - 2.428592205 * m + .4505937099 * s, .0259040371 * l + .7827717662 * m - .808675766 * s]; };
  const fromLab = ([L, a, b]) => { const l = (L + .3963377774 * a + .2158037573 * b) ** 3, m = (L - .1055613458 * a - .0638541728 * b) ** 3, s = (L - .0894841775 * a - 1.291485548 * b) ** 3;
    return [4.0767416621 * l - 3.3077115913 * m + .2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s, -.0041960863 * l - .7034186147 * m + 1.707614701 * s].map(unlin); };
  const setSky = (sy) => {
    const stops = skyStops(); sky.on = !!stops; if (!stops) { skyEl.hidden = true; return; }
    const at = stops.map(([el, off, h]) => [$('main > .' + el).getBoundingClientRect().top + sy + off * vh, toLab(h)]), n = 1200;
    sky.a = at[0][0] - .25 * vh; sky.b = at[at.length - 1][0] + .1 * vh; const both = $('main > .both').getBoundingClientRect().top + sy, doors = $('main > .doors').getBoundingClientRect().top + sy; sky.even = [Math.min(both + .05 * vh, doors - .9 * vh), doors - .66 * vh]; sky.end = $('.explore').getBoundingClientRect().top + sy;
    const pad = .5 * vh / FALL, from = sky.a - pad, span = sky.b - sky.a + 2 * pad; let j = 0;
    let row = Array.from({ length: n }, (_, i) => { const y = from + span * i / (n - 1); while (j < at.length - 2 && y > at[j + 1][0]) j++; const t = clamp((y - at[j][0]) / (at[j + 1][0] - at[j][0])); return at[j][1].map((v, k) => mix(v, at[j + 1][1][k], t)); });
    const R = Math.round(.17 * vh / span * n); for (let pass = 0; pass < 3; pass++) row = row.map((_, i) => [0, 1, 2].map((k) => { let s = 0; for (let d = -R; d <= R; d++) s += row[clamp(i + d, 0, n - 1)][k]; return s / (2 * R + 1); }));      // no corner is left anywhere in it, so the speed of the change never jumps
    sky.tones = row.map(fromLab); sky.from = from; sky.span = span; sky.h = (sky.b - sky.a) * FALL + vh;
    skyEl.width = 1; skyEl.height = n; const c = skyEl.getContext('2d'), im = c.createImageData(1, n); sky.tones.forEach((t, i) => { const o = (n - 1 - i) * 4; t.forEach((v, k) => im.data[o + k] = Math.round(v)); im.data[o + 3] = 255; }); c.putImageData(im, 0, 0);
    skyEl.style.height = sky.h.toFixed(1) + 'px';
  };
  const toneAt = (y) => sky.tones[Math.round(clamp((y - sky.from) / sky.span) * (sky.tones.length - 1))];
  const n1 = $('#n1'), n2 = $('#n2'), brand = $('.brand'), names = $('.names'), onPhoto = names.cloneNode(true);
  onPhoto.classList.add('on'); $$('span', onPhoto).forEach((el) => el.removeAttribute('id')); names.after(onPhoto);      // while the photo opens, the letters over it are white and the ones still on the page stay in its text color
  const measure = () => {
    vw = root.clientWidth; vh = innerHeight; const sy = scrollY;
    docEnd = root.scrollHeight - vh;
    // on a phone the two doors land near the top, so the words under them are on the screen too
    const doorsAt = vw <= 820 ? Math.min(92, xText.offsetHeight - dIn.offsetHeight - 84) : null;
    slots.forEach((s) => {
      const box = s.el.getBoundingClientRect(); s.w = box.width; s.h = box.height; s.x = box.left;
      if (s.sticky) { const pb = s.el.parentElement.getBoundingClientRect(); s.top = pb.top + sy; s.hold = parseFloat(getComputedStyle(s.el).top) || 0; const pt = parseFloat(getComputedStyle(s.el.parentElement).paddingTop) || 0; s.top = pb.top + sy + pt; s.travel = pb.height - pt - box.height; }
      else { s.top = box.top + sy; s.travel = s.hold = 0; }
      const mid = s.full ? 0 : s.leaf && doorsAt !== null ? doorsAt : s.glue ? s.top - (s.el.parentElement.getBoundingClientRect().top + sy) : s.hold ? s.hold : (vh - s.h) / 2 + Math.min(34, vh * .045);      // centred in the space below the menu
      s.in = s.top - mid; s.out = s.in + s.travel;
    });
    measureN();
    { const b = xPh.parentElement.getBoundingClientRect(); X.in = b.top + sy; X.travel = b.height - xPh.offsetHeight; }
    runs.forEach((run) => run.panes.forEach((p) => { p.hop = p.track.slice(1).map((b, i) => {
      const a = p.track[i], gap = b.in - a.out;
      const t1 = b.in - (b.full || (i === 0 && a.top === 0) ? 0 : .06 * vh), t0 = Math.min(a.out + Math.max((a.top === 0 ? .3 : .04) * vh, gap - 1.12 * vh), t1 - .3 * vh);   // the hero waits until her name has reached the header
      return [t0, t1];
    }); }));
    says.forEach((q) => { const b = q.el.getBoundingClientRect(); q.top = b.top + sy; q.h = b.height; });
    fitMap();
    shotH = shot.offsetHeight; shotTop = shot.getBoundingClientRect().top + sy;
    grounds = $$('[data-ground]').map((el) => { const h = el.dataset.ground, c = [1, 3, 5].map((k) => parseInt(h.slice(k, k + 2), 16)); return { y: el.getBoundingClientRect().top + sy, cover: el === N, c, dark: isDark(c) }; });
    setSky(sy);
    // her name: three places it can be
    const heroTop = $('.hero').getBoundingClientRect().top;
    const at = (id) => { const b = $(id).getBoundingClientRect(); return b; };
    const fs = parseFloat(getComputedStyle(n1).fontSize), hb1 = at('#h1n'), hb2 = at('#h2n'), lb1 = at('#l1'), lb2 = at('#l2');
    const lf = parseFloat(getComputedStyle($('#l1')).fontSize) / fs;
    const cs = vw < 820 ? .52 : .46, w1 = n1.offsetWidth * cs, w2 = n2.offsetWidth * cs, g = fs * cs * .3, x0 = (vw - w1 - w2 - g) / 2, y0 = vh / 2 - fs * .4 * cs;
    const pad = (id) => parseFloat(getComputedStyle($(id)).paddingTop);
    nameBox = [
      { c: [x0, y0, cs], h: [hb1.left, hb1.top - heroTop + pad('#h1n'), 1], l: [lb1.left, lb1.top + pad('#l1'), lf] },
      { c: [x0 + w1 + g, y0, cs], h: [hb2.left, hb2.top - heroTop + pad('#h2n'), 1], l: [lb2.left, lb2.top + pad('#l2'), lf] }
    ];
  };

  // Something that lands, or lets go, never changes speed in one step. This is the small lead it takes on either side of that moment (x px away, over h px)
  const catchUp = (x, h) => Math.abs(x) >= h ? 0 : (x + h) ** 2 / (4 * h) - Math.max(x, 0);
  const place = (s, k, sy) => {                      // where slot s puts pane k at this scroll position
    const at0 = sy + s.hold - s.top, soft = s.travel ? catchUp(at0, .07 * vh) - catchUp(at0 - s.travel, .07 * vh) : 0;      // where it starts and stops being held, it eases
    let y = s.top + clamp(at0, 0, s.travel) + soft - sy;
    if (!s.joined) return { x: s.x, y, w: s.w, h: s.h, full: 0 };
    const half = Math.round(s.w / 2);
    let x = k === 'a' ? s.x : s.x + half, w = k === 'a' ? half + 3 : s.w - half, dy = 0;
    if (!s.full && !s.glue) {                        // joined photos arrive as two halves and close up
      const apart = 1 - smooth(sy, s.in - .95 * vh, s.in - .12 * vh), gap = apart * vw * .02;
      dy = apart * vh * (k === 'a' ? .26 : -.05); w -= gap; if (k === 'b') x += gap;
    }
    return { x, y: y + dy, w, h: s.h, full: s.full ? 1 : 0 };
  };

  /* ---------- opening ---------- */
  let q = 0, qn = 0, t0 = 0;                         // qn parts the two names, then q opens the photo into the space between them
  const HOLD = 600, OPEN = 2100, ease = (e) => e < .5 ? 4 * e ** 3 : 1 - (-2 * e + 2) ** 3 / 2;
  const finish = () => { q = qn = 1; root.classList.remove('intro'); setTimeout(() => root.classList.add('settled'), 900); };      // once shown, the words answer the scroll at once
  if (scrollY > 40 || !root.classList.contains('intro')) finish();
  ['wheel', 'touchmove', 'keydown'].forEach((e) => addEventListener(e, () => { if (q < 1) finish(); }, { passive: true }));

  /* ---------- drawing ---------- */
  let area = 0, hoverArea = -1, zTop = 1, tDoors = 0;
  const setArea = (i) => {
    if (i === area) return; area = i;
    showArea(i); flip(areas[i]);
    if (X.imgs[i].op < 1) X.imgs[i].style.zIndex = X.imgs[i].z = ++zTop;      // a new place fades in on top; one that is still there underneath is uncovered
  };
  // each letter turns over like a tile
  areas.forEach((a) => { const t = a.textContent; a.setAttribute('aria-label', t); a.textContent = ''; [...t].forEach((c) => { const s = document.createElement('span'); s.className = 'fl'; s.dataset.c = s.textContent = c; s.setAttribute('aria-hidden', 'true'); a.append(s); }); });
  const flip = (a) => { if (a._f && performance.now() - a._f < 600) return; a._f = performance.now(); [...a.children].forEach((s, i) => s.animate([{ transform: 'rotateX(0deg)' }, { transform: 'rotateX(90deg)' }], { duration: 520, delay: i * 16, easing: 'cubic-bezier(.6,0,.14,1)' })); };
  let hoverAt = 0; const pick = (i) => { hoverArea = i; hoverAt = scrollY; flip(areas[i]); };      // a chosen place stays until the page moves on, so its pins can be reached
  areas.forEach((a, i) => { a.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') pick(i); }); a.addEventListener('focus', () => pick(i)); });
  const doorSlots = slots.filter((s) => s.leaf);
  doorSlots.forEach((s, i) => [s.el, $(`[data-door="${i}"]`)].forEach((el) => {
    const on = () => s.want = 1, off = () => s.want = 0;
    el.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') on(); }); el.addEventListener('pointerleave', off); el.addEventListener('focus', on); el.addEventListener('blur', off);
  }));
  const touch = matchMedia('(hover: none)').matches;
  const doorsText = $('.d-text'), xText = $('.x-text'), hello = $('.hello'), helloS = slots.find((s) => s.glue), helloAll = $$('.hl-a,.hl-b,.lead,.h-vid', hello), hearMe = $('.h-pl', hello), hiThere = $('.hl-a', hello), dIn = $('.d-in'), xPh = $('.x-ph'), X = { in: 0, travel: 1, imgs: $$('.x-im img').map((im, i) => Object.assign(im, { op: i ? 0 : 1, z: 0 })) }, shot = $('.shot'), shotPh = $('.s-ph'), shotImg = $('.s-ph img'), card = $('.card'), heroText = $('.hero-text');
  helloS.el.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') helloS.want = 1; }); helloS.el.addEventListener('pointerleave', () => { helloS.want = 0; });
  const fade = (el, v) => { v = Math.round(v * 100) / 100; if (el._v !== v) { el._v = v; el.style.opacity = v; el.style.pointerEvents = v < .3 ? 'none' : ''; } };
  // keyboard: tabbing into words that are still faded brings the page to them
  const goTo = (y) => Ride(lenis, y);
  [[heroText, slots[0]], [hello, helloS], [doorsText, doorSlots[0]]].forEach(([el, s]) => el.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible') && (el === hello ? helloAll[0] : el)._v < .9) requestAnimationFrame(() => goTo(s.in + 4)); }));
  xText.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible') && scrollY < X.in - 4) requestAnimationFrame(() => goTo(X.in + 4)); });
  map.classList.add('go');

  const drawPanes = (run, ri, sy, now, dt) => {
    run.panes.forEach((p) => {
      let i = 0, t = 0;
      p.hop.forEach(([a, b], k) => { if (sy >= a) { i = k; t = clamp((sy - a) / (b - a)); if (t >= 1) { i = k + 1; t = 0; } } });
      const A = place(p.track[i], p.k, sy), r = p.r, e = smooth(t);
      const leaves = t > 0 && p.track[i].glue;
      if (leaves) A.y = place(p.track[i], p.k, p.hop[i][0]).y;
      if (ri === 0 && i === 0) A.y = 0;              // the opening photo holds still while it parts
      if (t > 0) { const B = place(p.track[i + 1], p.k, sy);
        if (ri === 0 && i === 0) B.y = place(p.track[1], p.k, p.hop[0][1]).y; else if (leaves) B.y = place(p.track[i + 1], p.k, p.hop[i][1]).y;      // it heads for where it will land, not for where the page is now
        for (const k of ['x', 'y', 'w', 'h', 'full']) r[k] = mix(A[k], B[k], e); } else Object.assign(r, A);
      if (ri === 0) { const h = .1 * vh; r.y -= catchUp(sy - p.hop[0][1], h); }      // the window is picked up by the page as it lands
      if (ri === 0 && q < 1) {                       // the panes open from the middle of the screen
        const o = q, s = p.k === 'a' ? -1 : 1, w = r.w * o, h = mix(vh * .3, r.h, o);
        r.x = s < 0 ? vw / 2 - w : vw / 2; r.w = w + (s < 0 ? 1 : 0); r.y = (r.h - h) / 2; r.h = o ? h : 0;      // nothing shows, not even a line, until it starts to open
      }
      p.i = i; p.t = t; if (ri === 1 && p.k === 'a') tDoors = clamp((sy - p.hop[0][0]) / (p.hop[0][1] - p.hop[0][0]));
    });
    const [a, b] = run.panes, gapX = b.r.x - (a.r.x + a.r.w), gapY = Math.abs(a.r.y - b.r.y), open = clamp(Math.max(gapX, gapY) / 24);
    const U = { x: Math.min(a.r.x, b.r.x), y: Math.min(a.r.y, b.r.y) }; U.w = Math.max(a.r.x + a.r.w, b.r.x + b.r.w) - U.x; U.h = Math.max(a.r.y + a.r.h, b.r.y + b.r.h) - U.y;
    const one = open === 0 && a.t === b.t && a.track[a.i] === b.track[b.i] && (a.t === 0 || !!a.track[a.i + 1].glue);                      // joined: draw a single photo, so there is no seam
    if (one) { a.r.x = U.x; a.r.w = U.w; }
    if (ri === 0 && a.i + a.t > 0 && a.i < 2) { const g = helloS.top - sy + helloS.h, held = a.i === 1 && a.t > 0 || !one, dx = held ? 0 : U.x - helloS.x, dy = held ? .025 * vh : U.y + U.h - g; hearMe.style.transform = `translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px)`; hiThere.style.transform = vw > 820 ? '' : `translateY(${(held ? dy : U.y - g + helloS.h).toFixed(1)}px)`; }      // her button rides on the photo from the start, and on a phone so do the words above it
    run.panes.forEach((p) => {
      const r = p.r, seen = !(one && p === b) && r.y < vh + 40 && r.y + r.h > -40 && r.w > .5;
      p.el.style.visibility = seen ? 'visible' : 'hidden'; if (!seen) return;
      const R = 14 * (1 - r.full), I = R * open, E = R * clamp((vw - r.x - r.w) / 24), c = one ? R + 'px' : p.k === 'a' ? `${R}px ${I}px ${I}px ${R}px` : `${I}px ${E}px ${E}px ${I}px`;
      p.el.style.width = r.w + 'px'; p.el.style.height = r.h + 'px'; p.el.style.borderRadius = c;
      p.el.style.transform = `translate3d(${r.x}px,${r.y}px,0)`;
      const nxt = p.t > 0 && p.track[p.i + 1], swap = smooth(p.t, .1, .86), over = !!nxt;                               // the next photo rises inside the pane, never a dissolve
      p.clips.forEach((c, i) => {
        const on = (i === p.i && !(over && swap > .999)) || (i === p.i + 1 && p.t > 0); if (c.on !== on) { c.on = on; c.style.visibility = on ? 'inherit' : 'hidden'; }
        if (on) { c.style.clipPath = i > p.i && swap < 1 ? `inset(${(1 - swap) * 100}% 0 0 0)` : over && i === p.i && swap > 0 ? `inset(0 0 calc(${swap * 100}% - 1px) 0)` : 'none'; c.sh.style.opacity = p.track[i].veil || 0; }
      });
      p.layers.forEach((L) => {
        const op = p.clips[L.i].on ? 1 : 0, slide = p.t > 0 ? (L.i > p.i ? (1 - swap) * (L.s.glue ? 1 : .14) : -swap * .1) * r.h : 0;
        if (op <= .002) { if (L.vis !== 0) { L.vis = 0; L.el.style.visibility = 'hidden'; } return; }
        if (L.vis !== 1) { L.vis = 1; L.el.style.visibility = 'inherit'; }
        L.el.style.opacity = op;
        if (L.copy) { const v = L.s.film?.now(); if (v && v.videoWidth && v.classList.contains('in')) { if (L.copy.width !== v.videoWidth) { L.copy.width = v.videoWidth; L.copy.height = v.videoHeight; } L.copy.getContext('2d').drawImage(v, 0, 0); } }
        const s = L.s, f = s.joined ? U : r, live = s.leaf ? 0 : 1;
        const breath = live * (.012 + .012 * Math.sin(now / 2600));      // a slow breath, about 16 seconds
        const k = Math.max(f.w / L.W, f.h / L.H) * (s.glue ? p.i === L.i - 1 ? mix(1.07, s.z, smooth(p.t)) : mix(s.z, 1.02, smooth(p.t)) : s.z || 1.07) * (1 + breath) * (s.near ? 1 + s.near * .035 : 1);
        const drift = live * clamp((f.y + f.h / 2 - vh / 2) / vh, -1, 1) * .05;
        let x = clamp(f.w / 2 - s.fx * L.W * k, f.w - L.W * k, 0), y = clamp(f.h / 2 - (s.fy + drift) * L.H * k, f.h - L.H * k, 0);
        L.el.style.transform = `translate3d(${f.x - r.x + x}px,${f.y - r.y + y + slide}px,0) scale(${k})`;
        if (L.leaf) L.leaf.style.transform = `rotateY(${-s.turn}deg)`, L.leaf.style.setProperty('--dim', (s.turn / 160).toFixed(3));
      });
    });
  };

  /* ---------- notable properties: the first home arrives as large as the screen; it settles into the middle, and six more gather round it ---------- */
  const N = $('.notable'), nHead = $('.n-head'), nMid = $('.n-mid'), nZoom = $('.n-mid .zoom'), nCap = $('.n-mid .cap'), nSides = $$('.prop:not(.n-mid)');
  const order = [0, 3, 1, 4, 2, 5], speed = [1, .7, 1.3, 1.2, .8, 1.1], nb = {};
  const measureN = () => {
    const ph = $('.ph', nMid), st = nMid.parentElement, ys = [nMid, nHead, ...nSides].map((el) => el.offsetTop);
    Object.assign(nb, { top: N.getBoundingClientRect().top + scrollY, h: N.offsetHeight, ys, w: ph.offsetWidth, ph: ph.offsetHeight, mid: nMid.offsetTop + ph.offsetHeight / 2 }); nb.H = vw <= 820 ? 0 : st.offsetHeight;
    nZoom.style.width = nb.H ? vw + 'px' : ''; nZoom.style.height = nb.H ? nb.H + 'px' : '';
  };
  const show = (el, o, t) => { o = o < .004 ? 0 : o; el.style.opacity = o.toFixed(3); el.style.visibility = o ? 'visible' : 'hidden'; if (t !== undefined) el.style.transform = t; };
  const drawN = (sy) => {
    if (sy < nb.top - 1.2 * vh || sy > nb.top + nb.h + vh * .2) return;
    if (vw <= 820) {                                 // phones: no room to scatter, so they rise in one by one
      [nHead, ...nSides].forEach((el, i) => { const o = smooth(sy + vh * .98 - nb.top - nb.ys[i + 1], 0, vh * .22); show(el, o, `translateY(${(1 - o) * 36}px)`); });
      const o = smooth(sy + vh - nb.top - nb.ys[0], vh * .3, vh * .82);      // the first one comes in from edge to edge, then settles between the margins
      show(nMid, 1, ''); nMid.style.pointerEvents = nZoom.style.clipPath = ''; nZoom.style.transform = o < 1 ? `scale(${mix(vw / nb.w, 1, o).toFixed(4)})` : ''; nZoom.style.borderRadius = (12 * o).toFixed(1) + 'px'; show(nCap, smooth(o, .6, 1));
      if (touch) [nMid, ...nSides].forEach((el) => { const b = el.getBoundingClientRect(), y = (b.top + b.height / 2) / vh; el.classList.toggle('inside', y > .14 && y < .46); });      // no hover on a phone: the inside shows as each home passes the upper half
      return;
    }
    const u = (sy - nb.top) / vh, out = clamp((u - 1.54) / .5) ** 2, rest = smooth(u, .1, .76);
    const w = mix(vw, nb.w, rest), h = mix(nb.H, nb.ph, rest), s = Math.max(w / vw, h / nb.H), y = (1 - rest) * (nb.H / 2 - nb.mid);      // it draws in from the edges of the screen to its own shape
    show(nMid, 1, ''); nMid.style.pointerEvents = rest > .92 ? '' : 'none';      // while it fills the screen the pointer is always on it, so it waits before answering
    nZoom.style.transform = `translate(-50%,-50%) translateY(${y.toFixed(1)}px) scale(${s.toFixed(5)})`; nZoom.style.borderRadius = '';
    nZoom.style.clipPath = rest > 0 ? `inset(${((nb.H - h / s) / 2).toFixed(1)}px ${((vw - w / s) / 2).toFixed(1)}px round ${(12 * Math.min(1, rest * 8) / s).toFixed(1)}px)` : '';
    show(nCap, smooth(u, .7, .86));
    nSides.forEach((el, i) => {
      const at = .38 + order[i] * .07, o = smooth(u, at, at + .36), dir = i < 3 ? -1 : 1;
      show(el, o * (1 - smooth(out, .75, 1)), `translate3d(${(dir * out * vw * .42 * speed[i]).toFixed(1)}px,${((1 - o) * vh * .09 + (1.32 - u) * vh * .018 * speed[i]).toFixed(1)}px,0) scale(${mix(.9, 1, o).toFixed(4)})`);
    });
    const t = smooth(u, .98, 1.22); show(nHead, t, `translateY(${((1 - t) * vh * .04).toFixed(1)}px)`);     // the title waits until all six are in
  };
  N.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible') && vw > 820) goTo(nb.top + vh * 1.38); });

  let cur = '', lastT = 0, seenAt = -1, ground = '';
  const draw = (now) => {
    const dt = Math.max(0, Math.min(60, now - lastT || 16)); lastT = now;
    const sy = scrollY; if (q < 1 && sy > vh * .3) finish();
    if (q < 1 && t0) { const e = clamp((now - t0 - HOLD) / OPEN); qn = ease(clamp(e / .74)); q = ease(clamp((e - .32) / .68)); if (e >= 1) finish(); else if (e > .8) root.classList.remove('intro'); }

    // which neighborhood, and how far the doors stand open
    const xp = clamp((sy - X.in) / Math.max(1, X.travel));
    if (hoverArea >= 0 && Math.abs(sy - hoverAt) > vh * .12) hoverArea = -1;
    setArea(hoverArea >= 0 ? hoverArea : Math.min(4, Math.floor(xp * 5)));
    doorSlots.forEach((s) => { const near = smooth(1 - Math.max(s.in - sy, sy - s.out, 0) / (vh * .55)); const target = Math.max(near * (touch ? 62 : 24), s.want * 76 * smooth(near, .05, .4)); s.turn += (target - s.turn) * (1 - Math.exp(-dt / 210)); });

    runs.forEach((r, i) => drawPanes(r, i, sy, now, dt)); drawN(sy);
    fade(heroText, root.classList.contains('intro') ? 0 : 1 - smooth(sy, vh * .05, vh * .26));
    // the greeting gathers round the window as it lands, and from there it is an ordinary part of the page
    const hi = smooth(sy, helloS.in - .34 * vh, helloS.in - .03 * vh); helloAll.forEach((el) => fade(el, hi));
    helloS.near = (helloS.near || 0) + ((helloS.want || 0) - (helloS.near || 0)) * (1 - Math.exp(-dt / 180));
    films.forEach(([L, p]) => L.film.run(!L.film.held && p.el.style.visibility === 'visible' && L.vis === 1 && !document.hidden && !root.classList.contains('watching')));
    fade(doorsText, smooth(tDoors, .74, .98));
    // the map section holds still; only its photo changes, with the place
    if (sy > X.in - 1.3 * vh && sy < X.in + X.travel + 1.2 * vh) {
      const d = dt / 900, top = X.imgs[area], over = X.imgs.filter((m) => m !== top && m.z > top.z && m.op > 0);
      if (top.op < 1) top.op = Math.min(1, top.op + d); else if (over.length) over.forEach((m) => m.op = Math.max(0, m.op - d)); else X.imgs.forEach((m) => { if (m !== top) m.op = 0; });
      X.imgs.forEach((m) => { if (m._o !== m.op) { m._o = m.op; m.style.opacity = smooth(m.op).toFixed(3); m.style.visibility = m.op ? 'visible' : 'hidden'; } });
    }
    // the last photo widens as it arrives, then the card settles on it
    const wide = smooth(sy, shotTop - .95 * vh, shotTop - .4 * vh), cardIn = smooth(sy, shotTop - .62 * vh, shotTop - .36 * vh);
    if (sy > shotTop - 1.3 * vh || shotPh._w !== wide) {
      if (shotPh._w !== wide) { shotPh._w = wide; shotPh.style.clipPath = wide < 1 ? `inset(0 ${((1 - wide) * 6).toFixed(2)}% round 14px)` : ''; }
      shotImg.style.transform = `translate3d(0,${(-13.7 * clamp((sy + vh - shotTop) / (vh + shotH))).toFixed(2)}%,0)`;
    }
    fade(card, cardIn); card.style.transform = cardIn < 1 ? `translateY(${((1 - cardIn) * vh * .04).toFixed(1)}px)` : '';
    slots[0].veil = .34 * q * (1 - smooth(sy, vh * .1, vh * .7));
    if (sy !== seenAt) { seenAt = sy; runs.forEach((r) => r.panes.forEach((p) => p.layers.forEach((L) => { if (L.load && sy > L.s.in - 3 * vh) L.load(); }))); }

    says.forEach((s) => {
      const m = s.at, p = m ? clamp((sy - m[0]) / (m[1] - m[0])) : clamp((sy + vh * .95 - s.top) / (s.h * .6 + vh * .2)), k = Math.round(p * 400);
      if (k === s.last) return; s.last = k;
      const head = p * (s.w.length + 6);
      s.w.forEach((w, i) => { w.style.opacity = (.16 + .84 * clamp((head - i) / 6)).toFixed(3); });
    });

    // her name travels from the middle, to the corners, to the header
    const n = smooth(sy, vh * .03, vh * .5);
    const parting = q < 1, spans = parting ? [n1, n2, ...onPhoto.children] : [n1, n2];
    spans.forEach((el, i) => { const b = nameBox[i % 2], v = [0, 1, 2].map((k) => mix(mix(b.c[k], b.h[k], qn), b.l[k], n)); el.style.transform = `translate(${v[0]}px,${v[1]}px) scale(${v[2]})`; });
    if (parting) { const [p, o] = runs[0].panes.map((e) => e.r), x0 = Math.min(p.x, o.x), y0 = Math.min(p.y, o.y), x1 = Math.max(p.x + p.w, o.x + o.w), y1 = Math.max(p.y + p.h, o.y + o.h), c = [[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]].map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join();
      onPhoto.style.clipPath = `polygon(${c})`; names.style.clipPath = `polygon(evenodd,0 0,100% 0,100% 100%,0 100%,0 0,${c})`; }
    if (parting === onPhoto.hidden) { onPhoto.hidden = !parting; if (!parting) names.style.clipPath = ''; }
    const ink = [253,249,241], pale = !grounds[0].dark, base = n > .5 || isDark(ink) === pale ? ink : pale ? [20, 12, 7] : [255, 250, 238];      // on the page itself the name is always the opposite of what it stands on
    const w = parting ? 0 : 1 - smooth(n, .7, .95), col = `rgb(${base.map((c) => Math.round(mix(c, 255, w))).join()})`;
    if (col !== cur) { cur = col; n1.style.color = n2.style.color = col; }
    brand.style.setProperty('--b', smooth(n, .5, .95).toFixed(3));
    root.classList.toggle('past', n > .6);

    // the ground drifts through the day; no section has a background of its own. Light to dark is one clean change, so text never sits on a middle tone
    let g = grounds[0].c; const y = sy + vh * .5;
    for (let i = 1; i < grounds.length; i++) { const turn = grounds[i].dark !== grounds[i - 1].dark, t = turn ? +(y > grounds[i].y + vh * (grounds[i].cover && vw > 820 ? .48 : .14)) : smooth(y, grounds[i].y - vh * .4, grounds[i].y + vh * .6); if (t > 0) g = g.map((c, k) => mix(c, grounds[i].c[k], t)); }
    let night = isDark(g);
    const up = sky.on && sy < sky.end; if (up === skyEl.hidden) skyEl.hidden = !up;
    root.classList.toggle('one-sky', up); if (up) {                                        // the sky takes its time: it follows the page a little behind, and the words turn light only once it is dark behind them
      const to = clamp(sy, sky.a, sky.b); sky.at = sky.at < 0 ? to : sky.at + (to - sky.at) * (1 - Math.exp(-dt / 340));
      const flat = smooth(sky.at, ...sky.even);      // past the statement the gradient evens out into one color, and that color goes down to the dark all together, so Two Doors stands on a single color
      skyEl.style.transform = `translate3d(0,${(FALL * (sky.at - sky.b)).toFixed(2)}px,0)`;
      const t = toneAt(sky.at + (1 - flat) * (vw <= 820 ? .36 : .2) * vh / FALL); night = .2126 * lin(t[0]) + .7152 * lin(t[1]) + .0722 * lin(t[2]) < .185; g = toneAt(sky.at); if (!flat) g = g.map((v) => Math.round(v / 6) * 6); skyEl.style.opacity = (1 - flat).toFixed(3);
    } else sky.at = -1;
    g = g.map(Math.round).join(); if (g !== ground) { ground = g; root.style.backgroundColor = `rgb(${g})`; root.classList.toggle('night', night); }
  };

  /* ---------- go ---------- */
  const lenis = window.lenis = window.Lenis ? new Lenis({ lerp: .085, wheelMultiplier: .95 }) : null;
  $('.brand').addEventListener('click', (e) => { e.preventDefault(); Ride(lenis, 0); });
  const loop = (now) => { lenis && lenis.raf(now); draw(now); requestAnimationFrame(loop); };
  const hero = slots[0].imgs[0];
  Promise.race([Promise.all([document.fonts.ready, document.fonts.load('700 100px Name'), hero.decode().catch(() => {})]), new Promise((r) => setTimeout(r, 2500))]).then(() => { measure(); t0 = performance.now(); });
  measure(); requestAnimationFrame(loop);
  addEventListener('load', () => setTimeout(() => runs.forEach((r) => r.panes.forEach((p) => p.layers.forEach((L) => L.load && L.load()))), 2500));
  let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(measure, 80); }); addEventListener('load', measure);
  new ResizeObserver(() => { clearTimeout(rz); rz = setTimeout(measure, 80); }).observe($('main'));
  window.__peach = { slots, runs, X, nb, measure, start: () => t0, step: (n = 90, t = performance.now()) => { for (let i = 0; i < n; i++) draw(t + i * 16); } };   // for testing
})();
