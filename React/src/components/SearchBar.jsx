import PropTypes from 'prop-types';
import { useStudents } from '../context/StudentContext';

/**
 * SearchBar
 * Reads and writes the search query through StudentContext (no prop drilling).
 */
const SearchBar = ({ placeholder = 'Search by name or major…' }) => {
  const { query, setQuery, isLoading } = useStudents();

  return (
    <div className="search-bar">
      <svg
        className="search-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.6-3.6" />
      </svg>

      <input
        className="search-input"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={placeholder}
        aria-label="Search students by name or major"
        disabled={isLoading}
        autoComplete="off"
      />

      {query.length > 0 && !isLoading && (
        <button
          type="button"
          className="search-clear"
          onClick={() => setQuery('')}
          aria-label="Clear search"
        >
          ✕
        </button>
      )}
    </div>
  );
};

SearchBar.propTypes = {
  placeholder: PropTypes.string,
};

export default SearchBar;
