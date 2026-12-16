# ITPFE-1-FINAL-PROJECT

> **Project Title:** *(Replace with your final project title)*  
> **Course / Section:** ITPFE-1 *(add your section)*  
> **Repository:** https://github.com/arlemacetinambacan-student/ITPFE-1-FINAL-PROJECT  
> **Frontend Stack:** HTML5, CSS3, and Vanilla JavaScript (ES Modules — no React or frontend frameworks)

---

## Team Members

| Name | Role | GitHub Username |
| :--- | :--- | :--- |
| Arlem Ace Tinambacan | *(Add role, e.g., Project Lead / Architecture)* | `@arlemacetinambacan-student` |
| *(Member 2)* | *(e.g., UI & Styling)* | `@username2` |
| *(Member 3)* | *(e.g., JavaScript & Interactivity)* | `@username3` |
| *(Member 4)* | *(e.g., Documentation & QA)* | `@username4` |

---

## Project Structure

```text
.
├── index.html          # Semantic HTML5 entry point
├── css/
│   ├── tokens.css      # Design tokens (colors, typography, spacing)
│   ├── base.css        # Element defaults, accessibility, and typography
│   └── components.css  # Layout and reusable UI component styles
├── js/
│   ├── main.js         # Application entry point and event wiring
│   ├── state.js        # Central application state helper
│   └── ui.js           # Pure DOM rendering helpers
├── assets/
│   └── images/         # Project images and media
├── docs/               # Documentation drafts, screenshots, and final PDF
├── AI_LOG.md           # Log of all AI-assisted work (minimum 8 entries)
├── .gitignore          # Ignored local/OS/editor files
└── README.md           # Project overview and team workflow guide
```

---

## Running Locally

Because the frontend uses native ES modules (`<script type="module">`), open the site through a local static server rather than double-clicking `index.html`:

```bash
# Option 1: Python (built-in)
python -m http.server 8000

# Option 2: Node.js
npx serve .
```

Then open `http://localhost:8000` in your browser.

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

- [ ] `activity-1` — *(Add Activity 1 description)*
- [ ] `activity-2` — *(Add Activity 2 description)*
- [ ] `activity-3` — *(Add Activity 3 description)*
- [ ] `activity-4` — *(Add Activity 4 description)*
- [ ] `activity-5` — *(Add Activity 5 description)*
- [ ] `activity-6` — *(Add Activity 6 description)*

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
