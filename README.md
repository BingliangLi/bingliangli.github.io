# Site

Static site built with [Astro 5](https://astro.build/) and published to GitHub Pages by GitHub Actions.

## Requirements

- [Node.js](https://nodejs.org/) 22
- npm

## Develop

```bash
npm ci
npm run dev
```

The dev server runs at [http://127.0.0.1:4321](http://127.0.0.1:4321) and reloads as you edit.

| Path | What to change |
| --- | --- |
| `src/data/` | Typed content (site, news, publications, experience) |
| `src/pages/` | Routes |
| `src/components/` | Layout and sections |
| `src/styles/` | Design tokens and global styles |
| `public/` | Static files served as-is (images, downloads, favicon) |

Before you commit, run:

```bash
npm run check
npm run verify:palette
npm run build
```

`npm run check` type-checks the project. `npm run verify:palette` checks the color tokens for sRGB gamut and contrast. `npm run build` writes the static site to `dist/`. Preview that output with:

```bash
npm run preview
```

## Push

Commits on `main` or `master` are built and deployed by [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

```bash
git add -A
git commit -m "Describe the change"
git push
```

The workflow installs dependencies, runs `npm run build`, and publishes `dist/`.

One-time setup, if Pages is not already using Actions: in the repository, open **Settings → Pages → Build and deployment**, and set **Source** to **GitHub Actions**.

The public URL is the `site` value in [`astro.config.mjs`](astro.config.mjs).
