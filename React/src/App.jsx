import AddStudentForm from './components/AddStudentForm';
import DashboardHeader from './components/DashboardHeader';
import LoadingSpinner from './components/LoadingSpinner';
import Notification from './components/Notification';
import SearchBar from './components/SearchBar';
import SortControls from './components/SortControls';
import StudentCard from './components/StudentCard';
import { useStudents } from './context/StudentContext';
import './App.css';

const NAV_ITEMS = [
  { label: 'Dashboard', href: '#dashboard' },
  { label: 'Students', href: '#students' },
  { label: 'Courses', href: '#courses' },
  { label: 'Reports', href: '#reports' },
];

const HEADER_TITLE = 'Student Dashboard';

function App() {
  const {
    students,
    visibleStudents,
    isLoading,
    query,
    setQuery,
    favorites,
    averageGpa,
  } = useStudents();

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
              Browse every profile in the current intake. Search, sort, favorite or
              remove students, and register new ones without reloading the page.
            </p>
          </div>
          <span className="result-count" aria-live="polite">
            {isLoading
              ? 'Loading…'
              : `${visibleStudents.length} of ${students.length} profiles`}
          </span>
        </div>

        <div className="toolbar">
          <SearchBar />
          <SortControls />
        </div>

        <div className="dashboard-layout">
          <div className="students-column">
            {isLoading && <LoadingSpinner label="Loading students…" />}

            {!isLoading && visibleStudents.length === 0 && (
              <div className="empty-state">
                <span className="empty-icon" aria-hidden="true">
                  {query ? '🔍' : '🎓'}
                </span>
                <h3>{query ? 'No students found' : 'No students yet'}</h3>

                {query ? (
                  <p>
                    Nothing matches <strong>“{query}”</strong>. Try a different
                    name or major.
                  </p>
                ) : (
                  <p>
                    The roster is empty. Add the first student with the form on the
                    right.
                  </p>
                )}

                {query && (
                  <button
                    type="button"
                    className="ghost-btn"
                    onClick={() => setQuery('')}
                  >
                    Clear search
                  </button>
                )}
              </div>
            )}

            {!isLoading && visibleStudents.length > 0 && (
              <section
                className="student-grid"
                id="students"
                aria-label="Student list"
              >
                {visibleStudents.map((student) => (
                  <StudentCard key={student.id} {...student} />
                ))}
              </section>
            )}
          </div>

          <aside className="form-column" aria-label="Add a student">
            <AddStudentForm />
          </aside>
        </div>
      </main>

      <footer className="app-footer">
        Student Dashboard · React Lab Task 03 · Context, Forms &amp; Persistence
      </footer>

      <Notification />
    </div>
  );
}

export default App;
