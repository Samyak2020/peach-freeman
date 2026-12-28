// The color systems. Courtyard is the site as it stands; the others answer it color by color.
// ground: the page · card: panels on it · fill/onFill/over: buttons, and buttons under the pointer · brand: links and figures in text
// accent: the second color in drawings · night: the dark sections · rooms: a homepage section that takes a color of its own
export const PALETTES = {
  // one color does the work. White and Cypress black everywhere, yellow on what you can press, then one section where it fills the screen
  paloverde: { name: 'Palo Verde', ground: '#ffffff', lift: '#ffffff', deep1: '#ffffff', deep2: '#ffffff', card: '#f4f4f1', track: '#e2e2dc', line: '#bcbcb3', edge: '#7f8076', mid: '#63645b', soft: '#4c4d42', ink: '#17190a',
    brand: '#17190a', fill: '#f9d24a', onFill: '#17190a', over: '#edc232', accent: '#f9d24a', pale: '#fcecb4', night: '#14170a', foot: '#14170a', panel: '#1f2212', onNight: '#ffffff', nightSoft: '#c8c9bd', nightLink: '#f9d24a', nightBtn: '#f9d24a', nightOn: '#17190a', high: '#f9d24a', curtain: '#f9d24a',
    rooms: { doors: '#f9d24a' }, sel: ['#17190a', '#ffffff'], lite: ['#f9d24a', '#17190a'], inv: ['#17190a', '#ffffff'], map: ['#3a3208', '#8a6d10', '#f0c12c', '#f6efd2'], tones: ['#3a3208', '#7a6212', '#c49a1c', '#efc233', '#f4d163', '#f7dc88', '#fbecbd', '#fdf5dd'] },
  // warm white stone, black buttons, deep walnut for the dark parts, and a little sky that only ever marks something
  walnut: { name: 'Walnut', ground: '#f5f4f1', lift: '#f8f7f5', deep1: '#efede9', deep2: '#e7e5df', card: '#ffffff', track: '#e1ded7', line: '#c0bbb1', edge: '#857d72', mid: '#686158', soft: '#554f47', ink: '#17190a',
    brand: '#17190a', fill: '#17190a', onFill: '#ffffff', over: '#3a3c2b', accent: '#86b9d8', pale: '#d3e7f2', night: '#2e1d0e', foot: '#2e1d0e', panel: '#3c2816', onNight: '#f8f5ef', nightSoft: '#d0c2b0', nightLink: '#f6e3a1', nightBtn: '#ffffff', nightOn: '#17190a', high: '#f6e3a1', curtain: '#2e1d0e',
    map: ['#2e1d0e', '#6d5540', '#6fa3c2', '#e3dfd8'], tones: ['#244253', '#44708a', '#6699b6', '#86b9d8', '#a3cae1', '#b8d7e8', '#d5e8f2', '#e4f1f7'] },
  // A deeper Cypress black is the page itself, warm gold does the talking, chalk for reading
  bluehour: { name: 'Blue Hour', dark: true, ground: '#0e1002', lift: '#121406', deep1: '#121406', deep2: '#161809', card: '#1c1f11', track: '#313423', line: '#575943', edge: '#94957f', mid: '#b0b09c', soft: '#cac9ba', ink: '#f5f3ea',
    brand: '#ead28e', fill: '#ead28e', onFill: '#0e1002', over: '#f3e2b5', accent: '#ead28e', pale: '#3b3820', night: '#0e1002', foot: '#080901', panel: '#1c1f11', onNight: '#f5f3ea', nightSoft: '#cac9ba', nightLink: '#ead28e', nightBtn: '#ead28e', nightOn: '#0e1002', high: '#f3e2b5', curtain: '#ead28e', lite: ['#ead28e', '#0e1002'], inv: ['#0e1002', '#ead28e'],
    map: ['#f5f3ea', '#cac9ba', '#ead28e', '#222517'], tones: ['#faf0d6', '#f3e2b5', '#eedaa1', '#ead28e', '#b9a56d', '#8f8057', '#4d4630', '#2f2c1b'] },
  // the green of a clipped garden hedge, on pale stone, with one bloom
  hedge: { name: 'Hedge', ground: '#f4f4f1', lift: '#f8f8f6', deep1: '#ecede7', deep2: '#dfe2d3', card: '#ffffff', track: '#dcded2', line: '#b5b9a8', edge: '#7b8070', mid: '#616656', soft: '#4d5243', ink: '#17190a',
    brand: '#3b4a12', fill: '#3b4a12', onFill: '#ffffff', over: '#17190a', accent: '#c8386f', pale: '#f3d3df', night: '#1f290a', foot: '#1f290a', panel: '#2b3710', onNight: '#f7f8f0', nightSoft: '#c6ccb1', nightLink: '#f7f8f0', nightBtn: '#ffffff', nightOn: '#1f290a', high: '#f7f8f0', curtain: '#3b4a12',
    map: ['#2c370c', '#566229', '#7d8a4b', '#dde0cf'], tones: ['#2c370c', '#4f5b28', '#6f7c45', '#86925f', '#a3ac84', '#b7be9e', '#d6dac7', '#e4e6da'] },
  courtyard: { name: 'Courtyard', ground: '#f7e8c8', card: '#fffaee', ink: '#17190a', brand: '#98481f', fill: '#98481f', night: '#14170a', accent: '#dd9b33' },
  redrock: { name: 'Red Rock', ground: '#eae0d1', lift: '#f1e9dd', deep1: '#e6d9c8', deep2: '#dcc7ac', card: '#fffcf7', track: '#dfcfbc', line: '#bfa994', edge: '#93766a', mid: '#7c5b53', soft: '#674640', ink: '#2b0c13',
    brand: '#6d1626', fill: '#6d1626', onFill: '#fffcf7', over: '#2b0c13', accent: '#cb9444', pale: '#ecd6b8', night: '#3d0c18', foot: '#360a14', panel: '#3d0c18', onNight: '#fdebd6', nightSoft: '#dcb9a4', nightLink: '#dba84f', nightBtn: '#dba84f', nightOn: '#2b0c13', high: '#e2b463', curtain: '#7e2030',
    map: ['#5a1420', '#7a2c28', '#a4503a', '#e6cdb5'], tones: ['#5a1420', '#7a2c28', '#94412f', '#a4503a', '#b5694f', '#c07c60', '#d9b195', '#e6cdb5'] },
  lake: { name: 'Lake', ground: '#e3edf0', lift: '#eef4f5', deep1: '#dce8ec', deep2: '#cbdce1', card: '#ffffff', track: '#d3e0e5', line: '#a9bcc3', edge: '#6f858e', mid: '#526770', soft: '#465860', ink: '#15282f',
    brand: '#1b4452', fill: '#1b4452', onFill: '#ffffff', over: '#15282f', accent: '#6f97a4', pale: '#bcd3da', night: '#10222a', foot: '#10222a', panel: '#1b4452', onNight: '#eaf2f4', nightSoft: '#b5c7cd', nightLink: '#8fc3d2', nightBtn: '#eaf2f4', nightOn: '#15282f', high: '#b9d6de', curtain: '#24505f',
    map: ['#1b4452', '#47707d', '#6f97a4', '#cddfe4'], tones: ['#1b4452', '#47707d', '#5c8a99', '#6f97a4', '#8db3bf', '#9dbdc7', '#bcd3da', '#cddfe4'] },
};
