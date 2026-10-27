import { useState } from "react";
import StarRating from "./StarRating";

/**
 * MovieForm component
 * - Form for adding a new movie with title, star rating, and review comment
 * - Uses React useState hook to manage form inputs
 * - Validates input and calls onAddMovie callback passed from parent App
 */
export default function MovieForm({ onAddMovie }) {
  const [title, setTitle] = useState("");
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(5);
  const [genre, setGenre] = useState("Drama");
  const [errorMessage, setErrorMessage] = useState("");

  const genreOptions = [
    "Action",
    "Adventure",
    "Animation",
    "Comedy",
    "Crime",
    "Documentary",
    "Drama",
    "Fantasy",
    "Horror",
    "Mystery",
    "Romance",
    "Sci-Fi",
    "Thriller"
  ];

  function handleSubmit(e) {
    e.preventDefault();

    // Basic validation
    if (!title.trim()) {
      setErrorMessage("Please enter a movie title.");
      return;
    }

    if (rating < 1 || rating > 5) {
      setErrorMessage("Please select a rating between 1 and 5 stars.");
      return;
    }

    // Construct new movie object
    const newMovie = {
      id: Date.now().toString(),
      title: title.trim(),
      comment: comment.trim(),
      rating: Number(rating),
      genre: genre,
      watchedDate: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric"
      })
    };

    // Pass the new movie up to the parent component
    onAddMovie(newMovie);

    // Reset form state
    setTitle("");
    setComment("");
    setRating(5);
    setGenre("Drama");
    setErrorMessage("");
  }

  return (
    <section className="movie-form-card" aria-labelledby="form-heading">
      <div className="card-header-accent">
        <h2 id="form-heading" className="form-title">
          <span className="icon">➕</span> Add a Movie to Your Watchlist
        </h2>
        <p className="form-subtitle">Record movies you have watched with your personal star rating and review.</p>
      </div>

      <form onSubmit={handleSubmit} className="movie-form" noValidate>
        {errorMessage && (
          <div className="form-alert error" role="alert">
            <span className="alert-icon">⚠️</span>
            <span>{errorMessage}</span>
          </div>
        )}

        <div className="form-row">
          {/* Movie Title */}
          <div className="form-group flex-2">
            <label htmlFor="movie-title" className="form-label">
              Movie Title <span className="required-mark">*</span>
            </label>
            <input
              id="movie-title"
              type="text"
              className="form-input"
              placeholder="e.g. Interstellar, Inception, Dune..."
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (errorMessage) setErrorMessage("");
              }}
              required
            />
          </div>

          {/* Movie Genre */}
          <div className="form-group flex-1">
            <label htmlFor="movie-genre" className="form-label">
              Genre
            </label>
            <select
              id="movie-genre"
              className="form-select"
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
            >
              {genreOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Star Rating Section */}
        <div className="form-group">
          <label className="form-label">
            Your Rating <span className="required-mark">*</span>
            <span className="label-hint">(Click a star to rate from 1 to 5)</span>
          </label>
          <div className="rating-selector-wrapper">
            <StarRating
              rating={rating}
              maxStars={5}
              interactive={true}
              onRatingChange={(newRating) => setRating(newRating)}
              size="large"
            />
            <span className="rating-feedback-badge">
              {rating === 5 && "Masterpiece! 🌟"}
              {rating === 4 && "Great watch! 👍"}
              {rating === 3 && "Decent / Good 🙂"}
              {rating === 2 && "Mediocre 😐"}
              {rating === 1 && "Didn't enjoy 👎"}
            </span>
          </div>
        </div>

        {/* Review Comment */}
        <div className="form-group">
          <label htmlFor="movie-comment" className="form-label">
            Review / Comment <span className="label-hint">(Optional thoughts, favorite scenes, or critiques)</span>
          </label>
          <textarea
            id="movie-comment"
            className="form-textarea"
            rows="3"
            placeholder="What did you think of the movie? What made it memorable?"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
        </div>

        {/* Submit Button */}
        <div className="form-actions">
          <button type="submit" className="btn btn-primary submit-btn">
            <span className="btn-icon">💾</span> Save to Watchlist
          </button>
        </div>
      </form>
    </section>
  );
}
