# ankr.dk

My personal website and portfolio. Static HTML and CSS, with a small amount of TypeScript for the light/dark theme toggle. No framework, no bundler.

## Editing content

All content lives in `src/index.html`. Projects are plain `<article class="project">` blocks; copy one to add another.

## Testing

Run test suite that utilizes vitest.

```
npm test
```

## Building

Builds typescript and copy any HTML files from `src/` into `dist/`.

```
npm run build
```

## Deploy

The `deploy.yml` workflow will run on _pushes_ to `main` branch and put latest release on [ankr.dk](https://ankr.dk) & [ankr.github.io](http://ankr.github.io).
