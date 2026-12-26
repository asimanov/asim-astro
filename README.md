# antonsimanov.com

Anton Simanov's calling card: who he is, what he does and how to reach him, with a writing archive and a record of past work.

Production: https://antonsimanov.com/

Built with [Astro](https://astro.build/) on [Baseline](https://baseline.antonsimanov.com/).

## Develop

Needs Node 22.23.4 or later (`.node-version` pins 22).

```
npm install
npm start
```

`npm start` serves the site at `http://localhost:4321/` and rebuilds on every change.

```
npm run build
```

`npm run build` type-checks the project (`astro check`) and writes the site to `dist/`.

## Where things are

- `src/pages` holds the pages: the landing page, Work, About, the résumé, the writing index and the 404 page. `src/layouts/Site.astro` is the shell around all of them; `src/layouts/Post.astro` wraps one post.
- `src/data` holds the words that are not in a template: `resume.json` (the résumé), `about.json` (the About page) and `work.json` (the case notes on Work).
- `src/content/blog` holds the posts, one markdown file each. `src/content.config.ts` describes their frontmatter. The archive closed in 2024; posts keep their addresses.
- `src/styles/site.css` lays the pages out, names the typefaces and holds the print styles. It does not restyle Baseline.
- `src/styles/assets/baseline/dist/baseline.min.css` is a copy of Baseline's built stylesheet. To take a newer Baseline, copy `assets/dist/baseline.min.css` from the Baseline repository over it.
- `public/fonts` holds the typefaces (SIL Open Font License, licence files alongside).
- `public/Media/blog` holds the pictures the posts use.

## The résumé

The résumé is one file, `src/data/resume.json`. The page at `/resume/` and the PDF are both made from it.

```
npm run resume
```

`npm run resume` builds the site, prints `/resume/` to `public/anton-simanov-resume.pdf` with the Edge or Chrome on this machine, and builds again so the new PDF is in `dist/`. Run it after every change to `resume.json`, and commit the PDF. Cloudflare does not make the PDF; it publishes the one in the repository.

`npm run share-image` redraws `public/meta.jpg`, the picture shown when a link to the site is shared.

## Publishing

The site is published by Cloudflare as static files. Cloudflare is connected to this repository and publishes every push to `main`; nothing is run by hand.

- `wrangler.jsonc` names the Cloudflare project (`antonsimanov`), the build command and the folder to publish (`dist/`).
- `public/_headers` and `public/_redirects` set response headers and redirects.
- `public/.assetsignore` lists files in `public/` that are not published. Cloudflare refuses any single file over 25 MiB.
- Addresses that left the site (the year pages under `/work/`, `/links/`, `/2023/`, the old résumé PDF) redirect from `public/_redirects`.

To see what would be published without publishing: `npx wrangler deploy --dry-run`.
