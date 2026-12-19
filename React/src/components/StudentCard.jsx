import PropTypes from 'prop-types';
import { useStudents } from '../context/StudentContext';
import CourseTag from './CourseTag';
import StatBadge from './StatBadge';

/**
 * StudentCard
 * Content props describe the student; favorite and remove behaviour comes
 * from StudentContext so no callbacks are drilled through App.
 */
const StudentCard = ({ name, id, avatar, gpa, major, courses }) => {
  const { favorites, toggleFavorite, removeStudent } = useStudents();
  const isFavorite = favorites.includes(id);

  return (
    <article className="student-card">
      <div className="card-top">
        <img className="avatar" src={avatar} alt={`${name}'s avatar`} />

        <div className="identity">
          <h3>{name}</h3>
          <p className="major">{major}</p>
          <span className="student-id">ID: {id}</span>
        </div>

        <div className="card-actions">
          <button
            type="button"
            className={`favorite-btn${isFavorite ? ' is-favorite' : ''}`}
            onClick={() => toggleFavorite(id)}
            aria-pressed={isFavorite}
            aria-label={
              isFavorite
                ? `Remove ${name} from favorites`
                : `Add ${name} to favorites`
            }
            title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            <span aria-hidden="true">{isFavorite ? '★' : '☆'}</span>
          </button>

          <button
            type="button"
            className="remove-btn"
            onClick={() => removeStudent(id)}
            aria-label={`Remove ${name} from the dashboard`}
            title="Remove student"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 7h16" />
              <path d="M9 7V4h6v3" />
              <path d="m6 7 1 13h10l1-13" />
            </svg>
          </button>
        </div>
      </div>

      <div className="card-metrics">
        <StatBadge label="GPA" value={gpa.toFixed(2)} />
      </div>

      <div className="card-courses">
        <span className="courses-label">Enrolled courses</span>
        <div className="course-list">
          {courses.length > 0 ? (
            courses.map((course) => (
              <CourseTag
                key={course.courseName}
                courseName={course.courseName}
                color={course.color}
              />
            ))
          ) : (
            <span className="courses-empty">No courses enrolled</span>
          )}
        </div>
      </div>
    </article>
  );
};

StudentCard.propTypes = {
  name: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
  avatar: PropTypes.string.isRequired,
  gpa: PropTypes.number.isRequired,
  major: PropTypes.string.isRequired,
  courses: PropTypes.arrayOf(
    PropTypes.shape({
      courseName: PropTypes.string.isRequired,
      color: PropTypes.string.isRequired,
    })
  ).isRequired,
};

export default StudentCard;
