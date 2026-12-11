import PropTypes from 'prop-types';
import StatBadge from './StatBadge';

/**
 * DashboardHeader
 * Title, summary stats and the primary navigation bar.
 */
const DashboardHeader = ({ title, navItems, stats }) => {
  return (
    <header className="dashboard-header">
      <div className="header-inner">
        <div className="header-brand">
          <h1>{title}</h1>
        </div>

        <div className="header-side">
          <div className="header-stats">
            {stats.map((stat) => (
              <StatBadge key={stat.label} label={stat.label} value={stat.value} />
            ))}
          </div>

          <nav className="header-nav" aria-label="Primary">
            <ul>
              {navItems.map((item) => (
                <li key={item.label}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

DashboardHeader.propTypes = {
  title: PropTypes.string.isRequired,
  navItems: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      href: PropTypes.string.isRequired,
    })
  ).isRequired,
  stats: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    })
  ).isRequired,
};

export default DashboardHeader;
