# syntax=docker/dockerfile:1

FROM node:24-alpine AS base

WORKDIR /workspace

RUN npm install -g pnpm@12.29.0


FROM base AS build

COPY . .

RUN pnpm install --frozen-lockfile
RUN pnpm --filter api run build


FROM base AS prod-deps

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/api/package.json ./apps/api/
COPY packages/shared ./packages/shared

# Preserve the workspace link so Node can load shared TypeScript outside node_modules.
# https://nodejs.org/docs/latest-v24.x/api/typescript.html#type-stripping-in-dependencies
RUN pnpm install --prod --frozen-lockfile


FROM node:24-alpine AS runner

WORKDIR /workspace/apps/api

ENV NODE_ENV=production
ENV PORT=3001

COPY --from=prod-deps --chown=node:node /workspace/ /workspace/
COPY --from=build --chown=node:node /workspace/apps/api/dist ./dist
COPY --from=build --chown=node:node /workspace/apps/api/drizzle ./drizzle

USER node

EXPOSE 3001

CMD ["node", "dist/main.js"]
