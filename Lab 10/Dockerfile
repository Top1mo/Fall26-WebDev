ARG NODE_VERSION=22.21.0

FROM node:${NODE_VERSION}-alpine

# Use production node environment by default.
ENV NODE_ENV=production

WORKDIR /usr/src/app

# Copy package manifests first to leverage Docker layer caching.
COPY package.json package-lock.json ./

# Install production dependencies cleanly (compatible with Railway and local Docker).
RUN npm ci --omit=dev

# Run the application as a non-root user.
USER node

# Copy the rest of the source files into the image.
COPY . .

# Document the port that the application listens on.
EXPOSE 5000

# Run the application.
CMD ["node", "server.js"]
