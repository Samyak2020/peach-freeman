// The color systems. Courtyard is the site as it stands; the others answer it color by color.
// ground: the page · card: panels on it · fill/onFill/over: buttons, and buttons under the pointer · brand: links and figures in text
// accent: the second color in drawings · night: the dark sections · rooms: a homepage section that takes a color of its own
export const PALETTES = {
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
