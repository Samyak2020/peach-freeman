/* The sample homes. One list makes the cards in Browse, the pins on its map, the homes on each area page and a page for every home:  node build/homes.mjs, then stamp.mjs, then colors.mjs
   A listing feed replaces HOMES later. Homes 1 to 8 have their own pages in base/; the rest are made here from the same sets of photos. */
import fs from 'fs';
const AREAS = { henderson: ['Henderson', 1], summerlin: ['Summerlin', 2], 'north-las-vegas': ['North Las Vegas', 3], 'enterprise-southwest': ['Enterprise and Southwest', 4], 'centennial-hills': ['Centennial Hills', 6] };
export const FIRST = 12, ON_AREA = 8;                  // how many homes Browse and an area page show before "Show more" or "See all"

/* photo sets: [page the text comes from, outside photo, where to look in it on a card, on its page, once it has moved aside, what it shows,  inside photo, where to look, what it shows on the card, what it shows on its page] */
const SETS = {
  folded: [1, 'house-folded', '50% 60%', '50% 60%', '30% 60%', 'A stone and glass home with a folded roof', '1648775933902', '50% 55%', 'Its timber living room and kitchen', 'The timber living room and kitchen'],
  palms: [2, '1540321975033', '64% 70%', '50% 84%', '66% 80%', 'A white home with tall palms', '1721932423849', '70% 50%', 'Its living room', 'The living room'],
  mountain: [3, 'house-mountain', '50% 46%', '50% 56%', '50% 56%', 'A stucco home at the foot of a mountain', 'room-glass', '80% 50%', 'Its living room, open to the hills', 'The living room, open to the hills'],
  boulders: [4, 'house-boulders', '60% 55%', '50% 62%', '62% 60%', 'A timber home behind a garden of boulders', '1793362584816', '15% 50%', 'Its dining corner', 'The dining corner'],
  door: [5, '1559006863', '50% 72%', '50% 60%', '50% 62%', 'A plaster home with a timber front door', '1601276174812', '50% 60%', 'Its bedroom in morning light', 'The bedroom in morning light'],
  white: [6, 'house-white', '50% 60%', '50% 42%', '50% 45%', 'A white three-story home', 'room-timber', '55% 50%', 'Its living room with a timber ceiling', 'The living room with a timber ceiling'],
  clay: [7, 'house-clay', '70% 55%', '60% 64%', '64% 62%', 'A clay-walled desert home in evening light', 'room-desert', '60% 50%', 'Its windows looking over the desert', 'The windows looking over the desert'],
  black: [8, '1648775933902', '92% 50%', '60% 40%', '78% 45%', 'A timber kitchen under a wood ceiling', '1624213647811', '50% 55%', 'Its black front door', 'The black front door'],
  hill: [7, 'house-hill', '50% 62%', '50% 60%', '56% 60%', 'A white desert home with a covered porch and a Joshua tree', 'room-desert', '30% 50%', 'Its windows looking over the desert', 'The windows looking over the desert',
    { say: 'A single-story desert home with a covered porch and a Joshua tree out front.', up: ['up-clay', 'The clay walls in evening light', 'up-hill', 'The Joshua tree and the porch'], out: ['<li>Walled yard</li><li>Two stories</li>', '<li>Covered porch</li><li>Joshua tree</li>'] }],
  stone: [1, '1785024773247', '50% 60%', '50% 62%', '50% 60%', 'A low stone home between two palms', '1648775933902', '30% 60%', 'Its living room under a timber ceiling', 'The living room under a timber ceiling', { say: 'A low stone home between two palms, with the hills behind it.' }]
};
/* the same set, led by a photo of a room instead */
const turned = (k, card, page, side, shows, back, on) => { const s = SETS[k]; return [s[0], s[6], card, page, side, shows, s[1], back, on, on.replace(/^Its /, 'The '), s[10]]; };
Object.assign(SETS, {
  glass: turned('mountain', '60% 50%', '50% 50%', '50% 50%', 'A living room with a wall of windows', '50% 46%', 'Its front, at the foot of a mountain'),
  timber: turned('white', '55% 50%', '50% 50%', '55% 50%', 'A living room under a timber ceiling', '50% 60%', 'Its balconies'),
  windows: turned('boulders', '30% 50%', '50% 50%', '30% 50%', 'A living room with four tall windows', '60% 55%', 'Its garden of boulders'),
  fig: turned('palms', '45% 50%', '50% 50%', '45% 50%', 'A living room with two big windows', '64% 70%', 'Its front lawn and palms')
});
/* [number, area, photo set, where its pin stands, beds, baths, type, what it has, the line under the card] in the order Browse shows them */
const H = (n, area, set, at, beds, baths, type, has, say = '') => ({ n, area, set, at, beds, baths, type, has, say: say || has.toLowerCase().replace('no hoa', 'no HOA').replace('rv parking', 'RV parking').replace(', luxury', '') });
export const HOMES = [
  H(1, 'henderson', 'folded', [560, 1130], 4, 3, 'House', 'Pool, Single story, Luxury'),
  H(2, 'summerlin', 'palms', [70, 640], 3, 2, 'House', 'Single story, Garage'),
  H(3, 'north-las-vegas', 'mountain', [455, 470], 4, 3, 'House', 'Garage, Casita'),
  H(4, 'enterprise-southwest', 'boulders', [268, 978], 5, 4, 'House', 'Pool, Garage, Luxury'),
  H(5, 'henderson', 'door', [745, 985], 3, 2, 'House', 'Single story, No HOA, RV parking'),
  H(6, 'centennial-hills', 'white', [250, 390], 3, 2, 'Townhouse', 'Garage, New build', 'townhouse, garage, new build'),
  H(7, 'summerlin', 'clay', [120, 750], 2, 1, 'House', 'No HOA', 'two story, no HOA'),
  H(8, 'enterprise-southwest', 'black', [372, 1118], 4, 3, 'House', 'New build, Garage, Solar'),
  H(9, 'henderson', 'hill', [845, 950], 3, 2, 'House', 'Single story, No HOA'),
  H(10, 'enterprise-southwest', 'stone', [445, 1025], 4, 3, 'House', 'Pool, Single story'),
  H(13, 'north-las-vegas', 'timber', [585, 470], 3, 2, 'Townhouse', 'Garage, New build', 'townhouse, garage, new build'),
  H(12, 'summerlin', 'windows', [150, 868], 4, 3, 'House', 'Pool, Garage'),
  H(11, 'centennial-hills', 'fig', [222, 350], 3, 2, 'House', 'Single story, Garage'),
  H(14, 'henderson', 'mountain', [640, 910], 4, 3, 'House', 'Garage, Casita'),
  H(15, 'henderson', 'palms', [700, 890], 3, 2, 'House', 'Single story, Garage'),
  H(16, 'henderson', 'clay', [890, 1010], 2, 1, 'House', 'No HOA', 'two story, no HOA'),
  H(17, 'henderson', 'white', [560, 1020], 3, 2, 'Townhouse', 'Garage, New build', 'townhouse, garage, new build'),
  H(18, 'henderson', 'boulders', [600, 1200], 5, 4, 'House', 'Pool, Garage, Luxury'),
  H(19, 'henderson', 'glass', [880, 1130], 4, 3, 'House', 'Garage, Casita'),
  H(20, 'henderson', 'stone', [480, 1200], 4, 3, 'House', 'Pool, Single story'),
  H(21, 'summerlin', 'folded', [115, 690], 4, 3, 'House', 'Pool, Single story, Luxury'),
  H(22, 'north-las-vegas', 'door', [570, 330], 3, 2, 'House', 'Single story, No HOA, RV parking'),
  H(23, 'north-las-vegas', 'hill', [700, 380], 3, 2, 'House', 'Single story, No HOA'),
  H(24, 'enterprise-southwest', 'white', [215, 1090], 3, 2, 'Townhouse', 'Garage, New build', 'townhouse, garage, new build'),
  H(25, 'centennial-hills', 'mountain', [275, 435], 4, 3, 'House', 'Garage, Casita'),
  H(26, 'centennial-hills', 'clay', [272, 345], 2, 1, 'House', 'No HOA', 'two story, no HOA')
];

