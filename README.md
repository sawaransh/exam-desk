# Cognitive Computing Exam Desk

An offline-capable study site for five Cognitive Computing past papers. It includes the original paper scans, 65 worked answers, and step-through simulations.

## GitHub Pages

GitHub Pages publishes the root of `main`. To update the site, commit changes and push to `main`. The site uses relative file paths and requires no build step.

## Local progress

The site stores completed questions, bookmarks and the last selected paper in browser storage. Updates at the same Pages address keep that data. It belongs to the browser profile and device used to open the site.

Keep the storage keys in `app.js` and question IDs in `data.js` stable across releases. Existing IDs are used to associate saved progress with questions. If an ID must change, migrate the stored value before removing the old ID.

## Lecture library

The Lectures tab serves static WebP images of the supplied PowerPoint and PDF decks. The catalog records each deck's source filename and slide count. Slide images and extracted text load on demand, and the current lecture and slide are remembered separately from exam progress.

## Study backup

Each question supports a private remark. **Save data locally** takes a snapshot of remarks, stars and Done checks. On the hosted site it stores an encrypted browser cookie with a key held in IndexedDB on that browser. An oversized snapshot stays in IndexedDB with the cookie pointing to it. The standalone HTML uses local browser storage. If the usual progress entries are missing on load, the site restores them from the snapshot. Any existing progress entries take precedence.

## Appearance

The theme follows the device preference until changed with the header toggle. The selected theme is shared by the papers and lecture pages in the same browser. Menus and panels respect the browser's reduced-motion preference.

## Question-to-slide links

Worked questions link directly to the relevant slide in the lecture viewer. The hand-checked mapping is in `lecture-links.js` and uses the viewer's one-based slide numbers. Opening a link in a new tab keeps the original question open.

## Study accounts

The public site uses Firebase Authentication (Google) and the default Firestore database in exam-desk-sync on Spark. The frontend uses pinned Google-hosted modules, loaded on demand. Keep privileged credentials out of the site. The public app configuration in firebase-account.js is a client identifier. Rules are managed separately in the Firebase console. Publishing GitHub Pages does not change Firestore permissions. Keep the console rules in sync with firestore.rules.

Guests keep the original browser keys. A signed-in profile has separate storage keys, local snapshots and optional Drive backup settings. A user can explicitly merge guest progress at sign-in. Cloud sync uses one document per Firebase UID, a cached confirmed snapshot, and a transaction that applies only local differences. Local edits are batched and retried after reconnecting. Account sync covers flags, remarks, ERM drafts and the C2C quiz. A quiz round is one item. The latest synced edit wins within a note or a quiz round. Slide position, last page, and UI preferences stay on the device.

Run `node scripts/check-sync.mjs` with Node 22+ to check the merge logic. For browser tests, use the Firebase Auth and Firestore emulators with the same access rules, including a denied cross-account read. Do not enable test mode on the live database.
