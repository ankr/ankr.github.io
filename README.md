# ankr.dk

Personal website and portfolio, built with [Astro](https://astro.build). Fully static, with almost
no client-side JavaScript (just the light/dark toggle).

## Getting started

Requires Node 24 (see `.nvmrc`).

```sh
npm install
npm run dev       # http://localhost:4321
```

## Editing content

| What                           | Where                       |
| ------------------------------ | --------------------------- |
| Name, links, toolbox, facts    | `src/data/site.ts`          |
| Intro, about and contact copy  | `src/pages/index.astro`     |
| Projects                       | `src/content/projects/*.md` |
| Colours, fonts and base styles | `src/styles/global.css`     |

Each project is a Markdown file. The frontmatter is validated against the schema in
`src/content.config.ts`. Set `featured: true` to show it as a full card with a code `snippet`;
otherwise it goes in the compact "More on GitHub" list. `order` controls the sort order.

## Scripts

| Command           | Does                                |
| ----------------- | ----------------------------------- |
| `npm run dev`     | Start the dev server                |
| `npm run build`   | Build the static site into `dist/`  |
| `npm run preview` | Serve the production build locally  |
| `npm run check`   | Type-check `.astro` and `.ts` files |
| `npm test`        | Run unit tests (Vitest)             |
| `npm run lint`    | Check formatting (Prettier)         |
| `npm run format`  | Fix formatting                      |

## Deploy

`.github/workflows/deploy.yml` runs lint, type-check, tests and build on every pull request. Pushes to
`main` also deploy to GitHub Pages at [ankr.dk](https://ankr.dk). The custom domain comes from
`public/CNAME`.
