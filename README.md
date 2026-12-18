# Exam Desk

**[Explore Exam Desk](https://sawaransh.github.io/exam-desk/)** · [Open your desk](https://sawaransh.github.io/exam-desk/desk.html) · [Try a solved PYQ](https://sawaransh.github.io/exam-desk/ucs503-exam-papers.html?question=ucs503-may25-4%28a%29) · [Help maintain a subject](#help-maintain-a-subject)

Exam Desk is a free, student-built revision site for Thapar students. Pick a past paper, try a question, then jump from the worked solution to the exact lecture slide that explains it. You can start without signing in.

**8 subjects** · **21 previous-year papers** · **278 questions and subparts** · **591 indexed diagrams, charts and tables**

[![Exam Desk dashboard with eight subjects, individual progress bars and shortcuts to papers, lectures and diagrams](docs/showcase/home.png)](https://sawaransh.github.io/exam-desk/)

## App showcase

| [Practice by topic](https://sawaransh.github.io/exam-desk/ucs503-exam-papers.html) | [Revise visually](https://sawaransh.github.io/exam-desk/ml-diagrams.html) |
| --- | --- |
| [![Software Engineering paper picker with marks, topics, stars and completion checkboxes](docs/showcase/papers.png)](https://sawaransh.github.io/exam-desk/ucs503-exam-papers.html) | [![Machine Learning diagram index with filters and links to the original slides](docs/showcase/diagrams.png)](https://sawaransh.github.io/exam-desk/ml-diagrams.html) |
| Select one or more papers, check topic weightage and filter down to unfinished questions. | Search for a graph or table, star it for later and open the slide it came from. |

### Try a question in 30 seconds

1. Open [UCS503 • May 2025 • Q4(a)](https://sawaransh.github.io/exam-desk/ucs503-exam-papers.html?question=ucs503-may25-4%28a%29). Which branches does the triangle classifier take for sides **3, 3, 4**?
2. Choose **Reveal solution**, then **Step-through simulation**. Jump to **step 11** to see the isosceles path highlighted.
3. Use **Lecture references** to check the graph notation on [Lecture 18, slide 13](https://sawaransh.github.io/exam-desk/ucs503-lectures.html?deck=ucs503-l18&slide=13).

<details>
<summary>See the highlighted path for this example</summary>

[![The simulation follows lines 1, 6, 10, 14, 15 and 22 to classify sides 3, 3 and 4 as isosceles](docs/showcase/walkthrough.png)](https://sawaransh.github.io/exam-desk/ucs503-exam-papers.html?question=ucs503-may25-4%28a%29)

</details>

## Find your subject

Choose **Get started → COPC → Semester 5** for the current eight subjects. ECE is ready for contributions. Your branch and semester stay in this browser under your guest or signed-in profile. Use the selector beside **Subjects** to switch. Select a subject to open it, or use its **…** menu to jump to a section. **Saved** and **All subjects** remain available across semesters.

| Course | Start studying |
| --- | --- |
| UCS420 · Cognitive Computing | [Past papers](https://sawaransh.github.io/exam-desk/exam-papers.html) · [Lectures](https://sawaransh.github.io/exam-desk/lectures.html) |
| UCS421 · Ethics and Risk Mitigation in AI | [Case practice](https://sawaransh.github.io/exam-desk/erm-question-1.html) · [Lectures](https://sawaransh.github.io/exam-desk/erm-lectures.html) |
| UCS503 · Software Engineering | [Past papers](https://sawaransh.github.io/exam-desk/ucs503-exam-papers.html) · [UML and other diagrams](https://sawaransh.github.io/exam-desk/ucs503-diagrams.html) |
| UCS553 · Enterprise Web Application | [MST, mock and Java practice](https://sawaransh.github.io/exam-desk/ucs553-exam-papers.html) · [Lectures and textbook](https://sawaransh.github.io/exam-desk/ucs553-lectures.html) · [Diagrams](https://sawaransh.github.io/exam-desk/ucs553-diagrams.html) · [Syllabus](https://sawaransh.github.io/exam-desk/ucs553-syllabus.html) |
| UCS510 · Computer Architecture and Organization | [Past papers](https://sawaransh.github.io/exam-desk/cao-exam-papers.html) · [Unit-wise lectures](https://sawaransh.github.io/exam-desk/cao-lectures.html) |
| UTD004 · Campus 2 Corporate | [Formula sheets](https://sawaransh.github.io/exam-desk/c2c-formulas.html) · [Formula quiz](https://sawaransh.github.io/exam-desk/c2c-formula-quiz.html) |
| UCS548 · Data Science | [Past papers](https://sawaransh.github.io/exam-desk/ds-exam-papers.html) · [Lectures and R Markdown notes](https://sawaransh.github.io/exam-desk/ds-lectures.html) · [Syllabus and ZIP](https://sawaransh.github.io/exam-desk/ds-syllabus.html) |
| UML501 · Machine Learning | [Past papers](https://sawaransh.github.io/exam-desk/ml-exam-papers.html) · [Diagram index](https://sawaransh.github.io/exam-desk/ml-diagrams.html) |

Use **Search** to find a term across questions, slides and diagrams. Your checks, stars and remarks stay in this browser as a guest. Sign in with Google to sync them across devices. Select **Copy this browser’s guest progress** when signing in if you want to bring existing work along. [How your data is stored](https://sawaransh.github.io/exam-desk/privacy.html)

## Help maintain a subject

**[Contributor FAQ and copy-ready agent prompts](https://sawaransh.github.io/exam-desk/faq.html)** · [ECE starter link](https://sawaransh.github.io/exam-desk/faq.html?branch=ECE) · [Repository instructions](CONTRIBUTING.md)

**Looking for contributors from every year, first through fourth.** Pick one course you know and help keep it current for the next batch. You can contribute without writing code.

- **Collect materials.** Flag missing papers, syllabus changes or updated slides. Only share files you have permission to publish and remove personal details first.
- **Check an answer.** Compare a solution with the original question and lecture. Include the course code, exam date, question number and source for your correction.
- **Improve the app.** Test a walkthrough on your phone, fix a broken slide link or submit a pull request with a short description and screenshots for visual changes.

[Volunteer for a course](https://github.com/sawaransh/exam-desk/issues/new?title=Subject%20maintainer%20%7C%20Course%20code&body=Year%20of%20study%3A%20%0ACourse%20code%3A%20%0AI%20can%20help%20with%3A%20) or [report a correction](https://github.com/sawaransh/exam-desk/issues/new). GitHub issues are public. Your year, subject and what you can help with are enough.

Exam Desk is an independent student project. Some solutions are practice answers. Where a model answer key is available, look for the source link in the solution.

### Add a subject to another branch

Edit [curriculum.js](curriculum.js). Each subject has one ID, one set of files and one set of progress keys. Assignments under `branches` only reference those IDs. For example, if a future ECE semester shares Machine Learning, its branch entry could look like this. This is an example, not an active assignment.

```js
ECE: {
  name: 'Electronics and Communication Engineering',
  terms: { 5: ['uml501'] }
}
```

1. For an existing course, add its ID to the appropriate semester list in display order. Use an empty `terms` object for a branch awaiting uploads. No page duplication or index rebuild is needed for a new assignment.
2. For a new course, register its lowercase ID and unique file prefix ending in a hyphen in `courses`, then assign the ID to a semester. Every course needs its own lectures page, lecture catalog and slide text. Use `papers: false`, `diagrams: false` or `syllabus: false` for unavailable sections. Keep the original prefixes and question IDs stable. See `ucs548` for a course without diagrams or a syllabus.
3. Use the existing subject pages as templates for new content. Set `data-finder-subject` to the new course ID. Include the shared navigation scripts in the same order. The dashboard, section switcher and finder all use the registry. Use the prefix plus a hyphen-free local identifier or question slug for each new question ID. The switcher, diagram stars and backup fields use the prefix automatically. A custom paper format may need its own renderer.
4. Rebuild indexes after adding material as described below. Run `node scripts/check-curriculum.cjs` to catch unknown course IDs, duplicate assignments, missing pages and duplicate prefixes. Test the branch picker, the semester total and direct slide links before publishing.

## Run locally

From the repository root, run `python3 -m http.server 8000` and open [localhost:8000](http://localhost:8000/). No build step is required for guest use.

<details>
<summary>Maintainer notes on deployment, search and progress storage</summary>

### Publishing and indexing

GitHub Pages publishes the root of `main`. Use relative paths for site assets. When changing course catalogs, questions or diagrams, run `node scripts/build-saved-catalog.cjs` and `node scripts/build-search-index.mjs COURSE_ID` from the repository root. Replace `COURSE_ID` with the affected registry ID, for example `uml501`. Omit the ID only for a full rebuild. Review the generated changes before committing.

### Local progress

The site stores completed questions, bookmarks and the last selected paper in browser storage. Updates at the same Pages address keep that data. It belongs to the browser profile and device used to open the site.

Keep the storage keys in `app.js` and question IDs in `data.js` stable across releases. Existing IDs are used to associate saved progress with questions. If an ID must change, migrate the stored value before removing the old ID.

### Lecture library

The Lectures tab serves static WebP images of the supplied PowerPoint and PDF decks. The catalog records each deck's source filename and slide count. Slide images and extracted text load on demand, and the current lecture and slide are remembered separately from exam progress.

### Study backup

Each question supports a private remark. **Save data locally** takes a snapshot of remarks, stars and Done checks. On the hosted site it stores an encrypted browser cookie with a key held in IndexedDB on that browser. An oversized snapshot stays in IndexedDB with the cookie pointing to it. The standalone HTML uses local browser storage. If the usual progress entries are missing on load, the site restores them from the snapshot. Any existing progress entries take precedence.

### Appearance

The theme follows the device preference until changed with the header toggle. The selected theme is shared by the papers and lecture pages in the same browser. Menus and panels respect the browser's reduced-motion preference.

### Question-to-slide links

Worked questions link directly to the relevant slide in the lecture viewer. Cognitive Computing uses `lecture-links.js`. Other courses can define links in their paper catalogs. Slide numbers start at one. Opening a link in a new tab keeps the original question open.

### Study accounts

The public site uses Firebase Authentication (Google) and the default Firestore database in exam-desk-sync on Spark. The frontend uses pinned Google-hosted modules, loaded on demand. Keep privileged credentials out of the site. The public app configuration in firebase-account.js is a client identifier. Rules are managed separately in the Firebase console. Publishing GitHub Pages does not change Firestore permissions. Keep the console rules in sync with firestore.rules.

Guests keep the original browser keys. A signed-in profile has separate storage keys, local snapshots and optional Drive backup settings. A user can explicitly merge guest progress at sign-in. Cloud sync uses one document per Firebase UID, a cached confirmed snapshot, and a transaction that applies only local differences. Local edits are batched and retried after reconnecting. Account sync covers flags, remarks, ERM drafts and the C2C quiz. A quiz round is one item. The latest synced edit wins within a note or a quiz round. Slide position, last page, and UI preferences stay on the device.

Run `node scripts/check-sync.mjs` with Node 22+ to check the merge logic. For browser tests, use the Firebase Auth and Firestore emulators with the same access rules, including a denied cross-account read. Do not enable test mode on the live database.

</details>
