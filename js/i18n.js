import { state, update } from './store.js';
import { FILMS } from '../data/films.js';

export const LANGS = ['en', 'uk', 'ru'];
/** Texts of the current language. Live binding: read it at render time. */
export let t;

const detect = () => {
  const asked = [new URLSearchParams(location.search).get('lang'), state.lang, ...navigator.languages];
  return asked.map((tag) => tag?.slice(0, 2)).find((tag) => LANGS.includes(tag)) ?? 'en';
};

export const setLang = async (lang = detect()) => {
  t = (await import(`../locales/${lang}.js`)).default;
  update({ lang });
  document.documentElement.lang = lang;
  for (const node of document.querySelectorAll('[data-i18n]')) node.textContent = t.ui[node.dataset.i18n];
};

export const filmById = new Map(FILMS.map((film) => [film.id, film]));
export const filmTitle = (id) => t.films[id].title ?? filmById.get(id).title;
export const personName = (name) => t.people?.[name] ?? name;
