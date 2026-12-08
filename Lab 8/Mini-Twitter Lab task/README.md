# CSE343 Lab 8: Mini-Twitter REST API

A lightweight RESTful API built with Node.js and Express that implements the **Mini-Twitter** service designed in Lab 7 and developed in Lab 8. Data persistence is handled in memory using native JavaScript arrays and objects.

---

## Overview & Core Concepts

This project demonstrates the following foundational concepts from Labs 7 and 8:

- **Node.js Runtime & Concurrency (Lab 8, Slides 5–20):** Runs on the V8 JavaScript engine and handles concurrency on a single thread via the **libuv** event loop, delegating I/O operations without blocking the main execution thread.
- **Express Server Architecture (Lab 8, Slides 22–24):** Initialized with `express()`, listening on port `3000` by default, with a root health-check endpoint (`GET /`) to verify server availability.
- **Middleware (Lab 8, Slide 27):** Uses `app.use(express.json())` to parse incoming JSON request bodies and expose them on `req.body`.
- **RESTful Design & HTTP Semantics (Lab 7, Slides 8–13; Lab 8, Slide 28):**
  - `POST` — Create resources (`201 Created`)
  - `GET` — Retrieve resources (`200 OK`)
  - `PUT` — Update existing resources (`200 OK`)
  - `DELETE` — Remove resources (`200 OK`)
  - Missing resources consistently return `404 Not Found`.
- **In-Memory Data Storage (Lab 8, Slides 28 & 30):** Uses an in-memory `posts` array with nested `post.comments` arrays, managed through standard array operations (`.push()`, `.find()`, `.findIndex()`, `.splice()`).

---

## Lab Requirements Checklist

|  #  | Requirement        | Method & Endpoint          | Implementation Summary                                                                                                               | Status   |
| :-: | :----------------- | :------------------------- | :----------------------------------------------------------------------------------------------------------------------------------- | :------- |
|  1  | Upload a post      | `POST /posts`              | Accepts `{ "title", "content" }`, assigns a unique ID, appends to `posts`, logs to console, and returns `201 Created`.               | Complete |
|  2  | Read all posts     | `GET /posts`               | Returns the full `posts` array as JSON with status `200 OK`.                                                                         | Complete |
|  3  | Read a single post | `GET /posts/:id`           | Looks up a post by `req.params.id` and returns the resource or `404 Not Found`.                                                      | Complete |
|  4  | Edit a post        | `PUT /posts/:id`           | Locates a post by `req.params.id`, updates `title` and `content` from `req.body`, and returns the updated object or `404 Not Found`. | Complete |
|  5  | Delete a post      | `DELETE /posts/:id`        | Finds the post index by `req.params.id`, removes it via `.splice()`, and returns a confirmation message or `404 Not Found`.          | Complete |
|  6  | Add a comment      | `POST /posts/:id/comments` | Locates the target post by ID, appends a comment object to `post.comments`, and returns `201 Created`.                               | Complete |
|  7  | Read post comments | `GET /posts/:id/comments`  | Locates the target post by ID and returns its comments array with `200 OK`, or `404 Not Found`.                                      | Complete |

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended for built-in `--watch` support)
- npm (bundled with Node.js)

### Installation

```bash
cd "Lab 8/Mini-Twitter Lab task"
npm install
```
