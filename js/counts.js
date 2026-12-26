import { $, html, onButton, raw, render } from './dom.js';
import { state, update } from './store.js';
import { filmById, filmTitle, t } from './i18n.js';
import { COUNTS, FEET_AT, LAYERS, METRICS } from '../data/counts.js';
import { CURSES_AT, DEATHS_AT } from '../data/events.js';

const ICONS = { feet: '0 0 30 48', parts: '0 0 40 48', guns: '0 0 66 48' };
const icon = (key) => html`<svg viewBox="${ICONS[key]}" aria-hidden="true"><use href="#i-${key}" /></svg>`;
const EVENTS = { curses: CURSES_AT, deaths: DEATHS_AT, feet: FEET_AT };
const LOOK = {
  curses: { from: 18, width: 1.2, color: '#fff' },
  deaths: { from: 0, width: 2.5, color: '#ff2a1f' },
  feet: { from: 0, width: 6, color: '#ff8fc0' },
};
const stripFilms = [...filmById.keys()].filter((id) => LAYERS.some((layer) => EVENTS[layer][id]));

const renderMetrics = () => {
  const total = (key) => COUNTS.reduce((sum, entry) => sum + (entry[key] ?? 0), 0);
  render(
    $('#metrics'),
    html`${METRICS.map(
      (key) =>
        html`<button data-metric="${key}" aria-pressed="${state.metric === key}">
          <b>${total(key)}${key === 'parts' && '+'}</b>${t.metrics[key].label}
        </button>`,
    )}`,
  );
};

const renderRows = () => {
  const key = state.metric;
  const max = Math.max(...COUNTS.map((entry) => entry[key] ?? 0));
  const picture = (value) =>
    ICONS[key]
      ? html`<div class="un">${Array.from({ length: value }, () => icon(key))}</div>`
      : html`<div class="bar" style="width:${(value / max) * 100}%"></div>`;
  const sorted = COUNTS.toSorted((a, b) => (b[key] ?? -1) - (a[key] ?? -1));
  render(
    $('#rows'),
    html`${sorted.map((entry) => {
      const [id] = entry.films;
      const value = entry[key];
      const note = value == null ? t.ui.notCounted : t.notes[id][key];
      return html`<div class="cr">
        <button data-film="${id}">${filmTitle(id)}${entry.scope && `, ${t.scope[entry.scope].toLowerCase()}`}</button>
        <b class="${!value && 'z'}">${value ?? '?'}${key === 'parts' && entry.more && '+'}</b>
        <div>${value > 0 && picture(value)}${note && html`<p>${note}</p>`}</div>
      </div>`;
    })}`,
  );
};

const renderStrips = () => {
  render(
    $('#layers'),
    html`${LAYERS.map(
      (layer) => html`<button data-layer="${layer}" aria-pressed="${state.layers[layer]}">${t.layers[layer]}</button>`,
    )}`,
  );
  const ticks = (id, layer) => {
    const { from, width, color } = LOOK[layer];
    const path = (EVENTS[layer][id] ?? []).map((minute) => `M${minute} ${from}V60`).join('');
    return raw(`<path d="${path}" stroke="${color}" stroke-width="${width}" vector-effect="non-scaling-stroke"/>`);
  };
  render(
    $('#strips'),
    html`${stripFilms.map(
      (id) =>
        html`<div class="st">
          <span>${filmTitle(id)}</span>
          <svg
            data-film="${id}"
            viewBox="0 0 ${filmById.get(id).minutes} 60"
            preserveAspectRatio="none"
            role="img"
            aria-label="${filmTitle(id)}. ${LAYERS.map(
              (layer) => `${t.metrics[layer].short} ${EVENTS[layer][id]?.length ?? '?'}`,
            ).join(', ')}"
          >
            ${LAYERS.filter((layer) => state.layers[layer]).map((layer) => ticks(id, layer))}
          </svg>
        </div>`,
    )}`,
  );
};

const readStrip = (event) => {
  const strip = event.target.closest('svg');
  if (!strip) return;
  const { left, width } = strip.getBoundingClientRect();
  const id = strip.dataset.film;
  const minute = Math.max(0, ((event.clientX - left) / width) * filmById.get(id).minutes);
  const near = (layer) => EVENTS[layer][id]?.filter((at) => Math.abs(at - minute) <= 1).length ?? '?';
  const found = LAYERS.map((layer) => `${t.metrics[layer].short} ${near(layer)}`).join(', ');
  $('#read').textContent = `${filmTitle(id)}, ${t.ui.aroundMinute} ${Math.floor(minute) + 1}: ${found}`;
};

export const renderCounts = () => {
  renderMetrics();
  renderRows();
  renderStrips();
  $('#read').textContent = t.ui.stripHint;
};

export const initCounts = ({ openFilm }) => {
  onButton($('#metrics'), ({ metric }) => {
    update({ metric });
    renderMetrics();
    renderRows();
    $('#metrics [aria-pressed=true]').focus({ preventScroll: true });
  });
  onButton($('#rows'), ({ film }) => openFilm(film));
  onButton($('#layers'), ({ layer }) => {
    update({ layers: { ...state.layers, [layer]: !state.layers[layer] } });
    renderStrips();
    $(`[data-layer=${layer}]`).focus({ preventScroll: true });
  });
  for (const type of ['pointermove', 'pointerdown']) $('#strips').addEventListener(type, readStrip);
};
