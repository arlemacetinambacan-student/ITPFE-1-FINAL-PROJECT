# ITPFE-1-FINAL-PROJECT — DOrSU CampusMart

> **Project Title:** DOrSU CampusMart (Student-to-Student Campus Marketplace)  
> **Course / Section:** ITPFE 1 – Web Systems and Technologies 2 *(add your section)*  
> **Instructor:** Kaarlo Ruy P. Sasiang  
> **Repository:** https://github.com/arlemacetinambacan-student/ITPFE-1-FINAL-PROJECT  
> **Frontend Stack:** HTML5, CSS3, and Vanilla JavaScript (ES Modules — no React or frontend frameworks)  
> **Backend & Database:** Node.js, Express (ES Modules), MySQL (`mysql2`), `bcrypt`, JWT (`jsonwebtoken`), `dotenv`

---

## Team Members

| Name | Role | GitHub Username |
| :--- | :--- | :--- |
| Arlem Ace Tinambacan | Team Lead / Repo Owner & Full-Stack Architecture | `@arlemacetinambacan-student` |
| Von Cabrera | Frontend UI, Semantic HTML & Responsive Styling | *(add GitHub username)* |
| Janslee Matucol | Client-Side Logic, MVC Views & Testing | *(add GitHub username)* |
| Kenon Malintad | Backend REST API, MySQL Database & Documentation | *(add GitHub username)* |

---

## Project Structure

```text
.
├── server/
│   ├── server.js               # HTTP server entry point (loads .env via dotenv)
│   ├── app.js                  # Express app & explicit middleware order
│   ├── db/
│   │   ├── schema.sql          # MySQL schema: users (1) -> listings (many)
│   │   ├── connection.js       # mysql2/promise connection pool using DATABASE_URL
│   │   ├── seed.js             # Seed script (`npm run seed`) with bcrypt-hashed accounts
│   │   ├── usersRepo.js        # Parameterized MySQL queries for users
│   │   └── listingsRepo.js     # Parameterized MySQL queries + search/pagination
│   ├── routes/
│   │   ├── auth.routes.js      # /api/auth (register, login, /me)
│   │   └── listings.routes.js  # /api/listings CRUD with JWT + 403 ownership checks
│   ├── middleware/
│   │   ├── auth.js             # JWT signAuthToken + requireAuth (401)
│   │   ├── logger.js           # Request logger (method, URL, status, latency)
│   │   ├── notFound.js         # 404 JSON handler for unmatched routes
│   │   └── errorHandler.js     # 4-argument centralized error handler
│   └── utils/
│       └── httpError.js        # Custom HttpError class with status codes
├── public/
│   ├── index.html              # List page: catalog, filters, captioned guide video
│   ├── detail.html             # Detail page: full item view, calculator & safety checklist
│   ├── item-form.html          # Create / Edit listing page with inline prevalidation
│   ├── auth.html               # Login / Register page with inline prevalidation
│   ├── css/
│   │   ├── tokens.css          # Cascade layers & DOrSU emerald design tokens
│   │   ├── base.css            # Element defaults, accessibility, and form styles
│   │   └── components.css      # Responsive layout, calculator & spinner styles
│   ├── js/
│   │   ├── data.js             # Read-only seed campus listings (single responsibility)
│   │   ├── logic.js            # Pure business rules (no DOM), Intl PHP & date formatters
│   │   ├── validation.js       # Pure field validation rules (no DOM; shares logic.js bounds)
│   │   ├── model.js            # MVC application state using fetch() against /api/listings
│   │   ├── controller.js       # Async MVC controller connecting model and views
│   │   └── views/
│   │       ├── View.js            # Base class (render, renderError, renderSpinner)
│   │       ├── ListingGridView.js # Catalog card grid (extends View)
│   │       ├── FilterView.js      # Search/filter bar & count (extends View)
│   │       ├── DetailView.js      # Item detail & targeted breakdown updates (extends View)
│   │       ├── ItemFormView.js    # Create/Edit listing form (extends View)
│   │       └── AuthView.js        # Login/Register forms (extends View)
│   └── assets/
│       ├── images/             # Lightweight WebP hero, poster & product images
│       └── media/              # Captioned MP4 safety guide + WebVTT track
├── .env.example                # Template for PORT, DATABASE_URL, JWT_SECRET
├── requests.http               # REST Client test suite (auth, CRUD, 401/403/404)
├── docs/                       # Documentation drafts, screenshots, and final PDF
├── package.json                # Node.js ES modules config & Express dependency
├── AI_LOG.md                   # Log of all AI-assisted work (minimum 8 entries)
├── .gitignore                  # Ignored local/OS/editor/node_modules/.env files
└── README.md                   # Project overview and team workflow guide
```

