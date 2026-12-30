/* The sample homes. One list makes the cards in Browse, the pins on its map, the homes on the homepage, the Buy page and each area page, and a page for every home:  node build/homes.mjs, then stamp.mjs, then colors.mjs
   A listing feed replaces HOMES later. Homes 1 to 8 have their own pages in base/, kept in step with the list; the rest are copied here from a home in the same area. */
import fs from 'fs';
const AREAS = { henderson: ['Henderson', 1], summerlin: ['Summerlin', 2], 'north-las-vegas': ['North Las Vegas', 3], 'enterprise-southwest': ['Enterprise and Southwest', 4], 'centennial-hills': ['Centennial Hills', 6] };
export const FIRST = 12, ON_AREA = 8;                  // how many homes Browse and an area page show before "Show more" or "See all"

/* photo sets, one for each kind of home. out: outside photo, where to look in it on a card, on its page, once it has moved aside, what it shows. in: inside photo, where to look, what it shows on the card, on its page.
   say: the first line on the page. up: two closer photos and what they show. has: what is inside, what is outside. Most are everyday homes; folded and boulders are the two luxury ones */
const SETS = {
  folded: { out: ['house-folded', '50% 60%', '50% 60%', '30% 60%', 'A stone and glass home with a folded roof'], in: ['1648775933902', '50% 55%', 'Its timber living room and kitchen', 'The timber living room and kitchen'],
    say: 'A stone and glass home with a folded roof, low against the desert hills.', up: [['up-folded', 'Agaves and palms by the front wall'], ['up-folded-in', 'A leather chair by the wood stove']], has: [['Timber ceiling', 'Wood stove', 'Kitchen open to the living room'], ['Desert planting', 'Stone walls']] },
  boulders: { out: ['house-boulders', '60% 55%', '50% 62%', '62% 60%', 'A timber home behind a garden of boulders'], in: ['1793362584816', '15% 50%', 'Its dining corner', 'The dining corner'],
    say: 'A long timber home behind a garden of boulders and agaves.', up: [['up-boulders', 'Boulders and agaves by the gate'], ['up-timber-in', 'A round chair in the morning sun']], has: [['Dining corner', 'Four tall windows', 'Stone floors'], ['Gated entry']] },
  tree: { out: ['house-tree', '66% 60%', '50% 70%', '62% 66%', 'A single-story home with a garage and a shade tree'], in: ['room-living', '40% 50%', 'Its living and dining room', 'The living and dining room'],
    say: 'A single-story home with a two-car garage and a shade tree out front.', up: [['up-tree', 'The shade tree and the rock garden'], ['up-living-in', 'The dining table by the window']], has: [['Wood floors', 'Ceiling fan', 'Dining corner'], ['Shade tree', 'Rock garden']] },
  new: { out: ['house-new', '56% 50%', '50% 60%', '56% 55%', 'A new two-story home with a garage'], in: ['room-family', '40% 50%', 'Its living room, open to the kitchen', 'The living room, open to the kitchen'],
    say: 'A new two-story home with a small front porch and a two-car garage.', up: [['up-new', 'The front door and porch'], ['up-family-in', 'The fireplace']], has: [['Kitchen open to the living room', 'Gas fireplace', 'Carpet'], ['Two stories', 'Front porch']] },
  palm: { out: ['house-palm', '50% 82%', '50% 80%', '50% 78%', 'A stucco home behind two palms'], in: ['1601276174812', '50% 60%', 'Its bedroom in morning light', 'The bedroom in morning light'],
    say: 'A single-story stucco home behind two tall palms.', up: [['up-palm', 'The front door, behind the palms'], ['up-door-in', 'Morning light across the bed']], has: [['Blinds on every window', 'Room for a big bed', 'Morning light'], ['Two tall palms', 'Rock yard']] },
  row: { out: ['house-row', '50% 80%', '50% 78%', '50% 72%', 'A stucco home in a row of three'], in: ['room-bed', '60% 50%', 'Its bedroom', 'The bedroom'],
    say: 'A two-story stucco home on a street of homes like it, with a tile roof and a rock front yard.', up: [['up-row', 'The front porch and the tile roof'], ['up-bed-in', 'Sunlight on the bedroom carpet']], has: [['Carpet in the bedrooms', 'Big bedroom window', 'Neutral walls'], ['Two stories', 'Tile roof']] },
  yard: { out: ['house-yard', '12% 60%', '40% 60%', '20% 60%', 'A single-story desert home with a rock yard'], in: ['1721932423849', '70% 50%', 'Its living room', 'The living room'],
    say: 'A single-story desert home with agaves and a rock front yard.', up: [['up-yard', 'Agaves beside the driveway'], ['up-palms-in', 'A chair and a fig tree by the window']], has: [['Wood floors', 'Two big windows', 'White walls'], ['Rock yard', 'Tile roof']] },
  single: { out: ['house-single', '45% 50%', '50% 60%', '50% 55%', 'A new single-story home with a two-car garage'], in: ['room-kitchen', '40% 50%', 'Its kitchen', 'The kitchen'],
    say: 'A new single-story home with stone trim and a two-car garage.', up: [['up-single', 'The front porch and the stone trim'], ['up-kitchen-in', 'The stove and the island']], has: [['White kitchen', 'Island', 'Doors to the backyard'], ['Stone trim', 'Wide driveway']] },
  cactus: { out: ['house-cactus', '50% 60%', '50% 66%', '50% 62%', 'A tile-roofed home with cactuses in the front yard'], in: ['room-family', '40% 50%', 'Its living room, open to the kitchen', 'The living room, open to the kitchen'],
    say: 'A single-story home with a tile roof and a front yard full of cactuses.', up: [['up-cactus', 'The arched front entry'], ['up-family-in', 'The fireplace']], has: [['Kitchen open to the living room', 'Gas fireplace', 'Carpet'], ['Tile roof', 'Desert planting']] },
  tile: { out: ['house-tile', '50% 60%', '50% 60%', '50% 60%', 'A white two-story home with a red tile roof'], in: ['room-living', '40% 50%', 'Its living and dining room', 'The living and dining room'],
    say: 'A larger two-story home with white walls, a red tile roof and a garage on each side.', up: [['up-tile', 'The front door and the lanterns'], ['up-living-in', 'The dining table by the window']], has: [['Wood floors', 'Ceiling fan', 'Dining corner'], ['Two stories', 'Red tile roof']] },
  hill: { out: ['house-hill', '50% 62%', '50% 60%', '56% 60%', 'A white desert home with a covered porch and a Joshua tree'], in: ['room-desert', '30% 50%', 'Its windows looking over the desert', 'The windows looking over the desert'],
    say: 'A single-story desert home with a covered porch and a Joshua tree out front.', up: [['up-hill', 'The Joshua tree and the porch'], ['up-hill-in', 'The windows looking over the desert']], has: [['Windows on two sides', 'Desert views', 'Reading corner'], ['Covered porch', 'Joshua tree']] },
  stone: { out: ['1785024773247', '50% 60%', '50% 62%', '50% 60%', 'A low stone home between two palms'], in: ['1648775933902', '30% 60%', 'Its living room under a timber ceiling', 'The living room under a timber ceiling'],
    say: 'A low stone home between two palms, with the hills behind it.', up: [['up-folded', 'Agaves and palms by the front wall'], ['up-folded-in', 'A leather chair by the wood stove']], has: [['Timber ceiling', 'Wood stove', 'Kitchen open to the living room'], ['Desert planting', 'Stone walls']] },
  white: { out: ['house-white', '50% 60%', '50% 42%', '50% 45%', 'A white three-story home'], in: ['room-timber', '55% 50%', 'Its living room with a timber ceiling', 'The living room with a timber ceiling'],
    say: 'A white home on three levels, with balconies that catch the evening.', up: [['up-white', 'The balcony and the upper floors'], ['up-white-in', 'A leather sofa under the timber ceiling']], has: [['High timber ceiling', 'Wall of windows', 'Room for a big sofa'], ['Balconies']] },
  mountain: { out: ['house-mountain', '50% 46%', '50% 56%', '50% 56%', 'A stucco home at the foot of a mountain'], in: ['room-glass', '80% 50%', 'Its living room, open to the hills', 'The living room, open to the hills'],
    say: 'A stucco home at the foot of the mountain, with desert planting up to the door.', up: [['up-mountain', 'The path up to the front door'], ['up-glass-in', 'The sofa under the big window']], has: [['Wall of windows', 'Timber ceiling', 'Room for a big sofa'], ['Tile roof']] },
  clay: { out: ['house-clay', '70% 55%', '60% 64%', '64% 62%', 'A clay-walled desert home in evening light'], in: ['room-desert', '60% 50%', 'Its windows looking over the desert', 'The windows looking over the desert'],
    say: 'A two-story clay home with a walled yard.', up: [['up-clay', 'The clay walls in evening light'], ['up-hill-in', 'The windows looking over the desert']], has: [['Windows on two sides', 'Desert views', 'Reading corner'], ['Walled yard', 'Two stories']] }
};
/* outside photos with a bright sky: on phones the "All homes" button lies on it and takes a dark edge */
const SKY = ['palm', 'yard', 'row', 'tree', 'tile', 'mountain'];

