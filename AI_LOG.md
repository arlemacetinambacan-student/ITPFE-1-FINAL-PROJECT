# AI Usage Log (`AI_LOG.md`)

This document records all meaningful AI assistance used during development of our Final Web Presentation project.

> **Course Requirement:** Maintain at least **8 detailed entries** in `AI_LOG.md`. Every team member must review, test, and be able to explain every line of code they commit.

---

## Summary Table

| # | Date | Member | Activity / Milestone | AI Tool | Focus Area |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | 2026-12-17 | Arlem Ace Tinambacan | Project Setup | Antigravity (Gemini) | Git workflow, repo structure, `AI_LOG.md`, and vanilla HTML/CSS/JS starter architecture |
| 2 | 2026-12-17 | Arlem Ace Tinambacan | `activity-1` | Antigravity (Gemini) | Built 4 semantic HTML5 pages, WebP images, captioned MP4 video, responsive CSS, and ES6+ form prevalidation |
| 3 | 2026-12-17 | Arlem Ace Tinambacan | `activity-2` | Antigravity (Gemini) | Pure business-rules module (`logic.js`), `try/catch` UI calculator, `Intl.NumberFormat` PHP & `Intl.DateTimeFormat` |
| 4 | 2026-12-17 | Arlem Ace Tinambacan | `activity-3` | Antigravity (Gemini) | Refactored frontend into strict MVC (`model.js`, `controller.js`, base `View` + 5 publisher–subscriber views) |
| 5 | 2026-12-17 | Arlem Ace Tinambacan | `activity-4` | Antigravity (Gemini) | Consolidation audit: removed dead storage code, purified `validation.js`, isolated `controller.js`, added delete confirm |
| 6 | 2026-12-17 | Arlem Ace Tinambacan | `activity-5` | Antigravity (Gemini) | Built Express ES-module server, `/api/listings` CRUD router, middleware stack, `fetch` integration, and `requests.http` |
| 7 | 2026-12-17 | Arlem Ace Tinambacan | `activity-6` | Antigravity (Gemini) | Built MySQL schema (`users` + `listings` FK), `mysql2` repos, `npm run seed`, `bcrypt` + JWT auth, and `403` ownership checks |
| 8 | 2026-12-17 | Arlem Ace Tinambacan | `activity-6` (Frontend Auth & QA) | Antigravity (Gemini) | Wired frontend login/register/logout session UI, Bearer token requests, `requests.http` auth suite, and `.env` safety verification |
| 9 | 2026-12-18 | Arlem Ace Tinambacan | `activity-6` (MySQL + UI Polish) | Antigravity (Gemini) | Fixed MySQL 8 `caching_sha256` handshake (`allowPublicKeyRetrieval`), modernized UI with category pills/pagination/live preview, and hardened repo privacy |

---

## Entry Template (Copy for Each New Entry)

```markdown
## Entry N — <Short Descriptive Title>

- **Date:** YYYY-MM-DD
- **Team Member:** <Full Name (@github-username)>
- **Activity / Tag:** `activity-X`
- **AI Tool Used:** <e.g., Antigravity / Claude / ChatGPT / GitHub Copilot>
- **Files Affected:** `path/to/file`

### Prompt / Goal
> Summarize the exact question, problem, or feature request you gave the AI.

### What the AI Provided
- Bullet list of the suggestions, code, or explanations returned.

### What We Accepted, Modified, or Rejected
- Explain what you kept as-is, what you edited to fit your project, and anything you chose NOT to use (and why).

### Verification & Understanding
- How you tested the result in the browser / terminal (e.g., DevTools check, keyboard navigation, edge cases).
- Brief explanation in your own words of how the code works so you can defend every line.
```

---

## Logged Entries

## Entry 1 — Repository Setup, Git Workflow & Vanilla Frontend Architecture

