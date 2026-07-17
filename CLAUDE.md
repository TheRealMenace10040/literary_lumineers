# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # vite dev server
npm run build     # tsc -b (type-check) && vite build — build fails on type errors
npm run lint      # oxlint
npm run preview   # serve the production build locally
```

There is no test suite. `npm run build` (which runs `tsc -b` first) is the
primary correctness check — type errors block the build.

Deploys are manual, not CI:

```bash
npm run build
firebase deploy   # deploys both Hosting (dist/) and firestore.rules
```

Pushing to `main` does **not** deploy anything — a GitHub Actions
auto-deploy pipeline was added and then deliberately reverted (see git
history: "Point at real Firebase project, drop unconfigured auto-deploy CI")
in favor of manual `firebase deploy`, matching the other apps in this
account. Live at https://literary-lumineers.web.app, Firebase project
`literary-lumineers`.

## Architecture

This is a single-page app (no router) for two named people, Dennis and
Isabelle, to list books and rate them, installed to an iPhone home screen as
a PWA.

**No authentication — a name picker instead.** `App.tsx` seeds
`currentUser` from `localStorage` (key `literary-lumineers-user`); if unset,
it renders `UserPicker` instead of the app. Picking a name just writes it to
localStorage — there's no password and no server-side verification that the
person clicking "Dennis" is actually Dennis. This is deliberate for a small
private app, not an oversight — see the comment block at the top of
`firestore.rules` before changing it. `src/users.ts`'s `USERS` array is the
single source of truth for valid names; it's imported by components and
mirrored (not shared, since Firestore rules can't import TS) in the
`isKnownUser` allowlist inside `firestore.rules`. **Adding a third person
requires editing both files** and redeploying.

**Data flow — all Firestore access goes through `src/lib/books.ts`.**
Components never call `firebase/firestore` directly. Two Firestore
collections:
- `books/{bookId}` — `title`, `author`, `addedBy`, `createdAt`.
- `books/{bookId}/ratings/{user}` — a subcollection keyed by the rater's
  name (not an auto-ID), holding `stars` (1–5) and `updatedAt`. Keying by
  name is what makes "has Dennis rated this yet" and the security-rule
  validation simple (`match /ratings/{user}`).

Reads are live via `onSnapshot` (`subscribeToBooks`, `subscribeToRatings`);
writes are plain async functions (`addBook`, `deleteBook`, `setRating`).
`BookCard` subscribes to its own book's ratings independently rather than
`App` fetching everything up front — there's no global store, just prop
drilling from `App` (which owns `books` + `currentUser`) down through
`BookList` to each `BookCard`.

**`firestore.rules` validates shape, not identity.** Since there's no auth,
rules can't check *who* is writing — only that the data being written looks
right (required keys, string length bounds, `stars` in 1–5, `addedBy`/rating
doc-ID in the known-users list). This is the only enforcement layer; there's
no backend beyond Firestore itself.

**iOS PWA setup is split across `index.html` and `public/`:** `index.html`
carries the meta tags Safari honors (`apple-mobile-web-app-capable`,
`apple-touch-icon`, `viewport-fit=cover` for notch/safe-area support) plus
the `manifest.json` link; `public/manifest.json` has the actual PWA manifest
(icons, standalone display, theme color). `App.css` uses
`env(safe-area-inset-top/bottom)` padding on `.app` and `.user-picker` so
the header doesn't sit under the iOS status bar in standalone mode — the
icons themselves (`icon-192.png`, `icon-512.png`, `apple-touch-icon.png`,
`favicon-32.png`) were generated with a pure-Python PNG writer (no
ImageMagick/PIL dependency) rather than checked in from a design tool.

## Reusable pattern

This app's structure (Firestore + no-login named-user picker + iOS PWA +
manual Firebase deploy) is packaged as a Claude Code skill at
`.claude/skills/firebase-pwa-app/`, used to keep this app consistent with
similar small shared apps in other repos in this account. If asked to build
"another app like this one," check that skill first rather than
re-deriving the pattern from scratch.
