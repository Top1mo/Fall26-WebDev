import StarRating from "./StarRating";

/**
 * WatchStats component
 * - Calculates and presents summary statistics about the user's movie watch list
 * - Demonstrates derived state calculations in React
 * - Displays average rating using ⭐ emojis
 */
export default function WatchStats({ movies }) {
  const totalCount = movies.length;

  if (totalCount === 0) {
    return null;
  }

  // Calculate average rating
  const totalStars = movies.reduce((sum, movie) => sum + movie.rating, 0);
  const averageRating = (totalStars / totalCount).toFixed(1);
  const roundedAverage = Math.round(Number(averageRating));

  // Count 5-star masterpieces
  const fiveStarCount = movies.filter((m) => m.rating === 5).length;

  return (
    <section className="stats-bar" aria-label="Watchlist statistics">
      <div className="stat-card">
        <span className="stat-icon">📽️</span>
        <div className="stat-info">
          <span className="stat-value">{totalCount}</span>
          <span className="stat-label">{totalCount === 1 ? "Movie Watched" : "Movies Watched"}</span>
        </div>
      </div>

      <div className="stat-card">
        <span className="stat-icon">⭐</span>
        <div className="stat-info">
          <div className="stat-rating-row">
            <span className="stat-value">{averageRating}</span>
            <span className="stat-out-of">/ 5</span>
          </div>
          <div className="stat-stars-preview">
            <StarRating rating={roundedAverage} maxStars={5} size="small" />
          </div>
          <span className="stat-label">Average Rating</span>
        </div>
      </div>

      <div className="stat-card">
        <span className="stat-icon">🏆</span>
        <div className="stat-info">
          <span className="stat-value">{fiveStarCount}</span>
          <span className="stat-label">5-Star Masterpieces</span>
        </div>
      </div>
    </section>
  );
}