- **Date:** 2026-12-17
- **Team Member:** Arlem Ace Tinambacan (`@arlemacetinambacan-student`)
- **Activity / Tag:** Pre-Activity Setup (Foundation for `activity-1` to `activity-6`)
- **AI Tool Used:** Antigravity (Gemini)
- **Files Affected:** `.gitignore`, `README.md`, `AI_LOG.md`, `index.html`, `css/tokens.css`, `css/base.css`, `css/components.css`, `js/main.js`, `js/state.js`, `js/ui.js`

### Prompt / Goal
> Asked for step-by-step assistance setting up the foundational grading requirements: initializing the Git repository with `.gitignore` and `README.md`, preparing individual Git identity and `activity-1`–`activity-6` tagging workflows, creating `AI_LOG.md` from Day 1, and scaffolding a clean vanilla HTML/CSS/JS frontend architecture (no React).

### What the AI Provided
- Checked local Git configuration and identified that `user.name` was not yet set globally.
- Initialized the repository on the `main` branch and drafted `.gitignore`, `README.md`, and this `AI_LOG.md` template.
- Designed a modular vanilla frontend folder layout (`index.html`, layered CSS files under `css/`, and ES modules under `js/`) following semantic HTML5, accessibility, and modern CSS/JS best practices.

### What We Accepted, Modified, or Rejected
- **Accepted:** The modular split across `css/tokens.css`, `css/base.css`, and `css/components.css`, plus `js/state.js`, `js/ui.js`, and `js/main.js`, because separating state, rendering, and wiring makes every file easy to read and explain.
- **Accepted:** Keeping the initial commit uncommitted until our Git `user.name` and `user.email` are explicitly confirmed for our GitHub account.
- **To Customize:** Team member names, GitHub handles, project title, and specific Activity 1–6 descriptions in `README.md` and `index.html`.

### Verification & Understanding
- Verified the repository structure, `.gitignore` rules, and HTML/CSS/JS syntax locally.
- Confirmed understanding of how `<script type="module">` loads `js/main.js`, how CSS `@layer` controls cascade order without `!important`, and how `Element.prototype.replaceChildren()` safely updates the DOM without `innerHTML`.

---

## Entry 2 — Activity 1: DOrSU CampusMart Pages, Media Assets & Inline Form Prevalidation

- **Date:** 2026-12-17
- **Team Member:** Arlem Ace Tinambacan (`@arlemacetinambacan-student`)
- **Activity / Tag:** `activity-1`
- **AI Tool Used:** Antigravity (Gemini)
- **Files Affected:** `public/index.html`, `public/detail.html`, `public/item-form.html`, `public/auth.html`, `public/css/tokens.css`, `public/css/base.css`, `public/css/components.css`, `public/js/data.js`, `public/js/validation.js`, `public/js/list.js`, `public/js/detail.js`, `public/js/itemForm.js`, `public/js/auth.js`, `public/assets/images/*.webp`, `public/assets/media/campus-guide.mp4`, `public/assets/media/campus-guide.vtt`

### Prompt / Goal
> Built Activity 1 (Web Essentials and Modern JavaScript) for our DOrSU CampusMart system based on the ITPFE 1 project documentation template: 4 semantic HTML5 pages (list, detail, create/edit form, login/register), responsive CSS, local WebP images and a captioned MP4 guide video, ES6+ modules (`type="module"`), and inline form prevalidation.

### What the AI Provided
- Moved frontend files cleanly into `public/` so that Activity 5's `express.static('public')` will only expose client assets and never backend files.
- Generated lightweight WebP illustrations (`hero-campus.webp`, `guide-poster.webp`, and 6 item cards) plus a 9-second H.264/AAC MP4 guide video with a synchronized WebVTT captions track (`campus-guide.vtt`) and expandable transcript.
- Created all 4 semantic HTML5 pages, responsive layered CSS stylesheets, and 6 vanilla ES6+ JavaScript modules with inline `blur`/`input`/`submit` validation.

