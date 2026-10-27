import MovieCard from "./MovieCard";

/**
 * MovieList component
 * - Renders the list of watched movies using .map()
 * - Demonstrates conditional rendering when list is empty
 * - Passes onRemoveMovie callback down to each MovieCard
 */
export default function MovieList({ movies, onRemoveMovie }) {
  if (movies.length === 0) {
    return (
      <section className="movie-list-empty" aria-label="Empty watch list">
        <div className="empty-icon">🍿</div>
        <h3 className="empty-title">Your Watchlist is Empty</h3>
        <p className="empty-description">
          You haven't added any movies yet. Use the form above to add a movie, give it a star rating with ⭐ emojis, and share your review!
        </p>
      </section>
    );
  }

  return (
    <section className="movie-list-section" aria-label="Watched movies list">
      <div className="movie-list-header">
        <h2 className="section-title">
          <span className="icon">🎬</span> Watched Movies ({movies.length})
        </h2>
        <span className="section-hint">Hover or tap cards to inspect reviews and details</span>
      </div>

      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onRemoveMovie={onRemoveMovie}
          />
        ))}
      </div>
    </section>
  );
}
