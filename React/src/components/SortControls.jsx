import PropTypes from 'prop-types';
import { useStudents } from '../context/StudentContext';

const SORT_OPTIONS = [
  { value: 'default', label: 'Default' },
  { value: 'name', label: 'Name A–Z' },
  { value: 'gpa', label: 'GPA high → low' },
];

/**
 * SortControls
 * Reads and writes the sort preference through StudentContext.
 */
const SortControls = ({ label = 'Sort' }) => {
  const { sortBy, setSortBy, isLoading } = useStudents();

  return (
    <div className="sort-controls" role="group" aria-label="Sort students">
      <span className="sort-label">{label}</span>

      {SORT_OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          className={`sort-btn${sortBy === option.value ? ' is-active' : ''}`}
          onClick={() => setSortBy(option.value)}
          aria-pressed={sortBy === option.value}
          disabled={isLoading}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
};

SortControls.propTypes = {
  label: PropTypes.string,
};

export default SortControls;
