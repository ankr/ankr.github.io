# ankr.dk

Personal website and portfolio, built with [Astro](https://astro.build). Fully static, no client-side
JavaScript, and deliberately plain: semantic HTML in browser-default styling, with a few lines of CSS in
`public/style.css`.

## Getting started

Requires Node 24 (see `.nvmrc`).

```sh
npm install
npm run dev       # http://localhost:4321
```

## Editing content

| What                          | Where                       |
| ----------------------------- | --------------------------- |
| Name, links, toolbox, facts   | `src/data/site.ts`          |
| Intro, about and contact copy | `src/pages/index.astro`     |
| Projects                      | `src/content/projects/*.md` |
| Styles (a few lines)          | `public/style.css`          |

Each project is a Markdown file. The frontmatter is validated against the schema in
`src/content.config.ts`. Set `featured: true` to show its full description (code examples go
in the body as fenced code blocks); otherwise it's listed by its `summary` under "More on GitHub". `order` controls the sort order.

## Scripts

| Command           | Does                                |
| ----------------- | ----------------------------------- |
| `npm run dev`     | Start the dev server                |
| `npm run build`   | Build the static site into `dist/`  |
| `npm run preview` | Serve the production build locally  |
| `npm run check`   | Type-check `.astro` and `.ts` files |
| `npm run lint`    | Check formatting (Prettier)         |
| `npm run format`  | Fix formatting                      |

## Deploy

`.github/workflows/deploy.yml` runs lint, type-check and build on every pull request. Pushes to
`main` also deploy to GitHub Pages at [ankr.dk](https://ankr.dk). The custom domain comes from
`public/CNAME`.