### What We Accepted, Modified, or Rejected
- **Accepted:** Moving the frontend under `public/` early to prevent static-file exposure when Express is added in Activity 5.
- **Modified:** Refined the password reveal button in `public/js/auth.js` so that it keeps a consistent accessible label (`Show password`) paired with `aria-pressed="true"/"false"` instead of changing the label text alongside `aria-pressed`, avoiding duplicate screen-reader announcements.
- **Deferred (Intentional):** Kept `Intl.NumberFormat` PHP currency formatting, `Intl.DateTimeFormat`, and pure throwing business-logic functions for Activity 2 so each Git tag clearly matches its syllabus milestone.

### Verification & Understanding
- Ran `node --check` across all 6 ES module files in `public/js/` with zero syntax errors.
- Confirmed how each page loads via `<script type="module">`, how `URLSearchParams` powers `detail.html?id=...` and edit mode on `item-form.html?id=...`, and how `validation.js` sets `aria-invalid="true"` and focuses the first invalid control on submit.

---

## Entry 3 — Activity 2: Pure Business Logic, `try/catch` Error Handling & `Intl` Formatting

- **Date:** 2026-12-17
- **Team Member:** Arlem Ace Tinambacan (`@arlemacetinambacan-student`)
- **Activity / Tag:** `activity-2`
- **AI Tool Used:** Antigravity (Gemini)
- **Files Affected:** `public/js/logic.js`, `public/js/list.js`, `public/js/detail.js`, `public/js/itemForm.js`, `public/css/components.css`, `README.md`

### Prompt / Goal
> Built Activity 2 (Client-side Application Logic) for DOrSU CampusMart: isolated pure business rules with no DOM code in `public/js/logic.js`, input validation that throws descriptive `Error` objects, `try/catch` UI error handling, PHP currency formatting via `Intl.NumberFormat`, and date formatting via `Intl.DateTimeFormat`.

### What the AI Provided
- Implemented 6 pure functions in `public/js/logic.js`: `formatPhp`, `formatCampusDate`, `computePickupStatus`, `calculateDealSummary`, `calculatePerPersonShare`, and `validateListingPayload`.
- Integrated `formatPhp`, `formatCampusDate`, and `computePickupStatus` across `list.js`, `detail.js`, and `itemForm.js` inside `try/catch` blocks.
- Added an interactive Student Deal & Group Split Calculator to `detail.js` that catches thrown business-rule errors and displays accessible inline `.calc-error` messages without crashing.

### What We Accepted, Modified, or Rejected
- **Accepted:** Parsing `YYYY-MM-DD` dates in UTC (`Date.UTC`) and verifying round-trip year/month/day equality so invalid dates like `2026-02-30` throw instead of silently rolling over to March 2.
- **Modified:** Converted empty numeric calculator inputs (`""`) to `Number.NaN` instead of letting `Number("")` silently become `0`, ensuring clearing the discount or quantity field properly triggers validation error messages.

### Verification & Understanding
- Executed `public/js/logic.js` directly in Node.js (`node --input-type=module`) with zero browser DOM globals to prove complete DOM independence and assert both valid outputs and thrown errors.
- Confirmed understanding of why client-side validation improves UX only and why the Express server in Activities 5–6 must re-validate every payload for security.

---

## Entry 4 — Activity 3: MVC Refactor (`model.js`, `controller.js`, Base `View` & Publisher–Subscriber Views)

- **Date:** 2026-12-17
- **Team Member:** Arlem Ace Tinambacan (`@arlemacetinambacan-student`)
- **Activity / Tag:** `activity-3`
- **AI Tool Used:** Antigravity (Gemini)
- **Files Affected:** `public/js/model.js`, `public/js/controller.js`, `public/js/views/View.js`, `public/js/views/ListingGridView.js`, `public/js/views/FilterView.js`, `public/js/views/DetailView.js`, `public/js/views/ItemFormView.js`, `public/js/views/AuthView.js`, `public/index.html`, `public/detail.html`, `public/item-form.html`, `public/auth.html`, `public/css/components.css`

