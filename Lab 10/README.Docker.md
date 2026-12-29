# Dockerizing Lab 10

## Build and run the API container standalone

From inside `Lab 10/`:

```bash
docker build -t mini-twitter-api .
docker run --env-file .env -p 5000:5000 --name api mini-twitter-api
```

Note: Inside a container, `localhost` refers to the container itself. Use `host.docker.internal` in `.env` when connecting to MongoDB running on your laptop, or use a MongoDB Atlas URI.

## Run API + MongoDB together with Docker Compose

From inside `Lab 10/`:

```bash
docker compose up --build
```

The API will be available at `http://localhost:5000` (health check: `http://localhost:5000/api/health`).

To stop and remove the containers:

```bash
docker compose down
```

(Add `-v` only if you also want to delete the persisted `mongo-data` volume.)

## Useful Docker commands

```bash
docker images
docker ps -a
docker logs -f api
docker exec -it api sh
docker stop api
docker rm api
docker rmi mini-twitter-api
```
