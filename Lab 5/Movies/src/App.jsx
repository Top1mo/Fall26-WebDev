import { useState, useEffect } from "react";
import MovieForm from "./components/MovieForm";
import MovieList from "./components/MovieList";
import WatchStats from "./components/WatchStats";
import MovieFilters from "./components/MovieFilters";
import "./App.css";

// Sample initial movies to demonstrate all features immediately on load
const INITIAL_MOVIES = [
  {
    id: "1",
    title: "Interstellar",
    genre: "Sci-Fi",
    rating: 5,
    comment: "An emotional visual masterpiece with Hans Zimmer's incredible score. A journey through love and space-time.",
    watchedDate: "Oct 15, 2026"
  },
  {
    id: "2",
    title: "Inception",
    genre: "Sci-Fi",
    rating: 5,
    comment: "Mind-bending narrative structure with flawless practical effects and an unforgettable spinning top ending.",
    watchedDate: "Oct 20, 2026"
  },
  {
    id: "3",
    title: "The Dark Knight",
    genre: "Action",
    rating: 5,
    comment: "Heath Ledger's Joker delivers one of cinema's all-time greatest performances. Superb pacing and writing.",
    watchedDate: "Oct 22, 2026"
  },
  {
    id: "4",
    title: "Spider-Man: Across the Spider-Verse",
    genre: "Animation",
    rating: 4,
    comment: "Groundbreaking animation style and color palette. Pacing was energetic, leaves you craving the conclusion.",
    watchedDate: "Oct 25, 2026"
  },
  {
    id: "5",
    title: "Knives Out",
    genre: "Mystery",
    rating: 4,
    comment: "A brilliantly fun whodunit with razor-sharp dialogue, a charming ensemble cast, and clever twists.",
    watchedDate: "Oct 26, 2026"
  }
];

const LOCAL_STORAGE_KEY = "cse343_movie_watchlist";

export default function App() {
  // 1. Movies state initialized from localStorage if available, otherwise sample movies
  const [movies, setMovies] = useState(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (err) {
      console.error("Failed to load movies from localStorage:", err);
    }
    return INITIAL_MOVIES;
  });

  // 2. Filter & Sort state
  const [searchQuery, setSearchQuery] = useState("");
  const [ratingFilter, setRatingFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  // Synchronize state changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(movies));
    } catch (err) {
      console.error("Failed to save movies to localStorage:", err);
    }
  }, [movies]);

  /**
   * Requirement 1: Add movie to the list
   */
  function handleAddMovie(newMovie) {
    setMovies((prevMovies) => [newMovie, ...prevMovies]);
  }

  /**
   * Requirement 1: Remove movie from the list
   */
  function handleRemoveMovie(idToRemove) {
    setMovies((prevMovies) => prevMovies.filter((movie) => movie.id !== idToRemove));
  }

  /**
   * Reset to sample data (useful for demonstration)
   */
  function handleResetSampleData() {
    if (window.confirm("Reset watchlist to original sample movies?")) {
      setMovies(INITIAL_MOVIES);
    }
  }

  /**
   * Clear all movies
   */
  function handleClearAll() {
    if (window.confirm("Are you sure you want to clear your entire watchlist?")) {
      setMovies([]);
    }
  }

  // Filter movies based on search query and star rating
  const filteredMovies = movies
    .filter((movie) => {
      // Search filter (case-insensitive title matching)
      const matchesSearch = movie.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (movie.genre && movie.genre.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (movie.comment && movie.comment.toLowerCase().includes(searchQuery.toLowerCase()));

      // Rating filter
      if (ratingFilter === "all") return matchesSearch;
      const minRating = Number(ratingFilter);
      return matchesSearch && movie.rating >= minRating;
    })
    .sort((a, b) => {
      if (sortBy === "rating-high") return b.rating - a.rating;
      if (sortBy === "rating-low") return a.rating - b.rating;
      if (sortBy === "title-az") return a.title.localeCompare(b.title);
      if (sortBy === "oldest") return (Number(a.id) || 0) - (Number(b.id) || 0);
      // default: newest
      return (Number(b.id) || 0) - (Number(a.id) || 0);
    });

  return (
    <div className="app-container">
      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <div className="header-badge">
            <span className="badge-dot"></span> CSE343 Web Development • Lab 5
          </div>
          <h1 className="header-title">
            <span className="title-emoji">🎬</span> Movies Watchlist
          </h1>
          <p className="header-tagline">
            Save the movies you watch, rate them with stars ⭐, and record your personal reviews.
          </p>
        </div>
      </header>

      {/* Main Content Layout */}
      <main className="main-content">
        {/* Watchlist statistics bar */}
        <WatchStats movies={movies} />

        {/* Add Movie Form Section */}
        <MovieForm onAddMovie={handleAddMovie} />

        {/* Filter and Search Controls */}
        {movies.length > 0 && (
          <div className="watchlist-management-bar">
            <MovieFilters
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              ratingFilter={ratingFilter}
              onRatingFilterChange={setRatingFilter}
              sortBy={sortBy}
              onSortByChange={setSortBy}
              totalResults={filteredMovies.length}
            />

            <div className="quick-actions">
              <button
                type="button"
                className="btn-text-danger"
                onClick={handleClearAll}
                title="Remove all movies from list"
              >
                🗑️ Clear All
              </button>
              <button
                type="button"
                className="btn-text-secondary"
                onClick={handleResetSampleData}
                title="Restore sample demo movies"
              >
                🔄 Reset Demo Data
              </button>
            </div>
          </div>
        )}

        {/* Render Movies List */}
        <MovieList
          movies={filteredMovies}
          onRemoveMovie={handleRemoveMovie}
        />
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <p>
          CSE343 Web Development — Lab 5: Intro to React • Built with React components, hooks &amp; props.
        </p>
      </footer>
    </div>
  );
}
