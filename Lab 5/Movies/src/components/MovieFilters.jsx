/**
 * MovieFilters component
 * - Filter watchlist by star rating and search text
 * - Demonstrates controlled inputs and event passing
 */
export default function MovieFilters({
  searchQuery,
  onSearchChange,
  ratingFilter,
  onRatingFilterChange,
  sortBy,
  onSortByChange,
  totalResults
}) {
  return (
    <section className="filters-section" aria-label="Filter and search movies">
      <div className="filter-search-box">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          className="search-input"
          placeholder="Search by movie title..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search movies"
        />
        {searchQuery && (
          <button
            type="button"
            className="clear-search-btn"
            onClick={() => onSearchChange("")}
            title="Clear search"
          >
            ✕
          </button>
        )}
      </div>

      <div className="filter-controls-row">
        {/* Star Rating Filter */}
        <div className="filter-group">
          <label htmlFor="filter-rating-select" className="filter-label">
            Filter by Stars:
          </label>
          <select
            id="filter-rating-select"
            className="filter-select"
            value={ratingFilter}
            onChange={(e) => onRatingFilterChange(e.target.value)}
          >
            <option value="all">All Ratings</option>
            <option value="5">⭐⭐⭐⭐⭐ (5 Stars)</option>
            <option value="4">⭐⭐⭐⭐ & up (4+ Stars)</option>
            <option value="3">⭐⭐⭐ & up (3+ Stars)</option>
            <option value="2">⭐⭐ & up (2+ Stars)</option>
            <option value="1">⭐ (1 Star)</option>
          </select>
        </div>

        {/* Sort By */}
        <div className="filter-group">
          <label htmlFor="sort-by-select" className="filter-label">
            Sort by:
          </label>
          <select
            id="sort-by-select"
            className="filter-select"
            value={sortBy}
            onChange={(e) => onSortByChange(e.target.value)}
          >
            <option value="newest">Recently Added</option>
            <option value="oldest">Oldest First</option>
            <option value="rating-high">Highest Rating First (⭐)</option>
            <option value="rating-low">Lowest Rating First</option>
            <option value="title-az">Title (A-Z)</option>
          </select>
        </div>

        <span className="filter-count-badge">
          Showing {totalResults} {totalResults === 1 ? "movie" : "movies"}
        </span>
      </div>
    </section>
  );
}
