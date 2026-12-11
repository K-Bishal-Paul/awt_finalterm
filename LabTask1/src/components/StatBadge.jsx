import PropTypes from 'prop-types';

/**
 * StatBadge
 * A small label/value pair used to surface a single metric.
 * Reused in the DashboardHeader (totals) and inside every StudentCard (GPA).
 */
const StatBadge = ({ label, value }) => {
  return (
    <div className="stat-badge">
      <span className="stat-label">{label}</span>
      <span className="stat-value">{value}</span>
    </div>
  );
};

StatBadge.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
};

export default StatBadge;
