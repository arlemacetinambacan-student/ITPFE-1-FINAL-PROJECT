# AI Usage Log (`AI_LOG.md`)

This document records all meaningful AI assistance used during development of our Final Web Presentation project.

> **Course Requirement:** Maintain at least **8 detailed entries** in `AI_LOG.md`. Every team member must review, test, and be able to explain every line of code they commit.

---

## Summary Table

| # | Date | Member | Activity / Milestone | AI Tool | Focus Area |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | 2026-12-17 | Arlem Ace Tinambacan | Project Setup | Antigravity (Gemini) | Git workflow, repo structure, `AI_LOG.md`, and vanilla HTML/CSS/JS starter architecture |
| 2 | YYYY-MM-DD | *(Member)* | `activity-1` | *(Tool)* | *(Brief topic)* |
| 3 | YYYY-MM-DD | *(Member)* | `activity-2` | *(Tool)* | *(Brief topic)* |
| 4 | YYYY-MM-DD | *(Member)* | `activity-3` | *(Tool)* | *(Brief topic)* |
| 5 | YYYY-MM-DD | *(Member)* | `activity-4` | *(Tool)* | *(Brief topic)* |
| 6 | YYYY-MM-DD | *(Member)* | `activity-5` | *(Tool)* | *(Brief topic)* |
| 7 | YYYY-MM-DD | *(Member)* | `activity-6` | *(Tool)* | *(Brief topic)* |
| 8 | YYYY-MM-DD | *(Member)* | Polish & Docs | *(Tool)* | *(Accessibility/QA/Documentation review)* |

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
