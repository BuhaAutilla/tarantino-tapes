export const METRICS = ['feet', 'parts', 'guns', 'deaths', 'curses'];
export const LAYERS = ['curses', 'deaths', 'feet'];

/** A missing number means nobody has counted; more: the total is a minimum. */
export const COUNTS = [
  { films: ['reservoir-dogs'], feet: 0, parts: 1, guns: 9, deaths: 10, curses: 421 },
  { films: ['pulp-fiction'], feet: 2, parts: 0, guns: 8, deaths: 7, curses: 469 },
  { films: ['four-rooms'], scope: 'segment', feet: 1, parts: 1 },
  { films: ['jackie-brown'], feet: 4, parts: 0, guns: 12, deaths: 4, curses: 368 },
  {
    films: ['kill-bill-vol-1', 'kill-bill-vol-2'],
    scope: 'both',
    more: true,
    feet: 14,
    parts: 5,
    guns: 11,
    deaths: 74,
    curses: 126,
  },
  { films: ['death-proof'], feet: 8, parts: 1, guns: 1, deaths: 6 },
  { films: ['inglourious-basterds'], feet: 8, parts: 11, guns: 15, deaths: 48, curses: 58 },
  { films: ['django-unchained'], feet: 0, parts: 0, guns: 11, deaths: 47, curses: 262 },
  { films: ['the-hateful-eight'], feet: 0, parts: 1, guns: 9, deaths: 18 },
  { films: ['once-upon-a-time-in-hollywood'], feet: 5, parts: 0, guns: 8, deaths: 4 },
];

/** Minutes with bare female feet, from an incomplete fan catalogue. */
export const FEET_AT = {
  'pulp-fiction': [34, 69.5],
  'jackie-brown': [5.9],
  'kill-bill-vol-1': [18.7, 32.6, 33.9, 44.7, 66.7],
  'kill-bill-vol-2': [74.9, 110.1],
  'death-proof': [1.3, 30.9, 56.9, 59.9],
  'inglourious-basterds': [120.2],
  'once-upon-a-time-in-hollywood': [37.6, 68.4, 79.2, 84.6, 101.9],
};
