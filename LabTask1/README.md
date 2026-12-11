# React Lab Task 01 — Student Dashboard

Static UI shell of a Student Dashboard built with reusable React components,
props and a CSS-variable design system.

## Run

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

## Task coverage

| Task | Implementation |
| --- | --- |
| 1. `StudentCard` (`name`, `id`, `avatar`, `gpa`, `major`) | `src/components/StudentCard.jsx` — 6 cards rendered from `src/data/students.js` |
| 2. `CourseTag` (`courseName`, `color`) | `src/components/CourseTag.jsx`, used inside `StudentCard` |
| 3. `StatBadge` (label/value) reused twice | `src/components/StatBadge.jsx` — in `DashboardHeader` (2×) and in every `StudentCard` (GPA) |
| 4. `DashboardHeader` + custom CSS | `src/components/DashboardHeader.jsx`; tokens in `src/index.css`, styles in `src/App.css` (20+ CSS variables) |
| 5. Composition + PropTypes | `src/App.jsx` composes everything; `propTypes` on all 5 components |

## Structure

```
src/
├─ assets/            # local SVG avatars (no network needed)
├─ components/
│  ├─ DashboardHeader.jsx
│  ├─ StudentCard.jsx
│  ├─ CourseTag.jsx
│  └─ StatBadge.jsx
├─ data/students.js
├─ App.jsx
├─ App.css
├─ index.css
└─ main.jsx
```

## Notes for Lab 02

Student data lives in `src/data/students.js` and is read only by `App`, so it can
be moved into `useState` + a simulated `useEffect` fetch without touching the
card components.
