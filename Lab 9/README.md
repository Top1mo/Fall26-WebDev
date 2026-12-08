# CSE343 Lab 9: Mini-Twitter REST API with MongoDB & Express Router

This project upgrades the **Lab 8 Mini-Twitter REST API** to use **MongoDB** (via Mongoose) and **Express Router** from Lab 9, replacing the in-memory `posts` array with persistent database storage.

## Project Structure

```
Lab 9/
├── models/
│   └── Post.js          # Mongoose Schema & Model for Posts + embedded Comments
├── routes/
│   └── postsRouter.js   # Express Router handling all /posts CRUD & comment endpoints
├── .env.example         # Environment variable template
├── package.json
├── server.js            # Express app, middleware, MongoDB connection, and router mount
└── test.js              # Verification script for all 7 endpoints
```

## Setup Instructions

### 1. Install Dependencies
```bash
cd "Lab 9"
npm install
```

### 2. Configure MongoDB Connection
Create a `.env` file in `Lab 9/` (copy `.env.example`):

- **Option A: MongoDB Atlas (Cloud - recommended in Lab 9)**
  1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and create a free M0 cluster.
  2. Create a database user (username + password) under **Database Access**.
  3. Allow network access (e.g., `0.0.0.0/0` for development) under **Network Access**.
  4. Click **Connect -> Drivers**, copy the connection string, and put it in `Lab 9/.env`:
     ```env
     MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/mini-twitter?retryWrites=true&w=majority
     PORT=3000
     ```
- **Option B: Local MongoDB**
  If you have MongoDB Community Server running locally, use:
  ```env
  MONGODB_URI=mongodb://127.0.0.1:27017/mini-twitter
  PORT=3000
  ```

### 3. Run the Server & Tests
```bash
# Start the server
npm start

# In a second terminal, run the endpoint verification script
npm test
```
