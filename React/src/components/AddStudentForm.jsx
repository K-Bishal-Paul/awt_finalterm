import { useState } from 'react';
import { useStudents } from '../context/StudentContext';
import { createAvatar } from '../utils/avatar';

const COURSE_COLORS = [
  '#4f46e5',
  '#0d9488',
  '#b45309',
  '#0891b2',
  '#db2777',
  '#7c3aed',
];

const INITIAL_VALUES = {
  name: '',
  id: '',
  major: '',
  gpa: '',
  courses: '',
};

// Accepts plain digits and the university style "23-53478-3" format.
const NUMERIC_ID = /^\d+(?:-\d+)*$/;

const parseCourses = (raw) => {
  const seen = new Set();

  return raw
    .split(',')
    .map((course) => course.trim())
    .filter(Boolean)
    .filter((courseName) => {
      const key = courseName.toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .map((courseName, index) => ({
      courseName,
      color: COURSE_COLORS[index % COURSE_COLORS.length],
    }));
};

const validate = (values, students) => {
  const errors = {};
  const name = values.name.trim();
  const id = values.id.trim();
  const major = values.major.trim();
  const gpaRaw = values.gpa.trim();

  if (!name) {
    errors.name = 'Full name is required.';
  }

  if (!id) {
    errors.id = 'Student ID is required.';
  } else if (!NUMERIC_ID.test(id)) {
    errors.id = 'Student ID must be numeric, e.g. 23-53478-3.';
  } else if (
    students.some((student) => student.id.toLowerCase() === id.toLowerCase())
  ) {
    errors.id = 'This student ID is already registered.';
  }

  if (!major) {
    errors.major = 'Major is required.';
  }

  if (!gpaRaw) {
    errors.gpa = 'GPA is required.';
  } else {
    const gpa = Number(gpaRaw);

    if (Number.isNaN(gpa)) {
      errors.gpa = 'GPA must be a number.';
    } else if (gpa < 0 || gpa > 4) {
      errors.gpa = 'GPA must be between 0.0 and 4.0.';
    }
  }

  return errors;
};

/**
 * AddStudentForm
 * Validated registration form. On success it adds the student through
 * StudentContext, resets the fields and triggers the 3s success toast.
 */
const AddStudentForm = () => {
  const { students, addStudent, isLoading } = useStudents();
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    const nextValues = { ...values, [name]: value };

    setValues(nextValues);

    // After the first submit, validate on every keystroke so errors clear live.
    if (hasSubmitted) {
      setErrors(validate(nextValues, students));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = validate(values, students);
    setErrors(nextErrors);
    setHasSubmitted(true);

    if (Object.keys(nextErrors).length > 0) return;

    const name = values.name.trim();

    addStudent({
      id: values.id.trim(),
      name,
      avatar: createAvatar(name),
      gpa: Number(values.gpa),
      major: values.major.trim(),
      courses: parseCourses(values.courses),
    });

    setValues(INITIAL_VALUES);
    setErrors({});
    setHasSubmitted(false);
  };

  const fieldClass = (field) => `form-input${errors[field] ? ' has-error' : ''}`;

  return (
    <form className="form-panel" onSubmit={handleSubmit} noValidate>
      <h3 className="panel-title">Add Student</h3>
      <p className="panel-subtitle">
        Register a new learner. Every field is validated before the card appears.
      </p>

      <fieldset className="form-fields" disabled={isLoading}>
        <div className="field">
          <label htmlFor="student-name">Full name</label>
          <input
            id="student-name"
            name="name"
            type="text"
            className={fieldClass('name')}
            value={values.name}
            onChange={handleChange}
            placeholder="e.g. Bishal Kumar Paul"
            autoComplete="off"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'student-name-error' : undefined}
          />
          {errors.name && (
            <span className="error-text" id="student-name-error">
              {errors.name}
            </span>
          )}
        </div>

        <div className="field">
          <label htmlFor="student-id">Student ID</label>
          <input
            id="student-id"
            name="id"
            type="text"
            className={fieldClass('id')}
            value={values.id}
            onChange={handleChange}
            placeholder="23-53478-3"
            inputMode="numeric"
            autoComplete="off"
            aria-invalid={Boolean(errors.id)}
            aria-describedby={errors.id ? 'student-id-error' : undefined}
          />
          {errors.id && (
            <span className="error-text" id="student-id-error">
              {errors.id}
            </span>
          )}
        </div>

        <div className="field">
          <label htmlFor="student-major">Major</label>
          <input
            id="student-major"
            name="major"
            type="text"
            className={fieldClass('major')}
            value={values.major}
            onChange={handleChange}
            placeholder="Computer Science & Engineering"
            autoComplete="off"
            aria-invalid={Boolean(errors.major)}
            aria-describedby={errors.major ? 'student-major-error' : undefined}
          />
          {errors.major && (
            <span className="error-text" id="student-major-error">
              {errors.major}
            </span>
          )}
        </div>

        <div className="field">
          <label htmlFor="student-gpa">GPA (0.0 – 4.0)</label>
          <input
            id="student-gpa"
            name="gpa"
            type="number"
            className={fieldClass('gpa')}
            value={values.gpa}
            onChange={handleChange}
            placeholder="3.50"
            min="0"
            max="4"
            step="0.01"
            inputMode="decimal"
            aria-invalid={Boolean(errors.gpa)}
            aria-describedby={errors.gpa ? 'student-gpa-error' : undefined}
          />
          {errors.gpa && (
            <span className="error-text" id="student-gpa-error">
              {errors.gpa}
            </span>
          )}
        </div>

        <div className="field">
          <label htmlFor="student-courses">Courses</label>
          <input
            id="student-courses"
            name="courses"
            type="text"
            className="form-input"
            value={values.courses}
            onChange={handleChange}
            placeholder="Web Tech, OOP, Databases"
            autoComplete="off"
          />
          <span className="field-hint">Separate multiple courses with commas.</span>
        </div>

        <button type="submit" className="submit-btn">
          Add student
        </button>
      </fieldset>
    </form>
  );
};

export default AddStudentForm;
