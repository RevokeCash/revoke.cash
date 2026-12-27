# syntax=docker/dockerfile:1.7

FROM node:26-slim

# The slim image has no OS certificate store (Node ships its own), but the HyperSync client is a Rust binary that
# reads the OS store. Without it, every HyperSync request fails with "invalid peer certificate: UnknownIssuer".
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates && rm -rf /var/lib/apt/lists/*

RUN npm install -g pnpm@12.27.0
WORKDIR /app

ENV NODE_ENV=production
ENV NEON_USE_WEBSOCKET=true

# Workspace config + all workspace manifests so pnpm can resolve the workspace graph.
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/auto-revoke-executor/package.json ./apps/auto-revoke-executor/
COPY apps/indexer/package.json ./apps/indexer/
COPY apps/rpc-proxy/package.json ./apps/rpc-proxy/
COPY apps/video/package.json ./apps/video/
COPY apps/web/package.json ./apps/web/
COPY packages/backend/package.json ./packages/backend/
COPY packages/core/package.json ./packages/core/

# Production deps only with lifecycle scripts disabled; @oxc-node/core is a runtime dep so it lands here.
RUN pnpm install --prod --frozen-lockfile --ignore-scripts --filter @revoke.cash/indexer...

# Source last so changes here don't invalidate the install layer.
COPY . .

WORKDIR /app/apps/indexer

# Role chosen at deploy time via `IS_MANAGER` env var (read by ConfigService).
# Without an explicit cap, V8 limits the heap to roughly half the instance's 2G
CMD ["node", "--max-old-space-size=1536", "--import", "@oxc-node/core/register", "src/main.ts"]