### Prompt / Goal
> Refactored the DOrSU CampusMart frontend into strict MVC architecture for Activity 3: centralized state in `model.js`, connected layers through `controller.js`, created a base `View` class (`render`, `renderError`, `renderSpinner`) extended by all 5 views, wired publisher–subscriber `addHandler…` methods, and ensured targeted DOM updates preserve form input state.

### What the AI Provided
- Built `public/js/model.js` to own `state` (`listings`, `filtered`, `filters`, `selectedId`, `calculator`) and formatted view models with zero DOM calls.
- Created `public/js/views/View.js` and 5 singleton subclasses (`ListingGridView`, `FilterView`, `DetailView`, `ItemFormView`, `AuthView`), overriding `renderError()` and `renderSpinner()` where semantic container elements differ (`<li>` inside `<ol>`).
- Replaced the 4 standalone page scripts with `public/js/controller.js` routed via `<body data-page="...">`.

### What We Accepted, Modified, or Rejected
- **Accepted:** Exporting `View` as a class (to `extends`) while exporting concrete views as singleton instances (`export default new DetailView()`) so event listeners are never duplicated.
- **Accepted:** Using `detailView.updateBreakdown()` to replace only `.calc-breakdown` on input events so typing in Quantity/Discount/Group Size never loses cursor focus.
- **Noted for Activity 4 Review:** Observed leftover storage helpers in `data.js` and mixed DOM/pure functions in `validation.js` to clean up during Activity 4's consolidation audit.

### Verification & Understanding
- Verified `model.js` in Node.js (CRUD, filtering, calculator math, and error throwing) without any browser globals.
- Ran static checks confirming zero DOM calls in `logic.js`/`model.js`, zero `model.js` imports inside `views/`, and zero `querySelector`/`addEventListener` calls in `controller.js`.

---

## Entry 5 — Activity 4: Consolidation Audit & Before/After Architecture Fixes

- **Date:** 2026-12-17
- **Team Member:** Arlem Ace Tinambacan (`@arlemacetinambacan-student`)
- **Activity / Tag:** `activity-4`
- **AI Tool Used:** Antigravity (Gemini)
- **Files Affected:** `public/js/data.js`, `public/js/validation.js`, `public/js/model.js`, `public/js/controller.js`, `public/js/views/View.js`, `public/js/views/AuthView.js`, `public/js/views/ItemFormView.js`, `public/js/views/DetailView.js`

### Prompt / Goal
> Conducted an honest consolidation and code review audit for Activity 4 across all frontend modules to enforce single responsibility, zero DOM code in logic/validation/model, zero model calls in views, zero stray globals, and clean commit history documenting before-and-after fixes.

### What the AI Provided
- Identified 4 concrete issues left over after Activity 3's MVC refactor:
  1. Leftover `localStorage` helpers in `data.js` duplicating `model.js` (`438ef4c`).
  2. DOM-mutating helpers (`setFieldError`, `clearFieldError`) and duplicated price bounds (`20`, `50000`) inside `validation.js` (`c68df86`).
  3. Direct `document.body` / `window.location` calls inside `controller.js` and unscoped `document.querySelectorAll` in `AuthView.js` (`d7d9f46`).
  4. One-click deletion without confirmation in `DetailView.js` and unused `getSelectedListing()` in `model.js` (`74c3b7a`).

### What We Accepted, Modified, or Rejected
- **Accepted:** Splitting each finding into its own dedicated commit so Section 6.3 of the PDF documentation can cite real before-and-after Git commits.
- **Accepted:** Using an accessible two-step inline confirmation (`Delete Listing` → `Confirm Delete?`, resetting on `focusout`) instead of a blocking `window.confirm()` popup.
- **Noted (Honest Critique for Section 10.1):** During Activity 3, the initial AI-generated MVC refactor left `localStorage` helper functions behind in `data.js` and kept `setFieldError`/`clearFieldError` in `validation.js`, which violated strict single responsibility until caught during this Activity 4 review.

