/* The one place that decides the menu, the footer and the brokerage details. Change something here, then run:  node build/stamp.mjs
   The structure follows the "Informational Architecture" tab of the content doc. */

/* Peach may change brokerages: everything that names hers, in the menu and the footer of every page, comes from here */
export const BROKERAGE = {
  short: 'AXEN Realty',
  legal: 'AXEN Realty LLC',
  logo: '',                                            // path to the logo file once AXEN supplies it, e.g. 'assets/logo/axen.svg'
  address: '101 Convention Center Dr, Las Vegas, NV',
  licenses: 'Nevada license S.0202608. Utah license 14279633-SA00.'
};
export const LENDER = 'Mortgage loan originator with NEXA Lending, NMLS 2870845. NEXA Lending is a trade name of NEXA Mortgage, LLC, NMLS 1660690.';
export const PHONE = '+17252620484', PHONE_SAY = '725-262-0484', EMAIL = 'pfreeman@axenrealty.com';

const P = (n) => `assets/photos/${n}-1000.webp`, M = (n) => `assets/map/menu-${n}.webp`;
/* The main menu, in the doc's order. Each entry: [page, name, photo, where to look in it, the line under the photo] */
export const MENU = [
  { name: 'Buy', id: 'm-buy', links: [
    ['buy', 'Buying a home', P('1559006863'), '50% 72%', 'Five steps to your keys'],
    ['search', 'Search homes', P('house-mountain'), '50% 57%', 'Homes for sale across the valley'],
    ['first-time-buyers', 'First-time buyers', P('1601276174812'), '50% 38%', 'Every new term, explained'],
    ['luxury', 'Luxury homes', P('house-timber'), '62% 60%', 'Privacy, craftsmanship and space'],
    ['healthy-homes', 'Healthy Homes', P('1651077837628'), '50% 78%', 'What to notice in a home']] },
  { name: 'Sell', id: 'm-sell', links: [
    ['sell', 'Selling a home', P('1785024773247'), '60% 60%', 'Find out what your home may be worth'],
    ['sell-and-buy', 'Sell and buy together', P('1624213647811'), '50% 56%', 'Both closings on one calendar']] },
  { name: 'Home Loans', id: 'm-loans', links: [
    ['home-loans', 'Your loan options', P('1540321975033'), '62% 78%', 'Understanding your loan options'],
    ['pre-approval', 'How pre-approval works', P('1793362584816'), '18% 50%', 'Get pre-approved before you shop'],
    ['va-loans', 'VA loans', P('house-clay'), '60% 62%', 'If you’ve served'],
    ['fha-loans', 'FHA loans', P('room-timber'), '50% 60%', 'If your credit history is still growing'],
    ['down-payment-help', 'Down payment help', P('1763713512979'), '54% 60%', 'Savings aren’t the only road to a home'],
    ['jumbo-dscr-loans', 'Jumbo and DSCR loans', P('house-boulders'), '60% 62%', 'For a larger home, or a rental']] },
  { name: 'Areas', id: 'm-areas', links: [              // this list shows the Areas page's own map instead of photos (build/menu-maps.mjs makes the pictures)
    ['areas', 'All areas', M('all'), '50% 50%', 'Find the right neighborhood'],
    ['areas/henderson', 'Henderson', M('henderson'), '50% 50%', 'Several towns sharing a name'],
    ['areas/summerlin', 'Summerlin', M('summerlin'), '50% 50%', 'Up against Red Rock Canyon'],
    ['areas/north-las-vegas', 'North Las Vegas', M('north-las-vegas'), '50% 50%', 'Parks, trails and newer homes'],
    ['areas/enterprise-southwest', 'Enterprise and Southwest', M('enterprise-southwest'), '50% 50%', 'Growing communities south of the Strip'],
    ['areas/centennial-hills', 'Centennial Hills', M('centennial-hills'), '50% 50%', 'With the mountains close by']] },
  { name: 'About', id: 'm-about', links: [
    ['about', 'About Peach', 'assets/peach-coat.webp', '50% 24%', 'Her story and licenses'],
    ['community', 'Community', P('1764174861962'), '60% 60%', 'Making your house a home'],
    ['yoga', 'Yoga with Peach', 'assets/yoga.webp', '50% 34%', 'Online, or at your home']] }
];

/* The footer. "More help" pages are linked from here only, not from the main menu */
export const FOOTER = [
  ['More help', [['more', 'More ways I help'], ['renting', 'Renting in Las Vegas'], ['investors', 'Investors'], ['military', 'Military and VA'], ['short-sales-foreclosures', 'Short sales and foreclosures']]],
  ['Learn', [['guides', 'Guides'], ['questions', 'Questions'], ['client-stories', 'Client stories']]],
  ['Contact', [['contact', 'Contact'], [`tel:${PHONE}`, PHONE_SAY], [`sms:${PHONE}`, 'Send a text'], [`mailto:${EMAIL}`, EMAIL.replace('@', '@<wbr>')]]],
  ['Legal', [['privacy', 'Privacy'], ['terms', 'Terms'], ['text-terms', 'Text terms'], ['accessibility', 'Accessibility']]]
];

/* Pages that moved: the old address opens the new one, so links already sent keep working */
export const MOVED = {};

/* Every loan page ends with the other loan pages, and with the page that explains one person doing both jobs */
export const LOANS = [['pre-approval', 'How pre-approval works'], ['va-loans', 'VA loans'], ['fha-loans', 'FHA loans'], ['down-payment-help', 'Down payment help'], ['jumbo-dscr-loans', 'Jumbo and DSCR loans'], ['index#together', 'Your agent and loan officer in one']];
