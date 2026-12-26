import { $, html, onButton, reducedMotion, render } from './dom.js';
import { state } from './store.js';
import { filmById, LANGS, setLang, t } from './i18n.js';
import { initTimeline, openFilm, renderTimeline } from './timeline.js';
import { initCounts, renderCounts } from './counts.js';
import { initActors, renderActors, showActor } from './actors.js';
import { initStory, renderStory } from './story.js';

const NAMES = { en: 'English', uk: 'Українська', ru: 'Русский' };
const title = $('h1');

const fitTitle = () => {
  title.style.fontSize = '100px';
  title.style.fontSize = `${(96.5 * title.clientWidth) / title.firstElementChild.offsetWidth}px`;
};

const renderPage = () => {
  title.setAttribute('aria-label', t.ui.hero);
  render(
    $('#langs'),
    html`${LANGS.map(
      (lang) =>
        html`<button data-lang="${lang}" lang="${lang}" aria-pressed="${state.lang === lang}">${NAMES[lang]}</button>`,
    )}`,
  );
  fitTitle();
  renderTimeline();
  renderCounts();
  renderActors();
  renderStory();
};

const openFromHash = () => {
  const id = location.hash.slice(1);
  if (filmById.has(id)) openFilm(id, { remember: false });
};

await setLang();
renderPage();
initTimeline({ showActor });
initCounts({ openFilm });
initActors({ openFilm });
initStory({ openFilm });
openFromHash();

onButton($('#langs'), async ({ lang }) => {
  await setLang(lang);
  if (location.search) history.replaceState(null, '', location.pathname + location.hash);
  renderPage();
  $(`[data-lang=${lang}]`).focus({ preventScroll: true });
});
addEventListener('hashchange', openFromHash);
addEventListener('resize', fitTitle);
document.fonts.ready.then(fitTitle);
$('#top').addEventListener('pointermove', ({ clientX }) => {
  if (!reducedMotion.matches) title.style.setProperty('--x', `${(clientX / innerWidth) * 6 - 2}vw`);
});
