/* Puts the shared menu, footer and loan links into every page. Run it from the project folder after changing build/site.mjs:  node build/stamp.mjs, then node build/colors.mjs */
import fs from 'fs'; import path from 'path'; import { BROKERAGE as B, LENDER, PHONE, MENU, FOOTER, LOANS } from './site.mjs';
const ROOT = 'base', files = [...fs.readdirSync(ROOT), ...fs.readdirSync(ROOT + '/areas').map((f) => 'areas/' + f)].filter((f) => f.endsWith('.html'));
const CHEV = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
const MARK = '<svg class="mk" viewBox="-3.5 -98.5 73 98.5" aria-hidden="true"><path pathLength="1" d="M0 0V-62a33 33 0 0 1 66 0V0"/><path pathLength="1" d="M17 0v-49.5a24.5 24.5 0 0 1 49 0"/><path pathLength="1" d="M34 0v-37a16 16 0 0 1 32 0"/></svg>';
const EHO = '<svg class="eho" viewBox="0 0 64 58" aria-hidden="true"><path fill="currentColor" d="M32 0 0 16v9h6v33h52V25h6v-9L32 0Zm17 49H15V20.500L32 11.500l17 9V49Z"/><path fill="currentColor" d="M22 24h20v7H22zM22 36h20v7H22z"/></svg>';

const from = (file) => {                               // links and pictures as seen from this page
  const up = '../'.repeat(file.split('/').length - 1), me = file.replace('.html', '');
  const link = (p) => /^\w+:/.test(p) ? p : up + p.replace(/^([^#]+)(#.*)?$/, (m, a, b = '') => a + '.html' + b);
  return { up, me, link };
};
const header = (file) => {
  const { up, me, link } = from(file), own = /^listing-/.test(me) ? 'search' : me;
  const groups = MENU.map((g) => `
      <div class="how"><button type="button" aria-expanded="false" aria-controls="${g.id}"${g.links.some((l) => l[0] === own) ? ' class="in"' : ''}>${g.name}${CHEV}</button>
        <div class="drop" id="${g.id}"><div class="drop-in"><div class="hw-l">${g.links.map(([p, n, img, at, say]) => `
          <a href="${link(p)}" data-img="${up}${img}" data-at="${at}" data-say="${say}"${p === me ? ' aria-current="page"' : p === own ? ' aria-current="true"' : ''}>${n.replace("pre-approval", `<span class="nb">pre-approval</span>`)}</a>`).join('')}
        </div>${g === MENU[0] ? `<div class="hw-p" aria-hidden="true"></div>` : ""}</div></div></div>`).join("");
  return `<header class="top">
  <a class="brand" href="${me === "index" ? "#top" : link("index")}" aria-label="Peach Freeman, ${B.short}, ${me === "index" ? "back to top" : "home"}">
    ${MARK}<span class="ln" id="l1">PEACH</span><span class="ln" id="l2">FREEMAN</span><span class="ax">${B.short}</span>
  </a>
  <nav class="bar" aria-label="Main">
    <button class="menu" type="button" aria-expanded="false" aria-controls="links">Menu</button>
    <div class="links" id="links">${groups}
    </div>
    <a class="btn solid" href="${link('contact')}"${me === 'contact' ? ' aria-current="page"' : ''}>Book a call</a>
  </nav>
</header>`;
};
const footer = (file) => {
  const { up, me, link } = from(file);
  const logo = B.logo ? `<img src="${up}${B.logo}" alt="${B.short}">` : `<span class="todo">${B.short.split(' ')[0]} logo</span>`;
  return `<footer>
  <div class="f-top">
    <p class="f-say">My Focus <br>Is You</p>
    <nav class="f-nav" aria-label="Footer">${FOOTER.map(([h, L]) => `
      <div><h2>${h}</h2><ul>${L.map(([p, n]) => `<li><a href="${link(p)}"${p === me ? ' aria-current="page"' : ''}>${n}</a></li>`).join('')}</ul></div>`).join('')}
    </nav>
  </div>
  <div class="f-low">
    <!-- brokerage block: written in build/site.mjs -->
    <div class="f-axen">${logo}<p><b>${B.legal}</b><br>${B.address}</p></div>
    <div class="legal">
      <p>Peach Freeman, real estate agent with ${B.legal}. ${B.licenses}</p>
      <p>${LENDER}</p>
      <p class="todo">Las Vegas REALTORS MLS disclaimer goes here once listings are connected. Dual-capacity disclosure goes here once ${B.short.split(' ')[0]} and NEXA supply the wording.</p>
    </div>
    <p class="f-eho">${EHO}Equal Housing Opportunity</p>
    <a class="f-up" href="#top">Back to top</a>
  </div>
</footer>`;
};
const loans = (file) => {
  const { me, link } = from(file);
  return `<!-- loan links: written in build/site.mjs -->
  <nav class="ll" aria-labelledby="ll-h"><h2 id="ll-h">More About Home Loans</h2><ul>${LOANS.filter((l) => l[0] !== me).map(([p, n]) => `<li><a href="${link(p)}">${n}</a></li>`).join('')}</ul></nav>
  <!-- /loan links -->`;
};
let n = 0;
for (const f of files) {
  const at = path.join(ROOT, f), was = fs.readFileSync(at, 'utf8'); let s = was;
  const put = (re, text, must = true) => { if (!re.test(s)) { if (must) console.log('nothing to replace in', f, String(re).slice(0, 30)); return; } s = s.replace(re, () => text); };
  put(/<header class="top">[\s\S]*?<\/header>/, header(f)); put(/<footer>[\s\S]*?<\/footer>/, footer(f));
  put(/<div class="reach">[\s\S]*?<\/div>/, `<div class="reach"><a href="tel:${PHONE}">Call</a><a href="sms:${PHONE}">Text</a></div>`);
  put(/<!-- loan links[\s\S]*?<!-- \/loan links -->/, loans(f), false);
  // what a shared link shows: the page's own title and description. The picture needs the final web address, so it waits for launch
  const T = /<title>([\s\S]*?)<\/title>/.exec(s)[1].trim(), D = /<meta name="description" content="([^"]*)">/.exec(s)[0];
  s = s.replace(/<meta property="og:[^>]*>\n/g, '').replace(D, () => D + '\n<meta property="og:type" content="website">\n<meta property="og:site_name" content="Peach Freeman">\n<meta property="og:title" content="' + T.replace(/"/g, '&quot;') + '">\n<meta property="og:description" content="' + /content="([^"]*)"/.exec(D)[1] + '">');
  if (s !== was) { fs.writeFileSync(at, s); n++; }
}
console.log(`${files.length} pages, ${n} updated`);
