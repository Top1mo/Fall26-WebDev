# CSE343 Lab 10: Docker, Railway Deployment & GitHub Actions CI/CD

Containerized upgrade of the **Lab 9 Mini-Twitter REST API** following all CSE343 Lab 10 methodologies:

- Split Express app (`app.js`) from HTTP/DB startup (`server.js`) so tests import `app.js` without starting a server.
- Reads `PORT` (defaults to `5000`), `MONGO_URI` (falls back to `MONGODB_URI`), and optional `CLIENT_URL` (for CORS) from environment variables; binds to `0.0.0.0`.
- Adds `GET /api/health` returning `{ "status": "ok" }`.
- Adds Jest + Supertest test suite (`app.test.js`).
- Packages the backend with `Dockerfile` (`node:22.21.0-alpine`, non-root `node` user, `npm ci --omit=dev`).
- Adds `compose.yaml` to run the API container together with MongoDB 7 (`mongo-data` volume + healthcheck).
- Adds `.github/workflows/ci.yml` at the repository root to run `npm ci`, `npm test`, and `docker build` on every push and PR to `main`.

## Project Structure

```
Fall26-WebDev/
├── .github/workflows/ci.yml   # GitHub Actions CI workflow (working-directory: Lab 10)
└── Lab 10/
    ├── models/Post.js         # Mongoose schema/model (Post + embedded comments)
    ├── routes/postsRouter.js  # Express Router for /posts CRUD & comments
    ├── app.js                 # Express app, CORS, /api/health, routes (exported for tests)
    ├── server.js              # dotenv, MongoDB connection, app.listen(PORT, "0.0.0.0")
    ├── app.test.js            # Jest + Supertest test for GET /api/health
    ├── test.js                # Live end-to-end CRUD verification script (npm run test:crud)
    ├── Dockerfile             # Production Node 22 Alpine image
    ├── .dockerignore          # Excludes node_modules, .env, tests, docs from image
    ├── compose.yaml           # Multi-container API + MongoDB setup
    ├── .env.example           # Environment variable template (never commit .env)
    ├── package.json
    ├── package-lock.json
    ├── README.Docker.md
    └── README.md
```

## Local Setup & Verification

```bash
cd "Lab 10"
npm install
npm test
```

### 1. Run standalone Docker image
Make sure Docker Desktop is running, copy `.env.example` to `.env`, set `MONGO_URI`, and run:

```bash
docker build -t mini-twitter-api .
docker run --env-file .env -p 5000:5000 mini-twitter-api
```

### 2. Run API + MongoDB with Docker Compose
```bash
docker compose up --build
```

In a second terminal, verify `/api/health` and all 7 CRUD endpoints:

```bash
npm run test:crud
```

*(If a local MongoDB instance already occupies port `27017`, remove or remap the `27017:27017` line under `mongo.ports` in `compose.yaml`.)*

## Deploying to Railway

1. Go to [railway.com](https://railway.com) and sign in with GitHub.
2. Click **New Project → Deploy from GitHub repo** and select `Top1mo/Fall26-WebDev`.
3. Open the backend service **Settings → Root Directory** and set it to `/Lab 10`.
4. Add MongoDB: on the project canvas click **+ New → Database → MongoDB**.
5. Open the backend service **Variables** and add:
   - `MONGO_URI` = `${{MongoDB.MONGO_URL}}` (or your MongoDB Atlas URI with `0.0.0.0/0` Network Access).
   - *(Optional, when deploying a frontend)* `CLIENT_URL` = your frontend's `https://...up.railway.app` URL.
6. Apply/deploy the variable changes.
7. Open **Settings → Networking → Generate Domain** (port `5000`).
8. Verify `https://<your-service>.up.railway.app/api/health` returns `{ "status": "ok" }`.
9. Open **Settings → Wait for CI** and turn it **on** (requires a run of `.github/workflows/ci.yml` on `main`).

## Lab Task 6: Verify Wait for CI (Red → Green)

1. Temporarily break `Lab 10/app.test.js` (e.g. change `toBe(200)` to `toBe(500)`), commit, and `git push`.
2. Confirm GitHub Actions shows a red `✗` run and Railway skips the deployment. Take a screenshot.
3. Revert the test back to `toBe(200)`, commit, and `git push`.
4. Confirm GitHub Actions shows a green `✓` run and Railway deploys automatically. Take a screenshot.
5. Submit your Railway URL plus the green `✓` and red `✗` Actions screenshots.
