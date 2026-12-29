// The color systems. Courtyard is the site as it stands; the others answer it color by color.
// ground: the page · card: panels on it · fill/onFill/over: buttons, and buttons under the pointer · brand: links and figures in text
// accent: the second color in drawings · night: the dark sections · rooms: a homepage section that takes a color of its own
export const PALETTES = {
  // the homepage goes through a sunset as you scroll, pale gold to burnt orange, then it is night: a deep umber for every other page, with white titles and the same four colors glowing on it
  sunset: { name: 'Sunset', dark: true, ground: '#140c07', lift: '#180f09', deep1: '#180f09', deep2: '#1d130b', card: '#21160e', track: '#432f20', line: '#69503c', edge: '#a68d76', mid: '#bfa892', soft: '#d8c5b0', ink: '#fdf9f1',
    brand: '#fbb931', fill: '#f88f22', onFill: '#140c07', over: '#fbb931', accent: '#ea6113', pale: '#4a2c17', night: '#140c07', foot: '#0d0804', panel: '#21160e', onNight: '#fdf9f1', nightSoft: '#d8c5b0', nightLink: '#fbb931', nightBtn: '#f88f22', nightOn: '#140c07', high: '#fdf9f1', curtain: '#ea6113',
    rooms: { hero: '#fff0c0', hello: '#fff0c0', notable: '#fbb931', ease: '#f88f22', both: '#ea6113' }, lite: ['#f88f22', '#140c07'], inv: ['#140c07', '#fff0c0'], map: ['#fdf9f1', '#d8c5b0', '#f88f22', '#33200f'], tones: ['#fff0c0', '#fdd07a', '#fbb931', '#f88f22', '#c8701c', '#95541a', '#4a2c17', '#2e1c10'] },
  // a clear day at the shore: white pages, one long stretch of lake blue, soft green for land, platinum panels, and orange only on what you press
  coast: { name: 'Coast', ground: '#ffffff', lift: '#ffffff', deep1: '#ffffff', deep2: '#f3f3f3', card: '#f0f0f0', track: '#dcdcdc', line: '#b7babd', edge: '#777d83', mid: '#5b6167', soft: '#474d54', ink: '#10202e',
    brand: '#2a5580', fill: '#ff5f00', onFill: '#10202e', over: '#ff9f1c', accent: '#6a91b6', pale: '#bcd5ab', night: '#6a91b6', foot: '#14283a', panel: '#6a91b6', onNight: '#0c1a26', nightSoft: '#122332', nightLink: '#0c1a26', nightBtn: '#ff5f00', nightOn: '#10202e', high: '#0c1a26', curtain: '#6a91b6',
    rooms: { doors: '#bcd5ab' }, lite: ['#ff5f00', '#10202e'], inv: ['#ffffff', '#10202e'], map: ['#2f4425', '#5f7a4e', '#bcd5ab', '#e2ecd9'], tones: ['#3c5230', '#5f7a4e', '#7f9b6b', '#9bb986', '#bcd5ab', '#cbdfbd', '#dce9d2', '#e9f1e3'] },
  // white pages and black bean words; peach fills whole screens, orange has the one big moment and the button on every photo, earth yellow closes a page
  lantern: { name: 'Lantern', ground: '#ffffff', lift: '#ffffff', deep1: '#ffffff', deep2: '#feeee4', card: '#fde5d6', track: '#f4ccb3', line: '#d9b5a1', edge: '#8f766b', mid: '#6d5650', soft: '#553d38', ink: '#260a0a',
    brand: '#260a0a', fill: '#260a0a', onFill: '#ffffff', over: '#fc8e42', accent: '#fc8e42', pale: '#fbbf98', night: '#fbbf98', foot: '#260a0a', panel: '#fbbf98', onNight: '#260a0a', nightSoft: '#4a2620', nightLink: '#260a0a', nightBtn: '#260a0a', nightOn: '#ffffff', high: '#260a0a', curtain: '#fbbf98',
    rooms: { doors: '#fc8e42' }, lite: ['#fc8e42', '#260a0a'], inv: ['#260a0a', '#ffffff'], map: ['#260a0a', '#7a3a16', '#fc8e42', '#fde3d3'], tones: ['#7a3a16', '#b05a24', '#d97636', '#f0853c', '#fc8e42', '#fda566', '#fcc39c', '#fde0cd'] },
  // the green of a clipped garden hedge, on pale stone, with one bloom
  hedge: { name: 'Hedge', ground: '#f4f4f1', lift: '#f8f8f6', deep1: '#ecede7', deep2: '#dfe2d3', card: '#ffffff', track: '#dcded2', line: '#b5b9a8', edge: '#7b8070', mid: '#616656', soft: '#4d5243', ink: '#17190a',
    brand: '#3b4a12', fill: '#3b4a12', onFill: '#ffffff', over: '#17190a', accent: '#c8386f', pale: '#f3d3df', night: '#1f290a', foot: '#1f290a', panel: '#2b3710', onNight: '#f7f8f0', nightSoft: '#c6ccb1', nightLink: '#f7f8f0', nightBtn: '#ffffff', nightOn: '#1f290a', high: '#f7f8f0', curtain: '#3b4a12',
    map: ['#2c370c', '#566229', '#7d8a4b', '#dde0cf'], tones: ['#2c370c', '#4f5b28', '#6f7c45', '#86925f', '#a3ac84', '#b7be9e', '#d6dac7', '#e4e6da'] },
  // A deeper Cypress black is the page itself, warm gold does the talking, chalk for reading
  bluehour: { name: 'Blue Hour', dark: true, ground: '#0b0d02', lift: '#0e1004', deep1: '#0e1004', deep2: '#121407', card: '#181a0e', track: '#2c2f1f', line: '#525440', edge: '#94957f', mid: '#b0b09c', soft: '#cac9ba', ink: '#f5f3ea',
    brand: '#ead28e', fill: '#ead28e', onFill: '#0b0d02', over: '#f3e2b5', accent: '#ead28e', pale: '#36331c', night: '#0b0d02', foot: '#080901', panel: '#181a0e', onNight: '#f5f3ea', nightSoft: '#cac9ba', nightLink: '#ead28e', nightBtn: '#ead28e', nightOn: '#0b0d02', high: '#f3e2b5', curtain: '#ead28e', lite: ['#ead28e', '#0b0d02'], inv: ['#0b0d02', '#ead28e'],
    map: ['#f5f3ea', '#cac9ba', '#ead28e', '#1e2114'], tones: ['#faf0d6', '#f3e2b5', '#eedaa1', '#ead28e', '#b9a56d', '#8f8057', '#484129', '#2a2717'] },
  courtyard: { name: 'Courtyard', ground: '#f7e8c8', card: '#fffaee', ink: '#17190a', brand: '#98481f', fill: '#98481f', night: '#14170a', accent: '#dd9b33' },
  lake: { name: 'Lake', ground: '#e3edf0', lift: '#eef4f5', deep1: '#dce8ec', deep2: '#cbdce1', card: '#ffffff', track: '#d3e0e5', line: '#a9bcc3', edge: '#6f858e', mid: '#526770', soft: '#465860', ink: '#15282f',
    brand: '#1b4452', fill: '#1b4452', onFill: '#ffffff', over: '#15282f', accent: '#6f97a4', pale: '#bcd3da', night: '#10222a', foot: '#10222a', panel: '#1b4452', onNight: '#eaf2f4', nightSoft: '#b5c7cd', nightLink: '#8fc3d2', nightBtn: '#eaf2f4', nightOn: '#15282f', high: '#b9d6de', curtain: '#24505f',
    map: ['#1b4452', '#47707d', '#6f97a4', '#cddfe4'], tones: ['#1b4452', '#47707d', '#5c8a99', '#6f97a4', '#8db3bf', '#9dbdc7', '#bcd3da', '#cddfe4'] },
};
