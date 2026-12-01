# CSE343 Lab 8: Mini-Twitter REST API (Node.js & Express)

A simple, lightweight Node.js and Express REST API implementing the **Mini-Twitter** service designed in **Lab 7** and built in **Lab 8**, using in-memory JavaScript arrays and objects for data storage.

---

## 📋 Lab Requirements Checklist

| Requirement | HTTP Method & Path | Implementation Details | Status |
| :--- | :--- | :--- | :---: |
| **1. Upload a post** | `POST /posts` | Accepts JSON body `{ "title": "...", "content": "..." }`, generates unique ID, pushes into in-memory `posts` array, logs to console, returns status `201 Created`. | ✅ Complete |
| **2. Read all posts** | `GET /posts` | Returns full array of all posts in JSON format with status `200 OK`. | ✅ Complete |
| **3. Read a single post** | `GET /posts/:id` | Reads path parameter `req.params.id`, searches array, returns post or `404 Not Found`. | ✅ Complete |
| **4. Edit a post** | `PUT /posts/:id` | Finds post by `req.params.id`, updates `title` and `content` from `req.body`, returns updated post or `404 Not Found`. | ✅ Complete |
| **5. Delete a post** | `DELETE /posts/:id` | Finds post index by `req.params.id`, removes it using `.splice()`, returns success message or `404 Not Found`. | ✅ Complete |
| **6. Add a comment to a post** | `POST /posts/:id/comments` | Finds post by ID, pushes new comment object into `post.comments` array, returns status `201 Created`. | ✅ Complete |
| **7. Read post comments** | `GET /posts/:id/comments` | Finds post by ID, returns array of comments with status `200 OK` or `404 Not Found`. | ✅ Complete |

---

## 🧠 Concepts Applied from Lab 7 & Lab 8

1. **Node.js Basics & Concurrency (Lab 8 Slides 5–20):**
   - Node.js runs the V8 JavaScript engine locally on the machine.
   - Concurrency is achieved on a single-threaded runtime via the **libuv Event Loop**, delegating I/O operations without blocking the main execution thread.

2. **Express Framework & Server Creation (Lab 8 Slides 22–24):**
   - Initialized with `express()` and listens for incoming HTTP requests on port 3000.
   - Root health route (`GET /`) to verify server connectivity.

3. **Middleware (Lab 8 Slide 27):**
   - `app.use(express.json())`: Parses incoming requests with JSON payloads and makes them available on `req.body`.

4. **RESTful Architecture & HTTP Methods (Lab 7 Slides 8–13, Lab 8 Slide 28):**
   - **POST:** Create new resources (returns `201 Created`).
   - **GET:** Retrieve resources (returns `200 OK`).
   - **PUT:** Update existing resources (returns `200 OK`).
   - **DELETE:** Remove resources (returns `200 OK`).
   - Standard status codes handled appropriately (`200`, `201`, `404`).

5. **In-Memory Storage (Lab 8 Slide 28 & 30):**
   - JavaScript arrays (`posts = []`) and nested objects (`post.comments = []`) for storage.
   - Array methods used: `.push()`, `.find()`, `.findIndex()`, `.splice()`.

---

## 📡 REST API Endpoints Specification

| Method | Endpoint | Request Body | Response Status | Description |
| :--- | :--- | :--- | :---: | :--- |
| `GET` | `/` | None | `200 OK` | Verifies server status |
| `POST` | `/posts` | `{"title": "...", "content": "..."}` | `201 Created` | Creates a new post |
| `GET` | `/posts` | None | `200 OK` | Retrieves all posts |
| `GET` | `/posts/:id` | None | `200 OK` / `404` | Retrieves post with ID `:id` |
| `PUT` | `/posts/:id` | `{"title": "...", "content": "..."}` | `200 OK` / `404` | Updates post with ID `:id` |
| `DELETE` | `/posts/:id` | None | `200 OK` / `404` | Deletes post with ID `:id` |
| `POST` | `/posts/:id/comments` | `{"text": "..."}` | `201 Created` / `404` | Adds comment to post `:id` |
| `GET` | `/posts/:id/comments` | None | `200 OK` / `404` | Retrieves comments of post `:id` |

---

## 🚀 How to Run

### 1. Install Dependencies
```bash
cd "Lab 8/Mini-Twitter Lab task"
npm install
```

### 2. Start the Server
```bash
# Standard start
npm start

# Or with Node watch mode (auto-reloads on save)
npm run dev
```
The server will start listening at: `http://localhost:3000` (or `http://localhost:3001` if port 3000 is reserved on Windows).

---

## 🧪 Testing with cURL / Postman

### 1. Create a Post
```bash
curl -X POST http://localhost:3000/posts \
  -H "Content-Type: application/json" \
  -d "{\"title\": \"Hello World\", \"content\": \"My first tweet from Node.js!\"}"
```

### 2. Read All Posts
```bash
curl http://localhost:3000/posts
```

### 3. Read Single Post
```bash
curl http://localhost:3000/posts/1
```

### 4. Edit a Post
```bash
curl -X PUT http://localhost:3000/posts/1 \
  -H "Content-Type: application/json" \
  -d "{\"title\": \"Updated Title\", \"content\": \"Updated tweet content.\"}"
```

### 5. Add a Comment to Post 1
```bash
curl -X POST http://localhost:3000/posts/1/comments \
  -H "Content-Type: application/json" \
  -d "{\"text\": \"Nice post!\"}"
```

### 6. Read Comments for Post 1
```bash
curl http://localhost:3000/posts/1/comments
```

### 7. Delete Post 1
```bash
curl -X DELETE http://localhost:3000/posts/1
```
