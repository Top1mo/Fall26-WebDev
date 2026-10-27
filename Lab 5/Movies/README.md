# CSE343 Lab 5: Movies Watchlist (React)

A React application for tracking watched movies, rating them with star emojis ⭐, and writing reviews, built according to the concepts taught in **CSE343 Lab 5: Intro to React**.

---

## 📋 Lab Requirements Checklist

| Requirement | Implementation Details | Status |
| :--- | :--- | :---: |
| **1. Add and remove movies to the list** | State managed via `useState` hook in `App.jsx`. `handleAddMovie` prepends new movies; `handleRemoveMovie` filters out the removed movie by ID. | ✅ Complete |
| **2. Adding a comment review to the movie** | Controlled `<textarea>` in `MovieForm.jsx` bound to `comment` state; displayed inside `MovieCard.jsx` within styled quote blocks. | ✅ Complete |
| **3. Add a stars rating to the movie** | Controlled rating selector with support for 1 to 5 stars, with interactive selection and feedback labels. | ✅ Complete |
| **4. Show how many stars given using emojis ⭐** | Rendered via `StarRating.jsx` displaying ⭐ emojis (e.g., `⭐⭐⭐⭐⭐`), with numeric indicator `(X/5)`. | ✅ Complete |
| **Styling** | Modern cinema dark theme with responsive layout, glassmorphic cards, gold star glows, and smooth transitions. | ✅ Complete |

---

## 🧠 React Concepts Applied from Lab 5

1. **Components Starting with Capital Letters (Slide 10–11):**
   - `App`: Root application component.
   - `MovieForm`: Handles new movie inputs and validation.
   - `MovieList`: Renders the collection of movies or an empty-state message.
   - `MovieCard`: Renders individual movie details, ⭐ ratings, review comments, and remove button.
   - `StarRating`: Reusable component displaying ⭐ emojis with interactive and display modes.
   - `WatchStats`: Summary cards showing movies watched, average rating, and 5-star count.
   - `MovieFilters`: Search and star rating filter bar.

2. **Controlled Inputs & `useState` Hook (Slide 20–22):**
   - `movies`: List of watched movies persisted in `localStorage`.
   - `title`, `comment`, `rating`, `genre`: Form inputs managed declaratively.
   - `hoverRating`: Temporary hover state for the interactive star rating selector.

3. **Data Sharing via Props & Destructuring (Slide 23–25):**
   - Props passed from `App` down to child components (e.g. `movies`, `onAddMovie`, `onRemoveMovie`).
   - Clean destructuring in component parameter signatures:
     ```javascript
     function MovieCard({ movie, onRemoveMovie }) { ... }
     ```

4. **Rendering Lists with `.map()` (Slide 16–17):**
   - Movies are mapped over with stable `key={movie.id}`:
     ```jsx
     {movies.map((movie) => (
       <MovieCard key={movie.id} movie={movie} onRemoveMovie={onRemoveMovie} />
     ))}
     ```

5. **Conditional Rendering (Slide 18–19):**
   - Ternary operators and condition guards for empty lists, validation messages, and review presence.

---

## 🚀 How to Run

### Option 1: Development Server (Vite)
```bash
# Navigate to the project directory
cd "Lab 5/Movies"

# Install dependencies (if not already installed)
npm install

# Start local development server
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### Option 2: Production Build
```bash
npm run build
npm run preview
```

### Option 3: Standalone Zero-Install Preview
Open `standalone.html` directly in any web browser (Chrome, Edge, Firefox, Safari). No `npm` or build server required.