/* [number, area, photo set, where its pin stands, beds, baths, type, what it has, the line under the card, which shows its first two] in the order Browse shows them */
const H = (n, area, set, at, beds, baths, type, has, say = '') => ({ n, area, set, at, beds, baths, type, has, say: (say || has.toLowerCase().replace('no hoa', 'no HOA').replace('rv parking', 'RV parking').replace(', luxury', '')).split(', ').slice(0, 2).join(', ') });
export const HOMES = [
  H(1, 'henderson', 'folded', [560, 1130], 4, 3, 'House', 'Pool, Single story, Luxury'),
  H(2, 'summerlin', 'tree', [70, 640], 3, 2, 'House', 'Single story, Garage'),
  H(3, 'north-las-vegas', 'new', [455, 470], 4, 3, 'House', 'Garage, New build', 'two story, garage, new build'),
  H(4, 'enterprise-southwest', 'boulders', [268, 978], 5, 4, 'House', 'Pool, Garage, Luxury'),
  H(5, 'henderson', 'palm', [745, 985], 3, 2, 'House', 'Single story, No HOA, RV parking'),
  H(6, 'centennial-hills', 'row', [250, 390], 3, 2, 'House', 'Garage, Solar', 'two story, garage, solar'),
  H(7, 'summerlin', 'yard', [120, 750], 2, 2, 'House', 'Single story, No HOA'),
  H(8, 'enterprise-southwest', 'single', [372, 1118], 4, 3, 'House', 'Single story, Garage, New build'),
  H(9, 'henderson', 'cactus', [845, 950], 3, 2, 'House', 'Single story, Garage'),
  H(10, 'enterprise-southwest', 'tile', [445, 1025], 5, 4, 'House', 'Garage, Casita', 'two story, garage, casita'),
  H(13, 'north-las-vegas', 'white', [585, 470], 3, 2, 'Townhouse', 'Garage, New build', 'townhouse, garage, new build'),
  H(12, 'summerlin', 'mountain', [150, 868], 4, 3, 'House', 'Garage, Casita'),
  H(11, 'centennial-hills', 'palm', [222, 350], 3, 2, 'House', 'Single story, No HOA'),
  H(14, 'henderson', 'new', [640, 910], 4, 3, 'House', 'Garage, New build', 'two story, garage, new build'),
  H(15, 'henderson', 'single', [700, 890], 3, 2, 'House', 'Single story, Garage, New build'),
  H(16, 'henderson', 'tree', [890, 1010], 3, 2, 'House', 'Single story, Garage'),
  H(17, 'henderson', 'row', [560, 1020], 3, 2, 'House', 'Garage, Solar', 'two story, garage, solar'),
  H(18, 'henderson', 'boulders', [600, 1200], 5, 4, 'House', 'Pool, Garage, Luxury'),
  H(19, 'henderson', 'clay', [880, 1130], 2, 1, 'House', 'No HOA', 'two story, no HOA'),
  H(20, 'henderson', 'stone', [480, 1200], 4, 3, 'House', 'Pool, Single story'),
  H(21, 'summerlin', 'folded', [115, 690], 4, 3, 'House', 'Pool, Single story, Luxury'),
  H(22, 'north-las-vegas', 'tree', [570, 330], 3, 2, 'House', 'Single story, Garage'),
  H(23, 'north-las-vegas', 'hill', [700, 380], 3, 2, 'House', 'Single story, No HOA'),
  H(24, 'enterprise-southwest', 'white', [215, 1090], 3, 2, 'Townhouse', 'Garage, New build', 'townhouse, garage, new build'),
  H(25, 'centennial-hills', 'new', [275, 435], 4, 3, 'House', 'Garage, New build', 'two story, garage, new build'),
  H(26, 'centennial-hills', 'yard', [272, 345], 2, 2, 'House', 'Single story, No HOA')
];

