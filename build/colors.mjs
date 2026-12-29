// node build/colors.mjs   reads base/ (the pages, written in one set of working colors) and makes two things:
//   home/                 the website, in the default colors below. Change the default here and run it again.
//   color-systems/site/   the same website with every color option, switchable
// A page added to base tomorrow is recolored without any extra work.
import fs from 'fs'; import path from 'path'; import { PALETTES } from './palettes.mjs'; import { MOVED } from './site.mjs'; import { LIVE, DRAFTS, mapsOf, shelve } from './drafts.mjs';
const DEFAULT = 'sunset', IN = 'base', HOME = 'home', OUT = process.argv[2] || 'color-systems/site', KEYS = LIVE; shelve();
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), hex = (c) => '#' + c.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
const full = (h) => (h = h.toLowerCase(), h.length === 4 ? '#' + [...h.slice(1)].map((c) => c + c).join('') : h), mix = (a, b, t) => hex(rgb(a).map((v, i) => v + (rgb(b)[i] - v) * t));
const lum = (h) => { const [r, g, b] = rgb(h).map((v) => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return Math.cbrt(.2126 * r + .7152 * g + .0722 * b); };

/* what each color in base/ is for. b: as a surface, t: as text, a line or a ring */
const exact = (P) => ({ '#fffaee': { b: P.card, t: '#ffffff' }, '#ffffff': { b: '#ffffff', t: '#ffffff' }, '#000000': { b: '#000000', t: '#000000' },
  '#f7e8c8': P.ground, '#f7e9ca': P.ground, '#f8eacc': P.ground, '#f9eccf': P.ground, '#f9ecd0': P.ground, '#f8e9cb': P.ground, '#f6e7c6': P.ground, '#faefd6': P.lift, '#faf0da': P.lift, '#fbf0d8': P.lift, '#fcf2de': P.lift, '#fcf3df': P.lift,
  '#f4e1b9': P.deep1, '#f4e6c4': P.deep1, '#f3e4c2': P.deep1, '#f1e2bf': P.deep1, '#f0e1bd': P.deep1, '#efd8a9': P.deep2, '#eedfb9': P.deep2, '#eddeb8': P.deep2,
  '#f2e3c0': { b: mix(P.card, P.ink, .07), t: mix(P.card, P.ink, .07) }, '#ecddb7': P.track, '#e8d8b0': P.track, '#e8d8b1': P.track, '#e9d9b2': P.track, '#e7d7ae': P.track, '#e7d7af': P.track, '#dccaa0': mix(P.track, P.line, .3),
  '#d3c197': mix(P.track, P.line, .5), '#cebd93': mix(P.track, P.line, .6), '#bfae84': P.line, '#b5a57c': P.line, '#b0a078': mix(P.line, P.edge, .3), '#a69770': mix(P.line, P.edge, .5), '#a2936d': mix(P.line, P.edge, .6), '#9f906a': mix(P.line, P.edge, .7), '#8d7f5c': P.edge, '#807353': mix(P.edge, P.mid, .4),
  '#796d4e': P.mid, '#72684a': P.mid, '#6e6347': P.mid, '#6a6044': P.mid, '#5a5138': P.soft, '#4d4630': mix(P.soft, P.ink, .3), '#463f2b': mix(P.soft, P.ink, .45),
  ...Object.fromEntries(['#17190a', '#1b1c0d', '#0c0d04', '#0e0f05', '#0f1005', '#0f1105', '#101206', '#131407'].map((h) => [h, P.dark ? { b: P.foot, t: P.ink } : P.ink])), '#14170a': P.dark ? { b: P.card, t: P.night } : P.night, '#1d200f': P.panel, '#12140c': P.night, '#0e100a': P.night, '#10120a': P.night,
  '#98481f': { b: P.fill, t: P.brand }, '#a65529': P.curtain, '#dd9b33': P.accent, '#e8bd70': mix(P.accent, P.pale, .35), '#e8ae52': { b: P.accent === P.ink ? P.fill : P.accent, t: P.nightLink }, '#d3b483': mix(P.track, P.line, .5), '#dfc994': mix(P.track, P.line, .3), '#ecd3a0': P.pale, '#efdcb2': mix(P.pale, P.card, .3),
  '#fff0ce': { b: P.nightBtn, t: P.onNight }, '#fff3da': { b: P.nightBtn, t: P.onNight }, '#fff6e2': P.onNight, '#d5c79c': P.nightSoft, '#cbbf98': P.nightSoft, '#f6ddb4': P.nightSoft, '#f0cfa2': P.nightSoft, '#f5dcb6': P.nightSoft, '#ffe2ae': P.high, '#ffe08a': P.nightLink,
  '#38371a': P.map[0], '#262515': P.map[0], '#887f4a': P.map[2], '#e6dab2': P.map[3], '#a3341f': '#a3261a' });
/* the shading over photos belongs to each photo, so no palette touches it */
const PHOTO = new Set(['#101a1c', '#0e181a', '#101e1e', '#17120c', '#18323e', '#0e1a2a', '#0c1a1a', '#122630', '#4c7283', '#4c6379', '#5d5a35']);
const TABLE = Object.fromEntries(KEYS.map((k) => [k, exact(PALETTES[k])])), used = new Map(), odd = new Set();
const answer = (k, h, role) => { const v = TABLE[k][h]; if (!v) return h; return typeof v === 'string' ? v : v[role]; };
const token = (h, role) => { h = full(h); if (PHOTO.has(h) || h === '#000000') return null; if (!TABLE[DEFAULT][h]) odd.add(h); const id = `--${role}-${h.slice(1)}`; used.set(id, [h, role]); return id; };

/* a color's job is read from the property it sits in */
const prop = (s, i) => { let d = 0; for (let j = i - 1; j >= 0; j--) { const c = s[j]; if (c === ')') d++; else if (c === '(') d--; else if (d <= 0 && (c === ';' || c === '{' || c === '"' || c === "'" || c === '`')) { return s.slice(j + 1, i).split(':')[0].trim().toLowerCase(); } } return s.slice(0, i).split(':')[0].trim().toLowerCase(); };
const job = (p) => /^(background|--(?!ink|soft|deep)|fill)/.test(p) || p === '--white' ? 'b' : 't';
const urls = new Map();
function css(s, forced) {
  s = s.replace(/url\("data:image\/svg\+xml,[^"]*%23[0-9a-fA-F]{6}[^"]*"\)/g, (u) => { if (!urls.has(u)) urls.set(u, `--u-${urls.size}`); return `var(${urls.get(u)})`; });
  return s.replace(/rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)\s*(?:[,/]\s*([\d.]+%?|calc\([^()]*(?:\([^()]*\)[^()]*)*\))\s*)?\)|#(?:[0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b(?![-\w])/g, (m, r, g, b, a, at) => { const h = m[0] === '#' ? full(m) : hex([+r, +g, +b]), id = token(h, forced || job(prop(s, at))); return id ? `rgb(var(${id})${a ? '/' + a : ''})` : m; });
}
/* text on a button follows the button, and what a button does under the pointer is the palette's own */
const words = /(^|[;{])color:(?:#17190a|var\(--ink\)|#fffaee|#fff)(?=[;}])/g, on = (bg, name) => (s) => s.replace(new RegExp('\\{[^{}]*background(?:-color)?:(?:' + bg + ')(?=[;}])[^{}]*\\}', 'g'), (r) => r.replace(words, '$1color:var(' + name + ')'));
/* which button is it: one on a photo, one inside a colored panel, one in a dark panel, or something chosen */
const KIND = [[/checked|aria-pressed=true|slider-thumb|range-thumb|\.rng:after|\.br-map-b/, 'sel'], [/\.c-out \.btn/, 'nb']], LITE = [[/\.hero \.solid$|\.lo-a \.btn$|^\.bar \.btn$/, 'lite'], [/\.co-b \.btn$|\.pr-o \.btn$/, 'inv']];
const rules = (s) => s.replace(/([^{};]*)\{([^{}]*)\}/g, (m, q, body) => { q = q.trim(); const hit = (L) => (L.find(([re]) => re.test(q)) || [])[1]; let n;
  if (/background(-color)?:var\(--deep\)/.test(body)) { n = hit(KIND) || 'fill'; body = body.replace(/background(-color)?:var\(--deep\)/g, 'background$1:var(--' + n + ')').replace(/(^|[;{])color:#fffaee/g, '$1color:var(--on-' + n + ')'); if (n !== 'fill' && !/(^|;)color:/.test(body) && /checked|aria-pressed/.test(q)) body += ';color:var(--on-' + n + ')'; if (/\.vt\.on b/.test(q)) body += ';color:var(--on-fill)'; return m.slice(0, m.indexOf('{')) + '{' + body + '}'; }
  if (/background:#fffaee/.test(body) && (n = hit(LITE))) return m.slice(0, m.indexOf('{')) + '{' + body.replace('background:#fffaee', 'background:var(--' + n + ')').replace('color:var(--ink)', 'color:var(--on-' + n + ')') + '}'; return m; });
const onFill = (s) => rules([on('#fff0ce|#fff3da', '--on-night'), on('#fff|#ffffff', '--on-white'), on('var\\(--ink\\)', '--on-ink')].reduce((v, f) => f(v), s.replace(/(\.btn\.solid:hover|\.pair:hover \.btn|\.nx button:hover)\{background:var\(--ink\)/g, '$1{background:var(--over)')));
const list = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? list(path.posix.join(d, e.name)) : [path.posix.join(d, e.name)]);
const once = (s, a, b) => { if (!s.includes(a)) throw new Error('not found: ' + a.slice(0, 80)); return s.replace(a, b); };

fs.rmSync(OUT, { recursive: true, force: true }); let pages = 0;
fs.cpSync(HOME + '/assets', OUT + '/assets', { recursive: true }); 
for (const f of list(IN)) { const rel = f.slice(IN.length + 1), to = path.join(OUT, rel); fs.mkdirSync(path.dirname(to), { recursive: true });
  if (/\.(css|html|js)$/.test(rel) && !rel.startsWith('assets/') && rel !== 'house.js') { let s = fs.readFileSync(f, 'utf8');
    if (rel.endsWith('.css')) s = css(onFill(s));
    if (rel.endsWith('.html')) { pages++; const up = rel.includes('/') ? '../' : ''; s = s.replace(/(<style>)([\s\S]*?)(<\/style>)/g, (m, a, b, c) => a + css(onFill(b)) + c).replace(/(\sstyle=")([^"]*#[0-9a-fA-F]{3,6}[^"]*)"/g, (m, a, b) => a + css(b) + '"');
      s = once(s, '<link rel="stylesheet"', `<link rel="stylesheet" href="${up}colors.css"><script src="${up}colors.js"></script>\n<link rel="stylesheet"`); s = once(s, '</body>', `<script src="${up}colors-switch.js"></script>\n</body>`); }
    if (rel === 'main.js') { s = once(s, 'const h = el.dataset.ground, c =', 'const h = groundOf(el.dataset.ground, el), c ='); s = once(s, '[23, 25, 10]', 'inkNow'); s = once(s, 'skyStops = () => null', 'skyStops = () => PF[root.dataset.colors].sky || null'); }
    if (rel === 'areas.js') { s = once(s, 'linear-gradient(#f7e8c8,#fbf0d8 30%,#fcf3df 65%,#f7e9ca)', css('background:linear-gradient(#f7e8c8,#fbf0d8 30%,#fcf3df 65%,#f7e9ca)').slice(11)); s = once(s, '`assets/map/${', '`${mapDir}${'); }
    if (rel === 'listing.js') s = once(s, 'background:#f8eacc', css('background:#f8eacc'));
    fs.writeFileSync(to, s); } else fs.copyFileSync(f, to); }

/* the values behind every name, one block for each palette */
const trip = (h) => rgb(h).join(' '), fillOf = (k) => [PALETTES[k].fill, PALETTES[k].onFill];
const own = (k) => { const P = PALETTES[k]; return `--over:${P.over};--on-night:${P.nightOn};--on-white:${P.dark ? P.ground : P.ink};--on-ink:${P.dark ? P.ground : '#ffffff'};${pairs({ sel: P.sel || [P.fill, P.onFill], nb: [P.nightBtn, P.nightOn], lite: P.lite || [P.card, P.ink], inv: P.inv || P.lite || [P.card, P.ink] })}color-scheme:${P.dark ? 'dark' : 'light'};`; };
const pairs = (o) => Object.entries(o).map(([k, [a, b]]) => `--${k}:${a};--on-${k}:${b};`).join('');
const block = (k) => `html[data-colors=${k}]{--fill:${fillOf(k)[0]};--on-fill:${fillOf(k)[1]};${own(k)}${[...used].map(([id, [h, r]]) => `${id}:${trip(answer(k, h, r))}`).join(';')}${[...urls].map(([u, id]) => `;${id}:${u.replace(/%23([0-9a-fA-F]{6})/g, (_, h) => '%23' + answer(k, '#' + h.toLowerCase(), 't').slice(1))}`).join('')}}`;
/* rules that only speak of a drafted scheme stay in build/, and so does the note above them */
const extra = fs.readFileSync('build/colors-extra.css', 'utf8').split('\n').filter((l) => { const n = [...l.matchAll(/data-colors=(\w+)/g)].map((m) => m[1]); return !n.length || l.includes(':not([data-colors') || n.some((k) => !DRAFTS.includes(k)); }).filter((l, i, L) => !l.startsWith('/*') || (L[i + 1] && !L[i + 1].startsWith('/*'))).join('\n');
fs.writeFileSync(path.join(OUT, 'colors.css'), `/* made by build/colors.mjs */\n${KEYS.map(block).join('\n')}\n` + extra);
const G = ['#f7e8c8', '#14170a', '#f4e1b9', '#efd8a9'], DATA = Object.fromEntries(KEYS.map((k) => [k, { name: PALETTES[k].name, g: Object.fromEntries(G.map((h) => [h, h === '#14170a' && PALETTES[k].dark ? PALETTES[k].night : answer(k, h, 'b')])), r: PALETTES[k].rooms || {}, sky: PALETTES[k].sky, ink: rgb(answer(k, '#17190a', 't')), dot: [fillOf(k)[0], PALETTES[k].ground, PALETTES[k].accent === PALETTES[k].ink ? '#17190a' : PALETTES[k].accent] }]));
for (const f of ['colors.js', 'colors-switch.js']) fs.writeFileSync(path.join(OUT, f), fs.readFileSync('build/' + f, 'utf8').replace('/*DATA*/{}', () => JSON.stringify(DATA)).replaceAll('/*DEFAULT*/', DEFAULT));
for (const k of KEYS) { const d = mapsOf(k); if (fs.existsSync(d)) fs.cpSync(d, path.join(OUT, 'assets/map' + (k === DEFAULT ? '' : '-' + k)), { recursive: true }); else console.log('no maps yet for', k); }

/* the website itself: the same pages with the default's values written in, and nothing to switch */
const K = DEFAULT, P = PALETTES[K], plain = (s) => s.replace(/rgb\(var\((--[bt]-[0-9a-f]{6})\)(\/[^)]*(?:\([^()]*\)[^()]*)*)?\)/g, (m, id, a) => { const h = answer(K, ...used.get(id)); return a ? `rgb(${trip(h)}${a})` : h; });
for (const f of list(IN)) { const rel = f.slice(IN.length + 1), to = path.join(HOME, rel); fs.mkdirSync(path.dirname(to), { recursive: true }); if (!/\.(css|html|js)$/.test(rel) || rel === 'house.js') { fs.copyFileSync(f, to); continue; }
  let s = plain(fs.readFileSync(path.join(OUT, rel), 'utf8')).replace(/<script src="(\.\.\/)?colors(-switch)?\.js"><\/script>\n?/g, (m, up, sw) => sw ? '' : '\n').replace(/\n\n(<link rel="stylesheet")/, '\n$1').replace(/<section class="([^"]*)"([^>]*)data-ground="(#[0-9a-f]{6})"/g, (m, cl, mid, h) => { const room = Object.keys(DATA[K].r).find((k) => cl.split(' ').includes(k)); return `<section class="${cl}"${mid}data-ground="${room ? DATA[K].r[room] : DATA[K].g[h] || h}"`; });
  if (rel === 'main.js') { s = once(s, 'groundOf(el.dataset.ground, el)', 'el.dataset.ground'); s = once(s, 'inkNow', JSON.stringify(DATA[K].ink)); s = once(s, 'PF[root.dataset.colors].sky || null', JSON.stringify(DATA[K].sky || null)); } if (rel === 'areas.js') s = once(s, '`${mapDir}${', '`assets/map/${');
  if (/groundOf|inkNow|mapDir|var\(--[bt]-[0-9a-f]{6}/.test(s)) throw new Error('something still switches in ' + rel); fs.writeFileSync(to, s); }
const mine = fs.readFileSync('build/colors-extra.css', 'utf8').split('\n').filter((l) => /^(html|@media \(hover)/.test(l) && (l.startsWith('html:not([data-colors') ? !l.split(') ')[0].includes(K) : l.includes(K)) && !l.includes('recolor')).join('\n').replace(new RegExp('html((?::not\\(\\.\\w+\\))?)\\[data-colors=' + K + '\\]', 'g'), 'html:root$1').replace(/html:(?:is|not)\(\[data-colors[^)]*\)/g, 'html:root').replace(/html\[data-colors=\w+\]\{[^}]*\}/g, '');
if (mine.includes('data-colors')) throw new Error('a color rule still names a scheme: ' + mine.match(/.{0,60}data-colors.{0,60}/)[0]);
fs.writeFileSync(HOME + '/colors.css', `/* ${P.name}. Made by build/colors.mjs */\nhtml:root{--fill:${fillOf(K)[0]};--on-fill:${fillOf(K)[1]};${own(K)}${[...urls].map(([u, id]) => `${id}:${u.replace(/%23([0-9a-fA-F]{6})/g, (_, h) => '%23' + answer(K, '#' + h.toLowerCase(), 't').slice(1))}`).join(';')}}\n${mine}\n`);
const icon = HOME + '/assets/logo/icon.svg'; fs.writeFileSync(icon, fs.readFileSync(icon, 'utf8').replace(/(<rect[^>]*fill=")#\w+/, '$1' + fillOf(K)[0]).replace(/stroke="#\w+/, 'stroke="' + fillOf(K)[1]));
fs.cpSync(mapsOf(K), HOME + '/assets/map', { recursive: true });
for (const d of [OUT, HOME]) for (const [was, now] of Object.entries(MOVED)) fs.writeFileSync(`${d}/${was}.html`, `<!doctype html>\n<html lang="en">\n<meta charset="utf-8">\n<meta name="robots" content="noindex">\n<title>Peach Freeman</title>\n<link rel="canonical" href="${now}.html">\n<script>location.replace('${now}.html' + location.search + location.hash)</script>\n<meta http-equiv="refresh" content="0; url=${now}.html">\n<p><a href="${now}.html">This page moved</a></p>\n</html>\n`);
console.log(pages, 'pages,', used.size, 'colors named,', urls.size, 'icons;', 'left as they are:', [...odd].join(' ') || 'none');
