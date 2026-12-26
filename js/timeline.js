import { $, html, onButton, render } from './dom.js';
import { state, update } from './store.js';
import { filmById, filmTitle, personName, t } from './i18n.js';
import { printScene } from './halftone.js';
import { FILMS, UPCOMING } from '../data/films.js';
import { COUNTS, METRICS } from '../data/counts.js';

const ROLES = ['d', 'w', 'a', 'p'];
const released = FILMS.filter((film) => film.id !== UPCOMING);
const colors = (film) => `--c:${film.color};--i:${film.ink ?? '#0d0a0a'}`;

const credit = (film, role) => {
  const text = t.films[film.id];
  return role === 'a' ? `${t.ui.onScreen}: ${text.role}` : (text.credit?.[role] ?? t.roles[role]);
};

const score = (id) => {
  const entry = COUNTS.find((item) => item.films.includes(id));
  if (!entry) return null;
  const parts = METRICS.filter((key) => entry[key] != null).map(
    (key) => `${t.metrics[key].short} ${entry[key]}${key === 'parts' && entry.more ? '+' : ''}`,
  );
  return (entry.scope ? `${t.scope[entry.scope]}: ` : '') + parts.join(', ');
};

const facts = (film) => {
  const text = t.films[film.id];
  return [
    [t.ui.directedBy, film.by && t.directors[film.by]],
    [t.ui.runtime, film.minutes && `${film.minutes} ${t.ui.min}`],
    [t.ui.music, film.music],
    [t.ui.awards, text.awards],
    [t.ui.inNumbers, score(film.id)],
    [t.ui.detail, text.fact],
  ].filter(([, value]) => value);
};

const panel = (film) => {
  const text = t.films[film.id];
  const seen = state.seen.includes(film.id);
  return html`<div class="pan">
    <div class="art"></div>
    <div>
      <div class="him">${[...film.roles].map((role) => credit(film, role)).join('. ')}</div>
      <p class="plot">${text.plot}</p>
      <dl>
        ${facts(film).map(
          ([term, value]) =>
            html`<dt>${term}</dt>
              <dd>${value}</dd>`,
        )}
      </dl>
      ${text.segments &&
      html`<h3>${t.ui.segments}</h3>
        <ul class="cast">
          ${text.segments.map(([name, by]) => html`<li><b>${name}</b><span>${by}</span></li>`)}
        </ul>`}
      ${film.cast.length > 0 &&
      html`<h3>${t.ui.cast}</h3>
        <div class="cast">
          ${film.cast.map(
            (name, i) =>
              html`<button data-actor="${name}"><b>${personName(name)}</b><span>${text.cast[i]}</span></button>`,
          )}
        </div>`}
      ${film.id !== UPCOMING &&
      html`<div class="chips">
        <button data-seen="${film.id}" aria-pressed="${seen}">${seen ? t.ui.unmark : t.ui.mark}</button>
      </div>`}
    </div>
  </div>`;
};

const row = (film) => {
  const open = state.open === film.id;
  const text = t.films[film.id];
  const notes = [text.title, text.role && `${t.ui.onScreen}: ${text.role}`, state.seen.includes(film.id) && t.ui.seen];
  return html`<div class="e ${open && 'on'}" id="e-${film.id}" style="${colors(film)}">
    <button class="line" data-film="${film.id}" aria-expanded="${open}">
      <span class="y">${film.year ?? t.ui.soon}</span>
      <span class="tt">${film.title}<small>${notes.filter(Boolean).join('. ')}</small></span>
      ${ROLES.map(
        (role) =>
          html`<span class="ro ${film.roles.includes(role) && `has ${role}`}"
            >${film.roles.includes(role) && t.roles[role]}</span
          >`,
      )}</button
    >${open && panel(film)}
  </div>`;
};

export const renderTimeline = () => {
  const count = (role) => released.filter((film) => film.roles.includes(role)).length;
  render(
    $('#sum'),
    html`${ROLES.map((role) => html`<button data-role="${role}"><b>${count(role)}</b>${t.roles[role]}</button>`)}`,
  );
  render(
    $('#roles'),
    html`${['', ...ROLES].map(
      (role) =>
        html`<button data-role="${role}" aria-pressed="${state.role === role}">${t.roles[role] ?? t.ui.all}</button>`,
    )}`,
  );
  $('#seen').textContent =
    `${t.ui.seen}: ${released.filter((film) => state.seen.includes(film.id)).length} / ${released.length}`;
  render($('#list'), html`${FILMS.filter((film) => film.roles.includes(state.role)).map(row)}`);
  const art = $('#list .art');
  if (art) printScene(filmById.get(state.open), art, `${t.ui.drawing}: ${filmTitle(state.open)}`);
};

export const openFilm = (id, { remember = true } = {}) => {
  const role = filmById.get(id).roles.includes(state.role) ? state.role : '';
  update({ open: id, role });
  renderTimeline();
  if (remember) history.replaceState(null, '', `#${id}`);
  $(`#e-${id}`).scrollIntoView();
};

export const initTimeline = ({ showActor }) => {
  const filter = ({ role }) => {
    update({ role });
    renderTimeline();
  };
  onButton($('#roles'), filter);
  onButton($('#sum'), (data) => {
    filter(data);
    $('#chrono').scrollIntoView();
  });
  onButton($('#list'), ({ film, actor, seen }) => {
    if (actor) return showActor(actor);
    if (seen) {
      update({ seen: state.seen.includes(seen) ? state.seen.filter((id) => id !== seen) : [...state.seen, seen] });
      renderTimeline();
      return $('[data-seen]').focus({ preventScroll: true });
    }
    if (state.open === film) {
      update({ open: '' });
      renderTimeline();
    } else openFilm(film);
    $(`#e-${film} .line`).focus({ preventScroll: true });
  });
};