const many = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`, name = (h) => AREAS[h.area][0], rooms = (h) => `${many(h.beds, 'bed')}, ${many(h.baths, 'bath')}`;
const pair = (s, up, eager) => `<img src="${up}assets/photos/${s.out[0]}-1000.webp" style="object-position:${s.out[1]}" alt="${s.out[4]}"${eager ? '' : ' loading="lazy"'}><img class="inn" src="${up}assets/photos/${s.in[0]}-1000.webp" style="object-position:${s.in[1]}" alt="${s.in[2]}" loading="lazy">`;
const photos = (h, up, eager) => `<div class="ph"><a href="${up}listing-${h.n}.html" data-home="${SETS[h.set].out[2]}" aria-label="Property name, ${name(h)}">${pair(SETS[h.set], up, eager)}</a></div>`;
const open = (h, i) => `<li class="home" data-i="${i}" data-area="${name(h)}" data-slug="${h.area}" data-beds="${h.beds}" data-baths="${h.baths}" data-type="${h.type}" data-has="${h.has}">`;
const card = (h, i = HOMES.indexOf(h), eager = i < 2) => `        ${open(h, i)}
          ${photos(h, '', eager)}
          <p class="cap"><b>Property name</b><b>$000,000</b><span>${name(h)}</span><span>Listing firm</span></p>
          <p class="br-more"><span>${rooms(h)}, ${h.say}</span><button type="button" data-talk="write" data-send>Send to Peach</button></p>
        </li>`;
const edit = (file, ...R) => { let s = fs.readFileSync(file, 'utf8'); for (const [re, to] of R) { if (!(typeof re === 'string' ? s.includes(re) : (re.lastIndex = 0, re.test(s)))) throw new Error(`${file}: nothing matches ${String(re).slice(0, 80)}`); if (re.lastIndex) re.lastIndex = 0; s = typeof re === 'string' ? s.split(re).join(to) : s.replace(re, typeof to === 'function' ? to : () => to); } fs.writeFileSync(file, s); };

/* ---------- Browse: the cards and the pins ---------- */
const say = '        <li class="br-say"><p>Send me any listing that catches your eye, and I\'ll tell you what I see.</p></li>';
const list = HOMES.map((h, i) => card(h, i)); list.splice(4, 0, say);
edit('base/search.html',
  [/<ul class="br-grid">[\s\S]*?\n      <\/ul>/, `<ul class="br-grid">\n${list.join('\n')}\n      </ul>`],
  [/    <button type="button" class="vp vh"[\s\S]*<\/button>\n(?=  <\/div>)/, HOMES.map((h, i) => { const s = SETS[h.set]; return `    <button type="button" class="vp vh" data-x="${h.at[0]}" data-y="${h.at[1]}" data-i="${i}" aria-label="Show the home in ${name(h)}"><img src="assets/photos/${s.out[0]}-1000.webp" style="object-position:${s.out[1]}" alt=""${i < FIRST ? '' : ' loading="lazy"'}></button>\n`; }).join('')],
  [/<b>\d+ sample homes<\/b>/, `<b>${HOMES.length} sample homes</b>`], [/Show \d+ homes<\/button>/g, `Show ${HOMES.length} homes</button>`]);

/* ---------- each area page: its homes, after the landmarks and before what homes cost ---------- */
for (const [slug, [area]] of Object.entries(AREAS)) {
  const L = HOMES.filter((h) => h.area === slug), html = `<!-- homes: written by build/homes.mjs -->
  <section class="hs" id="homes" aria-labelledby="hs-h">
    <h2 id="hs-h">Homes for Sale Here</h2>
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

