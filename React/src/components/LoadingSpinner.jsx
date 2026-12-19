import PropTypes from 'prop-types';

/**
 * LoadingSpinner
 * Shown while the simulated API request is in flight.
 */
const LoadingSpinner = ({ label = 'Loading students…' }) => {
  return (
    <div className="loading-state" role="status" aria-live="polite">
      <span className="spinner" aria-hidden="true" />
      <p>{label}</p>
    </div>
  );
};

LoadingSpinner.propTypes = {
  label: PropTypes.string,
};

export default LoadingSpinner;
