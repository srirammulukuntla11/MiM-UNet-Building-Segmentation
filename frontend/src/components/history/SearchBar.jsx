import { FaSearch, FaTimes, FaThLarge, FaList } from "react-icons/fa";

export default function SearchBar({
  searchQuery,
  setSearchQuery,
  sortOrder,
  setSortOrder,
  viewMode,
  setViewMode,
  totalCount,
  filteredCount,
}) {
  return (
    <div className="history-toolbar">
      {/* Search Input */}
      <div className="search-input-box">
        <FaSearch className="search-input-icon" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by date or coverage..."
          className="search-field"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery("")}
            className="search-clear-btn"
            title="Clear search"
          >
            <FaTimes />
          </button>
        )}
      </div>

      {/* Controls */}
      <div className="toolbar-controls">
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="sort-dropdown"
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="coverage-desc">Highest Coverage</option>
          <option value="coverage-asc">Lowest Coverage</option>
          <option value="fastest">Fastest Latency</option>
        </select>

        {/* View Toggle */}
        <div className="view-mode-toggle">
          <button
            onClick={() => setViewMode("table")}
            className={`toggle-btn ${viewMode === "table" ? "active" : ""}`}
            title="Table View"
            aria-label="Table View"
          >
            <FaList />
          </button>
          <button
            onClick={() => setViewMode("grid")}
            className={`toggle-btn ${viewMode === "grid" ? "active" : ""}`}
            title="Card Grid"
            aria-label="Card Grid"
          >
            <FaThLarge />
          </button>
        </div>

        {/* Counter */}
        <span className="results-counter">
          {filteredCount === totalCount ? `${totalCount} records` : `${filteredCount} of ${totalCount}`}
        </span>
      </div>
    </div>
  );
}