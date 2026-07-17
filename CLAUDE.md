# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A tiny shared book list and rating app for two named users (Dennis and Isabelle). Anyone can add a book; each user rates it 1–5 stars; everyone sees each other's ratings and the average, live, via Firestore. There is no login — on first visit a user just picks their name from `USERS` in `src/users.ts`, which is remembered in `localStorage`. This is a deliberate trust-based design, not a security boundary (see the comment block at the top of `firestore.rules`).

It's also installable as an iOS home-screen PWA (manifest + apple-touch-icon + `black-translucent` status bar).

## Commands

```bash
npm install       # install deps
npm run dev       # vite dev server
npm run build     # tsc -b && vite build — type-checks then builds to dist/
npm run lint      # oxlint
npm run preview   # serve the production build locally
```

There is no test suite configured.

### Deploy

Deploys are **manual only** — there is no CI auto-deploy wired up (the GitHub Actions Firebase workflows were deliberately removed; pushing to `main` alone does not update the live site).

```bash
npm run build
firebase deploy            # deploys Hosting + Firestore rules/indexes
firebase deploy --only hosting     # app only
firebase deploy --only firestore   # rules/indexes only
```

Live at https://literary-lumineers.web.app, Firebase project `literary-lumineers`.

## Environment

Firebase web SDK config is read from `VITE_FIREBASE_*` env vars (see `src/vite-env.d.ts` for the full list) via `.env` (gitignored; copy from `.env.example`). `.firebaserc` pins the CLI to the `literary-lumineers` project.

## Architecture

- `src/firebase.ts` — initializes the Firebase app and exports the Firestore `db` instance. Every Firestore access goes through here.
- `src/lib/books.ts` — the entire data layer. All reads (`subscribeToBooks`, `subscribeToRatings` — both live `onSnapshot` listeners) and writes (`addBook`, `deleteBook`, `setRating`) live here; components never touch Firestore directly.
- `src/users.ts` — the `USERS` const tuple is the single source of truth for known raters, and `UserName` is derived from it via `(typeof USERS)[number]`. Adding a person means editing this array **and** the `isKnownUser` allowlist in `firestore.rules`, then redeploying rules.
- `src/types.ts` — `Book` and `Rating` shapes, matching the Firestore document shape (not a separate DTO layer).
- `src/App.tsx` — top-level state: reads/writes the current user to `localStorage`, subscribes to the `books` collection, and switches between `UserPicker` (no user selected) and the main list view.
- `src/components/` — `UserPicker`, `AddBookForm`, `BookList`, `BookCard` (subscribes to that book's `ratings` subcollection independently), `StarRating`.

### Firestore data model

```
books/{bookId}            { title, author, addedBy, createdAt }
books/{bookId}/ratings/{user}   { stars, updatedAt }   — doc ID is the user's name
```

`firestore.rules` validates document shape and that `addedBy`/rating doc ID is a known user (`isKnownUser`), but since there's no Firebase Auth, it cannot verify someone really is who they claim — see the rules file's header comment before changing access control.

## Conventions

- Plain CSS (`src/App.css`, `src/index.css`), not Tailwind — component class names follow a `.book-card`, `.book-rating-row` BEM-ish flat convention.
- iOS safe-area insets matter here: `.app` and `.user-picker` both pad for `env(safe-area-inset-top/bottom)` because the app runs standalone with `apple-mobile-web-app-status-bar-style: black-translucent`, which lets content render under the status bar unless padded explicitly.