const many = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`, name = (h) => AREAS[h.area][0], rooms = (h) => `${many(h.beds, 'bed')}, ${many(h.baths, 'bath')}`;
const photos = (h, up, eager) => { const s = SETS[h.set]; return `<div class="ph"><a href="${up}listing-${h.n}.html" data-home="${s[3]}" aria-label="Property name, ${name(h)}"><img src="${up}assets/photos/${s[1]}-1000.webp" style="object-position:${s[2]}" alt="${s[5]}"${eager ? '' : ' loading="lazy"'}><img class="inn" src="${up}assets/photos/${s[6]}-1000.webp" style="object-position:${s[7]}" alt="${s[8]}" loading="lazy"></a></div>`; };
const open = (h, i) => `<li class="home" data-i="${i}" data-area="${name(h)}" data-slug="${h.area}" data-beds="${h.beds}" data-baths="${h.baths}" data-type="${h.type}" data-has="${h.has}">`;
const card = (h, i = HOMES.indexOf(h), eager = i < 2) => `        ${open(h, i)}
          ${photos(h, '', eager)}
          <p class="cap"><b>Property name</b><b>$000,000</b><span>${name(h)}</span><span>Listing firm</span></p>
          <p class="br-more"><span>${rooms(h)}, ${h.say}</span><button type="button" data-talk="write" data-send>Send to Peach</button></p>
        </li>`;
const edit = (file, ...R) => { let s = fs.readFileSync(file, 'utf8'); for (const [re, to] of R) { if (!(typeof re === 'string' ? s.includes(re) : (re.lastIndex = 0, re.test(s)))) throw new Error(`${file}: nothing matches ${String(re).slice(0, 80)}`); s = typeof re === 'string' ? s.split(re).join(to) : s.replace(re, typeof to === 'function' ? to : () => to); } fs.writeFileSync(file, s); };

/* ---------- Browse: the cards and the pins ---------- */
const say = '        <li class="br-say"><p>Send me any listing that catches your eye, and I\'ll tell you what I see.</p></li>';
const list = HOMES.map((h, i) => card(h, i)); list.splice(4, 0, say);
edit('base/search.html',
  [/<ul class="br-grid">[\s\S]*?\n      <\/ul>/, `<ul class="br-grid">\n${list.join('\n')}\n      </ul>`],
  [/    <button type="button" class="vp vh"[\s\S]*<\/button>\n(?=  <\/div>)/, HOMES.map((h, i) => { const s = SETS[h.set]; return `    <button type="button" class="vp vh" data-x="${h.at[0]}" data-y="${h.at[1]}" data-i="${i}" aria-label="Show the home in ${name(h)}"><img src="assets/photos/${s[1]}-1000.webp" style="object-position:${s[2]}" alt=""${i < FIRST ? '' : ' loading="lazy"'}></button>\n`; }).join('')],
  [/<b>\d+ sample homes<\/b>/, `<b>${HOMES.length} sample homes</b>`], [/Show \d+ homes<\/button>/g, `Show ${HOMES.length} homes</button>`]);

/* ---------- each area page: its homes, after the landmarks and before what homes cost ---------- */
for (const [slug, [area]] of Object.entries(AREAS)) {
  const L = HOMES.filter((h) => h.area === slug), html = `<!-- homes: written by build/homes.mjs -->
  <section class="hs" id="homes" aria-labelledby="hs-h">
    <h2 id="hs-h">Homes for sale here</h2>
    <ul>
