import PropTypes from 'prop-types';
import { useTheme } from '../context/ThemeContext';
import StatBadge from './StatBadge';

const ThemeIcon = ({ isDark }) =>
  isDark ? (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  ) : (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
    </svg>
  );

ThemeIcon.propTypes = {
  isDark: PropTypes.bool.isRequired,
};

/**
 * DashboardHeader
 * Title, theme switch, summary stats and the primary navigation bar.
 */
const DashboardHeader = ({ title, navItems, stats }) => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <header className="dashboard-header">
      <div className="header-inner">
        <div className="header-brand">
          <h1>{title}</h1>
        </div>

        <div className="header-side">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
            title={`Switch to ${isDark ? 'light' : 'dark'} theme`}
          >
            <ThemeIcon isDark={isDark} />
            <span>{isDark ? 'Light mode' : 'Dark mode'}</span>
          </button>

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