---

## Running Locally (MySQL + Express)

1. Start **MySQL** (e.g., via XAMPP Control Panel or local MySQL Server).
2. Install dependencies, copy `.env.example` to `.env`, and set your MySQL credentials & `JWT_SECRET`:

```bash
npm install
cp .env.example .env
# Edit .env with your MySQL username/password and a random JWT_SECRET
npm run seed
npm run dev
```

*(On Windows PowerShell with restricted script policies, use `npm.cmd install`, `Copy-Item .env.example .env`, `npm.cmd run seed`, and `npm.cmd run dev`.)*

Then open `http://localhost:3000` in your browser.

### Sample Accounts Created by `npm run seed`

| Email | Password | Role | Seeded Listings Owned |
| :--- | :--- | :--- | :--- |
| `camille.reyes@dorsu.edu.ph` | `Password123` | `student` | `cm-101`, `cm-103`, `cm-106` |
| `marco.villanueva@dorsu.edu.ph` | `Password123` | `student` | `cm-102`, `cm-104`, `cm-105` |
| `arlem.tinambacan@dorsu.edu.ph` | `AdminPassword123` | `admin` | Moderator (can manage all listings) |

---

## Git & GitHub Workflow (Grading Rules)

### 1. Set Your Personal Git Identity (Required for Every Member)
Each team member **must** commit from their own GitHub account:

```bash
git config user.name "Your Full Name"
git config user.email "your-github-email@example.com"
```

Verify before committing:

```bash
git config user.name
git config user.email
```

### 2. Branching & Commit Guidelines
- Pull the latest `main` before starting new work: `git pull origin main`
- Work on a short feature branch per activity or task (e.g., `activity-1-layout`, `activity-2-form`) or commit cleanly in small logical steps.
- Write clear commit messages describing *what* changed and *why* (e.g., `feat(activity-1): add semantic page layout and navigation`).
- Review every line before committing — **every member must be able to explain every line submitted**.

### 3. Tagging Completed Activities (`activity-1` to `activity-6`)
When each activity is finished, tested, and merged into `main`, create an **annotated Git tag** and push all tags to GitHub:

```bash
git tag -a activity-1 -m "Complete Activity 1: <short summary>"
git push origin main --tags
```

#### Activity Milestone Checklist

- [x] `activity-1` — Web Essentials and Modern JavaScript (4 semantic HTML5 pages, responsive CSS, WebP images & captioned MP4 video, ES6+ modules, inline form prevalidation)
- [x] `activity-2` — Client-side Application Logic (pure business rules module `logic.js`, throwing validation + `try/catch` UI handling, `Intl.NumberFormat` PHP & `Intl.DateTimeFormat`)
- [x] `activity-3` — Web Application Design with MVC (`model.js`, `controller.js`, base `View` class with `render`/`renderError`/`renderSpinner`, 5 publisher–subscriber views, targeted DOM updates)
- [x] `activity-4` — Consolidation and Review (audit & 4 before/after fixes: `438ef4c`, `c68df86`, `d7d9f46`, `74c3b7a`)
- [x] `activity-5` — Node.js and Express (`express.static('public')`, `/api/listings` `express.Router` CRUD, middleware stack, `async/await`, `fetch` in `model.js`, `requests.http`)
- [x] `activity-6` — Database and Basic Auth (MySQL `users` + `listings` with `owner_id` FK, `npm run seed`, `bcrypt` hashing, JWT auth, `403` ownership checks, `.env.example`, frontend session + Bearer tokens)

---

## AI Usage Policy & Logging

AI tools are encouraged as assistants, subject to course rules:
- All AI assistance is recorded in [`AI_LOG.md`](./AI_LOG.md) (**minimum 8 entries**).
- Every team member reviews, tests, and understands every line of code they commit.

---

## Submission Checklist

- [ ] GitHub repository link shared with instructor
- [ ] Annotated Git tags `activity-1` through `activity-6` pushed to GitHub
- [ ] Commits verified under each team member's own GitHub account
- [ ] `AI_LOG.md` completed with at least 8 detailed entries
- [ ] Project documentation exported as PDF using the provided template
- [ ] Peer evaluation submitted by each team member
