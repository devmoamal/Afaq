FROM oven/bun:latest

WORKDIR /app

# Install curl for healthcheck
RUN apt-get update && apt-get install -y curl && rm -rf /var/lib/apt/lists/*

# Copy root config and lockfile
COPY package.json bun.lockb* ./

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
COPY server ./server

# Expose server port
EXPOSE 3000

# Run the server
WORKDIR /app/server
CMD ["sh", "-c", "bun run setup && bun run src/index.ts"]
