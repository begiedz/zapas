# syntax=docker/dockerfile:1

FROM node:24-alpine AS build

WORKDIR /workspace

RUN npm install -g pnpm@12.29.0

COPY . .

RUN pnpm install --frozen-lockfile

ARG API_URL=http://api:3001
ARG NEXT_PUBLIC_VAPID_PUBLIC_KEY

ENV API_URL=${API_URL}
ENV DOCKER_BUILD=true
ENV NEXT_TELEMETRY_DISABLED=1

RUN pnpm --filter web... run build


FROM node:24-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV HOSTNAME=0.0.0.0
ENV PORT=3000

COPY --from=build --chown=node:node \
  /workspace/apps/web/.next/standalone ./

COPY --from=build --chown=node:node \
  /workspace/apps/web/public ./apps/web/public

COPY --from=build --chown=node:node \
  /workspace/apps/web/.next/static ./apps/web/.next/static

USER node

EXPOSE 3000

CMD ["node", "apps/web/server.js"]
