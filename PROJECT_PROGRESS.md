# AFMC CBT platform transformation

Base 8dcb224 on main. Release history and outstanding checks follow. No production reset.

## 0 · Inspection complete

- Static app served by Cloudflare Workers assets from the repository root. Preview builds use wrangler.jsonc. GitHub Pages also builds on main. No server API or dependency build. Manifest, icons, Android asset links, offline service worker and compiled utilities ship directly.
- index.html hosts the page sections. auth.js checks Firebase Auth and Firestore allowed/requests and caches approval locally. boot.js loads ordered classic scripts. study.js owns the suite, state, navigation, timers, CBT palette, OMR, result review, mini, errors, vault, spoken English and progress. features.js wraps navigation for Prep. home.js wraps dashboard rendering and manages notes. readmark.js tracks English list cards.
- papers.js defines 16 papers and 66 chapter banks. Each question has n/s/c/t/q/o/a and solution fields. question-text.js normalizes text. scan-index.js and scans.js address byte slices in four original files. Rebuild the index if those bytes change. 7,485 questions and 2,834 scan references at baseline. Some source OCR is incomplete.
- No shared attempt database. Device and origin localStorage includes fts_suite_14_state_v2, pcb_mini_tracker_v1, confidence, mastered errors, user notes, saved resources, planner, English, focus, Pomodoro and personal preferences. Session storage holds library mode. Backups may include multiple users of a shared browser. Never clear the entire store. Cache Storage contains static files.
- Problems found include tick-based CBT time, unguarded view switching, two separate study timers, unverified score guidance, hard-coded paper lengths, legacy automatic reset logic and old animation workers no longer loaded. tests-chem-pyq.js is outside the current boot path.

## Delivery checklist

1. Design system and accessible controls — in progress
2. Plan entry, navigation and recovery — in progress
3. Exam isolation, timestamps, submission and results — in progress
4. IST countdown — personal target implemented, official date unverified
5. English content, flashcards, quizzes and interviews — in progress
6. Real performance calculations, filters and charts — in progress
7. Prep scheduling, revision and resources — pending
8. Focus recovery and reports — in progress
9. Shared Pomodoro engine and Vault — in progress
10. Mistake history, practice and scheduling — in progress
11. Backup, preview, explicit reset and recovery — implemented for local attempts. Do not execute on production.
12. Responsive testing at 320, 360, 375, 390, 412, 430, 768, 1024 and 1440 px — pending

### 1 · Foundation implemented

platform.css adds tokens, two palettes, responsive comparison cards, focus outlines, reduced motion, skeleton and entry transitions. Existing views still need individual contrast, icon and layout review.

### 2 · Plan selection implemented

First entry and successful logout show the three plan cards. Reloads reuse a saved selection on the same site and browser. Active attempts take precedence. Navigation, paper selection and report filters use Platform. This is client-side feature selection. Audit legacy secondary actions before release.

### 3 · Exam work in progress

Removed OMR, pause and old reset controls. Added persistent expiry, recovery, guarded submission, counts and navigation isolation. Pending cross-tab coordination, configurable scoring, expression formatting, palette accessibility and final review of results.

### 4 · Personal countdown implemented

Fixed personal IST date and time, milestones and completed state. No upcoming official date verified. Pending mobile verification and digit transition review.

Local DOM checks passed for Commander, Warrior and Cadet. Checked paper counts 82, 16 and 66 respectively, navigation restriction, answer selection and expiry. No production attempts modified.

### 6 and 10 · Reports and practice

Added filtered charts, comparison, chapter recommendations and per-question retry records with categories, scheduling, bookmarks, notes and mastery. New mini submissions record history. All three plan smoke tests still pass. Pending numerical regression fixtures, English integration and older attempt history where data is unavailable.

### 8 and 9 · Shared Focus and Pomodoro

Replaced separate countdowns with one timestamp engine, optional audio, wake lock, notifications, fullscreen, cycle controls and session log. Added independent strategy guidance to Vault. Synthetic recovery check passed across two study periods and one break with zero unobserved credit. Timer reports count visible intervals only and group by IST start day. Browser permission, cross-tab and real sleep tests pending. Review other Vault tools and legacy stopwatch compatibility.

