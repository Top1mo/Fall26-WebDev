import { useState } from "react";

/**
 * StarRating component
 * - Displays rating using ⭐ emojis
 * - Supports interactive selection (hover & click) for forms
 * - Supports read-only display for movie cards and summary stats
 */
export default function StarRating({
  rating = 0,
  maxStars = 5,
  onRatingChange = null,
  interactive = false,
  size = "medium"
}) {
  const [hoverRating, setHoverRating] = useState(0);

  // Determine current active rating to display (hover rating takes precedence while hovering)
  const activeRating = interactive && hoverRating > 0 ? hoverRating : rating;

  return (
    <div 
      className={`star-rating star-rating--${size} ${interactive ? "is-interactive" : ""}`}
      onMouseLeave={() => interactive && setHoverRating(0)}
      role={interactive ? "radiogroup" : "img"}
      aria-label={`${rating} out of ${maxStars} stars`}
    >
      {Array.from({ length: maxStars }, (_, index) => {
        const starValue = index + 1;
        const isFilled = starValue <= activeRating;

        if (interactive) {
          return (
            <button
              key={starValue}
              type="button"
              className={`star-btn ${isFilled ? "filled" : "empty"}`}
              onClick={() => onRatingChange && onRatingChange(starValue)}
              onMouseEnter={() => setHoverRating(starValue)}
              onFocus={() => setHoverRating(starValue)}
              onBlur={() => setHoverRating(0)}
              aria-label={`${starValue} star${starValue > 1 ? "s" : ""}`}
              aria-checked={starValue === rating}
              role="radio"
            >
              {isFilled ? "⭐" : "☆"}
            </button>
          );
        }

        return (
          <span
            key={starValue}
            className={`star-symbol ${isFilled ? "filled" : "empty"}`}
            aria-hidden="true"
          >
            {isFilled ? "⭐" : "☆"}
          </span>
        );
      })}
      
      {/* Text label indicating number of stars */}
      <span className="rating-number">
        {rating > 0 ? `${rating}/${maxStars}` : "Not rated"}
      </span>
    </div>
  );
}
