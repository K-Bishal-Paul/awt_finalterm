import PropTypes from 'prop-types';

/**
 * CourseTag
 * A colored pill/badge representing one enrolled course.
 * The `color` prop is injected as a CSS custom property so the stylesheet
 * can tint the background, border and dot from a single value.
 */
const CourseTag = ({ courseName, color }) => {
  return (
    <span className="course-tag" style={{ '--tag-color': color }}>
      <span className="course-dot" aria-hidden="true" />
      {courseName}
    </span>
  );
};

CourseTag.propTypes = {
  courseName: PropTypes.string.isRequired,
  color: PropTypes.string.isRequired,
};

export default CourseTag;
