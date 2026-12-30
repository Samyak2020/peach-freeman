// The color systems. Each one answers the colors base/ is written in, one by one (the list is in colors.mjs).
// ground: the page · card: panels on it · fill/onFill/over: buttons, and buttons under the pointer · brand: links and figures in text
// accent: the second color in drawings · night: the dark sections · rooms: a homepage section that takes a color of its own
export const PALETTES = {
  // the light and the dark at the end of the day: pale gold behind the welcome, the homes and the statement after them, and a deep umber from Home and Loan, Together on and for every other page.
  // buttons come in two versions: gold for the main step, white for the second one beside it (build/colors-extra.css). sand is for what has to stand apart from the dark: a tag, an arrow, an outline, a highlighted strip.
  // low sun and ember are the rare ones: only inside graphics (the area maps, the house drawing, one part of a chart), nowhere else
  sunset: { name: 'Sunset', dark: true, ground: '#0d0a08', lift: '#110d0b', deep1: '#110d0b', deep2: '#15110e', card: '#181310', track: '#372c25', line: '#5f4d41', edge: '#a68d76', mid: '#bfa892', soft: '#d8c5b0', ink: '#fdf9f1',
    brand: '#fbb931', fill: '#fbb931', onFill: '#0d0a08', over: '#fff0c0', accent: '#d8c5b0', pale: '#372c25', night: '#0d0a08', foot: '#080605', panel: '#181310', onNight: '#fdf9f1', nightSoft: '#d8c5b0', nightLink: '#fbb931', nightBtn: '#fbb931', nightOn: '#0d0a08', high: '#fdf9f1', curtain: '#1f1814',
    rooms: { hero: '#fff0c0', hello: '#fff0c0', notable: '#fff0c0', ease: '#fff0c0' },
    lite: ['#fbb931', '#0d0a08'], inv: ['#fbb931', '#0d0a08'], map: ['#fdf9f1', '#d8c5b0', '#f88f22', '#33200f'], tones: ['#fff0c0', '#fdd07a', '#fbb931', '#f88f22', '#c8701c', '#95541a', '#4a2c17', '#2e1c10'] },
  // a clear day at the shore: white pages, one long stretch of lake blue, soft green for land, platinum panels, and orange only on what you press
  coast: { name: 'Coast', draft: true, ground: '#ffffff', lift: '#ffffff', deep1: '#ffffff', deep2: '#f3f3f3', card: '#f0f0f0', track: '#dcdcdc', line: '#b7babd', edge: '#777d83', mid: '#5b6167', soft: '#474d54', ink: '#10202e',
    brand: '#2a5580', fill: '#ff5f00', onFill: '#10202e', over: '#ff9f1c', accent: '#6a91b6', pale: '#bcd5ab', night: '#6a91b6', foot: '#14283a', panel: '#6a91b6', onNight: '#0c1a26', nightSoft: '#122332', nightLink: '#0c1a26', nightBtn: '#ff5f00', nightOn: '#10202e', high: '#0c1a26', curtain: '#6a91b6',
    rooms: { doors: '#bcd5ab' }, lite: ['#ff5f00', '#10202e'], inv: ['#ffffff', '#10202e'], map: ['#2f4425', '#5f7a4e', '#bcd5ab', '#e2ecd9'], tones: ['#3c5230', '#5f7a4e', '#7f9b6b', '#9bb986', '#bcd5ab', '#cbdfbd', '#dce9d2', '#e9f1e3'] },
  // the colors people already know from yard signs, brokerages and listing sites: white pages, a deep sign navy, one bright listing blue on everything you press, and a little brass, like a key or a house number
  openhouse: { name: 'Open House', ground: '#ffffff', lift: '#ffffff', deep1: '#ffffff', deep2: '#f1f5fc', card: '#f1f5fc', track: '#dae4f5', line: '#b2c0db', edge: '#71809f', mid: '#53628a', soft: '#3d4c74', ink: '#071d49',
    brand: '#1250e6', fill: '#1250e6', onFill: '#ffffff', over: '#071d49', accent: '#c8a45d', pale: '#d9e6ff', night: '#071d49', foot: '#051536', panel: '#071d49', onNight: '#ffffff', nightSoft: '#c6d3ee', nightLink: '#a8c3ff', nightBtn: '#ffffff', nightOn: '#071d49', high: '#ffffff', curtain: '#1250e6',
    rooms: { ease: '#1250e6', doors: '#d9e6ff' }, lite: ['#1250e6', '#ffffff'], inv: ['#ffffff', '#071d49'], map: ['#071d49', '#3a5596', '#1250e6', '#dce7fd'], tones: ['#0a2c78', '#1242b8', '#1250e6', '#4377ee', '#7ba0f5', '#a6c0f9', '#cbdbfc', '#e2ebfe'] },
  // the green of a clipped garden hedge, on pale stone, with one bloom
  hedge: { name: 'Hedge', draft: true, ground: '#f4f4f1', lift: '#f8f8f6', deep1: '#ecede7', deep2: '#dfe2d3', card: '#ffffff', track: '#dcded2', line: '#b5b9a8', edge: '#7b8070', mid: '#616656', soft: '#4d5243', ink: '#17190a',
    brand: '#3b4a12', fill: '#3b4a12', onFill: '#ffffff', over: '#17190a', accent: '#c8386f', pale: '#f3d3df', night: '#1f290a', foot: '#1f290a', panel: '#2b3710', onNight: '#f7f8f0', nightSoft: '#c6ccb1', nightLink: '#f7f8f0', nightBtn: '#ffffff', nightOn: '#1f290a', high: '#f7f8f0', curtain: '#3b4a12',
    map: ['#2c370c', '#566229', '#7d8a4b', '#dde0cf'], tones: ['#2c370c', '#4f5b28', '#6f7c45', '#86925f', '#a3ac84', '#b7be9e', '#d6dac7', '#e4e6da'] },
  // A deeper Cypress black is the page itself, warm gold does the talking, chalk for reading
  bluehour: { name: 'Blue Hour', draft: true, dark: true, ground: '#0b0d02', lift: '#0e1004', deep1: '#0e1004', deep2: '#121407', card: '#181a0e', track: '#2c2f1f', line: '#525440', edge: '#94957f', mid: '#b0b09c', soft: '#cac9ba', ink: '#f5f3ea',
    brand: '#ead28e', fill: '#ead28e', onFill: '#0b0d02', over: '#f3e2b5', accent: '#ead28e', pale: '#36331c', night: '#0b0d02', foot: '#080901', panel: '#181a0e', onNight: '#f5f3ea', nightSoft: '#cac9ba', nightLink: '#ead28e', nightBtn: '#ead28e', nightOn: '#0b0d02', high: '#f3e2b5', curtain: '#ead28e', lite: ['#ead28e', '#0b0d02'], inv: ['#0b0d02', '#ead28e'],
    map: ['#f5f3ea', '#cac9ba', '#ead28e', '#1e2114'], tones: ['#faf0d6', '#f3e2b5', '#eedaa1', '#ead28e', '#b9a56d', '#8f8057', '#484129', '#2a2717'] },
  lake: { name: 'Lake', draft: true, ground: '#e3edf0', lift: '#eef4f5', deep1: '#dce8ec', deep2: '#cbdce1', card: '#ffffff', track: '#d3e0e5', line: '#a9bcc3', edge: '#6f858e', mid: '#526770', soft: '#465860', ink: '#15282f',
    brand: '#1b4452', fill: '#1b4452', onFill: '#ffffff', over: '#15282f', accent: '#6f97a4', pale: '#bcd3da', night: '#10222a', foot: '#10222a', panel: '#1b4452', onNight: '#eaf2f4', nightSoft: '#b5c7cd', nightLink: '#8fc3d2', nightBtn: '#eaf2f4', nightOn: '#15282f', high: '#b9d6de', curtain: '#24505f',
    map: ['#1b4452', '#47707d', '#6f97a4', '#cddfe4'], tones: ['#1b4452', '#47707d', '#5c8a99', '#6f97a4', '#8db3bf', '#9dbdc7', '#bcd3da', '#cddfe4'] },
};
