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

- `src/pages` holds the pages; `src/layouts/Site.astro` is the shell around the redesigned ones.
- `src/content/blog` holds the posts, one markdown file each. `src/content.config.ts` describes their frontmatter.
- `src/styles/site.css` lays the pages out and names the typefaces. It does not restyle Baseline.
- `src/styles/assets/baseline/dist/baseline.min.css` is a copy of Baseline's built stylesheet. To take a newer Baseline, copy `assets/dist/baseline.min.css` from the Baseline repository over it.
- `public/fonts` holds the typefaces (SIL Open Font License, licence files alongside).

## Publishing

The site is published by Cloudflare as static files. Cloudflare is connected to this repository and publishes every push to `main`; nothing is run by hand.

- `wrangler.jsonc` names the Cloudflare project (`antonsimanov`), the build command and the folder to publish (`dist/`).
- `public/_headers` and `public/_redirects` set response headers and redirects.
- `public/.assetsignore` lists files in `public/` that are not published. Cloudflare refuses any single file over 25 MiB.

To see what would be published without publishing: `npx wrangler deploy --dry-run`.