### 11 · Device recovery

Commander → Attempt recovery. Exact before/after preview, typed confirmation, verified local archive and restore. No reset was performed on user data. Shared SRS entries remain because they also include manual bookmarks. Close other tabs before use. Run node tests/recovery.cjs for the in-memory tests covering quota failures, stale plans, one-time execution, preservation and restore. Device UI verification pending.

### 5 · English interaction pass

Added Hindi-first sentence and vocabulary decks, tap states, filters, resume, pronunciation, swipe, bookmarks and due dates. Original list view retained. Quiz error flags with attempts and retry. DOM harness verified reveal, learned and revision states on both decks. Chat and diary removed from navigation. New 500-item set, vocabulary enrichment, detailed grammar feedback, listening and guided speaking/interviews pending.

### 1, 4, 12 · NEET motion and fixed date

- Shared subject carousel, rotating glass rings, double helix, coloured dust, and drifting background. One reusable canvas, capped frames and visible-card effects. Controls pause decorative motion independently of study timers. The uploaded video is a design reference and is not shipped.
- Test library and Prep Planner now use the same personal target at 00:00 IST on 2 May 2027. This is the requested day boundary, not a verified exam start. Prior reminder values are ignored, not deleted.
- Local simulated-DOM checks passed for plan selection, motion pause/resume, dashboard, notes, strategy, Mini, Prep, analytics, mistakes, English, CBT selection, expiry and review. The countdown reached zero at 18:30 UTC on 1 May. Service worker install and offline file reuse passed. Browser and physical Android checks remain separate.

### Motion preview follow-up

Chrome displayed the animated start and login views. Confirmed the pause control and the return to plan selection. Added particle waves to the spare space in Warrior and Cadet and lighter detail along answer edges. The browser fixture in tests/viewport.html exercises the public selector at all nine widths, independently of the simulated authenticated screen tests.

### 1 and 12 · Motion in the marked spaces

Added an animated atom and ribbons in the masthead and free space below study views, including empty Analytics. Added motion to navigation, Pro and Plus, search, filters and visible cards. The existing pause and reduced-motion settings also cover the new effects. No additional canvas or frame loop. Switching between Pro and Plus now preserves button focus.

All three simulated plan tests passed, including search, clearing, Pro/Plus counts, CBT and reports. Verified 34 offline assets. The previous public selector passed all nine widths in Chrome. Use tests/viewport.html?streams on the preview to check the isolated header, test controls and lower area without login.

### 1 and 12 · Activity illustrations and Sunny Prep icon

Replaced the repeated subject cards inside study views with 20 purpose-specific SVG scenes. The plan screen keeps its subject carousel. The visible header and lower ornament now reflect the current module. Notes and Vault respond to subject selection. Effects respect motion preferences and visibility. The book-and-comet S is used for the app, shortcut, browser, plan and exam icons. The standalone maskable icon has extra padding for phone launchers. Service worker v72 caches all motion and icon assets.

- node tests/scenes.cjs passed for 20 unique designs, local SVG references, subject changes and PNG dimensions. The static gallery is at tests/scenes.html.
- Simulated Commander, Warrior and Cadet checks passed, including the Pro/Plus switch, notes filters, exam entry, answers, expiry and review. Verified 38 offline assets. Real-device launcher refresh and frame rate still need on-device verification.
- Chrome preview showed separate Mistakes, Notes, Analytics and other artwork, including the new S mark. The isolated header fixture passed 320, 360, 375, 390, 412, 430, 768, 1024 and 1440 px. Kept the formula orbit inside the banner for an entire revolution and synchronized the falling sand with the lower chamber.

### 2 and 12 · Keep the plan until logout

