import PropTypes from 'prop-types';
import CourseTag from './CourseTag';
import StatBadge from './StatBadge';

/**
 * StudentCard
 * Presents one student: avatar, identity, GPA and enrolled courses.
 */
const StudentCard = ({ name, id, avatar, gpa, major, courses }) => {
  return (
    <article className="student-card">
      <div className="card-top">
        <img className="avatar" src={avatar} alt={`${name}'s avatar`} />
        <div className="identity">
          <h3>{name}</h3>
          <p className="major">{major}</p>
          <span className="student-id">ID: {id}</span>
        </div>
      </div>

      <div className="card-metrics">
        <StatBadge label="GPA" value={gpa.toFixed(2)} />
      </div>

      <div className="card-courses">
        <span className="courses-label">Enrolled courses</span>
        <div className="course-list">
          {courses.map((course) => (
            <CourseTag
              key={course.courseName}
              courseName={course.courseName}
              color={course.color}
            />
          ))}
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
