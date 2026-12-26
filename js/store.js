const KEY = 'tapes';
const DEFAULTS = {
  lang: '',
  seen: [],
  role: '',
  open: 'pulp-fiction',
  actor: 'Samuel L. Jackson',
  all: false,
  metric: 'feet',
  layers: { curses: true, deaths: true, feet: true },
  story: 'pulp',
  chronological: false,
};

const load = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? {};
  } catch {
    return {};
  }
};

export const state = { ...DEFAULTS, ...load() };

export const update = (patch) => {
  Object.assign(state, patch);
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Private mode: the site still works, it just won't remember.
  }
};