- Restored the existing selection at startup and replaced Change Plan with Logout. Successful Firebase sign-out clears the plan and access cache while keeping local study data. A failed sign-out keeps the selection and allows retry. Cache v73 includes the changed scripts and styles.
- Added crossed-out originals and calculated 90% discounts for Commander (₹24,000 to ₹2,400), Warrior (₹12,000 to ₹1,200) and Cadet (₹8,000 to ₹800). Prices are for display only. No billing or account entitlements changed.
- Passed node tests/plans.cjs with simulated authentication, tests/recovery.cjs, tests/scenes.cjs, the three simulated study flows and the offline cache check. Updated tests/viewport.html to check the discount badge and price layout. Live signed-in testing with a real account remains pending.
- Chrome on the signed-out preview kept Warrior on reload and restored the three choices after Logout. Header and pricing checks passed at all nine widths. Initial focus on the first choice scrolled the mobile intro away. Cache v74 focuses the dialog itself and the viewport check now covers the opening position.
- With the introduction visible, the opening glow briefly expanded the scrollable area. Cache v75 clips the horizontal effect to its stage. Simulated cached sign-in through full dashboard startup and header logout passed for all three plans, with saved progress unchanged.
### 2, 3, 6 and 12 · Test series and Mini Test rotation

- Commander has all 33 papers. Warrior has 21 Pro papers. Cadet has 12 Plus papers. Plus has six part tests with chapter lists and six full tests, with a syllabus filter. Pro adds full tests 17–21. Each new paper has 180 single-answer questions in 180 minutes, 45 per subject, scored +4/−1.
- Mini Tests alone draw from the past-question bank. The 4,605 source entries remain available for historical lookups. Twelve duplicate entries are excluded from rotation, leaving 4,593 across 66 chapters. Dealt questions count as seen even when skipped. Repeats require explicit mistake practice, auto-repeat or a manual progress reset.
- The 3,060 new text items are deterministic combinations of original worked problems and concept sets, using six syllabus blocks per subject. New full papers draw from every block. Different questions can draw on the same scenario or facts. These are practice papers. Difficulty has not been independently calibrated against JEE.
- For fresh attempts, 258 older slots with missing scans, duplicated prompts or overlapping content use reserve questions. The original source files are unchanged. Previously submitted or started papers keep their original question positions and keys. Freeze this version of the compiler and input order for saved attempts. Future changes to item content require versioning.
- Passed node tests/question-bank.cjs for 10,533 normalized question-and-option combinations, four answer choices and key bounds on new items, scoreable CBT papers, scan reuse, quantitative target combinations, chapter coverage and attempt recovery. Plans, recovery, scenes and offline checks passed with 41 core assets. Simulated the three dashboards, the Plus filter, successive Mini batches, new CBT exams, expiry and results.
- Pending independent academic review, real signed-in device testing and production merge. The duplicate checks cannot rule out all paraphrases. 265 entries in the current Mini pool still lack source keys and remain ungraded.
### Deployment · GitHub Pages and existing installations

- GitHub Pages publishes main at /afmc-cbt/. The version in the screen recording used v61, with 16 Pro papers. The new library had only reached the Workers branch preview. Release 77 brings the updated library and mobile checks to the Pages release path.
- Existing installs can open ./update.html on the same origin to check the service worker. This route is outside the old cache. It returns to the app once the new worker is active, without clearing study data or forcing other tabs to reload. The worker checks the HTML release marker before caching versioned assets. Keep that marker, the update page and the service worker release in sync on later releases.
- Passed all five Node checks including tests/release.cjs for both the project subdirectory and the root deployment, stale HTML rejection and a simulated v61 update. Rechecked all three plan flows, Mini selection, CBT entry, expiry and report. The public plan and study fixtures also passed all nine screen widths on the preceding preview.
- Merged #4 as 4a3cbfd on main. GitHub Pages build 50827153382 passed. The public /afmc-cbt/ site displayed the three current plans, 33 total papers, 21 Pro and 6 part + 6 full Plus papers.
- The update page reached its 45-second fallback during a live first-install check. Skip offline installation on this page for browsers without a controlling worker. Normal offline installation still starts after study startup. Added separate clean-browser, v61 and up-to-date worker cases to tests/release.cjs. Existing progress remains specific to the browser and origin.
