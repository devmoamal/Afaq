# ---------- Base ----------
FROM oven/bun:latest AS build

WORKDIR /app

# Install curl for healthcheck
RUN apt-get update && apt-get install -y curl && rm -rf /var/lib/apt/lists/*

# Copy only required workspace manifests
COPY package.json bun.lock ./
COPY admin/package.json ./admin/
COPY client/package.json ./client/
COPY server/package.json ./server/
COPY shared/package.json ./shared/

# Install ONLY server dependencies
ENV NODE_ENV=development
RUN bun install --filter=@afaq/server --frozen-lockfile

# Copy source code
COPY shared ./shared
COPY server ./server

# Set working directory
WORKDIR /app/server

# Expose port (match your env, not hardcoded 3000)
EXPOSE 7001

# Run server
CMD ["sh", "-c", "bun run setup && bun run src/index.ts"]