/* ---------- the homes shown on the homepage and on the Buy page ---------- */
const byN = (n) => SETS[HOMES.find((h) => h.n === +n).set];
edit('base/index.html', [/(<a class="prop n-(?!mid)[^"]*" href="listing-(\d+)\.html[^"]*" data-home=")[^"]*("><span class="ph"><span class="zoom">)[\s\S]*?(?=<\/span><\/span>)/g, (m, a, n, b) => a + byN(n).out[2] + b + pair(byN(n), '')]);
edit('base/buy.html', [/(<div class="ph"><a href="listing-(\d+)\.html" data-home=")[^"]*(" aria-label="[^"]*">)([\s\S]*?)(?=<\/a>)/g, (m, a, n, b, was) => a + byN(n).out[2] + b + pair(byN(n), '', !/^<img[^>]*loading="lazy"/.test(was))]);

/* ---------- a page for each home ---------- */
const img = (n, at, alt, sizes, end) => `<img src="assets/photos/${n}.webp" srcset="assets/photos/${n}-1000.webp 1000w, assets/photos/${n}.webp 2000w" sizes="${sizes}" style="object-position:${at}" alt="${alt}" ${end}>`;
const li = (a) => a.map((x) => `<li>${x}</li>`).join('');
for (const h of HOMES) {
  const s = SETS[h.set], file = `base/listing-${h.n}.html`, from = AREAS[h.area][1], tags = h.has.split(', ');
  if (h.n > 8) fs.copyFileSync(`base/listing-${from}.html`, file);
  const was = fs.readFileSync(file, 'utf8'), id = was.match(/<main id="main" data-n="(\d+)"/)[1], lead = was.match(/<div class="op-x"><p class="lead">([^<]*)/)[1];
  const near = [...HOMES.filter((y) => y.area === h.area && y.n !== h.n), ...HOMES.filter((y) => y.area !== h.area)].filter((y, i, a) => y.set !== h.set && a.findIndex((z) => z.set === y.set) === i).slice(0, 3);
  const extras = ['Pool', 'Garage', 'Casita', 'RV parking', 'Solar', 'New build', 'No HOA'].filter((t) => tags.includes(t));
  edit(file,
    [`<main id="main" data-n="${id}">`, `<main id="main" data-n="${h.n}">`], [/<a class="op-b[^"]*"/, `<a class="op-b${SKY.includes(h.set) ? ' sky' : ''}"`], [`if (k === '${id}')`, `if (k === '${h.n}')`], [lead, s.say],
    [/<div class="op-p" data-side="[^"]*"><img[^>]*>/, `<div class="op-p" data-side="${s.out[3]}">${img(s.out[0], s.out[2], s.out[4], '100vw', 'fetchpriority="high"')}`],
    [/data-img="assets\/photos\/[^"]*(?="[^>]*data-text)/g, `data-img="assets/photos/${s.out[0]}-1000.webp`],
    [/<button type="button" class="sh" data-view="1"[\s\S]*?<\/button>/, `<button type="button" class="sh" data-view="1" aria-label="See this photo larger: ${s.in[3]}">${img(s.in[0], s.in[1], s.in[3], '(max-width:820px) 100vw, 54vw', 'loading="lazy"')}</button>`],
    ...s.up.map(([f, alt], i) => [new RegExp(`<button type="button" class="sh" data-view="${i + 2}"[\\s\\S]*?</button>`), `<button type="button" class="sh" data-view="${i + 2}" aria-label="See this photo larger: ${alt}"><img src="assets/photos/${f}.webp" alt="${alt}" loading="lazy"></button>`]),
    [/<div class="io"><ul>[\s\S]*?<\/ul><ul>[\s\S]*?<\/ul><\/div>/, `<div class="io"><ul>${li(s.has[0])}</ul><ul>${li([...extras.slice(0, 2), ...s.has[1]].slice(0, 3))}</ul></div>`],
    [/<b>\d<\/b> beds?/, `<b>${h.beds}</b> bed${h.beds > 1 ? 's' : ''}`], [/<b>\d<\/b> baths?/, `<b>${h.baths}</b> bath${h.baths > 1 ? 's' : ''}`],
    [/(<dt>Bedrooms<\/dt><dd>)\d/, (m, a) => a + h.beds], [/(<dt>Bathrooms<\/dt><dd>)\d/, (m, a) => a + h.baths], [/(<dt>Home type<\/dt><dd>)[^<]*/, (m, a) => a + h.type],
    [/(<dt>Parking<\/dt><dd>)[^<]*/, (m, a) => a + (tags.includes('RV parking') ? 'RV parking' : tags.includes('Garage') ? 'Garage' : '0 spaces')], [/(<dt>HOA<\/dt><dd>)[^<]*/, (m, a) => a + (tags.includes('No HOA') ? 'None' : '$000 a month')],
    [/(class="vp vh on" data-x=")[^"]*(" data-y=")[^"]*("><img src="assets\/photos\/)[^"]*(" style="object-position:)[^"]*/, (m, a, b, c, d) => a + h.at[0] + b + h.at[1] + c + s.out[0] + '-1000.webp' + d + s.out[1]],
    [/(<section class="mo"[\s\S]*?<ul>)[\s\S]*?(\n    <\/ul>)/, (m, a, b) => a + '\n' + near.map((y) => card(y, HOMES.indexOf(y), false)).join('\n') + b],
    [/<div class="s-ph"><img[^>]*>/, `<div class="s-ph">${img(s.out[0], s.out[3], s.out[4], '100vw', 'loading="lazy"')}`]);
}
console.log(HOMES.length, 'homes,', Object.keys(AREAS).map((a) => `${a} ${HOMES.filter((h) => h.area === a).length}`).join(', '));
