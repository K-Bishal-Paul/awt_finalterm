import DashboardHeader from './components/DashboardHeader';
import StudentCard from './components/StudentCard';
import { students } from './data/students';
import './App.css';

const NAV_ITEMS = [
  { label: 'Dashboard', href: '#dashboard' },
  { label: 'Students', href: '#students' },
  { label: 'Courses', href: '#courses' },
  { label: 'Reports', href: '#reports' },
];

const HEADER_TITLE = 'Student Dashboard';

function App() {
  const totalStudents = students.length;
  const averageGpa =
    students.reduce((sum, student) => sum + student.gpa, 0) / totalStudents;

  const headerStats = [
    { label: 'Students', value: totalStudents },
    { label: 'Average GPA', value: averageGpa.toFixed(2) },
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
          <span className="result-count">{totalStudents} profiles</span>
        </div>

        <section className="student-grid" id="students" aria-label="Student list">
          {students.map((student) => (
            <StudentCard key={student.id} {...student} />
          ))}
        </section>
      </main>

      <footer className="app-footer">
        Student Dashboard · React Lab Task 01 · Components, Props &amp; Custom Styling
      </footer>
    </div>
  );
}

export default App;
