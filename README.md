# Jayadev6191.github.io

Portfolio site built with React 19 and Vite.

**Live site:** https://jayadev6191.github.io

## Develop

```sh
npm ci
npm run dev      # local dev server with hot reload
npm run build    # production build into dist/
npm run preview  # serve the production build locally
```

## Deploy

Pushing to `master` runs `.github/workflows/deploy.yml`, which builds the site and
publishes `dist/` to GitHub Pages. In the repo's **Settings → Pages**, the source
must be set to **GitHub Actions**.

All site copy lives in `src/content.js`. Static files live in `public/` and are copied as-is.

## Adding a project

Append an entry to `projects` in `src/content.js` with `group: 'ai'` (or `'platform'`).
Optional fields: `status`, `stack`, and `links: { demo, repo, writeup }`. The AI group
and the group headings appear automatically once it has its first project.
