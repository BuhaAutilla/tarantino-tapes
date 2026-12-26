# The Tarantino tapes

An interactive filmography of Quentin Tarantino in English, Ukrainian and Russian.

- **Timeline**: 26 works from 1987 to 2026, showing where he directed, wrote, acted or produced
- **Autopsy**: bare feet, severed body parts, guns, deaths and curses, film by film and minute by minute
- **Actors**: 101 people, searchable by name or character, with their most frequent co-stars
- **Connections and story order**: links between the films, and Pulp Fiction and Kill Bill in chronological order

Add `?lang=en`, `?lang=uk` or `?lang=ru` to the address to open a given language.

## Running it

Plain HTML, CSS and JavaScript modules, with no build step or dependencies.

```sh
npm start   # http://localhost:8000
npm test    # checks the data and all three translations
```

| Folder     | What's in it                                                                   |
| ---------- | ------------------------------------------------------------------------------ |
| `data/`    | Films, counts, minute-by-minute events and drawings, with no translatable text |
| `locales/` | One file per language; only the chosen one is loaded                           |
| `js/`      | One module per section, plus shared helpers                                    |

To add a language, copy `locales/en.js`, translate it, and add its code to `LANGS` in `js/i18n.js` and its name to `NAMES` in `js/main.js`.

## Data

Curses and deaths come from [FiveThirtyEight](https://github.com/fivethirtyeight/data/tree/master/tarantino) (CC BY 4.0), with deaths for three more films from [SlashFilm](https://www.slashfilm.com/652053/the-quentin-tarantino-movie-with-the-highest-body-count/). Guns are models listed in [IMFDB](https://www.imfdb.org/wiki/Main_Page). Feet come from fan counts on [Letterboxd](https://letterboxd.com/planettelex/list/quentin-tarantinos-films-ranked-by-amount/) and [Famabara](https://famabara.com/posts/1151), which are incomplete, so treat them as minimums. Severed parts were tallied from plot and scene descriptions.

This is an unofficial fan project. The drawings are original.
