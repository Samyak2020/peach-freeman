/* Peach's introduction. Press the window in the greeting and it grows until it fills the screen; close it and it goes back into the sentence.
   With a film in data-film it plays the film, with sound and captions. Without one, her photo stands in and a suggested script runs for the same 30 seconds. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), btn = $('.h-vid'), G = window.Grow; if (!btn || !G || !HTMLDialogElement.prototype.showModal) return;
  // the script, in her own words from the site copy; approve or rewrite before filming
  const LINES = [[0, "Hi, I'm Peach Freeman."], [3, "I'm a real estate agent in Nevada and Utah, and a mortgage loan originator in Nevada."], [9.5, 'Before real estate, I ran an international business.'], [14, 'After health issues I started teaching yoga, and it changed my view of what is important in life.'], [20.5, 'I help you find, finance and step into a home you love.'], [26, 'My focus is you.']], LONG = 30;
  const icon = (d, c = '') => `<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`, clock = (s) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  const PLAY = 'M8 5.200v13.600L19 12z', PAUSE = 'M8 5.500v13M16 5.500v13', LOUD = 'M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11', MUTE = 'M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5';
  let D = null, V = null, t = 0, long = LONG, last = 0, raf = 0, line = -1, talk = false;

  const build = () => {
    const src = btn.dataset.film, words = btn.dataset.words, d = document.createElement('dialog'); d.className = 'fm' + (src ? ' film' : ''); d.setAttribute('aria-label', "Peach's introduction"); d.dataset.lenisPrevent = '';
    const end = '<span class="fm-e"><button class="btn solid" type="button" data-x="talk">Book a call</button><button class="btn line" type="button" data-x="again">Watch again</button></span>';
    d.innerHTML = `<div class="fm-p"><img src="assets/peach-hello.webp" alt="Peach Freeman, smiling, in a black blazer"></div><div class="fm-u">
      <p class="fm-n">Peach's video goes here. Her photo is standing in, and the words are a suggested 30-second script from the site copy.</p>
      <div class="fm-t" aria-live="polite">${src ? `<p></p><p>${end}</p>` : LINES.map(([, w], i) => `<p>${w}${i === LINES.length - 1 ? end : ''}</p>`).join('')}</div>
      <div class="fm-b"><button type="button" data-x="play" aria-label="Pause">${icon(PLAY, 'pl')}${icon(PAUSE, 'pa')}</button><span class="fm-c">0:00</span><input type="range" min="0" max="1000" value="0" aria-label="Place in the video"><span class="fm-d">${clock(long)}</span>${src ? `<button type="button" data-x="sound" aria-label="Turn sound off">${icon(LOUD)}</button>` : ''}</div>
      <button class="fm-x" type="button" data-x="shut" aria-label="Close">${icon('M6 6l12 12M18 6L6 18')}</button></div>`;
    document.body.append(d); D = { d, p: $('.fm-p', d), im: $('.fm-p img', d), bar: $('.fm-b input', d), c: $('.fm-c', d), all: $('.fm-d', d), play: $('[data-x=play]', d), lines: [...d.querySelectorAll('.fm-t p')] };
    if (src) {
      V = document.createElement('video'); V.playsInline = true; V.preload = 'auto'; V.poster = ''; V.src = src; D.p.append(V); V.style.opacity = 0; V.addEventListener('playing', () => { V.style.opacity = 1; }); V.addEventListener('loadedmetadata', () => { long = V.duration; D.all.textContent = clock(long); if (V.videoWidth < V.videoHeight && innerWidth > innerHeight) V.style.objectFit = 'contain'; });
      if (words) { const k = document.createElement('track'); k.kind = 'captions'; k.srclang = 'en'; k.src = words; k.default = true; V.append(k); k.track.mode = 'hidden'; k.track.addEventListener('cuechange', () => { const q = k.track.activeCues[0]; D.lines[0].textContent = q ? q.text.replace(/<[^>]+>/g, '') : ''; D.lines[0].classList.toggle('at', !!q && !D.d.classList.contains('end')); }); }
    }
    d.addEventListener('click', (e) => {
      const b = e.target.closest('[data-x]'); if (!b) { if (!e.target.closest('.fm-b,.fm-n')) go(!going()); return; }
      ({ play: () => { if (t >= long - .05) seek(0); go(!going()); }, shut: () => shut(), again: () => { seek(0); go(true); D.play.focus({ preventScroll: true }); }, talk: () => { talk = true; shut(); }, sound: () => { V.muted = !V.muted; b.innerHTML = icon(V.muted ? MUTE : LOUD); b.setAttribute('aria-label', V.muted ? 'Turn sound on' : 'Turn sound off'); } })[b.dataset.x]();
    });
    d.addEventListener('cancel', (e) => { e.preventDefault(); shut(); });
    d.addEventListener('keydown', (e) => { if (e.key === ' ' && !e.target.closest('button')) { e.preventDefault(); go(!going()); } });
    D.bar.addEventListener('input', () => seek(D.bar.value / 1000 * long));
    addEventListener('resize', () => { if (d.open) lay(); });
  };

  const going = () => D.d.classList.contains('go');
  const go = (yes) => { D.d.classList.toggle('go', yes); D.play.setAttribute('aria-label', yes ? 'Pause' : 'Play'); last = performance.now(); if (V) yes ? V.play().catch(() => go(false)) : V.pause(); };
  const seek = (s) => { t = Math.min(long, Math.max(0, s)); if (V) V.currentTime = t; paint(); };
  const paint = () => {
    const at = t / long; D.bar.value = at * 1000; D.bar.style.setProperty('--at', (at * 100).toFixed(2) + '%'); D.bar.setAttribute('aria-valuetext', `${clock(t)} of ${clock(long)}`); D.c.textContent = clock(t);
    const end = t >= long - .05; D.d.classList.toggle('end', end); if (V) { D.lines[1].classList.toggle('at', end); if (end) D.lines[0].classList.remove('at'); return; }
    let k = 0; LINES.forEach(([s], i) => { if (t >= s) k = i; }); if (k !== line) { line = k; D.lines.forEach((p, i) => p.classList.toggle('at', i === k)); }
    D.im.style.transform = G.moving() ? `scale(${(1 + .035 * at).toFixed(5)})` : '';      // the photo leans in very slowly, so the wait feels alive
  };
  const tick = (now) => { if (!D.d.open) return; if (going()) { t = V ? V.currentTime : Math.min(long, t + Math.min(250, now - last) / 1000); if (V ? V.ended : t >= long) { t = long; go(false); } paint(); } last = now; raf = requestAnimationFrame(tick); };

  /* ---------- out of the sentence, and back into it ---------- */
  const lay = () => { const phone = innerWidth <= 820, full = { x: 0, y: 0, w: innerWidth, h: innerHeight }, b = G.cover(full, 2200 / 1238, phone ? [.7, .3] : [.5, .5]); Object.assign(D.p.style, { left: b.x + 'px', top: b.y + 'px', width: b.w + 'px', height: b.h + 'px' }); if (V) Object.assign(V.style, { left: -b.x + 'px', top: -b.y + 'px', width: innerWidth + 'px', height: innerHeight + 'px', inset: 'auto', left: -b.x + 'px', top: -b.y + 'px' }); return b; };
  const small = (b) => {                               // where the picture sits in the window right now
    const r = btn.getBoundingClientRect(), live = btn.pic, q = live ? live() : G.cover({ x: r.left, y: r.top, w: r.width, h: r.height }, 2200 / 1238, [.665, .45]), x = q.x, y = q.y, w = q.width || q.w, h = q.height || q.h, s = w / b.w, u = (v) => (Math.max(0, v) / s).toFixed(2) + 'px';
    return { transform: `translate(${(x - b.x).toFixed(2)}px,${(y - b.y).toFixed(2)}px) scale(${s.toFixed(5)})`, clipPath: `inset(${u(r.top - y)} ${u(x + w - r.right)} ${u(y + h - r.bottom)} ${u(r.left - x)} round ${u(18)})` };
  };
  const large = (b) => ({ transform: 'none', clipPath: `inset(${-b.y}px ${b.x + b.w - innerWidth}px ${b.y + b.h - innerHeight}px ${-b.x}px round 0px)` });
  const open = async () => {
    if (!D) build(); if (D.d.open) return; talk = false; line = -1; seek(0); await Promise.race([D.im.decode().catch(() => {}), new Promise((r) => setTimeout(r, 400))]);
    D.d.showModal(); window.lenis?.stop(); document.documentElement.classList.add('watching'); const b = lay(); D.play.focus({ preventScroll: true }); cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(tick);
    if (V) go(true);                                   // inside the press, so the browser allows sound
    const on = () => { D.d.classList.add('on'); if (!V) go(true); };
    if (!G.moving()) return on();
    D.p.animate([small(b), large(b)], { duration: 980, easing: 'cubic-bezier(.62,0,.16,1)' }); setTimeout(on, 760);
  };
  const shut = () => {
    if (!D.d.classList.contains('on')) return; go(false); D.d.classList.remove('on');
    const done = () => { D.d.close(); D.p.getAnimations().forEach((a) => a.cancel()); window.lenis?.start(); document.documentElement.classList.remove('watching'); btn.focus({ preventScroll: true }); if (talk) { const a = document.createElement('a'); a.href = 'contact.html'; a.dataset.talk = 'time'; document.body.append(a); a.click(); a.remove(); } };
    if (!G.moving()) return done();
    if (!V) D.im.animate([{ transform: D.im.style.transform || 'none' }, { transform: 'none' }], { duration: 500, fill: 'forwards' }).finished.then((a) => a.cancel()), D.im.style.transform = '';
    const b = lay(); D.p.animate([large(b), small(b)], { duration: 760, delay: 120, easing: 'cubic-bezier(.6,0,.14,1)', fill: 'both' }); setTimeout(done, 890);
  };
  btn.addEventListener('click', open);
  btn.addEventListener('pointerenter', () => { new Image().src = 'assets/peach-hello.webp'; }, { once: true });
})();
