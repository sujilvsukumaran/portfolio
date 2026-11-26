# portfolio

Sujil's personal portfolio: a single-page site in a playful neubrutalist scrapbook style (kraft cardboard, tape, stickers, receipt contents, polaroid project cards, shipping-label contact).

## Run

No build step. Open `index.html` in a browser, or serve the folder:

```sh
npx serve .
```

## Deploy

Static hosting (Netlify, Vercel, GitHub Pages): publish the repo root.

## Structure

```
index.html        markup and static sections
css/styles.css    tokens, shared components, sections, motion, responsive
js/data.js        all editable content (email, tools, experience, projects)
js/art.js         generated SVG cover art for projects
js/main.js        rendering, lightbox, toast, scroll reveal
```

## Editing

Almost everything lives in `js/data.js`:

- `email`: used by the contact link and buttons
- `tools`: the tool tiles
- `experience`: work and education cards (currently sample entries)
- `projects`: `group: 1` = games & studio, `group: 2` = web & personal; `featured: 1-3` puts it on the cover
