export const $ = (selector, root = document) => root.querySelector(selector);

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
class Markup extends String {}
const toMarkup = (value) => {
  if (value instanceof Markup) return value;
  if (Array.isArray(value)) return value.map(toMarkup).join('');
  if (value == null || value === false) return '';
  return String(value).replace(/[&<>"']/g, (char) => ESCAPES[char]);
};

/** Marks a trusted string as ready-made HTML. */
export const raw = (string) => new Markup(string);
/** Tagged template that escapes every value except nested html`` and raw(). */
export const html = (strings, ...values) => raw(strings.reduce((out, part, i) => out + toMarkup(values[i - 1]) + part));

export const render = (node, markup) => {
  node.innerHTML = markup;
};

/** Calls handler(dataset, button) for clicks on any button inside root. */
export const onButton = (root, handler) =>
  root.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (button) handler(button.dataset, button);
  });

export const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
