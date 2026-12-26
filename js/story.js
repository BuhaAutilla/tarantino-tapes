import { $, html, onButton, reducedMotion, render } from './dom.js';
import { state, update } from './store.js';
import { filmTitle, t } from './i18n.js';
import { LINKS, STORIES } from '../data/story.js';

const renderLinks = () =>
  render(
    $('#web'),
    html`${LINKS.map(
      (films, i) =>
        html`<div>
          <h3>${t.links[i][0]}</h3>
          <p>${t.links[i][1]}</p>
          <div class="chips">${films.map((id) => html`<button data-film="${id}">${filmTitle(id)}</button>`)}</div>
        </div>`,
    )}`,
  );

const renderBeats = () => {
  const list = $('#beats');
  const story = STORIES[state.story];
  const before = new Map([...list.children].map((node) => [node.dataset.beat, node.offsetTop]));
  const scenes = t.beats[state.story];
  const order = state.chronological ? story.order : scenes.map((_, i) => i + 1);
  render(
    $('#stories'),
    html`${Object.entries(STORIES).map(
      ([key, { film }]) =>
        html`<button data-story="${key}" aria-pressed="${state.story === key}">${filmTitle(film)}</button>`,
    )}`,
  );
  render(
    $('#ways'),
    html`${[false, true].map(
      (way) =>
        html`<button data-way="${way ? 1 : ''}" aria-pressed="${state.chronological === way}">
          ${way ? t.ui.asHappened : t.ui.asShown}
        </button>`,
    )}`,
  );
  render(list, html`${order.map((n) => html`<li data-beat="${state.story}${n}"><b>${n}</b>${scenes[n - 1]}</li>`)}`);
  if (reducedMotion.matches) return;
  for (const node of list.children) {
    const shift = (before.get(node.dataset.beat) ?? node.offsetTop) - node.offsetTop;
    if (shift)
      node.animate([{ transform: `translateY(${shift}px)` }, { transform: 'none' }], {
        duration: 550,
        easing: 'cubic-bezier(.2,.9,.2,1)',
      });
  }
};

export const renderStory = () => {
  renderLinks();
  renderBeats();
};

export const initStory = ({ openFilm }) => {
  onButton($('#web'), ({ film }) => openFilm(film));
  onButton($('#stories'), ({ story }) => {
    update({ story });
    renderBeats();
    $(`[data-story=${story}]`).focus({ preventScroll: true });
  });
  onButton($('#ways'), ({ way }) => {
    update({ chronological: Boolean(way) });
    renderBeats();
    $(`[data-way="${way}"]`).focus({ preventScroll: true });
  });
};
