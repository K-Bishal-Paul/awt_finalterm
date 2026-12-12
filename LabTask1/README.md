# React Lab — Student Dashboard (Lab 01 + Lab 02)

A Student Dashboard built progressively across the React lab series.

- **Lab 01** — reusable components, props, PropTypes, CSS-variable design system.
- **Lab 02** — state, effects, simulated API fetch, live search, favorites and sorting.

## Run

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

## Lab 01 coverage

| Task | Implementation |
| --- | --- |
| 1. `StudentCard` (`name`, `id`, `avatar`, `gpa`, `major`) | `src/components/StudentCard.jsx` — 6 cards rendered from `src/data/students.js` |
| 2. `CourseTag` (`courseName`, `color`) | `src/components/CourseTag.jsx`, used inside `StudentCard` |
| 3. `StatBadge` (label/value) reused twice | `src/components/StatBadge.jsx` — in `DashboardHeader` (3×) and in every `StudentCard` (GPA) |
| 4. `DashboardHeader` + custom CSS | `src/components/DashboardHeader.jsx`; tokens in `src/index.css`, styles in `src/App.css` (20+ CSS variables) |
| 5. Composition + PropTypes | `src/App.jsx` composes everything; `propTypes` on all components |

## Lab 02 coverage

| Task | Implementation |
| --- | --- |
| 1. Simulated API fetch | `students` state starts empty; a `useEffect` + `setTimeout` (1.5 s) loads the roster and `LoadingSpinner` is shown meanwhile. Timer is cleared on unmount. |
| 2. Live search | `SearchBar.jsx` (controlled input) filters by `name` **or** `major`; result count updates live. |
| 3. Favorite toggle + state lifting | `favorites` lives in `App` (lifted) so it survives sorting/filtering and feeds the **Favorites** badge in `DashboardHeader`. `StudentCard` renders ☆ / ★ with a color change. |
| 4. Dynamic document title | `useEffect` sets `document.title` to `Dashboard — N Students` (and `Dashboard — Loading…` during the fetch). |
| 5. Sort controls | `SortControls.jsx` — Default, Name A–Z, GPA high → low; preference stored in `sortBy` state and applied before rendering. |

Extra polish: empty-search state with a clear button, disabled toolbar while
loading, accessible `aria-pressed` / `aria-live` attributes, and reduced-motion
support.

## Structure

```
src/
├─ assets/               # local SVG avatars (no network needed)
├─ components/
│  ├─ DashboardHeader.jsx
│  ├─ StudentCard.jsx
│  ├─ CourseTag.jsx
│  ├─ StatBadge.jsx
│  ├─ SearchBar.jsx
│  ├─ SortControls.jsx
│  └─ LoadingSpinner.jsx
├─ data/students.js      # static "API payload"
├─ App.jsx               # state: students, loading, query, sortBy, favorites
├─ App.css
├─ index.css
└─ main.jsx
```

## Notes for Lab 03

`students`, `query`, `sortBy` and `favorites` already live in `App` as plain
state, which makes the next step (moving them into `StudentContext`) a
mechanical refactor. The theme will be added through a separate `ThemeContext`.
