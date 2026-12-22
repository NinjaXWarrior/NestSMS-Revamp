# syntax=docker/dockerfile:1
ARG NODE_VERSION=24-slim

# base: node + pnpm (version pinned by "packageManager" in package.json)
FROM node:${NODE_VERSION} AS base
ENV PNPM_HOME=/pnpm
ENV PATH=$PNPM_HOME:$PATH
RUN corepack enable

# deps: install once; cached until package.json/pnpm-lock.yaml change
FROM base AS deps
WORKDIR /app
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

# fumadocs-mdx's postinstall reads next.config.ts to pick its Next (not Vite)
# codepath and source.config.ts for the collections. Both change far less often
# than app source, so this layer — and the install below — stay cached.
COPY source.config.ts next.config.ts ./
RUN --mount=type=cache,target=/pnpm/store \
    pnpm install --frozen-lockfile --store-dir /pnpm/store

# builder: produces .next/standalone (output: "standalone" in next.config.ts)
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
RUN --mount=type=cache,target=/app/.next/cache \
    pnpm run build

# runner: only the traced server + static assets, no pnpm, no devDeps
FROM node:${NODE_VERSION} AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME=0.0.0.0
COPY --from=builder --chown=node:node /app/public ./public
COPY --from=builder --chown=node:node /app/.next/standalone ./
COPY --from=builder --chown=node:node /app/.next/static ./.next/static
USER node
EXPOSE 3000
CMD ["node", "server.js"]
