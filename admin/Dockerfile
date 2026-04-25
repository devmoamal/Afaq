# Build stage
FROM oven/bun:latest AS build

WORKDIR /app

# Copy root config and lockfile
COPY package.json bun.lock* ./

# Copy all package.json files to satisfy Bun workspaces
COPY admin/package.json ./admin/
COPY client/package.json ./client/
COPY server/package.json ./server/
COPY shared/package.json ./shared/

# Install dependencies
ENV NODE_ENV=development
RUN bun install

# Copy source code (shared and target workspace)
COPY shared ./shared
COPY admin ./admin

# Build admin
WORKDIR /app/admin
ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL

RUN bun run build

# Production stage
FROM oven/bun:latest

WORKDIR /app
COPY --from=build /app/admin/dist ./dist

# Install wget for healthcheck
RUN apt-get update && apt-get install -y wget && rm -rf /var/lib/apt/lists/*

# Use build arg for port or default to 7111
ARG VITE_ADMIN_PORT=7111
ENV VITE_ADMIN_PORT=$VITE_ADMIN_PORT
EXPOSE $VITE_ADMIN_PORT

# Serve the static files on the specified port
CMD ["sh", "-c", "bunx serve -s dist -l $VITE_ADMIN_PORT"]
