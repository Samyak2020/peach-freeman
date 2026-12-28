/* Selling a home: the address form, the take-home calculator, and the dot that travels the five steps. Nothing is sent yet: connect a real inbox in send(). */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement, mv = root.classList.contains('mv');
  const usd = (n) => (n < 0 ? '-' : '') + '$' + Math.abs(Math.round(n)).toLocaleString('en-US'), num = (s) => parseFloat(String(s).replace(/[^\d.]/g, '')) || 0;

  /* ---------- what's it worth: address, two quick questions, then who to reply to ---------- */
  const f = $('.worth'), E = f.elements, parts = $$('.wo', f), tagB = $('.se-tag b'), tagS = $('.se-tag span'), how = $('.se-how'); let step = 1;
  const done = $('.se-done'), hero = $('.se-hero'), more = $('.tg-x'), tag = $('.se-tag'), AREAS = [['North Las Vegas', 'About $429,000', 'Median sold price for a house', '30 days to December 2, 2026'], ['Henderson', '$539,000', 'Median sold price for a house', 'September 2026'], ['Summerlin', '$622,500', 'Median sold price', 'October 2026'], ['Enterprise', '$500,000', 'Median sold price in the southwest valley', '30 days to December 2, 2026'], ['Centennial Hills', 'About $510,000', 'Median sold price', 'Past twelve months']];
  const go = (n) => { step = n; hero.classList.toggle('ask', n > 1); parts.forEach((p, i) => { p.hidden = i !== n - 1; }); how.hidden = n > 1; const t = n === 1 ? E.address : n === 3 ? E.name : parts[n - 1]; t.focus({ preventScroll: innerWidth > 820 }); };
  const end = (name, to) => {                          // the last screen: one card, and there is one thing to do next
    const a = E.address.value.trim(), near = AREAS.find((x) => a.toLowerCase().includes(x[0].toLowerCase()));
    $('h2', done).textContent = `Thank you, ${name}`; $('.lead', done).textContent = `I'll look at ${a} myself and send you what it may be worth.`; $('.dn-to', done).textContent = `To ${to}, with how I got there.`;
    $('.tg-m').innerHTML = near ? `<span>${near[0]} right now</span><b>${near[1]}</b><span>${near[2]}, ${near[3]}</span>` : '';
    more.hidden = false; done.hidden = false; hero.classList.remove('ask'); $('.dn', done).before(tag); hero.classList.add('se-end'); scrollY > 8 && Ride(window.lenis, 0); done.focus({ preventScroll: true });
  };
  const sign = () => { tagB.textContent = E.address.value.trim() || 'Your home'; const b = E.beds.value, w = E.when.value; tagS.textContent = b || w ? [b && `${b} bedroom${b === '1' ? '' : 's'}`, w && (w === 'Soon' ? 'moving soon' : w === 'In a few months' ? 'moving in a few months' : 'no date yet')].filter(Boolean).join(', ') : 'What could it be worth?'; };
  const bad = (i, m, id) => { i.setAttribute('aria-invalid', m ? 'true' : 'false'); $('#' + id).textContent = m; return !m; };
  f.addEventListener('input', (e) => { sign(); if (e.target.getAttribute('aria-invalid') === 'true') { e.target.setAttribute('aria-invalid', 'false'); const m = document.getElementById(e.target.getAttribute('aria-describedby')); if (m) m.textContent = ''; } });
  f.addEventListener('change', sign);
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    if (step === 1) return bad(E.address, /\d/.test(E.address.value) && E.address.value.trim().length > 6 ? '' : 'Add the street number, street and city', 'w-e0') ? go(2) : E.address.focus();
    if (step === 2) return go(3);
    const p = E.phone.value.trim(), m = E.email.value.trim(), okP = p.replace(/\D/g, '').length >= 10, okM = /^\S+@\S+\.\S+$/.test(m);
    const a = bad(E.name, E.name.value.trim() ? '' : 'Add your name', 'w-e1'), b = bad(E.phone, (p ? okP : okM) && (!m || okM) ? '' : !p && !m ? 'Add a phone number or an email so I can reply' : p && !okP ? 'That phone number looks short. Add the area code' : "That email doesn't look complete", 'w-e2');
    if (!a) return E.name.focus(); if (!b) return (m && !okM ? E.email : E.phone).focus();
    end(E.name.value.trim().split(' ')[0], p || m);
  });
  f.addEventListener('click', (e) => { if (e.target.closest('[data-back]')) go(step - 1); });
  $('[data-again]').addEventListener('click', () => { hero.classList.remove('se-end'); done.hidden = true; more.hidden = true; f.before(tag); f.reset(); sign(); go(1); });
  $('.acts [data-talk]', done).addEventListener('click', () => setTimeout(() => ['name', 'phone', 'email'].forEach((k) => $$(`.panel [name=${k}]`).forEach((i) => { if (!i.value) { i.value = E[k].value; i.dispatchEvent(new Event('input', { bubbles: true })); } })), 60));      // no need to type it twice
  sign();

  /* ---------- what you'd take home ---------- */
  const c = $('.net'), sale = $('#n-sale'), owe = $('#n-owe'), fee = $('#n-fee'), cost = $('#n-cost'), put = (k, v) => { $(`[data-n=${k}]`).textContent = v; }, seg = (k, v) => { $(`[data-b=${k}]`).style.flexGrow = Math.max(0, v); };
  const work = () => {
    const s = num(sale.value), o = num(owe.value), g = s * Math.min(num(fee.value), 20) / 100, t = Math.ceil(s / 500) * 2.55, x = num(cost.value), n = s - o - g - t - x;
    put('net', usd(Math.max(0, n))); put('owe', usd(o)); put('fee', usd(g)); put('tax', usd(t)); put('cost', usd(x)); const k = Math.max(s, 1);
    seg('net', n / k * 100); seg('owe', o / k * 100); seg('fee', g / k * 100); seg('rest', (t + x) / k * 100); $('[data-b=net]').style.display = n > 0 ? '' : 'none';
    $('.c-l', c).textContent = n > 0 ? "You'd take home about" : "This sale wouldn't cover what you owe"; $('.n-short').hidden = n > 0;
  };
  const tidy = (t) => {                                // commas appear as you type and the caret keeps its place
    const n = t.value.slice(0, t.selectionStart).replace(/\D/g, '').length, d = t.value.split('.')[0].replace(/\D/g, '').slice(0, t.dataset.money);
    t.value = d ? usd(+d) : '$'; let i = 1; for (let k = 0; k < n && i < t.value.length; i++) if (/\d/.test(t.value[i])) k++; t.setSelectionRange(i, i);
  };
  const bar = (r) => r.style.setProperty('--p', (r.value - r.min) / (r.max - r.min) * 100 + '%');
  $$('[data-money]', c).forEach((t) => {
    const r = $('input[type=range]', t.closest('.c-f') || document.createElement('i')); let was = t.value, fresh = false;
    t.addEventListener('focus', () => { was = t.value; fresh = true; }); t.addEventListener('click', () => { if (fresh && t.selectionStart === t.selectionEnd) t.select(); fresh = false; });
    t.addEventListener('input', () => { tidy(t); if (r) { r.value = num(t.value); bar(r); } work(); });
    t.addEventListener('blur', () => { if (!/\d/.test(t.value)) { t.value = was; t.dispatchEvent(new Event('input')); } });
    t.addEventListener('keydown', (e) => { if (e.key === 'Enter') t.blur(); const by = { ArrowUp: 1, ArrowDown: -1 }[e.key]; if (!by) return; e.preventDefault(); t.value = usd(Math.max(0, num(t.value) + by * (r ? +r.step : 100))); t.dispatchEvent(new Event('input')); });
    if (r) { bar(r); r.addEventListener('input', () => { t.value = usd(r.value); bar(r); work(); }); }
  });
  fee.addEventListener('input', work); fee.addEventListener('blur', () => { fee.value = Math.min(num(fee.value), 20) + '%'; work(); }); c.addEventListener('submit', (e) => e.preventDefault()); work();

  if (!mv) return;
  const lenis = window.lenis = window.Lenis ? new Lenis({ lerp: .085, wheelMultiplier: .95, anchors: { duration: 1.2, easing: (t) => 1 - (1 - t * t * (3 - 2 * t)) ** 1.7 } }) : null, ride = ridePath();
  const loop = (t) => { lenis?.raf(t); ride(); requestAnimationFrame(loop); }; requestAnimationFrame(loop);
})();
