/** Films behind each connection; texts sit in the same order in locales. */
export const LINKS = [
  ['reservoir-dogs', 'pulp-fiction'],
  ['from-dusk-till-dawn', 'kill-bill-vol-1', 'death-proof', 'planet-terror'],
  ['inglourious-basterds', 'true-romance'],
  ['reservoir-dogs', 'true-romance'],
  ['pulp-fiction', 'four-rooms', 'kill-bill-vol-1', 'the-hateful-eight', 'once-upon-a-time-in-hollywood'],
  ['pulp-fiction', 'four-rooms'],
];

/** Screen numbers of the scenes, listed in the order they happened. */
export const STORIES = {
  pulp: { film: 'pulp-fiction', order: [2, 5, 1, 6, 3, 4] },
  bill: { film: 'kill-bill-vol-1', order: [3, 8, 6, 2, 4, 5, 1, 7, 9, 10] },
};
