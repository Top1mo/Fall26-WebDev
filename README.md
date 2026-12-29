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

### [Lab 8: Servers & Node.js / REST APIs](Lab%208/Mini-Twitter%20Lab%20task/server.js)
- **Task:** Mini-Twitter REST API Backend (`Lab 8/Mini-Twitter Lab task/server.js`)
- **Key Concepts:**
  - **Node.js & Concurrency:** JavaScript runtime on the machine, single-threaded V8 engine with libuv event loop handling asynchronous non-blocking I/O.
  - **Express Framework:** Server initialization, middleware pipeline (`express.json()`), route handlers (`app.get()`, `app.post()`, `app.put()`, `app.delete()`).
  - **RESTful CRUD Operations:** Creating, reading, updating, and deleting posts and nested comments using standard HTTP methods and status codes (`200 OK`, `201 Created`, `404 Not Found`).
  - **In-Memory Storage:** Storing and manipulating resources using JavaScript arrays (`posts`, `comments`) with `push()`, `find()`, `findIndex()`, and `splice()`.
  - **Parameters:** Path parameters (`req.params.id`) for specific resource identification and JSON request body (`req.body`) for payloads.

### [Lab 9: MongoDB & Express Router](Lab%209/README.md)
- **Task:** Mini-Twitter REST API with MongoDB (`Lab 9/`)
- **Key Concepts:** Mongoose schema/model (`models/Post.js`), Express Router (`routes/postsRouter.js`), environment-driven database connection via `dotenv`, and live CRUD verification script (`test.js`).

### [Lab 10: Docker, Railway & GitHub Actions CI/CD](Lab%2010/README.md)
- **Task:** Containerized Mini-Twitter REST API with automated CI/CD (`Lab 10/`, `.github/workflows/ci.yml`)
- **Key Concepts:**
  - **App/Server Split:** `app.js` exports the Express app (`cors` via `CLIENT_URL`, `GET /api/health`, `/posts` router) while `server.js` connects to MongoDB via `MONGO_URI` and binds to `0.0.0.0` on `process.env.PORT`.
  - **Docker & Compose:** Production `node:22.21.0-alpine` `Dockerfile` (non-root `node` user, BuildKit cache/bind mounts), `.dockerignore`, and `compose.yaml` running the API alongside MongoDB 7 with a named volume and healthcheck.
  - **Testing & CI:** Jest + Supertest health check (`app.test.js`) and GitHub Actions workflow (`.github/workflows/ci.yml`) running `npm ci`, `npm test`, and `docker build` on pushes/PRs to `main`.
  - **Deployment:** Railway configuration guide (Root Directory `/Lab 10`, `MONGO_URI=${{MongoDB.MONGO_URL}}`, public domain, and **Wait for CI**).
