# ---------- Build stage ----------
FROM oven/bun:latest AS build

WORKDIR /app

# Copy only what's needed for admin workspace
COPY package.json bun.lock ./
COPY admin/package.json ./admin/
COPY client/package.json ./client/
COPY server/package.json ./server/
COPY shared/package.json ./shared/

# Install dependencies (ensure devDependencies like Vite are included)
RUN bun install --frozen-lockfile

# Copy source
COPY shared ./shared
COPY admin ./admin

# Build
WORKDIR /app/admin
ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL

RUN bun run build


# ---------- Production stage ----------
FROM oven/bun:latest

WORKDIR /app

# Copy built files
COPY --from=build /app/admin/dist ./dist

# Install wget for healthcheck
RUN apt-get update && apt-get install -y wget && rm -rf /var/lib/apt/lists/*

# Port config
ARG VITE_ADMIN_PORT=7111
ENV VITE_ADMIN_PORT=$VITE_ADMIN_PORT
EXPOSE $VITE_ADMIN_PORT

# Serve static files
CMD ["sh", "-c", "bun x serve -s dist -l $VITE_ADMIN_PORT"]