${L.slice(0, ON_AREA).map((h, i) => `      ${open(h, i)}
        ${photos(h, '../')}
        <p class="cap"><b>Property name</b><b>$000,000</b><span>${rooms(h)}</span><span>Listing firm</span></p>
      </li>`).join('\n')}
    </ul>${L.length > ON_AREA ? `
    <p class="hs-a"><a class="btn solid" href="../search.html#${slug}">See all ${L.length} homes</a></p>` : ''}
  </section>
  <!-- /homes -->

  `;
  edit(`base/areas/${slug}.html`, [/(?:<!-- homes:[\s\S]*?<!-- \/homes -->\s*)?(?=<section class="co")/, html]);
}

/* ---------- a page for each home after the eighth ---------- */
const img = (n, at, alt, sizes, end) => `<img src="assets/photos/${n}.webp" srcset="assets/photos/${n}-1000.webp 1000w, assets/photos/${n}.webp 2000w" sizes="${sizes}" style="object-position:${at}" alt="${alt}" ${end}>`;
for (const h of HOMES.filter((x) => x.n > 8)) {
  const s = SETS[h.set], base = HOMES.find((x) => x.n === s[0]), was = name(base), area = name(h), file = `base/listing-${h.n}.html`, x = s[10] || {};
  fs.copyFileSync(`base/listing-${s[0]}.html`, file);
  const map = fs.readFileSync(`base/listing-${AREAS[h.area][1]}.html`, 'utf8').match(/<section class="wh"[\s\S]*?<\/section>/)[0]
    .replace(/(class="vp vh on" data-x=")[^"]*(" data-y=")[^"]*("><img src="assets\/photos\/)[^"]*(" style="object-position:)[^"]*/, (m, a, b, c, d) => a + h.at[0] + b + h.at[1] + c + s[1] + '-1000.webp' + d + s[2]);
  const near = [...HOMES.filter((y) => y.area === h.area && y.n !== h.n), ...HOMES.filter((y) => y.area !== h.area)].filter((y) => SETS[y.set][1] !== s[1]).slice(0, 3);
  edit(file,
    [`<main id="main" data-n="${s[0]}">`, `<main id="main" data-n="${h.n}">`], [`if (k === '${s[0]}')`, `if (k === '${h.n}')`],
    [/<section class="wh"[\s\S]*?<\/section>/, map], [`or sale in ${was}`, `or sale in ${area}`], [`data-text="Property name, ${was}"`, `data-text="Property name, ${area}"`],
    [/<div class="op-p" data-side="[^"]*"><img[^>]*>/, `<div class="op-p" data-side="${s[4]}">${img(s[1], s[3], s[5], '100vw', 'fetchpriority="high"')}`],
    [/data-img="assets\/photos\/[^"]*(?="[^>]*data-text)/g, `data-img="assets/photos/${s[1]}-1000.webp`],
    [/<button type="button" class="sh" data-view="1"[\s\S]*?<\/button>/, `<button type="button" class="sh" data-view="1" aria-label="See this photo larger: ${s[9]}">${img(s[6], s[7], s[9], '(max-width:820px) 100vw, 54vw', 'loading="lazy"')}</button>`],
    [/<b>\d<\/b> beds?/, `<b>${h.beds}</b> bed${h.beds > 1 ? 's' : ''}`], [/<b>\d<\/b> baths?/, `<b>${h.baths}</b> bath${h.baths > 1 ? 's' : ''}`],
    [/(<dt>Bedrooms<\/dt><dd>)\d/, (m, a) => a + h.beds], [/(<dt>Bathrooms<\/dt><dd>)\d/, (m, a) => a + h.baths],
    [/(<section class="mo"[\s\S]*?<ul>)[\s\S]*?(\n    <\/ul>)/, (m, a, b) => a + '\n' + near.map((y) => card(y, HOMES.indexOf(y), false)).join('\n') + b],
    [/<div class="s-ph"><img[^>]*>/, `<div class="s-ph">${img(s[1], s[4], s[5], '100vw', 'loading="lazy"')}`],
    ...(x.say ? [[fs.readFileSync(file, 'utf8').match(/<div class="op-x"><p class="lead">([^<]*)/)[1], x.say]] : []),
    ...(x.up ? [[x.up[0] + '.webp', x.up[2] + '.webp'], [x.up[1], x.up[3]]] : []), ...(x.out ? [x.out] : []));
}
console.log(HOMES.length, 'homes,', Object.keys(AREAS).map((a) => `${a} ${HOMES.filter((h) => h.area === a).length}`).join(', '));
