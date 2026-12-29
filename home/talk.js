/* The booking calendar and the letter to Peach. The contact page shows both; every other page opens them in a panel.
   Times are samples and nothing is sent yet: connect a real calendar in slots() and a real inbox in send(). */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const LV = 'America/Los_Angeles', DAY = 864e5;
  const WANTS = [
    ['buy', 'Buy', 'buy a home', 'Before we talk, think about the monthly payment that feels comfortable and what you want the next few years to look like.'],
    ['sell', 'Sell', 'sell my home', 'Before we talk, think about when you’d like to move and any small repairs you already know about.'],
    ['both', 'Do both', 'sell and buy together', 'Before we talk, think about where you’d like to be on closing night. We’ll put both closings on one calendar.'],
    ['loan', 'Get a loan', 'get a home loan', 'Before we talk, think about the monthly payment that feels comfortable. I’ll give you a list of exactly what your file needs.'],
    ['rent', 'Rent', 'rent a home', 'Before we talk, think about the part of town you’d like and when you’d like to move in.'],
    ['other', 'Ask something else', 'ask about something else', 'Bring any question you like. We’ll start there.']
  ];
  const want = (k) => WANTS.find((w) => w[0] === k) || WANTS[0];
  let uid = 0;

  /* ---------- dates: every day and time is Las Vegas time, whoever is looking ---------- */
  const wall = (t) => { const p = {}; new Intl.DateTimeFormat('en-US', { timeZone: LV, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' }).formatToParts(t).forEach((x) => p[x.type] = +x.value); return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute); };
  const instant = (day, min) => { const g = day + min * 6e4; return new Date(g - (wall(g) - g)); };
  const today = Math.floor(wall(Date.now()) / DAY) * DAY;
  const fmt = (o) => { const f = new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', ...o }); return (d) => f.format(d); };
  const long = fmt({ weekday: 'long', month: 'long', day: 'numeric' }), wday = fmt({ weekday: 'long' }), mon = fmt({ month: 'long' }), mo = fmt({ month: 'short' });
  const clock = (m) => `${(Math.floor(m / 60) + 11) % 12 + 1}:${String(m % 60).padStart(2, '0')}`, ampm = (m) => m < 720 ? 'AM' : 'PM';
  const part = (m) => m < 720 ? 'morning' : m < 1020 ? 'afternoon' : 'evening';
  const POOL = [540, 585, 630, 675, 780, 840, 930, 1035, 1095];
  const slots = (day) => {                             // sample openings
    const d = new Date(day), dow = d.getUTCDay(), key = `${d.getUTCMonth() + 1}/${d.getUTCDate()}`;
    if (day <= today || dow === 0 || key === '12/25' || key === '1/1') return [];
    const n = Math.floor(day / DAY);
    return POOL.filter((m, i) => (dow !== 6 || m < 720) && (n * 7 + i * 5) % 11 > 2);
  };
  const theirs = (day, min) => {                       // the same moment on the visitor's own clock, when it differs
    const at = instant(day, min), here = new Intl.DateTimeFormat('en-US', { weekday: 'long', hour: 'numeric', minute: '2-digit' }), lv = new Intl.DateTimeFormat('en-US', { weekday: 'long', hour: 'numeric', minute: '2-digit', timeZone: LV });
    return here.format(at) === lv.format(at) ? '' : `${new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' }).format(at)}${here.format(at).split(' ')[0] === lv.format(at).split(' ')[0] ? '' : ' on ' + new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(at)} where you are`;
  };

  const okMail = (v) => /^\S+@\S+\.\S+$/.test(v), okPhone = (v) => v.replace(/\D/g, '').length >= 10;
  const here = new URL('.', document.querySelector('script[src$="talk.js"]').src).href;      // these pages, seen from any folder
  const consent = (id) => `<label class="ok"><input type="checkbox" id="${id}-ok" name="ok"><i aria-hidden="true"></i><span>Peach may call and text me about real estate and home loans. This is optional and isn’t required to work with her. <a href="${here}text-terms.html">Text terms</a> and <a href="${here}privacy.html">privacy</a></span></label>`;
  const bad = (input, msg) => { const e = document.getElementById(input.getAttribute('aria-describedby')); input.setAttribute('aria-invalid', msg ? 'true' : 'false'); if (e) e.textContent = msg || ''; return !msg; };

  /* ---------- a choice inside a sentence: its list opens right under the words. The real <select> stays behind it and keeps the value ---------- */
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches; let shutPick = null;
  const pick = (sel) => {
    if (!sel || sel.sync || !HTMLElement.prototype.showPopover) return;
    const id = (sel.id || 'pk' + ++uid) + '-l', opts = [...sel.options], b = document.createElement('button'), l = document.createElement('span'); let at = -1, typed = '', tt = 0, bye = 0;
    b.type = 'button'; b.className = 'pk'; b.innerHTML = '<span></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
    for (const [k, v] of Object.entries({ role: 'combobox', 'aria-haspopup': 'listbox', 'aria-expanded': 'false', 'aria-controls': id, 'aria-label': sel.getAttribute('aria-label') })) b.setAttribute(k, v);
    l.className = 'pk-l'; l.id = id; l.popover = 'manual'; l.setAttribute('role', 'listbox'); l.setAttribute('aria-label', sel.getAttribute('aria-label')); l.dataset.lenisPrevent = '';
    l.innerHTML = '<i aria-hidden="true"></i>' + opts.map((o, i) => `<span role="option" id="${id}${i}">${o.text}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.500 4.500L19 7.500"/></svg></span>`).join('');
    sel.hidden = true; sel.after(b, l); const word = b.firstChild, hi = l.firstChild, rows = $$('[role=option]', l), isOpen = () => b.getAttribute('aria-expanded') === 'true';
    const go = (i, glide) => {                         // the soft highlight glides from row to row under a mouse, and lands at once for the keyboard
      at = i; rows.forEach((r, k) => r.classList.toggle('at', k === i)); b.setAttribute('aria-activedescendant', rows[i].id);
      hi.style.transitionDuration = glide && !calm ? '' : '0s'; hi.style.transform = `translateY(${rows[i].offsetTop}px)`; hi.style.height = rows[i].offsetHeight + 'px'; if (!glide) rows[i].scrollIntoView({ block: 'nearest' });
    };
    const place = () => {                              // the choices line up with the words they replace; above them when there is more room there
      const r = b.getBoundingClientRect(), W = document.documentElement.clientWidth, H = innerHeight; if (r.bottom < 0 || r.top > H) return shut();
      l.style.maxHeight = ''; const h = l.scrollHeight, down = H - r.bottom - 26, up = r.top - 26, over = down < h && up > down;
      l.style.maxHeight = Math.max(120, over ? up : down) + 'px'; l.classList.toggle('over', over);
      l.style.left = Math.max(10, Math.min(r.left - parseFloat(getComputedStyle(rows[0]).paddingLeft) - 8 + parseFloat(getComputedStyle(b).paddingLeft), W - l.offsetWidth - 10)) + 'px';
      l.style.top = (over ? r.top - Math.min(h, up) - 12 : r.bottom + 12) + 'px';
    };
    const open = () => { if (isOpen()) return; shutPick?.(); shutPick = shut; clearTimeout(bye); if (!l.matches(':popover-open')) l.showPopover(); b.setAttribute('aria-expanded', 'true'); place(); go(sel.selectedIndex); requestAnimationFrame(() => l.classList.add('in')); };
    function shut() { if (!isOpen()) return; shutPick = null; b.setAttribute('aria-expanded', 'false'); b.removeAttribute('aria-activedescendant'); l.classList.remove('in'); bye = setTimeout(() => l.matches(':popover-open') && l.hidePopover(), calm ? 0 : 150); }
    const show = (moved) => { const t = opts[sel.selectedIndex].text; rows.forEach((r, k) => r.setAttribute('aria-selected', k === sel.selectedIndex)); if (word.textContent === t) return; word.textContent = t; if (moved && !calm) word.animate([{ opacity: 0, transform: 'translateY(.22em)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.22,.8,.2,1)' }); };
    const choose = (i) => { shut(); if (i === sel.selectedIndex) return; sel.selectedIndex = i; show(true); sel.dispatchEvent(new Event('input', { bubbles: true })); sel.dispatchEvent(new Event('change', { bubbles: true })); };
    b.addEventListener('click', () => isOpen() ? shut() : open());
    b.addEventListener('keydown', (e) => {
      const on = isOpen(), n = rows.length, k = e.key;
      if (k === 'Escape') { if (on) { e.preventDefault(); e.stopPropagation(); shut(); } return; }
      if (k === 'Tab') { if (on) choose(at); return; }
      if (k === 'ArrowDown' || k === 'ArrowUp') { e.preventDefault(); return on ? go((at + (k === 'ArrowDown' ? 1 : -1) + n) % n) : open(); }
      if (on && (k === 'Home' || k === 'End')) { e.preventDefault(); return go(k === 'Home' ? 0 : n - 1); }
      if (on && (k === 'Enter' || (k === ' ' && !typed))) { e.preventDefault(); return choose(at); }
      if (k.length === 1 && k !== ' ' && !e.ctrlKey && !e.metaKey && !e.altKey) { open(); clearTimeout(tt); tt = setTimeout(() => typed = '', 700); typed += k.toLowerCase(); const i = opts.findIndex((o) => o.text.toLowerCase().startsWith(typed)); if (i >= 0) go(i); }
    });
    b.addEventListener('blur', shut);
    l.addEventListener('pointerdown', (e) => e.preventDefault());                              // the words keep the focus while the list is open
    l.addEventListener('pointermove', (e) => { const i = rows.indexOf(e.target.closest('[role=option]')); if (i >= 0 && i !== at && e.pointerType === 'mouse') go(i, true); });
    l.addEventListener('click', (e) => { const i = rows.indexOf(e.target.closest('[role=option]')); if (i >= 0) choose(i); });
    document.addEventListener('pointerdown', (e) => { if (isOpen() && !b.contains(e.target) && !l.contains(e.target)) shut(); });
    addEventListener('scroll', (e) => { if (isOpen() && e.target !== l) place(); }, { capture: true, passive: true }); addEventListener('resize', shut);
    sel.sync = () => show(); show();
  };

  /* ---------- pick a time ---------- */
  const book = (root, start = {}) => {
    const id = 'bk' + ++uid, S = { want: start.want || 'buy', day: 0, min: null };
    const first = today - new Date(today).getUTCDay() * DAY, days = Array.from({ length: 35 }, (_, i) => first + i * DAY);
    const open = days.filter((d) => slots(d).length); S.day = open[0];
    const M = [...new Set(open.map((d) => mon(d)))];
    root.innerHTML = `<form class="book" novalidate>
      <div class="bk one" data-step="1">
        <fieldset class="wants"><legend>I’m looking to</legend><div>${WANTS.map((w) => `<label><input type="radio" name="${id}-want" value="${w[0]}"${w[0] === S.want ? ' checked' : ''}><span>${w[1]}</span></label>`).join('')}</div></fieldset>
        <div class="when">
          <div class="cal"><p class="cal-m">${M.join(' and ')}</p>
            <div class="cal-g">${['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d) => `<span aria-hidden="true">${d}</span>`).join('')}${days.map((d) => `<button type="button" data-day="${d}" tabindex="-1" ${slots(d).length ? '' : 'disabled'} aria-label="${long(d)}">${new Date(d).getUTCDate()}${new Date(d).getUTCDate() === 1 ? `<small>${mo(d)}</small>` : ''}</button>`).join('')}</div>
          </div>
          <div class="times" aria-live="polite"></div>
        </div>
        <div class="bk-foot"><p class="sum" role="status"></p><button type="button" class="btn solid next">Add my details</button></div>
      </div>
      <div class="bk two" data-step="2" hidden>
        <div class="two-top"><p class="big sum2"></p><button type="button" class="u back">Change the time</button></div>
        <div class="flds">
          <label for="${id}-name">Name<input id="${id}-name" name="name" autocomplete="name" aria-describedby="${id}-e1"><em id="${id}-e1"></em></label>
          <label for="${id}-phone">Phone<input id="${id}-phone" name="phone" type="tel" autocomplete="tel" aria-describedby="${id}-e2"><em id="${id}-e2"></em></label>
          <label for="${id}-email">Email<input id="${id}-email" name="email" type="email" autocomplete="email" aria-describedby="${id}-e3"><em id="${id}-e3"></em></label>
        </div>
        ${consent(id)}
        <div class="bk-foot"><p class="sum3">I’ll call the number you leave here.</p><button class="btn solid">Book my call</button></div>
      </div>
      <div class="bk three" data-step="3" hidden tabindex="-1"><p class="big"></p><p class="next-up"></p><p class="note">This is a draft of the page, so no call was booked and nothing was sent.</p><button type="button" class="u again">Pick another time</button></div>
    </form>`;
    const f = $('form', root), G = $('.cal-g', f), T = $('.times', f), sum = $('.sum', f), steps = $$('.bk', f);
    const go = (n, focus) => { steps.forEach((s, i) => { s.hidden = i !== n - 1; }); f.dataset.at = n; if (focus) focus.focus({ preventScroll: true }); };
    const say = () => root.dispatchEvent(new CustomEvent('peach:time', { bubbles: true, detail: { part: S.min === null ? null : part(S.min) } }));
    const paint = () => {
      $$('[data-day]', G).forEach((b) => { const on = +b.dataset.day === S.day; b.setAttribute('aria-pressed', on); b.tabIndex = on ? 0 : -1; });
      const list = slots(S.day), by = ['morning', 'afternoon', 'evening'].map((p) => [p, list.filter((m) => part(m) === p)]).filter((g) => g[1].length);
      T.innerHTML = `<p class="cal-m">${long(S.day)}</p>` + by.map(([p, l]) => `<div role="group" aria-label="${p[0].toUpperCase() + p.slice(1)}"><b class="tm" aria-hidden="true">${p[0].toUpperCase() + p.slice(1)}</b><p>${l.map((m) => `<button type="button" data-min="${m}" aria-pressed="${m === S.min}" aria-label="${clock(m)} ${ampm(m)}">${clock(m)}</button>`).join('')}</p></div>`).join('');
      if (S.min === null) { sum.innerHTML = 'Pick a time that works for you.<small>All times are Las Vegas time. These are samples for now.</small>'; }
      else { const t = theirs(S.day, S.min); sum.innerHTML = `${wday(S.day)} at ${clock(S.min)} ${ampm(S.min)}<small>Las Vegas time${t ? `, ${t}` : ''}</small>`; $('.sum2', f).textContent = `${long(S.day)} at ${clock(S.min)} ${ampm(S.min)}`; }
      sum.classList.remove('nudge');
    };
    G.addEventListener('click', (e) => { const b = e.target.closest('[data-day]'); if (!b || b.disabled) return; S.day = +b.dataset.day; if (S.min !== null && !slots(S.day).includes(S.min)) { S.min = null; say(); } paint(); });
    G.addEventListener('keydown', (e) => {
      const by = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key]; if (!by) return; e.preventDefault();
      for (let d = S.day + by * DAY; d >= days[0] && d <= days[34]; d += (Math.abs(by) === 7 ? by : Math.sign(by)) * DAY) if (slots(d).length) { S.day = d; if (S.min !== null && !slots(d).includes(S.min)) S.min = null; paint(); $(`[data-day="${d}"]`, G).focus(); break; }
    });
    T.addEventListener('click', (e) => { const b = e.target.closest('[data-min]'); if (!b) return; S.min = +b.dataset.min; $$('[data-min]', T).forEach((x) => x.setAttribute('aria-pressed', x === b)); const t = theirs(S.day, S.min); paintSum(t); say(); });
    const paintSum = (t) => { sum.innerHTML = `${wday(S.day)} at ${clock(S.min)} ${ampm(S.min)}<small>Las Vegas time${t ? `, ${t}` : ''}</small>`; sum.classList.remove('nudge'); $('.sum2', f).textContent = `${long(S.day)} at ${clock(S.min)} ${ampm(S.min)}`; };
    f.addEventListener('change', (e) => { if (e.target.name === id + '-want') S.want = e.target.value; });
    $('.next', f).addEventListener('click', () => { if (S.min === null) { sum.classList.remove('nudge'); void sum.offsetWidth; sum.classList.add('nudge'); sum.innerHTML = 'Pick a time first.<small>All times are Las Vegas time.</small>'; return; } go(2, f.elements.name); });
    $('.back', f).addEventListener('click', () => go(1, $('[data-min][aria-pressed="true"]', T)));
    $('.again', f).addEventListener('click', () => { S.min = null; f.reset(); $(`[value="${S.want}"]`, f).checked = true; paint(); say(); go(1, $('[data-day][tabindex="0"]', G)); });
    f.addEventListener('submit', (e) => {
      e.preventDefault(); if (f.dataset.at !== '2') return $('.next', f).click(); const { name, phone, email } = f.elements;
      const ok = [bad(name, name.value.trim() ? '' : 'Add your name'), bad(phone, okPhone(phone.value) ? '' : 'Add the number to call, with area code'), bad(email, okMail(email.value) ? '' : 'Add an email for the confirmation')];
      if (ok.includes(false)) return $('[aria-invalid="true"]', f).focus();
      const three = steps[2]; $('.big', three).textContent = `Talk to you ${long(S.day)} at ${clock(S.min)} ${ampm(S.min)}, ${name.value.trim().split(' ')[0]}.`; $('.next-up', three).textContent = want(S.want)[3];
      go(3, three);
    });
    f.addEventListener('input', (e) => { if (e.target.getAttribute('aria-invalid') === 'true') bad(e.target, ''); });
    paint(); go(1);
    return { set: (k) => { S.want = want(k)[0]; const r = $(`[value="${S.want}"]`, f); if (r) r.checked = true; } };
  };

  /* ---------- write to her ---------- */
  const letter = (root, start = {}) => {
    const id = 'lt' + ++uid; let home = null, asked = '';
    root.innerHTML = `<form class="letter" novalidate>
      <div class="lt" data-step="1">
        <p class="about" hidden><img alt=""><span></span><button type="button" class="u">Remove</button></p>
        <p class="words">Hi Peach, I’m <input id="${id}-name" name="name" autocomplete="name" placeholder="your name" aria-label="Your name" aria-describedby="${id}-e"> and I’m looking to <span class="sel"><select id="${id}-want" name="want" aria-label="I’m looking to">${WANTS.map((w) => `<option value="${w[0]}">${w[2]}</option>`).join('')}</select></span>. You can reach me at <input id="${id}-phone" name="phone" type="tel" autocomplete="tel" placeholder="phone number" aria-label="Phone number" aria-describedby="${id}-e"> or <input id="${id}-email" name="email" type="email" autocomplete="email" placeholder="email address" aria-label="Email address" aria-describedby="${id}-e">.</p>
        <label class="more" for="${id}-more">Anything you’d like me to know<textarea id="${id}-more" name="more" rows="2"></textarea></label>
        ${consent(id)}
        <div class="lt-foot"><button class="btn solid">Send my message</button><p class="err" id="${id}-e" role="alert"></p></div>
      </div>
      <div class="lt" data-step="2" hidden tabindex="-1"><p class="big"></p><p class="next-up"></p><p class="note">This is a draft of the page, so your message wasn’t sent.</p><button type="button" class="u again">Write another</button></div>
    </form>`;
    const f = $('form', root), E = f.elements, err = $('.err', f), about = $('.about', f), pen = document.createElement('canvas').getContext('2d');
    pick(E.want);
    const fit = () => { E.want.sync?.(); $$('.words input, .words select:not([hidden])', f).forEach((i) => { const c = getComputedStyle(i); pen.font = `${c.fontWeight} ${c.fontSize} ${c.fontFamily}`; const t = i.tagName === 'SELECT' ? i.selectedOptions[0].text : i.value || i.placeholder, ls = parseFloat(c.letterSpacing) || 0; i.style.width = Math.ceil(pen.measureText(t).width + ls * t.length + (i.tagName === 'SELECT' ? parseFloat(c.fontSize) * .95 : 6)) + 'px'; }); };
    f.addEventListener('input', (e) => { fit(); e.target.removeAttribute('aria-invalid'); err.textContent = ''; if (e.target.name === 'more') { e.target.style.height = 'auto'; e.target.style.height = e.target.scrollHeight + 'px'; } });
    f.addEventListener('submit', (e) => {
      e.preventDefault(); const miss = (i, m) => { i.setAttribute('aria-invalid', 'true'); err.textContent = m; i.focus(); };
      if (!E.name.value.trim()) return miss(E.name, 'Add your name so I know who I’m talking to.');
      if (E.phone.value && !okPhone(E.phone.value)) return miss(E.phone, 'That phone number looks short. Add the area code.');
      if (E.email.value && !okMail(E.email.value)) return miss(E.email, 'That email doesn’t look complete.');
      if (!E.phone.value && !E.email.value) return miss(E.phone, 'Add a phone number or an email so I can reply.');
      const [one, two] = $$('.lt', f); $('.big', two).textContent = `Thank you, ${E.name.value.trim().split(' ')[0]}.`; $('.next-up', two).textContent = `I’ll contact you at ${E.phone.value || E.email.value}. ${want(E.want.value)[3]}`;
      one.hidden = true; two.hidden = false; two.focus({ preventScroll: true });
    });
    $('.again', f).addEventListener('click', () => { const [one, two] = $$('.lt', f); f.reset(); set({}); two.hidden = true; one.hidden = false; E.name.focus({ preventScroll: true }); });
    $('button', about).addEventListener('click', () => { home = null; about.hidden = true; });
    const set = (o) => { if (o.want) E.want.value = want(o.want)[0]; if ('note' in o && E.more.value === asked) E.more.value = asked = o.note;   // a question that came with the button; anything typed since stays
       if ('home' in o) { home = o.home; about.hidden = !home; if (home) { $('img', about).src = home.img; $('span', about).textContent = home.text; } } requestAnimationFrame(fit); };
    set({ want: start.want || 'buy', home: null }); document.fonts?.ready.then(fit); addEventListener('resize', fit);
    return { set, fit, focus: () => E.name.focus({ preventScroll: true }) };
  };

  $$('.c-say select').forEach(pick);
  $$('[data-book]').forEach((r) => book(r)); $$('[data-letter]').forEach((r) => letter(r));

  /* ---------- the panel ---------- */
  let P = null;
  const build = () => {
    const d = document.createElement('dialog'); d.className = 'panel'; d.setAttribute('aria-labelledby', 'p-h'); d.dataset.lenisPrevent = '';
    d.innerHTML = `<div class="p-in">
      <button type="button" class="p-x" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button>
      <h2 id="p-h">Start a conversation</h2>
      <div class="p-tabs" role="group" aria-label="How would you like to talk?"><button type="button" data-v="write">Write to me</button><button type="button" data-v="time">Pick a time</button></div>
      <div class="p-body"><div class="p-v" data-v="write"></div><div class="p-v" data-v="time"></div></div>
      <p class="p-low">Or call or text <a href="tel:+17252620484">725-262-0484</a>, or email <a href="mailto:pfreeman@axenrealty.com">pfreeman@axenrealty.com</a>.</p>
    </div>`;
    document.body.append(d);
    P = { d, write: letter($('.p-v[data-v="write"]', d)), time: book($('.p-v[data-v="time"]', d)) };
    P.show = (v) => { $$('[data-v]', d).forEach((x) => { const on = x.dataset.v === v; if (x.tagName === 'BUTTON') x.setAttribute('aria-pressed', on); else x.hidden = !on; }); if (v === 'write') requestAnimationFrame(P.write.fit); };
    $('.p-tabs', d).addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) P.show(b.dataset.v); });
    const shut = () => { d.classList.remove('in'); window.lenis?.start(); setTimeout(() => d.close(), matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 320); };
    d.addEventListener('cancel', (e) => { e.preventDefault(); shut(); });
    $('.p-x', d).addEventListener('click', shut); d.addEventListener('click', (e) => { if (e.target === d) shut(); });
  };
  const openPanel = (v, o) => {
    if (!P) build();
    P.show(v); P.write.set({ want: o.want, home: o.home || null, note: o.note || '' }); if (o.want) P.time.set(o.want);
    P.d.showModal(); window.lenis?.stop(); requestAnimationFrame(() => requestAnimationFrame(() => P.d.classList.add('in'))); if (v === 'write' && matchMedia('(hover: hover)').matches) P.write.focus();
  };
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-talk]'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey || !HTMLDialogElement.prototype.showModal) return;
    e.preventDefault(); const h = a.closest('.home');
    openPanel(a.dataset.talk, { want: a.dataset.want, note: a.dataset.note, home: a.dataset.text ? { img: a.dataset.img, text: a.dataset.text } : a.hasAttribute('data-send') && h ? { img: $('img', h).currentSrc || $('img', h).src, text: `${$('.cap b', h).textContent}, ${h.dataset.area}` } : null });
  });
})();
