# Fall26-WebDev

CSE343 Web Development course repository containing laboratory tasks and assignments.

## Labs Overview

### [Lab 2: HTML & CSS](Lab%202/Html%20Lab%20task/firstHTML.html)
- **Task:** Student Portfolio Webpage (`firstHTML.html`, `style.css`)
- **Key Concepts:** Semantic HTML5 elements (`<header>`, `<main>`, `<section>`, `<article>`, `<address>`, `<footer>`), modern responsive CSS styling, card layouts.

### [Lab 3: JavaScript & DOM Manipulation](Lab%203/Calculator%20Lab%20task/index.html)
- **Task:** Interactive iOS Calculator (`index.html`, `style.css`, `script.js`)
- **Key Concepts:**
  - **DOM Selection:** Selecting nodes via `getElementById` and `querySelector`.
  - **Event Handling:** Event delegation on the keypad parent container with `addEventListener`, event object properties (`e.target`, `dataset`).
  - **Logic & Functions:** Pure arithmetic computation functions, floating point precision handling, dynamic font sizing, keyboard shortcuts support.
  - **Styling:** Pixel-accurate iOS dark theme calculator with authentic button states and animations.

### [Lab 4: Advanced JavaScript & TypeScript](Lab%204/Todo%20App%20Lab%20task/index.html)
- **Task:** TypeScript Todo Application (`index.html`, `style.css`, `app.ts`, `app.js`)
- **Key Concepts:**
  - **TypeScript & Transpilation:** Configured via `tsconfig.json` (ES2020 target, strict mode), compiled with `tsc`.
  - **ES6 Classes & OOP:** `TodoItem` and `TodoApp` classes with private fields, constructors, getters, and setters.
  - **Array Methods:** Declarative transformations using `.filter()`, `.map()`, and array manipulation.
  - **Modern ES6 Syntax:** Destructuring assignments, spread/rest operators (`...`), arrow functions, template literals.
  - **Features:** Add todo, filter (All / Active / Completed), double-click to inline edit (Enter to save, Escape to cancel), toggle status, delete, clear completed, clear all, and `localStorage` persistence.

### [Lab 5: Intro to React](Lab%205/Movies/standalone.html)
- **Task:** Movies Watchlist Application (`Lab 5/Movies`)
- **Key Concepts:**
  - **Components & JSX:** Capitalized functional components (`App`, `MovieForm`, `MovieList`, `MovieCard`, `StarRating`, `WatchStats`, `MovieFilters`).
  - **Props & Destructuring:** Data sharing and callbacks passed between parent and child components (`{ movie, onRemoveMovie }`, `{ onAddMovie }`).
  - **State Management:** `useState` hook for watchlist state, controlled input fields, star ratings, and interactive hover states.
  - **Declarative Rendering:** List transformations with `.map()`, conditional rendering for empty states and optional reviews.
  - **Star Ratings with Emojis:** Interactive star selector and display using ⭐ emojis with accessible numeric labels.
  - **Styling & Persistence:** Premium cinema dark theme, responsive grid layout, and automatic `localStorage` synchronization.
