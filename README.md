# Literary Lumineers 📚

A tiny shared book list and rating app for Dennis and Isabelle. Add a book,
give it a star rating, see each other's ratings and the average. Built as a
web app (React + Firebase) that installs to the iOS home screen like a native
app, and deploys on Firebase Hosting.

## How it works

- On first visit, pick who you are (Dennis or Isabelle) — remembered on that
  device, no password.
- Anyone can add a book (title + optional author).
- Everyone rates books 1–5 stars. You see your own rating, the group average,
  and the per-person breakdown.
- Data lives in Firestore, so both of you see updates live.

There's no login system — this is a small private app built on trust, not a
security boundary. See the note at the top of `firestore.rules` if you ever
want to harden it with real auth.

## Project setup

```bash
npm install
```

### 1. Create a Firebase project

1. Go to the [Firebase console](https://console.firebase.google.com/) and
   create a new project (or reuse an existing one).
2. Add a **Web app** to the project (Project settings → Your apps → Web).
   Firebase will show you a `firebaseConfig` object — you'll need the values
   from it in the next step.
3. Enable **Firestore Database** (Build → Firestore Database → Create
   database). Start in production mode; this repo ships its own security
   rules (`firestore.rules`).

### 2. Configure environment variables

Copy `.env.example` to `.env` and fill in the values from your Firebase web
app config:

```bash
cp .env.example .env
```

```
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

`.env` is gitignored — it's fine that these values ship in the client bundle
(that's normal for Firebase web apps), but keeping them out of git makes it
easy to swap projects later.

### 3. Point the Firebase CLI at your project

Install the CLI if you don't have it, then log in:

```bash
npm install -g firebase-tools
firebase login
```

Edit `.firebaserc` and replace `YOUR_FIREBASE_PROJECT_ID` with your actual
Firebase project ID (found in Project settings, or run `firebase projects:list`).

### 4. Run it locally

```bash
npm run dev
```

Open the printed local URL. On your phone, you can also visit your machine's
LAN IP on the same network to test on an actual iOS device before deploying.

### 5. Deploy

**One-time manual deploy** (do this first, to get the site live and confirm
everything works):

```bash
npm run build
firebase deploy
```

This deploys both the built app (Hosting) and the Firestore rules. Firebase
will print your live URL (`https://<project-id>.web.app`).

**Auto-deploy on every push** (set up once, then forget about it):

This repo includes `.github/workflows/firebase-hosting-merge.yml` (deploys on
every push to `main`) and `firebase-hosting-pull-request.yml` (deploys a
preview for each PR). To turn these on, add the following as **GitHub repo
secrets** (Settings → Secrets and variables → Actions → New repository secret):

- The six `VITE_FIREBASE_*` values from your `.env` (same names, same values)
- `FIREBASE_SERVICE_ACCOUNT` — a service account key with Firebase Hosting
  deploy permission. The easiest way to generate this and wire it up
  automatically is to run, from your machine:

  ```bash
  firebase init hosting:github
  ```

  This walks you through linking the GitHub repo, creates the service
  account, and adds it as a secret for you (it may also add its own copies of
  the workflow files — if so, just keep this repo's versions, which already
  read the `VITE_FIREBASE_*` build-time secrets). Alternatively, create a
  service account key manually in the Firebase console (Project settings →
  Service accounts → Generate new private key) and paste the JSON in as the
  `FIREBASE_SERVICE_ACCOUNT` secret yourself.

Once the secrets are set, every push to `main` deploys automatically.

## Adding it to an iPhone home screen

The app is an installable web app (PWA) — no App Store needed:

1. Open the deployed URL in **Safari** on the iPhone.
2. Tap the **Share** button.
3. Tap **Add to Home Screen**.

It'll show up with its own icon and open full-screen, without Safari's UI.

## Adding a third person later

Edit the `USERS` array in `src/users.ts`:

```ts
export const USERS = ['Dennis', 'Isabelle', 'NewPerson'] as const
```

Also add the new name to the `isKnownUser` list in `firestore.rules`, then
redeploy (`firebase deploy`).

## Project structure

```
src/
  components/    UI pieces (user picker, book list/card, star rating, add form)
  lib/books.ts   All Firestore reads/writes
  users.ts       The list of known raters
  firebase.ts    Firebase app/Firestore initialization
firestore.rules  Security rules (data shape validation)
firebase.json    Hosting + Firestore deploy config
```
