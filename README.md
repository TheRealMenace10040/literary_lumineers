# Literary Lumineers 📖

A cozy reading tracker for your book club. Add books, move them through **Want to Read → Currently Reading → Finished**, track page progress, rate finished reads, and jot discussion notes — all stored locally in your browser.

## Tech stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- No backend — data persists to `localStorage`

## Running locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Installing on your iPhone

Open the deployed site in Safari, tap the Share icon, then **Add to Home Screen**. It installs as a standalone app icon (PWA manifest + icons are already configured).

## Deployment

Deployed via GitHub Pages: **https://therealmenace10040.github.io/literary_lumineers/**

Pushing to `main` triggers `.github/workflows/deploy-pages.yml`, which builds the app and publishes `dist/`.
