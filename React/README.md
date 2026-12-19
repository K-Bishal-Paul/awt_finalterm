# React Lab — Student Dashboard (Labs 01 → 03)

A Student Dashboard built progressively across the React lab series. Each lab
extends the same project.

- **Lab 01** — reusable components, props, PropTypes, CSS-variable design system.
- **Lab 02** — state, effects, simulated API fetch, live search, favorites, sorting.
- **Lab 03** — Context API (theme + students), validated registration form,
  success toast, remove student, localStorage persistence.

## Run

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

## Lab 01 coverage

| Task | Implementation |
| --- | --- |
| 1. `StudentCard` (`name`, `id`, `avatar`, `gpa`, `major`) | `src/components/StudentCard.jsx` — cards rendered from `src/data/students.js` |
| 2. `CourseTag` (`courseName`, `color`) | `src/components/CourseTag.jsx`, used inside `StudentCard` |
| 3. `StatBadge` (label/value) reused twice | `src/components/StatBadge.jsx` — in `DashboardHeader` (3×) and in every `StudentCard` (GPA) |
| 4. `DashboardHeader` + custom CSS | `src/components/DashboardHeader.jsx`; tokens in `src/index.css`, styles in `src/App.css` |
| 5. Composition + PropTypes | `src/App.jsx` composes everything; `propTypes` on all components that take props |

## Lab 02 coverage

| Task | Implementation |
| --- | --- |
| 1. Simulated API fetch | `StudentProvider` loads the roster after 1.5 s with `useEffect` + `setTimeout`; `LoadingSpinner` shown meanwhile, timer cleared on unmount |
| 2. Live search | `SearchBar.jsx` filters by `name` or `major`; result count and tab title update live |
| 3. Favorite toggle + state lifting | `favorites` lives in `StudentContext` (single source of truth) and feeds the Favorites badge; `StudentCard` renders ☆ / ★ with color change |
| 4. Dynamic document title | `useEffect` sets `Dashboard — N Students` (and `Dashboard — Loading…`) |
| 5. Sort controls | `SortControls.jsx` — Default, Name A–Z, GPA high → low, stored in context |

## Lab 03 coverage

| Task | Implementation |
| --- | --- |
| 1. `ThemeContext` — light/dark | `src/context/ThemeContext.jsx`: `ThemeProvider` sets `<html data-theme="...">`, so every token-driven component responds. Toggle button lives in `DashboardHeader` and calls `useTheme()`. Choice is remembered in localStorage. |
| 2. `StudentContext` + refactor | `src/context/StudentContext.jsx` holds `students`, `query`, `sortBy`, `favorites`, loading and notification state. `SearchBar`, `SortControls` and `StudentCard` read/write through `useStudents()` — no prop drilling. |
| 3. `AddStudentForm` validation | `src/components/AddStudentForm.jsx`: name required, ID numeric **and** unique, major required, GPA 0.0–4.0, courses comma-separated. Inline field errors with `aria-invalid` / `aria-describedby`. |
| 4. Submit + notification | Success prepends the new student to context, resets the form, and raises a toast that auto-dismisses after 3 s via `useEffect`. |
| 5. Remove + persistence | Delete button on every card removes the student (and their favorite). The roster is written to localStorage and rehydrated on load. |

Notes:

- Theme defaults to the OS preference on first visit, then remembers the user's choice.
- Storage keys: `student-dashboard.students`, `student-dashboard.theme`.
- Added students get a generated SVG initials avatar, so no network or file asset is needed.

## Structure

```
src/
├─ assets/                 # local SVG avatars for the seed students
├─ components/
│  ├─ DashboardHeader.jsx  # title, theme switch, stats, nav
│  ├─ StudentCard.jsx      # profile, GPA, courses, favorite + remove
│  ├─ CourseTag.jsx
│  ├─ StatBadge.jsx
│  ├─ SearchBar.jsx
│  ├─ SortControls.jsx
│  ├─ AddStudentForm.jsx
│  ├─ LoadingSpinner.jsx
│  └─ Notification.jsx
├─ context/
│  ├─ ThemeContext.jsx
│  └─ StudentContext.jsx
├─ data/students.js        # seed "API payload"
├─ utils/avatar.js         # generated SVG avatars for new students
├─ App.jsx                 # layout only — state lives in context
├─ App.css
├─ index.css               # light + dark design tokens
└─ main.jsx                # ThemeProvider > StudentProvider > App
```
