# DOrSU CampusMart

A student-to-student campus marketplace for Davao Oriental State University (DOrSU) built with semantic HTML5, modern responsive CSS, vanilla JavaScript (ES Modules + MVC), Node.js, Express, and MySQL.

---

## Team Members

| Name | Role |
| :--- | :--- |
| Arlem Ace Tinambacan | Team Lead / Repo Owner & Full-Stack Architecture |
| Von Cabrera | Frontend UI, Semantic HTML & Responsive Styling |
| Janslee Matucol | Client-Side Logic, MVC Views & Testing |
| Kenon Malintad | Backend REST API, MySQL Database & Documentation |

---

## Architecture Overview (Frontend & Backend)

```text
.
├── public/                     # FRONTEND (HTML5, CSS3, Vanilla JS ES Modules — served via express.static)
│   ├── index.html              # Listings catalog, quick category pills, filters, pagination & captioned guide video
│   ├── detail.html             # Item details, deal & group split calculator, safety checklist
│   ├── item-form.html          # Create / Edit listing form with live image preview & inline prevalidation
│   ├── auth.html               # Student Log In / Register & active session panel
│   ├── css/                    # Layered CSS (tokens.css, base.css, components.css)
│   ├── js/                     # Pure logic, validation, MVC model, controller & views/
│   └── assets/                 # WebP images & captioned MP4 safety guide
├── server/                     # BACKEND (Node.js, Express ES Modules, MySQL, bcrypt, JWT)
│   ├── server.js               # Server entry point (loads environment config from .env)
│   ├── app.js                  # Express app & middleware pipeline
│   ├── routes/                 # /api/auth and /api/listings Express routers
│   ├── middleware/             # Request logger, JWT auth guard, 404 & error handler
│   ├── db/                     # MySQL schema, connection pool, repositories & seed script
│   └── utils/                  # Custom HttpError helper
├── requests.http               # API endpoint test suite (success & error cases)
├── .env.example                # Environment variable template (never commit .env)
├── AI_LOG.md                   # AI usage log
└── docs/                       # Project documentation PDF
```

---

## Setup and Installation

```bash
git clone https://github.com/arlemacetinambacan-student/ITPFE-1-FINAL-PROJECT.git
cd ITPFE-1-FINAL-PROJECT
npm install
cp .env.example .env    # Configure your local MySQL DATABASE_URL and JWT_SECRET
npm run seed
npm run dev
```

Open `http://localhost:3000` in your browser.

> **Security Note:** `.env` is ignored by Git so database credentials and JWT secrets remain private on each developer's machine. Only `.env.example` with placeholder values is committed.

---

## Git Activity Tags

- `activity-1` — Web Essentials and Modern JavaScript
- `activity-2` — Client-side Application Logic
- `activity-3` — Web Application Design with MVC
- `activity-4` — Consolidation and Review
- `activity-5` — Node.js and Express
- `activity-6` — Database and Basic Auth
