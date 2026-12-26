import { $, html, onButton, render } from './dom.js';
import { state, update } from './store.js';
import { personName, t } from './i18n.js';
import { FILMS } from '../data/films.js';

const SIZES = [0, 24, 30, 40, 50, 62, 74, 86];
const PARTNERS = 8;

const parts = new Map();
for (const film of FILMS) {
  film.cast.forEach((name, i) => {
    if (!parts.has(name)) parts.set(name, []);
    parts.get(name).push({ film, i });
  });
}

const roleOf = ({ film, i }) => t.films[film.id].cast[i];
const fold = (text) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

const partnersOf = (name) => {
  const shared = new Map();
  for (const { film } of parts.get(name)) {
    for (const other of film.cast) if (other !== name) shared.set(other, (shared.get(other) ?? 0) + 1);
  }
  return [...shared].sort(([a, x], [b, y]) => y - x || parts.get(b).length - parts.get(a).length).slice(0, PARTNERS);
};

const renderWall = () => {
  const query = fold($('#q').value.trim());
  const matches = (name) =>
    [name, personName(name), ...parts.get(name).map(roleOf)].some((text) => fold(text).includes(query));
  const names = [...parts.keys()]
    .filter((name) => (query ? matches(name) : state.all || parts.get(name).length > 1))
    .sort(
      (a, b) => parts.get(b).length - parts.get(a).length || personName(a).localeCompare(personName(b), state.lang),
    );
  const button = (name) => {
    const { length } = parts.get(name);
    return html`<button data-actor="${name}" aria-pressed="${name === state.actor}" style="--s:${SIZES[length]}px">
      ${personName(name)}<sup>${length}</sup>
    </button>`;
  };
  render($('#wall'), names.length ? html`${names.map(button)}` : html`<p>${t.ui.nobody}</p>`);
  $('#all').textContent = state.all ? t.ui.regulars : `${t.ui.showAll} (${parts.size})`;
  $('#all').setAttribute('aria-pressed', state.all);
};

const renderCard = () => {
  const partners = partnersOf(state.actor);
  render(
    $('#card'),
    html`<h3>${personName(state.actor)}</h3>
      ${parts.get(state.actor).map(
        (part) =>
          html`<button
            class="f"
            data-film="${part.film.id}"
            style="--c:${part.film.color};--i:${part.film.ink ?? '#0d0a0a'}"
          >
            <i>${part.film.year}</i><span><b>${part.film.title}</b>${roleOf(part)}</span>
          </button>`,
      )}
      ${partners.length > 0 &&
      html`<h4>${t.ui.partners}</h4>
        <div class="chips">
          ${partners.map(([name, times]) => html`<button data-actor="${name}">${personName(name)}, ${times}</button>`)}
        </div>`}`,
  );
};

export const renderActors = () => {
  if (!parts.has(state.actor)) update({ actor: 'Samuel L. Jackson' });
  $('#q').placeholder = t.ui.search;
  $('#q').setAttribute('aria-label', t.ui.search);
  renderWall();
  renderCard();
};

export const showActor = (actor) => {
  update({ actor });
  renderActors();
  $('#card').scrollIntoView({ block: 'nearest' });
};

export const initActors = ({ openFilm }) => {
  const choose = ({ film, actor }) => (film ? openFilm(film) : showActor(actor));
  onButton($('#wall'), choose);
  onButton($('#card'), choose);
  $('#q').addEventListener('input', renderWall);
  $('#all').addEventListener('click', () => {
    update({ all: !state.all });
    renderWall();
  });
};
