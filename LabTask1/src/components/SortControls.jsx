import PropTypes from 'prop-types';

const SORT_OPTIONS = [
  { value: 'default', label: 'Default' },
  { value: 'name', label: 'Name A–Z' },
  { value: 'gpa', label: 'GPA high → low' },
];

/**
 * SortControls
 * A reusable group of buttons for choosing the order of the student list.
 */
const SortControls = ({ sortBy, onChange, disabled = false }) => {
  return (
    <div className="sort-controls" role="group" aria-label="Sort students">
      <span className="sort-label">Sort</span>

      {SORT_OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          className={`sort-btn${sortBy === option.value ? ' is-active' : ''}`}
          onClick={() => onChange(option.value)}
          aria-pressed={sortBy === option.value}
          disabled={disabled}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
};

SortControls.propTypes = {
  sortBy: PropTypes.oneOf(SORT_OPTIONS.map((option) => option.value)).isRequired,
  onChange: PropTypes.func.isRequired,
  disabled: PropTypes.bool,
};

export default SortControls;
