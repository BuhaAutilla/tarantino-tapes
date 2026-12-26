import test from 'node:test';
import assert from 'node:assert/strict';
import { FILMS } from '../data/films.js';
import { COUNTS } from '../data/counts.js';
import { CURSES_AT, DEATHS_AT } from '../data/events.js';
import { sceneFor } from '../data/scenes.js';
import { LINKS, STORIES } from '../data/story.js';

const ids = new Set(FILMS.map((film) => film.id));
const load = async (lang) => (await import(`../locales/${lang}.js`)).default;
const en = await load('en');

test('every reference points to a known film', () => {
  for (const id of [...COUNTS.flatMap((entry) => entry.films), ...LINKS.flat()]) assert.ok(ids.has(id), id);
});

test('every film has a drawing', () => {
  for (const film of FILMS) assert.doesNotMatch(sceneFor(film), /undefined|NaN/, film.id);
});

test('minute data adds up to the totals', () => {
  for (const { films, deaths, curses } of COUNTS.filter((entry) => entry.curses)) {
    const total = (events) => films.reduce((sum, id) => sum + events[id].length, 0);
    assert.deepEqual([total(DEATHS_AT), total(CURSES_AT)], [deaths, curses], films[0]);
  }
});

for (const lang of ['en', 'uk', 'ru']) {
  test(`${lang} is complete`, async () => {
    const t = await load(lang);
    assert.deepEqual(Object.keys(t.ui).sort(), Object.keys(en.ui).sort());
    for (const { id, cast, roles, by } of FILMS) {
      const text = t.films[id];
      assert.ok(text?.plot && text.fact, id);
      assert.equal(text.cast.length, cast.length, id);
      assert.equal(Boolean(text.role), roles.includes('a'), id);
      if (by) assert.ok(t.directors[by], id);
      if (t.people) for (const name of cast) assert.ok(t.people[name], name);
    }
    for (const {
      films: [id],
    } of COUNTS)
      assert.deepEqual(Object.keys(t.notes[id]).sort(), Object.keys(en.notes[id]).sort(), id);
    assert.equal(t.links.length, LINKS.length);
    for (const [key, { order }] of Object.entries(STORIES)) assert.equal(t.beats[key].length, order.length);
  });
}
