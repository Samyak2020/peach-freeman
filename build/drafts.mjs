// Color schemes that are put away for now. A scheme with  draft: true  in build/palettes.mjs is left out of the switcher, the color options page and the files,
// and its maps and pictures wait in drafts/. To bring one back: take the  draft: true  away, run node build/colors.mjs, then node build/options.mjs.
import fs from 'fs'; import { PALETTES } from './palettes.mjs';
export const LIVE = Object.keys(PALETTES).filter((k) => !PALETTES[k].draft), DRAFTS = Object.keys(PALETTES).filter((k) => PALETTES[k].draft);
const move = (a, b) => { if (!fs.existsSync(a)) return; fs.mkdirSync(b.replace(/\/[^/]+$/, ''), { recursive: true }); fs.cpSync(a, b, { recursive: true }); fs.rmSync(a, { recursive: true }); };
export const mapsOf = (k) => `${PALETTES[k].draft ? 'drafts' : 'color-systems'}/maps/${k}`;
export const shelve = () => { for (const k of Object.keys(PALETTES)) { const [from, to] = PALETTES[k].draft ? ['color-systems', 'drafts'] : ['drafts', 'color-systems']; move(`${from}/maps/${k}`, `${to}/maps/${k}`); if (fs.existsSync(from + '/pics')) for (const f of fs.readdirSync(from + '/pics')) if (f.startsWith(k + '-')) move(`${from}/pics/${f}`, `${to}/pics/${f}`); } };