### Verification & Understanding
- Executed an automated Node.js audit script confirming zero `document`/`window` references in `data.js`, `logic.js`, `validation.js`, `model.js`, and `controller.js`, zero `model.js`/`data.js` imports in `views/`, zero `var` or global assignments, and passing unit tests on `logic.js`, `validation.js`, and `model.js`.

---

## Entry 6 — Activity 5: Express REST API, Middleware Pipeline, `fetch()` & `requests.http`

- **Date:** 2026-12-17
- **Team Member:** Arlem Ace Tinambacan (`@arlemacetinambacan-student`)
- **Activity / Tag:** `activity-5`
- **AI Tool Used:** Antigravity (Gemini)
- **Files Affected:** `package.json`, `package-lock.json`, `server/app.js`, `server/server.js`, `server/routes/listings.routes.js`, `server/middleware/logger.js`, `server/middleware/notFound.js`, `server/middleware/errorHandler.js`, `server/data/listingsStore.js`, `server/utils/httpError.js`, `public/js/model.js`, `public/js/controller.js`, `requests.http`, `README.md`

### Prompt / Goal
> Built Activity 5 (Node.js and Express) for DOrSU CampusMart: initialized an ES-module Express server serving `public/` via `express.static`, created a Router-based `/api/listings` CRUD API with proper HTTP status codes and `async/await` handlers, wired logger/JSON/404/error middleware in explicit order, updated the MVC front-end `model.js` to load and persist data via `fetch`, and wrote `requests.http` covering both success and failure cases.

### What the AI Provided
- Built `server/app.js` with ordered middleware (`requestLogger` → `express.json()` → `express.static('public')` → `/api/listings` router → `notFoundHandler` → 4-argument `errorHandler`).
- Implemented `server/routes/listings.routes.js` reusing the pure `validateListingPayload` validator from `public/js/logic.js` on the server so invalid payloads return `400 Bad Request` even when clients bypass browser forms.
- Switched `public/js/model.js` and `public/js/controller.js` to `fetch()` + `async/await` with `AbortSignal.timeout(8_000)` — requiring zero edits to any of the 5 View classes.
- Created `requests.http` testing `GET`, filtered `GET`, `GET /:id`, `POST`, `PUT`, `PATCH`, `DELETE`, invalid payloads (`400`), malformed JSON (`400`), missing IDs (`404`), and unknown routes (`404`).

### What We Accepted, Modified, or Rejected
- **Accepted:** Separating `server/app.js` from `server/server.js` so automated HTTP tests can import `app` on an ephemeral port without port conflicts.
- **Accepted:** Reusing `public/js/logic.js` on the Node.js server to enforce identical business rules server-side without code duplication.
- **Note on Tooling:** On Windows PowerShell with restricted `.ps1` execution policy, `npm install` failed with `UnauthorizedAccess`; using `npm.cmd install` resolved it cleanly and was documented in `README.md`.

### Verification & Understanding
- Executed a live HTTP test suite against `server/app.js` verifying 15 cases across static serving (`200`), `GET` (`200`/`400`), `GET /:id` (`200`/`404`), `POST` (`201`/`400`), malformed JSON (`400`), `PUT` (`200`/`404`), `PATCH` (`200`), `DELETE` (`204`/`404`), and unmatched routes (`404`).
- Confirmed understanding of why middleware order matters: `requestLogger` must run first to log everything, `express.json()` before routers to populate `req.body`, `notFoundHandler` after all routes, and the 4-argument `errorHandler` last.

---

## Entry 7 — Activity 6 (Backend): MySQL Relational Schema, Seed Script, `bcrypt` & JWT Ownership Protection

