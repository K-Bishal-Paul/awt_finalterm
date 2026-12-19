import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import PropTypes from 'prop-types';
import { students as seedStudents } from '../data/students';

const StudentContext = createContext(null);
const STORAGE_KEY = 'student-dashboard.students';

const readStoredStudents = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
};

const sortStudents = (list, sortBy) => {
  const sorted = [...list];

  if (sortBy === 'name') {
    sorted.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortBy === 'gpa') {
    sorted.sort((a, b) => b.gpa - a.gpa);
  }

  return sorted;
};

/**
 * StudentProvider
 * Global student state: roster, loading, search query, sort preference,
 * favorites and the success notification. Persists the roster to localStorage.
 */
export const StudentProvider = ({ children }) => {
  const [students, setStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [favorites, setFavorites] = useState([]);
  const [notification, setNotification] = useState(null);

  // Simulated API fetch. Saved students win over the seed list.
  useEffect(() => {
    const timerId = setTimeout(() => {
      setStudents(readStoredStudents() ?? seedStudents);
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timerId);
  }, []);

  // Persist every roster change, but never before the first hydration.
  useEffect(() => {
    if (isLoading) return;

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
    } catch {
      // Storage may be full or blocked; the app keeps working in memory.
    }
  }, [students, isLoading]);

  // Success notification auto-dismisses after 3 seconds.
  useEffect(() => {
    if (!notification) return;

    const timerId = setTimeout(() => setNotification(null), 3000);
    return () => clearTimeout(timerId);
  }, [notification]);

  const addStudent = (student) => {
    setStudents((previous) => [student, ...previous]);
    setNotification(`${student.name} was added to the dashboard.`);
  };

  const removeStudent = (id) => {
    setStudents((previous) => previous.filter((student) => student.id !== id));
    setFavorites((previous) => previous.filter((favoriteId) => favoriteId !== id));
  };

  const toggleFavorite = (id) => {
    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((favoriteId) => favoriteId !== id)
        : [...previous, id]
    );
  };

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

  // Keep the browser tab title in sync with the number of visible students.
  useEffect(() => {
    document.title = isLoading
      ? 'Dashboard — Loading…'
      : `Dashboard — ${visibleStudents.length} Students`;
  }, [isLoading, visibleStudents.length]);

  const averageGpa =
    students.length > 0
      ? (
          students.reduce((sum, student) => sum + student.gpa, 0) / students.length
        ).toFixed(2)
      : '—';

  const value = {
    students,
    visibleStudents,
    isLoading,
    query,
    setQuery,
    sortBy,
    setSortBy,
    favorites,
    toggleFavorite,
    addStudent,
    removeStudent,
    notification,
    averageGpa,
  };

  return (
    <StudentContext.Provider value={value}>{children}</StudentContext.Provider>
  );
};

StudentProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export const useStudents = () => {
  const context = useContext(StudentContext);

  if (!context) {
    throw new Error('useStudents must be used inside a StudentProvider');
  }

  return context;
};
