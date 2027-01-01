/* Buying a home: a row of homes, then five steps laid out in full.
   Beside them: a price range calculator, a few homes, a house cut to scale, a close look, and a front door that opens. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement, mv = root.classList.contains('mv');
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t;
  const smooth = (v, a = 0, b = 1) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
  const usd = (n) => '$' + Math.round(n).toLocaleString('en-US'), num = (s) => parseFloat(String(s).replace(/[^\d.]/g, '')) || 0;

  /* ---------- the row of homes ---------- */
  const strip = $('.strip'), arrows = $$('.s-go button');
  $$('.home', strip).forEach((h, i) => h.style.setProperty('--n', i));
  const ends = () => { arrows[0].disabled = strip.scrollLeft < 8; arrows[1].disabled = strip.scrollLeft > strip.scrollWidth - strip.clientWidth - 8; };
  const slide = (d) => strip.scrollBy({ left: d * strip.clientWidth * .62, behavior: mv ? 'smooth' : 'auto' });
  arrows.forEach((b) => b.addEventListener('click', () => slide(+b.dataset.by)));
  strip.addEventListener('keydown', (e) => { if (e.target === strip && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { e.preventDefault(); slide(e.key === 'ArrowRight' ? 1 : -1); } });
  strip.addEventListener('scroll', ends, { passive: true }); ends();

  /* ---------- 1. price range: works back from the payment to the price ---------- */
  const calc = $('.calc'), pay = $('#c-pay'), save = $('#c-down'), rate = $('#c-rate'), cost = $('#c-cost'), out = (k, v) => { $(`[data-o=${k}]`).textContent = v; };
  let price = 440000, own = false;      // the home price follows the calculator until someone types their own
  // amounts can be typed: commas appear as you go and the caret keeps its place
  const tidy = (t) => {
    const n = t.value.slice(0, t.selectionStart).replace(/\D/g, '').length, d = t.value.split('.')[0].replace(/\D/g, '').slice(0, t.dataset.money);
    t.value = d ? usd(+d) : '$'; let i = 1; for (let k = 0; k < n && i < t.value.length; i++) if (/\d/.test(t.value[i])) k++;
    t.setSelectionRange(i, i);
  };
  $$('[data-money]').forEach((t) => {
    const r = $('input[type=range]', t.parentNode); let was = t.value, fresh = false;
    t.addEventListener('focus', () => { was = t.value; fresh = true; });
    t.addEventListener('click', () => { if (fresh && t.selectionStart === t.selectionEnd) t.select(); fresh = false; });
    t.addEventListener('input', () => tidy(t));
    t.addEventListener('blur', () => { if (!/\d/.test(t.value)) { t.value = was; t.dispatchEvent(new Event('input', { bubbles: true })); } });
    t.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') t.blur();
      const by = { ArrowUp: 1, ArrowDown: -1 }[e.key]; if (!by) return;
      e.preventDefault(); t.value = usd(Math.max(0, num(t.value) + by * (r ? +r.step : 10))); t.dispatchEvent(new Event('input', { bubbles: true }));
    });
  });
  const bar = (r) => r.style.setProperty('--p', (r.value - r.min) / (r.max - r.min) * 100 + '%');
  const work = () => {
    const r = clamp(num(rate.value), 0, 25) / 1200, n = +calc.elements.term.value * 12, d = num(save.value), extra = num(cost.value);
    const loan = (p) => Math.max(0, p - extra) * (r ? (1 - (1 + r) ** -n) / r : n), five = (v) => Math.floor(v / 5000) * 5000;
    const top = loan(num(pay.value)), high = five(top + d), low = five(loan(num(pay.value) * .9) + d);      // the lower figure keeps a tenth of the payment free
    out('high', usd(high)); out('low', usd(low)); out('loan', usd(Math.max(0, high - d))); out('down', usd(d)); out('pi', usd(Math.max(0, num(pay.value) - extra))); out('cost', usd(extra));
    calc.classList.toggle('none', !top); calc.classList.toggle('long', high >= 1e7);
    $('.c-l').textContent = top ? 'Your price range' : `A loan needs a payment above ${usd(extra)}`; if (top && !own) { price = high; $('#d-price').value = usd(price); } tell();
  };
  $$('.c-f').forEach((f) => {
    const [t, r] = $$('input', f); bar(r);
    r.addEventListener('input', () => { t.value = usd(r.value); bar(r); work(); });
    t.addEventListener('input', () => { r.value = num(t.value); bar(r); work(); });
  });
  rate.addEventListener('blur', () => { rate.value = num(rate.value) + '%'; });
  calc.addEventListener('input', (e) => { if (!e.target.closest('.c-f')) work(); });
  calc.addEventListener('submit', (e) => e.preventDefault());

  /* ---------- 3. the down payment, drawn to scale ---------- */
  // Clark County limits for a one-unit home in 2027 (FHFA and FHA). They change every January.
  const LIMIT = { year: 2027, fha: 556010, conforming: 855400 };
  const why = (part, loan) => {
    if (part === 0) return 'VA loans are for eligible veterans, service members and some surviving spouses. Most borrowers also pay a funding fee.';
    if (part === 3.5) return loan > LIMIT.fha ? `FHA loans in Clark County stop at ${usd(LIMIT.fha)} for ${LIMIT.year}, so this price needs more down or another loan.` : 'FHA loans start here, usually with a credit score of 580 or higher. They add mortgage insurance.';
    if (loan > LIMIT.conforming) return `Loans above ${usd(LIMIT.conforming)} are jumbo loans in Clark County for ${LIMIT.year}. Lenders set their own rules, and many ask for more down.`;
    return { 3: "Some conventional loans start here if it's your first home or you're within an income limit. They add mortgage insurance.", 10: 'Your loan is smaller. Conventional loans usually still add mortgage insurance below 20%.', 20: "Conventional loans usually don't need mortgage insurance from here." }[part];
  };
  const fig = $('.d-fig'), tags = $$('.d-t', fig), own$ = $('#d-price'), say = (k, v) => { const e = $(`[data-d=${k}]`); if (e.textContent !== v) e.textContent = v; };
  let part = 20, now = 20;
  const count = () => {                                // the figures ride with the slice and count as it moves
    const f = +now.toFixed(1), put = (t, pc, v) => { $('b', t).textContent = pc + '%'; $('i', t).textContent = usd(v); };
    put(tags[0], +(100 - f).toFixed(1), price * (100 - now) / 100); put(tags[1], f, price * now / 100); put(tags[2], 1, price / 100); tags[1].classList.toggle('off', now < .5);
  };
  HL.inject(document);
  const house = window.HOUSE.mount({
    stage: fig, svg: $('svg', fig), read: document.createElement('span'),
    on: (v, at) => { now = Math.abs(v - part) < .05 ? part : v; at.forEach(([x, y], i) => { tags[i].style.left = x / 4 + '%'; tags[i].style.top = y / 3.2 + '%'; }); count(); },
    onPick: (k) => { fig.dataset.on = k; }
  }, 20);
  function tell() {
    say('say', part ? `${part}% down is ${usd(price * part / 100)}.` : 'You can put nothing down.'); say('why', why(part, price * (100 - part) / 100)); count();
    say('note', part ? "Earnest money is part of your down payment. It's shown at 1% as an example." : "You'd still deposit earnest money with your offer. It's shown at 1% as an example.");
  }
  own$.addEventListener('input', () => { const v = num(own$.value); if (!v) return; own = true; price = v; tell(); });
  $$('.down .wants input').forEach((r) => r.addEventListener('change', () => { part = +r.value; house.set(part); tell(); }));
  work();
  if (!mv) return;

  /* ---------- 5. the photo grows, the front door opens, and you walk in ---------- */
  const SRC = 'assets/photos/1559006863.webp', AR = .75, [dx, dy, dw, dh] = [.383, .353, .234, .416];      // where the door is in the photo
  const SWING = [.02, .62], GROW = [.32, 1.02], TEXT = [.26, .5], CARD = [.9, 1.12];      // in screens after the last step settles
  const F = $('.finish'), pin = $('.f-pin'), text = $('.path', pin), card = $('.card', pin);
  const make = (c, p, t = 'div') => { const d = document.createElement(t); d.className = c; p.append(d); return d; };
  const pane = make('f-pane', pin), ly = make('f-ly', pane), room = make('f-in', pin), hinge = make('f-hinge', pin), leaf = make('', hinge, 'i');
  const im = new Image(); im.alt = $('.f-door').alt; im.src = SRC; ly.append(im); ly.style.width = '1600px';
  const rim = new Image(); rim.alt = $('.f-room').alt; rim.src = $('.f-room').getAttribute('src'); room.append(rim);
  const HW = 420, HH = HW * (dh / AR) / dw; hinge.style.width = HW + 'px'; hinge.style.height = HH + 'px';
  leaf.style.background = `url("${SRC}") ${dx / (1 - dw) * 100}% ${dy / (1 - dh) * 100}%/${100 / dw}% ${100 / dh}%`;

  const steps = $$('.path li'), dot = make('walker', $('main')); let C = [], home = 0, seen = -1;
  let vw = 0, vh = 0, top = 0, R = [0, 0, 0, 0], A = [0, 0, 0], B = [0, 0, 0], key = '';
  const measure = () => {
    vw = pin.clientWidth; vh = pin.clientHeight; top = F.getBoundingClientRect().top + scrollY; key = '';
    const m = parseFloat(getComputedStyle($('li', text)).paddingLeft), T = parseFloat(getComputedStyle(text).paddingTop);
    R = vw > 820 ? [innerWidth * .45, T, vw - innerWidth * .45 - m, vh - T - Math.max(24, vh * .06)] : [12, 78, vw - 24, T - 78 - 24];
    const d = parseFloat(getComputedStyle(steps[0], ':before').top); home = $('main').getBoundingClientRect().top + scrollY; seen = -1;
    C = steps.map((li, i) => d + (i < 4 ? li.getBoundingClientRect().top + scrollY : top + T));      // where each circle sits on the page
    const w = Math.max(R[2], R[3] * AR), h = w / AR; A = [R[0] + R[2] / 2 - .5 * w, R[1] + clamp(R[3] / 2 - .561 * h, R[3] - h, 0), w];
    const W = Math.max(vw / dw, vh / (dh / AR)) * 1.07; B = [vw / 2 - (dx + dw / 2) * W, vh / 2 - (dy + dh / 2) * W / AR, W];      // so close that the doorway fills the screen
  };
  // the dot travels the line as you scroll, rests at each step and lights its circle
  const ride = () => {
    const at = scrollY + vh * (vw > 820 ? .42 : .55); if (at === seen) return; seen = at;
    let i = 0; while (i < 3 && at >= C[i + 1]) i++;
    const y = mix(C[i], C[i + 1], smooth(at, C[i], C[i + 1])), end = y >= C[4] - .5;
    dot.style.transform = `translate3d(0,${y - home}px,0)`; dot.style.visibility = end ? 'hidden' : 'visible';
    steps.forEach((li, n) => { li.classList.toggle('on', y >= C[n] - 10); li.style.setProperty('--f', Math.max(0, y + 9.5 - (n < 4 ? C[n] + 27 : top - 8)) + 'px'); });
    steps[4].classList.toggle('here', end);
  };
  const show = (el, o) => { if (el._o === o) return; el._o = o; el.style.opacity = o; el.style.visibility = +o ? 'visible' : 'hidden'; };
  const draw = () => {
    ride();
    const s = (scrollY - top) / vh, k = clamp(s, 0, 1.3).toFixed(4); if (k === key || s < -1.2) return; key = k;
    const e = smooth(s, ...GROW), sw = smooth(s, ...SWING), g = smooth(s, GROW[0], GROW[1] - .14), [x, y, w, h] = R.map((v, i) => mix(v, [0, 0, vw, vh][i], g)), r = 14 * (1 - g);
    pane.style.clipPath = `inset(${y}px ${vw - x - w}px ${vh - y - h}px ${x}px round ${r}px)`;
    const q = A[2] * (B[2] / A[2]) ** e, cx = mix(A[0] + (dx + dw / 2) * A[2], vw / 2, e), cy = mix(A[1] + (dy + dh / 2) * A[2] / AR, vh / 2, e), qx = cx - (dx + dw / 2) * q, qy = cy - (dy + dh / 2) * q / AR;
    ly.style.transform = `translate3d(${qx}px,${qy}px,0) scale(${q / 1600})`;
    // the room behind the door grows until you are standing in it
    const on = s > SWING[0] ? 'visible' : 'hidden'; room.style.visibility = hinge.style.visibility = on;
    if (s > SWING[0]) {
      const X = qx + dx * q, Y = qy + dy * q / AR, W = dw * q, Hh = dh * q / AR, l = Math.max(x, X), rt = Math.min(x + w, X + W), tp = Math.max(y, Y), bt = Math.min(y + h, Y + Hh);
      const z = Math.max(mix(.6, 1.04, e), (rt - cx) * 2 / vw, (cx - l) * 2 / vw, (bt - cy) * 2 / vh, (cy - tp) * 2 / vh);
      room.style.clipPath = e === 1 ? 'none' : `inset(${tp}px ${vw - rt}px ${vh - bt}px ${l}px)`;
      rim.style.transform = `translate3d(${cx - vw / 2}px,${cy - vh / 2}px,0) scale(${z})`; rim.style.filter = e < 1 ? `brightness(${mix(.72, 1, smooth(e, 0, .6)).toFixed(3)})` : '';
      hinge.style.transform = `translate3d(${X}px,${Y}px,0) scale(${W / HW})`; hinge.style.opacity = 1 - smooth(e, .12, .34); leaf.style.transform = `rotateY(${(-sw * 87).toFixed(2)}deg)`; leaf.style.setProperty('--dim', (sw * .5).toFixed(3));
    }
    show(text, (1 - smooth(s, ...TEXT)).toFixed(2));
    const c = smooth(s, ...CARD).toFixed(3); show(card, c); room.style.setProperty('--on', c); card.style.transform = +c < 1 ? `translateY(${(1 - c) * 34}px)` : '';
  };
  $('.pair', card).addEventListener('focus', () => { if (+card._o < .9) scrollTo(0, top + F.offsetHeight - vh); });

  const lenis = window.lenis = window.Lenis ? new Lenis({ lerp: .085, wheelMultiplier: .95 }) : null;
  measure(); draw();
  const loop = (now) => { lenis?.raf(now); draw(); requestAnimationFrame(loop); }; requestAnimationFrame(loop);
  addEventListener('resize', measure); addEventListener('load', measure); new ResizeObserver(measure).observe($('main'));
  window.__buy = { draw, measure, get s() { return (scrollY - top) / vh; }, get top() { return top; } };   // for testing
})();