- **Date:** 2026-12-17
- **Team Member:** Arlem Ace Tinambacan (`@arlemacetinambacan-student`)
- **Activity / Tag:** `activity-6`
- **AI Tool Used:** Antigravity (Gemini)
- **Files Affected:** `package.json`, `.env.example`, `server/db/schema.sql`, `server/db/connection.js`, `server/db/seed.js`, `server/db/usersRepo.js`, `server/db/listingsRepo.js`, `server/middleware/auth.js`, `server/routes/auth.routes.js`, `server/routes/listings.routes.js`, `server/app.js`, `server/server.js`

### Prompt / Goal
> Implemented Activity 6 (Database and Basic Auth) using MySQL (`mysql2/promise`), `bcrypt`, `jsonwebtoken`, and `dotenv`: created two related tables (`users` and `listings` with `owner_id` foreign key), a reproducible `npm run seed` script, `/api/auth` register/login/me routes, JWT `requireAuth` middleware, and `403 Forbidden` ownership enforcement on listing edits and deletes.

### What the AI Provided
- Designed `server/db/schema.sql` with `users` (`id`, `full_name`, `email UNIQUE`, `department`, `role`, `password_hash`) and `listings` (`owner_id` referencing `users(id)` with `ON DELETE CASCADE`).
- Built `server/db/seed.js` (`npm run seed`) that creates the database if needed, applies `schema.sql`, hashes 3 sample accounts with `bcrypt` (10 salt rounds), and seeds 6 listings distributed across two student owners so `403` ownership rules can be tested immediately.
- Added `server/middleware/auth.js` (`signAuthToken`, `requireAuth`) and `assertOwnership()` in `server/routes/listings.routes.js`, plus search & pagination (`?page=1&limit=6`) on `GET /api/listings`.

### What We Accepted, Modified, or Rejected
- **Accepted:** Renaming the SQL column from `condition` to `item_condition` in `schema.sql` because `CONDITION` is a reserved keyword in MySQL, while mapping it cleanly back to `condition` in `listingsRepo.js`.
- **Accepted:** Keeping `.env` strictly gitignored and committing only `.env.example` with placeholder credentials.
- **Noted (Real Local Environment Finding):** Running `npm.cmd run seed` revealed that the local MySQL instance on port 3306 requires a root password (`Access denied for user 'root'@'localhost' (using password: NO)`), confirming each developer must configure their own local password in `.env`.

### Verification & Understanding
- Verified `bcrypt` hashing/comparison, `parseDatabaseUrl()`, `signAuthToken()`, `requireAuth` (`401` on missing/invalid JWT), and server-side validation (`400`) live against `server/app.js`.
- Verified `git check-ignore -v .env` confirms `.env` is ignored and never committed.

---

## Entry 8 — Activity 6 (Frontend & QA): Session UI, Bearer Token Integration & `requests.http` Auth Suite

- **Date:** 2026-12-17
- **Team Member:** Arlem Ace Tinambacan (`@arlemacetinambacan-student`)
- **Activity / Tag:** `activity-6`
- **AI Tool Used:** Antigravity (Gemini)
- **Files Affected:** `public/auth.html`, `public/css/components.css`, `public/js/model.js`, `public/js/controller.js`, `public/js/views/View.js`, `public/js/views/AuthView.js`, `public/js/views/DetailView.js`, `requests.http`, `README.md`

### Prompt / Goal
> Connected the MVC frontend to the Activity 6 JWT authentication endpoints, added an active-session panel with Log Out and header account status across all pages, preserved item details when displaying `401`/`403` action errors, and expanded `requests.http` to test register, duplicate email (`409`), login, wrong password (`401`), unauthorized post (`401`), and cross-user edit/delete (`403`).

