import StarRating from "./StarRating";

/**
 * MovieCard component
 * - Displays a single movie in the watch list
 * - Shows movie title, genre, star rating using ⭐ emojis, and review comment
 * - Provides a button to remove the movie from the watch list
 * - Uses props destructuring: { movie, onRemoveMovie }
 */
export default function MovieCard({ movie, onRemoveMovie }) {
  const { id, title, rating, comment, genre, watchedDate } = movie;

  return (
    <article className="movie-card" data-rating={rating}>
      <header className="movie-card-header">
        <div className="movie-title-group">
          <h3 className="movie-title">{title}</h3>
          <div className="movie-meta">
            {genre && <span className="movie-genre-badge">{genre}</span>}
            {watchedDate && <span className="movie-date">{watchedDate}</span>}
          </div>
        </div>

        {/* Delete / Remove Button */}
        <button
          type="button"
          className="btn-remove"
          onClick={() => onRemoveMovie(id)}
          title={`Remove "${title}" from watchlist`}
          aria-label={`Remove ${title}`}
        >
          <span className="remove-icon">✕</span>
          <span className="remove-text">Remove</span>
        </button>
      </header>

      {/* Star Rating Display using ⭐ emojis */}
      <div className="movie-card-rating">
        <span className="rating-label">Rating:</span>
        <StarRating rating={rating} maxStars={5} size="medium" />
      </div>

      {/* Review Comment Section */}
      <div className="movie-card-review">
        <span className="review-label">Review Comment:</span>
        {comment ? (
          <blockquote className="review-quote">
            <span className="quote-mark">“</span>
            <p className="review-text">{comment}</p>
          </blockquote>
        ) : (
          <p className="no-review-text">No written review added.</p>
        )}
      </div>
    </article>
  );
}
