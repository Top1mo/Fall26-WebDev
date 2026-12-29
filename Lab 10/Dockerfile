ARG NODE_VERSION=22.21.0

FROM node:${NODE_VERSION}-alpine

# Use production node environment by default.
ENV NODE_ENV=production

WORKDIR /usr/src/app

# Download dependencies as a separate step to take advantage of Docker's caching.
# Leverage a bind mount to package.json and package-lock.json to avoid having to copy them into
# this layer.
# Leverage a cache mount to /root/.npm to speed up subsequent builds.
RUN --mount=type=bind,source=package.json,target=package.json \
    --mount=type=bind,source=package-lock.json,target=package-lock.json \
    --mount=type=cache,target=/root/.npm \
    npm ci --omit=dev

# Run the application as a non-root user.
USER node

# Copy the rest of the source files into the image.
COPY . .

# Document the port that the application listens on.
EXPOSE 5000

# Run the application.
CMD ["node", "server.js"]