### What the AI Provided
- Updated `public/js/model.js` to persist JWT/user session state, attach `Authorization: Bearer <token>` on API calls, and expose `loginUser`, `registerUser`, `logoutUser`, and `getCurrentUser`.
- Added `#session-panel` to `public/auth.html`, `AuthView.renderSession()` / `addHandlerLogout()`, `View.renderAuthNav()`, and `DetailView.renderActionError()` for targeted inline `401`/`403` messages.
- Expanded `requests.http` to 19 requests testing every auth and ownership status code (`200`, `201`, `204`, `400`, `401`, `403`, `404`, `409`).

### What We Accepted, Modified, or Rejected
- **Modified:** Replaced full-panel `detailView.renderError()` on delete failures with a targeted `detailView.renderActionError()` slot so a `403 Forbidden` message appears directly under the Delete button without erasing the listing details from view.
- **Accepted:** Removing the temporary Activity 5 JSON file store (`server/data/`) once MySQL repositories took over so no stale data path remains in the repo.

### Verification & Understanding
- Ran `node --check` across every `.js` file in `server/` and `public/js/` with zero errors.
- Traced the complete authentication and authorization flow from clicking **Log In** on `auth.html` → `POST /api/auth/login` → `bcrypt.compare()` → JWT issued → stored in `model.js` → sent as `Authorization: Bearer <token>` → verified by `requireAuth` → ownership checked (`listing.ownerId !== req.user.id`) returning `403 Forbidden` for other users' listings.

---

## Entry 9 — Live MySQL 8 Connection Fix, Modern UI Polish & Repository Hygiene

- **Date:** 2026-12-18
- **Team Member:** Arlem Ace Tinambacan (`@arlemacetinambacan-student`)
- **Activity / Tag:** `activity-6` (Polish & Live MySQL Verification)
- **AI Tool Used:** Antigravity (Gemini)
- **Files Affected:** `server/db/connection.js`, `server/db/seed.js`, `public/css/tokens.css`, `public/css/base.css`, `public/css/components.css`, `public/index.html`, `public/detail.html`, `public/item-form.html`, `public/auth.html`, `public/js/model.js`, `public/js/controller.js`, `public/js/views/FilterView.js`, `public/js/views/ListingGridView.js`, `public/js/views/DetailView.js`, `public/js/views/ItemFormView.js`, `.gitignore`, `README.md`

### Prompt / Goal
> Connected the Express backend to the local XAMPP MySQL server, upgraded the UI to a modern uncluttered design with every button functional, and cleaned up `README.md` and `.gitignore` so no unnecessary details or secrets are exposed on GitHub while remaining fully aligned with the documentation template.

### What the AI Provided
- Diagnosed and resolved the MySQL 8 `caching_sha2_password` non-TLS handshake error by adding `allowPublicKeyRetrieval: true` in `server/db/connection.js` and `server/db/seed.js`, then seeded `dorsu_campusmart` cleanly.
- Upgraded the visual design with a frosted sticky header, pill navigation, quick category filter pills, pagination controls, subtle hover micro-interactions, live image preview on the item form, and a working Copy Pickup Info button on the detail page.
- Streamlined `README.md` and tightened `.gitignore` (`.env` and `.env.*` ignored, `!.env.example` preserved) so sensitive credentials and unnecessary clutter stay out of the public repository.

### What We Accepted, Modified, or Rejected
- **Accepted:** Removing redundant Edit buttons from public catalog cards so browsing stays clean, while keeping Edit and two-step Delete on `detail.html` protected by JWT + `403` ownership checks.
- **Accepted:** Removing course/developer jargon from the user-facing footer so the application looks like a production student marketplace.

### Verification & Understanding
- Verified `npm.cmd run seed` created `dorsu_campusmart` in MySQL (`3 users, 6 listings`).
- Executed end-to-end live MySQL + Express HTTP tests confirming persistence, `bcrypt` login, JWT `401`, cross-user `403`, CRUD `200`/`201`/`204`, and `404` handling.
