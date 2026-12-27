# syntax=docker/dockerfile:1.7

FROM node:26-slim

# The slim image has no OS certificate store (Node ships its own), but native binaries such as the HyperSync client
# read the OS store. The executor does not call HyperSync today, but it is in the image, so keep this in line with the indexer.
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

# Production deps only with lifecycle scripts disabled.
RUN pnpm install --prod --frozen-lockfile --ignore-scripts --filter @revoke.cash/auto-revoke-executor...

# Source last so changes here don't invalidate the install layer.
COPY . .

WORKDIR /app/apps/auto-revoke-executor

CMD ["node", "--import", "@oxc-node/core/register", "src/main.ts"]
