import { useEffect, useMemo, useState } from 'react';
import DashboardHeader from './components/DashboardHeader';
import LoadingSpinner from './components/LoadingSpinner';
import SearchBar from './components/SearchBar';
import SortControls from './components/SortControls';
import StudentCard from './components/StudentCard';
import { students as studentData } from './data/students';
import './App.css';

const NAV_ITEMS = [
  { label: 'Dashboard', href: '#dashboard' },
  { label: 'Students', href: '#students' },
  { label: 'Courses', href: '#courses' },
  { label: 'Reports', href: '#reports' },
];

const HEADER_TITLE = 'Student Dashboard';

const sortStudents = (list, sortBy) => {
  const sorted = [...list];

  if (sortBy === 'name') {
    sorted.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortBy === 'gpa') {
    sorted.sort((a, b) => b.gpa - a.gpa);
  }

  return sorted;
};

function App() {
  const [students, setStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [favorites, setFavorites] = useState([]);

  // Simulated API fetch: the roster arrives 1.5s after mount.
  // The cleanup cancels the timer if the component unmounts first.
  useEffect(() => {
    const timerId = setTimeout(() => {
      setStudents(studentData);
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timerId);
  }, []);

  // Derived state: filter by name/major, then apply the chosen order.
  const visibleStudents = useMemo(() => {
    const search = query.trim().toLowerCase();
    const filtered = search
      ? students.filter(
          (student) =>
            student.name.toLowerCase().includes(search) ||
            student.major.toLowerCase().includes(search)
        )
      : students;

    return sortStudents(filtered, sortBy);
  }, [students, query, sortBy]);

  // Keep the browser tab title in sync with what is currently displayed.
  useEffect(() => {
    document.title = isLoading
      ? 'Dashboard — Loading…'
      : `Dashboard — ${visibleStudents.length} Students`;
  }, [isLoading, visibleStudents.length]);

  const toggleFavorite = (id) => {
    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((favoriteId) => favoriteId !== id)
        : [...previous, id]
    );
  };

  const averageGpa =
    students.length > 0
      ? (students.reduce((sum, student) => sum + student.gpa, 0) / students.length).toFixed(2)
      : '—';

  const headerStats = [
    { label: 'Students', value: isLoading ? '—' : students.length },
    { label: 'Average GPA', value: averageGpa },
    { label: 'Favorites', value: favorites.length },
  ];

  return (
    <div className="app">
      <DashboardHeader
        title={HEADER_TITLE}
        navItems={NAV_ITEMS}
        stats={headerStats}
      />

      <main className="dashboard" id="dashboard">
        <div className="dashboard-heading">
          <div>
            <h2>Enrolled Students</h2>
            <p className="dashboard-subtitle">
              Browse every profile in the current intake. Each card is rendered from
              reusable components and receives its data through props.
            </p>
          </div>
          <span className="result-count" aria-live="polite">
            {isLoading
              ? 'Loading…'
              : `${visibleStudents.length} of ${students.length} profiles`}
          </span>
        </div>

        <div className="toolbar">
          <SearchBar
            value={query}
            onChange={setQuery}
            placeholder="Search by name or major…"
            disabled={isLoading}
          />
          <SortControls
            sortBy={sortBy}
            onChange={setSortBy}
            disabled={isLoading}
          />
        </div>

        {isLoading && <LoadingSpinner label="Loading students…" />}

        {!isLoading && visibleStudents.length === 0 && (
          <div className="empty-state">
            <span className="empty-icon" aria-hidden="true">
              🔍
            </span>
            <h3>No students found</h3>
            <p>
              Nothing matches <strong>“{query}”</strong>. Try a different name or
              major.
            </p>
            <button
              type="button"
              className="ghost-btn"
              onClick={() => setQuery('')}
            >
              Clear search
            </button>
          </div>
        )}

        {!isLoading && visibleStudents.length > 0 && (
          <section className="student-grid" id="students" aria-label="Student list">
            {visibleStudents.map((student) => (
              <StudentCard
                key={student.id}
                {...student}
                isFavorite={favorites.includes(student.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </section>
        )}
      </main>

      <footer className="app-footer">
        Student Dashboard · React Lab Task 02 · State, Effects &amp; Interactivity
      </footer>
    </div>
  );
}

export default App;
